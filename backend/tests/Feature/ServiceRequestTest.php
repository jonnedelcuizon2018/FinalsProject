<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ServiceRequestTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_cannot_access_requests(): void
    {
        $this->getJson('/api/requests')->assertUnauthorized();
        $this->postJson('/api/requests', ['subject' => 'Test request'])->assertUnauthorized();
    }

    public function test_a_user_can_create_a_request_and_it_starts_open(): void
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        $response = $this->postJson('/api/requests', [
            'subject' => 'Enable two-factor authentication',
            'details' => 'Use my authenticator app.',
        ]);

        $response->assertCreated()
            ->assertJsonPath('request.subject', 'Enable two-factor authentication')
            ->assertJsonPath('request.details', 'Use my authenticator app.')
            ->assertJsonPath('request.status', 'open');

        $this->assertDatabaseHas('service_requests', [
            'user_id' => $user->id,
            'subject' => 'Enable two-factor authentication',
            'status' => 'open',
        ]);
    }

    public function test_creating_a_request_validates_required_and_maximum_length_fields(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $this->postJson('/api/requests', [])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('subject');

        $this->postJson('/api/requests', [
            'subject' => str_repeat('a', 101),
            'details' => str_repeat('b', 1001),
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['subject', 'details']);
    }

    public function test_requests_are_listed_newest_first_and_only_for_their_owner(): void
    {
        $user = User::factory()->create();
        $other = User::factory()->create();

        $older = $user->serviceRequests()->create([
            'subject' => 'Older request',
            'status' => 'open',
        ]);
        $newer = $user->serviceRequests()->create([
            'subject' => 'Newer request',
            'status' => 'resolved',
        ]);
        $other->serviceRequests()->create([
            'subject' => 'Someone else request',
            'status' => 'open',
        ]);

        Sanctum::actingAs($user);

        $this->getJson('/api/requests')
            ->assertOk()
            ->assertJsonCount(2, 'requests')
            ->assertJsonPath('requests.0.id', $newer->id)
            ->assertJsonPath('requests.1.id', $older->id);
    }

    public function test_a_user_can_view_the_details_of_their_own_request(): void
    {
        $user = User::factory()->create();
        $serviceRequest = $user->serviceRequests()->create([
            'subject' => 'Add a backup email',
            'details' => 'Use my personal address.',
            'status' => 'open',
        ]);

        Sanctum::actingAs($user);

        $this->getJson("/api/requests/{$serviceRequest->id}")
            ->assertOk()
            ->assertJsonPath('request.id', $serviceRequest->id)
            ->assertJsonPath('request.subject', 'Add a backup email')
            ->assertJsonPath('request.details', 'Use my personal address.');
    }

    public function test_a_user_can_update_the_subject_details_and_status_of_their_request(): void
    {
        $user = User::factory()->create();
        $serviceRequest = $user->serviceRequests()->create([
            'subject' => 'Old subject',
            'details' => 'Old details',
            'status' => 'open',
        ]);

        Sanctum::actingAs($user);

        $this->patchJson("/api/requests/{$serviceRequest->id}", [
            'subject' => 'Updated subject',
            'details' => 'Updated details',
        ])
            ->assertOk()
            ->assertJsonPath('request.subject', 'Updated subject')
            ->assertJsonPath('request.details', 'Updated details')
            ->assertJsonPath('request.status', 'open');

        $this->patchJson("/api/requests/{$serviceRequest->id}", ['status' => 'resolved'])
            ->assertOk()
            ->assertJsonPath('request.status', 'resolved');

        $this->patchJson("/api/requests/{$serviceRequest->id}", ['status' => 'open'])
            ->assertOk()
            ->assertJsonPath('request.status', 'open');
    }

    public function test_updating_a_request_rejects_invalid_values(): void
    {
        $user = User::factory()->create();
        $serviceRequest = $user->serviceRequests()->create(['subject' => 'Valid subject']);

        Sanctum::actingAs($user);

        $this->patchJson("/api/requests/{$serviceRequest->id}", ['subject' => ''])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('subject');

        $this->patchJson("/api/requests/{$serviceRequest->id}", ['status' => 'archived'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors('status');
    }

    public function test_a_user_can_delete_their_own_request_and_a_second_delete_returns_not_found(): void
    {
        $user = User::factory()->create();
        $serviceRequest = $user->serviceRequests()->create(['subject' => 'Delete me']);

        Sanctum::actingAs($user);

        $this->deleteJson("/api/requests/{$serviceRequest->id}")
            ->assertOk()
            ->assertJsonPath('message', 'Request deleted');

        $this->assertDatabaseMissing('service_requests', ['id' => $serviceRequest->id]);

        $this->deleteJson("/api/requests/{$serviceRequest->id}")
            ->assertNotFound()
            ->assertJsonPath('message', 'Not found.');
    }

    public function test_a_user_cannot_view_edit_or_delete_another_users_request(): void
    {
        $owner = User::factory()->create();
        $intruder = User::factory()->create();
        $serviceRequest = $owner->serviceRequests()->create([
            'subject' => 'Private request',
            'details' => 'Owner only',
        ]);

        Sanctum::actingAs($intruder);

        $this->getJson("/api/requests/{$serviceRequest->id}")
            ->assertNotFound()
            ->assertJsonPath('message', 'Not found.');

        $this->patchJson("/api/requests/{$serviceRequest->id}", ['status' => 'resolved'])
            ->assertNotFound();

        $this->deleteJson("/api/requests/{$serviceRequest->id}")
            ->assertNotFound();

        $this->assertDatabaseHas('service_requests', [
            'id' => $serviceRequest->id,
            'status' => 'open',
        ]);
    }
}
