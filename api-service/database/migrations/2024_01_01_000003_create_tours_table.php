<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tours', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description');
            $table->string('short_description', 500)->nullable();
            $table->integer('duration_days')->default(1);
            $table->decimal('duration_hours', 4, 2)->nullable();
            $table->integer('max_participants')->default(10);
            $table->integer('min_participants')->default(1);
            $table->string('difficulty', 50)->default('moderate');
            $table->string('category', 50);
            $table->decimal('base_price', 10, 2);
            $table->string('currency', 3)->default('CHF');
            $table->boolean('is_active')->default(true);
            $table->boolean('is_featured')->default(false);
            $table->text('featured_image_url')->nullable();
            $table->string('meta_title')->nullable();
            $table->string('meta_description', 500)->nullable();
            $table->text('seo_keywords')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index('slug');
            $table->index('category');
            $table->index('is_active');
            $table->index('is_featured');
            $table->index('deleted_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tours');
    }
};
