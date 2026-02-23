<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Create demo user
        User::create([
            'name' => 'Demo User',
            'email' => 'demo@startuptycoon.com',
            'password' => Hash::make('password123'),
        ]);

        // Create additional users for leaderboard
        $users = [
            ['name' => 'Alex Chen', 'email' => 'alex@startup.io'],
            ['name' => 'Sarah Johnson', 'email' => 'sarah@startup.io'],
            ['name' => 'Mike Rodriguez', 'email' => 'mike@startup.io'],
            ['name' => 'Emma Wilson', 'email' => 'emma@startup.io'],
            ['name' => 'James Lee', 'email' => 'james@startup.io'],
            ['name' => 'Lisa Park', 'email' => 'lisa@startup.io'],
            ['name' => 'David Kim', 'email' => 'david@startup.io'],
            ['name' => 'Amy Brown', 'email' => 'amy@startup.io'],
            ['name' => 'Tom Davis', 'email' => 'tom@startup.io'],
            ['name' => 'Jessica Taylor', 'email' => 'jessica@startup.io'],
        ];

        foreach ($users as $user) {
            User::create([
                'name' => $user['name'],
                'email' => $user['email'],
                'password' => Hash::make('password123'),
            ]);
        }
    }
}
