<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SiteSetting extends Model
{
    protected $fillable = [
        'site_title',
        'logo',
        'favicon',
        'brochure_pdf',
        'meta_title',
        'meta_description',
        'meta_keywords',
        'custom_css',
        'custom_script',
    ];
}
