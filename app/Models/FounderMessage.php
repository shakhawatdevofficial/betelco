<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FounderMessage extends Model
{
    protected $fillable = [
        'title_highlight',
        'title',
        'message',
        'image',
        'video_url',
    ];
}
