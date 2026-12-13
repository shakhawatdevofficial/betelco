<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AboutSection extends Model
{
    protected $fillable = [
        'eyebrow',
        'title',
        'description',
        'main_image',
        'secondary_image',
        'badge_value',
        'badge_label',
        'button_text',
        'button_url',
        'stats',
    ];

    protected function casts(): array
    {
        return [
            'stats' => 'array',
        ];
    }
}
