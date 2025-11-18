<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreContactRequest;
use App\Http\Requests\StoreQuoteRequest;
use App\Models\ContactForm;
use App\Models\AdminQuote;

class ContactController extends Controller
{
    /**
     * Submit contact form
     */
    public function store(StoreContactRequest $request)
    {
        $contactForm = ContactForm::create($request->validated());

        return response()->json([
            'message' => 'Contact form submitted successfully',
            'data' => $contactForm,
        ], 201);
    }

    /**
     * Submit quote request
     */
    public function storeQuote(StoreQuoteRequest $request)
    {
        $quote = AdminQuote::create($request->validated());

        return response()->json([
            'message' => 'Quote request submitted successfully',
            'data' => $quote,
        ], 201);
    }
}
