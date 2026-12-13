<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuoteRequest extends Model
{
    protected $fillable = [
        'name',
        'phone',
        'email',
        'company_name',
        'product_type',
        'capacity',
        'quantity',
        'location',
        'details',
        'status',
    ];
}
