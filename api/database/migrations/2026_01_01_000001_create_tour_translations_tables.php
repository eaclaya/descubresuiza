<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('tour_translations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tour_id')->constrained('tours')->onDelete('cascade');
            $table->string('locale', 5)->default('es');
            $table->string('slug')->nullable();
            $table->string('title')->nullable();
            $table->string('short_description', 500)->nullable();
            $table->text('description')->nullable();
            $table->jsonb('features')->nullable();
            $table->jsonb('activities')->nullable();
            $table->jsonb('faq')->nullable();
            $table->jsonb('stops')->nullable();
            $table->jsonb('included_services')->nullable();
            $table->jsonb('not_included_services')->nullable();
            $table->string('meta_title')->nullable();
            $table->string('meta_description', 500)->nullable();
            $table->jsonb('seo_keywords')->nullable();
            $table->timestamps();

            $table->unique(['tour_id', 'locale']);
            $table->unique(['locale', 'slug']);
            $table->index('locale');
        });

        Schema::create('tour_pricing_translations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tour_pricing_id')->constrained('tour_pricing')->onDelete('cascade');
            $table->string('locale', 5)->default('es');
            $table->string('title')->nullable();
            $table->text('description')->nullable();
            $table->jsonb('features')->nullable();
            $table->timestamps();

            $table->unique(['tour_pricing_id', 'locale']);
            $table->index('locale');
        });

        Schema::create('tour_itinerary_translations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tour_itinerary_id')->constrained('tour_itineraries')->onDelete('cascade');
            $table->string('locale', 5)->default('es');
            $table->string('title')->nullable();
            $table->text('description')->nullable();
            $table->jsonb('activities')->nullable();
            $table->timestamps();

            $table->unique(['tour_itinerary_id', 'locale']);
            $table->index('locale');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tour_itinerary_translations');
        Schema::dropIfExists('tour_pricing_translations');
        Schema::dropIfExists('tour_translations');
    }
};
