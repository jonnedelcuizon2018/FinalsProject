<?php

namespace Database\Seeders;

use App\Models\ServiceRequest;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the Northgate demo account used during the presentation.
     */
    public function run(): void
    {
        $user = User::updateOrCreate(
            ['email' => 'demo@northgate.test'],
            [
                'name' => 'Alex Morgan',
                'password' => Hash::make('Demo1234!'),
                'email_verified_at' => now(),
            ],
        );

        $requests = [
            [
                'subject' => 'Enable two-factor authentication',
                'details' => 'Add an authenticator app to my Northgate account for extra protection.',
                'status' => 'open',
            ],
            [
                'subject' => 'Add a backup email address',
                'details' => 'I want a second email on file for account recovery.',
                'status' => 'open',
            ],
            [
                'subject' => 'Review recent sign-in alerts',
                'details' => 'Please confirm the two sign-in notifications from my laptop were recorded correctly.',
                'status' => 'resolved',
            ],
        ];

        foreach ($requests as $request) {
            ServiceRequest::firstOrCreate(
                ['user_id' => $user->id, 'subject' => $request['subject']],
                ['details' => $request['details'], 'status' => $request['status']],
            );
        }
    }
}
