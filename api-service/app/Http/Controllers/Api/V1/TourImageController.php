<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Tour;
use App\Models\TourImage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;

class TourImageController extends Controller
{
    /**
     * Upload tour image
     */
    public function upload(Request $request, Tour $tour): JsonResponse
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,jpg,png,webp|max:5120', // 5MB max
            'alt_text' => 'nullable|string|max:255',
            'is_primary' => 'nullable|boolean',
            'sort_order' => 'nullable|integer',
        ]);

        $file = $request->file('image');
        $filename = Str::uuid() . '.' . $file->getClientOriginalExtension();
        $path = 'tours/' . $tour->id . '/' . $filename;

        // Store original image
        Storage::disk('public')->put($path, file_get_contents($file));

        // Get image dimensions
        $manager = new ImageManager(new Driver());
        $image = $manager->read($file);
        $width = $image->width();
        $height = $image->height();

        // If this is marked as primary, unset other primary images
        if ($request->boolean('is_primary')) {
            $tour->images()->update(['is_primary' => false]);
        }

        // Create tour image record
        $tourImage = $tour->images()->create([
            'image_path' => $path,
            'image_url' => Storage::disk('public')->url($path),
            'file_size' => $file->getSize(),
            'mime_type' => $file->getMimeType(),
            'width' => $width,
            'height' => $height,
            'alt_text' => $request->input('alt_text'),
            'sort_order' => $request->input('sort_order', 0),
            'is_primary' => $request->boolean('is_primary'),
        ]);

        return response()->json([
            'message' => 'Image uploaded successfully',
            'data' => $tourImage,
        ], 201);
    }

    /**
     * Update tour image
     */
    public function update(Request $request, Tour $tour, TourImage $image): JsonResponse
    {
        if ($image->tour_id !== $tour->id) {
            return response()->json(['message' => 'Image does not belong to this tour'], 404);
        }

        $request->validate([
            'alt_text' => 'nullable|string|max:255',
            'is_primary' => 'nullable|boolean',
            'sort_order' => 'nullable|integer',
        ]);

        // If this is marked as primary, unset other primary images
        if ($request->boolean('is_primary') && !$image->is_primary) {
            $tour->images()->where('id', '!=', $image->id)->update(['is_primary' => false]);
        }

        $image->update($request->only(['alt_text', 'is_primary', 'sort_order']));

        return response()->json([
            'message' => 'Image updated successfully',
            'data' => $image->fresh(),
        ]);
    }

    /**
     * Delete tour image
     */
    public function destroy(Tour $tour, TourImage $image): JsonResponse
    {
        if ($image->tour_id !== $tour->id) {
            return response()->json(['message' => 'Image does not belong to this tour'], 404);
        }

        $image->delete();

        return response()->json([
            'message' => 'Image deleted successfully',
        ]);
    }

    /**
     * Get all images for a tour
     */
    public function index(Tour $tour): JsonResponse
    {
        $images = $tour->images()->orderBy('sort_order')->get();

        return response()->json([
            'data' => $images,
        ]);
    }

    /**
     * Set image as primary
     */
    public function setPrimary(Tour $tour, TourImage $image): JsonResponse
    {
        if ($image->tour_id !== $tour->id) {
            return response()->json(['message' => 'Image does not belong to this tour'], 404);
        }

        // Unset all primary images for this tour
        $tour->images()->update(['is_primary' => false]);

        // Set this image as primary
        $image->update(['is_primary' => true]);

        return response()->json([
            'message' => 'Image set as primary successfully',
            'data' => $image->fresh(),
        ]);
    }
}
