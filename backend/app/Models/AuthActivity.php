<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AuthActivity extends Model
{
    protected $fillable = [
        'user_id',
        'event_type',
        'user_name',
        'user_email',
        'ip_address',
        'user_agent',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
