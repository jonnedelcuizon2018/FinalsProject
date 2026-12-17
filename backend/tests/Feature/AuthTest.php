<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\RateLimiter;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        RateLimiter::clear('demo@northgate.test|127.0.0.1');
    }

    public function test_a_user_can_register_and_receives_a_token(): void
    {
        $response = $this->postJson('/api/register', [
            'name' => 'Jamie Rivera',
            'email' => 'Jamie@Example.com',
            'password' => 'Secret123!',
            'password_confirmation' => 'Secret123!',
        ]);

        $response
            ->assertCreated()
            ->assertJsonPath('user.name', 'Jamie Rivera')
            ->assertJsonPath('user.email', 'jamie@example.com')
            ->assertJsonPath('token_type', 'Bearer')
            ->assertJsonStructure([
                'message',
                'user' => ['id', 'name', 'email', 'created_at'],
                'token',
            ]);

        $this->assertDatabaseHas('users', [
            'name' => 'Jamie Rivera',
            'email' => 'jamie@example.com',
        ]);
    }

    public function test_registration_rejects_duplicate_and_weak_passwords(): void
    {
        User::factory()->create(['email' => 'taken@example.com']);

        $this->postJson('/api/register', [
            'name' => 'Another User',
            'email' => 'taken@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['email', 'password']);
    }

    public function test_a_user_can_login_with_valid_credentials(): void
    {
        User::factory()->create([
            'name' => 'Demo User',
            'email' => 'demo@northgate.test',
            'password' => 'Demo1234!',
        ]);

        $response = $this->postJson('/api/login', [
            'email' => 'DEMO@northgate.test',
            'password' => 'Demo1234!',
        ]);

        $response
            ->assertOk()
            ->assertJsonPath('user.email', 'demo@northgate.test')
            ->assertJsonStructure(['message', 'user', 'token', 'token_type']);

        $this->assertNotEmpty($response->json('token'));
    }

    public function test_login_fails_with_invalid_credentials(): void
    {
        User::factory()->create([
            'email' => 'demo@northgate.test',
            'password' => 'Demo1234!',
        ]);

        $this->postJson('/api/login', [
            'email' => 'demo@northgate.test',
            'password' => 'wrong-password',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('email')
            ->assertJsonMissingPath('token');
    }

    public function test_login_is_throttled_after_five_failed_attempts(): void
    {
        User::factory()->create([
            'email' => 'demo@northgate.test',
            'password' => 'Demo1234!',
        ]);

        for ($attempt = 1; $attempt <= 5; $attempt++) {
            $this->postJson('/api/login', [
                'email' => 'demo@northgate.test',
                'password' => 'wrong-password',
            ])->assertUnprocessable();
        }

        $this->postJson('/api/login', [
            'email' => 'demo@northgate.test',
            'password' => 'wrong-password',
        ])
            ->assertTooManyRequests()
            ->assertHeader('Retry-After');
    }

    public function test_an_authenticated_user_can_view_their_account(): void
    {
        $user = User::factory()->create([
            'email' => 'demo@northgate.test',
            'password' => 'Demo1234!',
        ]);

        $token = $this->postJson('/api/login', [
            'email' => $user->email,
            'password' => 'Demo1234!',
        ])->json('token');

        $this->withToken($token)
            ->getJson('/api/user')
            ->assertOk()
            ->assertJsonPath('user.id', $user->id)
            ->assertJsonPath('user.email', $user->email)
            ->assertJsonStructure([
                'user',
                'session' => ['name', 'created_at', 'last_used_at'],
            ]);
    }

    public function test_the_protected_profile_requires_a_valid_token(): void
    {
        $this->getJson('/api/user')
            ->assertUnauthorized()
            ->assertJsonPath('message', 'Unauthenticated.');
    }

    public function test_logout_revokes_the_current_token(): void
    {
        $user = User::factory()->create([
            'email' => 'demo@northgate.test',
            'password' => 'Demo1234!',
        ]);

        $token = $this->postJson('/api/login', [
            'email' => $user->email,
            'password' => 'Demo1234!',
        ])->json('token');

        $this->withToken($token)
            ->postJson('/api/logout')
            ->assertOk()
            ->assertJsonPath('message', 'You have been signed out.');

        // A fresh request boots the auth guards again, as it would in production.
        $this->app['auth']->forgetGuards();

        $this->withToken($token)
            ->getJson('/api/user')
            ->assertUnauthorized();

        $this->assertDatabaseCount('personal_access_tokens', 0);
    }

    public function test_logging_in_on_another_device_keeps_existing_tokens_active(): void
    {
        User::factory()->create([
            'email' => 'demo@northgate.test',
            'password' => 'Demo1234!',
        ]);

        $webToken = $this->postJson('/api/login', [
            'email' => 'demo@northgate.test',
            'password' => 'Demo1234!',
        ])->json('token');

        $phoneToken = $this->postJson('/api/login', [
            'email' => 'demo@northgate.test',
            'password' => 'Demo1234!',
        ])->json('token');

        $this->assertNotSame($webToken, $phoneToken);

        $this->withToken($webToken)
            ->postJson('/api/logout')
            ->assertOk();

        $this->app['auth']->forgetGuards();

        $this->withToken($webToken)
            ->getJson('/api/user')
            ->assertUnauthorized();

        $this->withToken($phoneToken)
            ->getJson('/api/user')
            ->assertOk()
            ->assertJsonPath('user.email', 'demo@northgate.test');
    }
}
