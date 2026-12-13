<?php

namespace App\Http\Requests\Web;

use Illuminate\Foundation\Http\FormRequest;

class StoreQuoteRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'email' => ['nullable', 'string', 'email', 'max:255'],
            'company_name' => ['nullable', 'string', 'max:255'],
            'product_type' => ['required', 'string', 'max:255'],
            'capacity' => ['nullable', 'string', 'max:100'],
            'quantity' => ['required', 'string', 'max:50'],
            'location' => ['nullable', 'string', 'max:255'],
            'details' => ['nullable', 'string', 'max:3000'],
        ];
    }
}
