<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::dropIfExists('tour_pricing_translations');
        Schema::dropIfExists('tour_pricing');
        Schema::dropIfExists('payments');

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

        Schema::table('order_items', function (Blueprint $table) {
            $table->dropColumn([
                'unit_price',
                'subtotal',
                'adult_unit_price',
                'child_unit_price',
                'pricing_breakdown',
            ]);
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->decimal('subtotal', 10, 2)->default(0);
            $table->decimal('tax', 10, 2)->default(0);
            $table->decimal('total', 10, 2)->default(0);
            $table->string('payment_status')->default('pending');
            $table->string('payment_method')->nullable();
            $table->string('stripe_payment_link')->nullable();
            $table->string('stripe_payment_intent_id')->nullable();
            $table->timestamp('payment_link_sent_at')->nullable();
            $table->timestamp('paid_at')->nullable();
        });

        Schema::table('order_items', function (Blueprint $table) {
            $table->decimal('unit_price', 10, 2)->default(0);
            $table->decimal('subtotal', 10, 2)->default(0);
            $table->decimal('adult_unit_price', 10, 2)->nullable();
            $table->decimal('child_unit_price', 10, 2)->nullable();
            $table->jsonb('pricing_breakdown')->nullable();
        });
    }
};
