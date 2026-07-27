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
        // Re-create tour_pricing
        Schema::create('tour_pricing', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tour_id')->constrained('tours')->onDelete('cascade');
            $table->string('plan_type');
            $table->string('pricing_mode')->default('per_person');
            $table->decimal('regular_price', 10, 2);
            $table->decimal('discount_price', 10, 2)->nullable();
            $table->decimal('adult_price', 10, 2)->nullable();
            $table->decimal('child_price', 10, 2)->nullable();
            $table->jsonb('manual_prices')->nullable();
            $table->jsonb('features')->nullable();
            $table->text('description')->nullable();
            $table->boolean('allow_direct_payment')->default(false);
            $table->boolean('is_active')->default(true);
            $table->integer('sort_order')->default(0);
            $table->timestamps();

            $table->unique(['tour_id', 'plan_type']);
        });

        // Re-create tour_pricing_translations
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

        // Re-create payments
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained()->onDelete('restrict');
            $table->string('stripe_payment_intent_id')->unique()->nullable();
            $table->string('stripe_charge_id')->nullable();
            $table->decimal('amount', 10, 2);
            $table->string('currency', 3)->default('CHF');
            $table->string('status', 50)->default('pending');
            $table->string('payment_method', 50)->nullable();
            $table->jsonb('payment_method_details')->default('{}');
            $table->jsonb('stripe_metadata')->default('{}');
            $table->decimal('refunded_amount', 10, 2)->default(0);
            $table->string('failure_code', 100)->nullable();
            $table->text('failure_message')->nullable();
            $table->timestamps();

            $table->index('order_id');
            $table->index('stripe_payment_intent_id');
            $table->index('status');
        });

        // Re-add columns to orders
        Schema::table('orders', function (Blueprint $table) {
            $table->decimal('subtotal', 10, 2)->default(0);
            $table->decimal('tax', 10, 2)->default(0);
            $table->decimal('total', 10, 2)->default(0);
            $table->string('payment_status')->default('pending');
            $table->string('payment_method')->nullable();
            $table->text('stripe_payment_link')->nullable();
            $table->string('stripe_payment_intent_id')->nullable();
            $table->timestamp('payment_link_sent_at')->nullable();
            $table->timestamp('paid_at')->nullable();
        });

        // Re-add columns to order_items
        Schema::table('order_items', function (Blueprint $table) {
            $table->decimal('unit_price', 10, 2)->default(0);
            $table->decimal('subtotal', 10, 2)->default(0);
            $table->decimal('adult_unit_price', 10, 2)->nullable();
            $table->decimal('child_unit_price', 10, 2)->nullable();
            $table->jsonb('pricing_breakdown')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('order_items', function (Blueprint $table) {
            $table->dropColumn([
                'unit_price',
                'subtotal',
                'adult_unit_price',
                'child_unit_price',
                'pricing_breakdown',
            ]);
        });

        Schema::table('orders', function (Blueprint $table) {
            $table->dropColumn([
                'subtotal',
                'tax',
                'total',
                'payment_status',
                'payment_method',
                'stripe_payment_link',
                'stripe_payment_intent_id',
                'payment_link_sent_at',
                'paid_at',
            ]);
        });

        Schema::dropIfExists('payments');
        Schema::dropIfExists('tour_pricing_translations');
        Schema::dropIfExists('tour_pricing');
    }
};
