<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = ['title', 'slug', 'capacity', 'location', 'client', 'description', 'image', 'sort_order', 'is_active', 'meta_title', 'meta_keywords', 'meta_description'];

    protected function casts(): array
    {
        return ['is_active' => 'boolean', 'sort_order' => 'integer'];
    }
}
