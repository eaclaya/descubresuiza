<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $now = now();

        $tours = DB::table('tours')->get();
        foreach ($tours as $tour) {
            DB::table('tour_translations')->updateOrInsert(
                ['tour_id' => $tour->id, 'locale' => 'es'],
                [
                    'slug' => $tour->slug,
                    'title' => $tour->title,
                    'short_description' => $tour->short_description,
                    'description' => $tour->description,
                    'features' => $this->normalizeJson($tour->features),
                    'activities' => $this->normalizeJson($tour->activities),
                    'faq' => $this->normalizeJson($tour->faq),
                    'stops' => $this->normalizeJson($tour->stops),
                    'included_services' => $this->normalizeJson($tour->included_services),
                    'not_included_services' => $this->normalizeJson($tour->not_included_services),
                    'meta_title' => $tour->meta_title,
                    'meta_description' => $tour->meta_description,
                    'seo_keywords' => $this->normalizeJson($tour->seo_keywords),
                    'created_at' => $now,
                    'updated_at' => $now,
                ]
            );
        }

        $pricing = DB::table('tour_pricing')->get();
        foreach ($pricing as $plan) {
            DB::table('tour_pricing_translations')->updateOrInsert(
                ['tour_pricing_id' => $plan->id, 'locale' => 'es'],
                [
                    'title' => null,
                    'description' => $plan->description,
                    'features' => $this->normalizeJson($plan->features),
                    'created_at' => $now,
                    'updated_at' => $now,
                ]
            );
        }

        $itineraries = DB::table('tour_itineraries')->get();
        foreach ($itineraries as $itinerary) {
            DB::table('tour_itinerary_translations')->updateOrInsert(
                ['tour_itinerary_id' => $itinerary->id, 'locale' => 'es'],
                [
                    'title' => $itinerary->title,
                    'description' => $itinerary->description,
                    'activities' => $this->normalizeJson($itinerary->activities),
                    'created_at' => $now,
                    'updated_at' => $now,
                ]
            );
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        DB::table('tour_itinerary_translations')->where('locale', 'es')->delete();
        DB::table('tour_pricing_translations')->where('locale', 'es')->delete();
        DB::table('tour_translations')->where('locale', 'es')->delete();
    }

    /**
     * Ensure values are stored as arrays/objects for jsonb columns.
     */
    private function normalizeJson($value)
    {
        if (is_null($value)) {
            return null;
        }

        if (is_string($value)) {
            $decoded = json_decode($value, true);
            if (json_last_error() === JSON_ERROR_NONE) {
                return json_encode($decoded);
            }

            return $value;
        }

        if (is_array($value) || is_object($value)) {
            return json_encode($value);
        }

        return $value;
    }
};
