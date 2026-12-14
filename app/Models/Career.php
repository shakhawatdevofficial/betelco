<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Career extends Model
{
    protected $fillable = [
        'title',
        'vacancies',
        'experience',
        'education',
        'email',
        'deadline',
        'sort_order',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'vacancies' => 'integer',
            'sort_order' => 'integer',
            'is_active' => 'boolean',
        ];
    }
}
