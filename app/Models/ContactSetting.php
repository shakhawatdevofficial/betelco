<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactSetting extends Model
{
    protected $fillable = [
        'office_title',
        'address',
        'office_hours',
        'email',
        'phone',
        'whatsapp_url',
        'facebook_url',
        'instagram_url',
        'youtube_url',
        'linkedin_url',
    ];
}
