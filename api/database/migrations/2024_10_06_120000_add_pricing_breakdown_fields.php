<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tour_pricing', function (Blueprint $table) {
            $table->decimal('adult_price', 10, 2)->nullable()->after('discount_price');
            $table->decimal('child_price', 10, 2)->nullable()->after('adult_price');
        });

        Schema::table('order_items', function (Blueprint $table) {
            $table->string('plan_type', 50)->nullable()->after('tour_id');
            $table->integer('adults')->default(1)->after('participants');
            $table->integer('children')->default(0)->after('adults');
            $table->decimal('adult_unit_price', 10, 2)->nullable()->after('children');
            $table->decimal('child_unit_price', 10, 2)->nullable()->after('adult_unit_price');
            $table->jsonb('pricing_breakdown')->nullable()->after('child_unit_price');
        });
    }

    public function down(): void
    {
        Schema::table('order_items', function (Blueprint $table) {
            $table->dropColumn([
                'plan_type',
                'adults',
                'children',
                'adult_unit_price',
                'child_unit_price',
                'pricing_breakdown',
            ]);
        });

        Schema::table('tour_pricing', function (Blueprint $table) {
            $table->dropColumn([
                'adult_price',
                'child_price',
            ]);
        });
    }
};
