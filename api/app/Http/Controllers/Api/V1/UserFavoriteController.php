<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserFavoriteResource;
use App\Models\UserFavorite;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class UserFavoriteController extends Controller
{
    /**
     * Get user's favorite tours
     */
    public function index(Request $request)
    {
        $favorites = UserFavorite::where('user_id', $request->user()->id)
            ->with('tour')
            ->orderBy('created_at', 'desc')
            ->get();

        return UserFavoriteResource::collection($favorites);
    }

    /**
     * Check if tour is favorited
     */
    public function check(Request $request, int $tourId)
    {
        $isFavorited = UserFavorite::where('user_id', $request->user()->id)
            ->where('tour_id', $tourId)
            ->exists();

        return response()->json([
            'is_favorited' => $isFavorited
        ]);
    }

    /**
     * Add tour to favorites
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'tour_id' => 'required|exists:tours,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $favorite = UserFavorite::create([
                'user_id' => $request->user()->id,
                'tour_id' => $request->tour_id,
            ]);

            return response()->json([
                'message' => 'Tour added to favorites',
                'data' => new UserFavoriteResource($favorite->load('tour'))
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Tour is already in favorites'
            ], 409);
        }
    }

    /**
     * Remove tour from favorites
     */
    public function destroy(int $tourId)
    {
        $deleted = UserFavorite::where('user_id', Auth::id())
            ->where('tour_id', $tourId)
            ->delete();

        if ($deleted) {
            return response()->json([
                'message' => 'Tour removed from favorites'
            ]);
        }

        return response()->json([
            'message' => 'Favorite not found'
        ], 404);
    }
}
