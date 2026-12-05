<?php

return [
    'admin' => [
        'email' => env('SEED_ADMIN_EMAIL'),
        'name' => env('SEED_ADMIN_NAME'),
        'password' => env('SEED_ADMIN_PASSWORD'),
    ],
    'student' => [
        'email' => env('SEED_STUDENT_EMAIL'),
        'name' => env('SEED_STUDENT_NAME'),
        'nisn' => env('SEED_STUDENT_NISN'),
        'password' => env('SEED_STUDENT_PASSWORD'),
    ],
];
