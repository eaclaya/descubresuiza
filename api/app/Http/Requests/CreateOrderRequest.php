<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CreateOrderRequest extends FormRequest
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
            'items' => ['required', 'array', 'min:1'],
            'items.*.tour_id' => ['required', 'exists:tours,id'],
            'items.*.tour_date' => ['required', 'date', 'after:today'],
            'items.*.participants' => ['nullable', 'integer', 'min:1'],
            'items.*.adults' => ['nullable', 'integer', 'min:1'],
            'items.*.children' => ['nullable', 'integer', 'min:0'],
            'items.*.plan_type' => ['required', 'string', 'in:group,private'],
            'items.*.participant_details' => ['nullable', 'array'],
            'items.*.special_requests' => ['nullable', 'string'],
            'notes' => ['nullable', 'string'],
        ];
    }
}
