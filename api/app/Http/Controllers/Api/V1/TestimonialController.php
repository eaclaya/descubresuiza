<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTestimonialRequest;
use App\Http\Resources\TestimonialResource;
use App\Models\Testimonial;
use Illuminate\Http\Request;

class TestimonialController extends Controller
{
    /**
     * List public testimonials
     */
    public function index(Request $request)
    {
        $query = Testimonial::where('is_verified', true)
            ->with(['tour', 'user']);

        if ($request->has('tour_id')) {
            $query->where('tour_id', $request->tour_id);
        }

        if ($request->has('featured')) {
            $query->where('is_featured', true);
        }

        $testimonials = $query->orderBy('created_at', 'desc')
            ->paginate(10);

        return TestimonialResource::collection($testimonials);
    }

    /**
     * Submit testimonial
     */
    public function store(StoreTestimonialRequest $request)
    {
        $data = $request->validated();
        $data['user_id'] = auth()->id();
        $data['is_verified'] = false;

        $testimonial = Testimonial::create($data);

        return new TestimonialResource($testimonial);
    }
}
