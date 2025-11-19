<?php

namespace App\Http\Requests;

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
            'customer_name' => ['required', 'string', 'max:255'],
            'customer_email' => ['required', 'email', 'max:255'],
            'customer_phone' => ['nullable', 'string', 'max:50'],
            'tour_interests' => ['nullable', 'string'],
            'participants' => ['nullable', 'integer', 'min:1'],
            'preferred_dates' => ['nullable', 'array'],
            'budget_range' => ['nullable', 'string', 'max:100'],
            'special_requests' => ['nullable', 'string'],
        ];
    }
}
