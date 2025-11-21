<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create admin user
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@teste.com',
            'password' => Hash::make('123456'),
            'role' => UserRole::ADMIN,
        ]);

        // Create regular users
        User::create([
            'name' => 'User One',
            'email' => 'user1@teste.com',
            'password' => Hash::make('123456'),
            'role' => UserRole::USER,
        ]);

        User::create([
            'name' => 'User Two',
            'email' => 'user2@teste.com',
            'password' => Hash::make('123456'),
            'role' => UserRole::USER,
        ]);
    }
}
