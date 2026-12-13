<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class AboutSectionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'eyebrow' => ['required', 'string', 'max:100'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string', 'max:2000'],
            'main_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'secondary_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'badge_value' => ['required', 'string', 'max:50'],
            'badge_label' => ['required', 'string', 'max:100'],
            'button_text' => ['required', 'string', 'max:50'],
            'button_url' => ['required', 'string', 'max:255'],
            'stats' => ['required', 'array', 'min:1'],
            'stats.*.value' => ['required', 'string', 'max:50'],
            'stats.*.label' => ['required', 'string', 'max:50'],
            'stats.*.sublabel' => ['required', 'string', 'max:50'],
            'stats.*.icon' => ['required', 'string', 'max:50'],
        ];
    }
}
