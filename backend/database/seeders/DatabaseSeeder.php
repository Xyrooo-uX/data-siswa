<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $admin = config('seeder.admin');
        $student = config('seeder.student');

        foreach ([
            'admin' => $admin,
            'student' => $student,
        ] as $account => $credentials) {
            foreach ($credentials as $field => $value) {
                if (! \is_string($value) || trim($value) === '') {
                    throw new \RuntimeException(
                        \sprintf('Set the %s value for the %s account in your .env file.', $field, $account)
                    );
                }
            }
        }

        // 1. Akun Admin
        User::updateOrCreate(
            ['email' => $admin['email']],
            [
                'name' => $admin['name'],
                'role' => 'admin',
                'password' => Hash::make($admin['password']),
            ]
        );

        // 2. Akun Siswa Awal untuk Login
        User::firstOrCreate(
            ['email' => $student['email']],
            [
                'name' => $student['name'],
                'nisn' => $student['nisn'],
                'role' => 'siswa',
                'password' => Hash::make($student['password']),
            ]
        );
    }
}
