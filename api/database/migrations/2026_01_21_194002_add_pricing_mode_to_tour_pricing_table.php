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
        Schema::table('tour_pricing', function (Blueprint $table) {
            // Add pricing mode: 'per_person' (default) or 'manual'
            $table->enum('pricing_mode', ['per_person', 'manual'])
                ->default('per_person')
                ->after('plan_type');

            // JSON field for manual pricing by group size (1-8 people)
            // Format: {"1": 150.00, "2": 280.00, "3": 400.00, ...}
            $table->json('manual_prices')->nullable()->after('child_price');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('tour_pricing', function (Blueprint $table) {
            $table->dropColumn(['pricing_mode', 'manual_prices']);
        });
    }
};
