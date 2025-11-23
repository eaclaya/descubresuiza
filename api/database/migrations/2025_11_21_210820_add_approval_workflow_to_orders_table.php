<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            // Approval workflow timestamps
            $table->timestamp('approved_at')->nullable()->after('admin_notes');
            $table->foreignId('approved_by')->nullable()->constrained('users')->onDelete('set null')->after('approved_at');
            $table->timestamp('denied_at')->nullable()->after('approved_by');
            $table->foreignId('denied_by')->nullable()->constrained('users')->onDelete('set null')->after('denied_at');
            $table->text('denial_reason')->nullable()->after('denied_by');

            // Stripe payment integration
            $table->text('stripe_payment_link')->nullable()->after('denial_reason');
            $table->string('stripe_payment_intent_id')->nullable()->after('stripe_payment_link');
            $table->timestamp('payment_link_sent_at')->nullable()->after('stripe_payment_intent_id');
            $table->timestamp('paid_at')->nullable()->after('payment_link_sent_at');

            // Add indexes
            $table->index('approved_at');
            $table->index('denied_at');
            $table->index('stripe_payment_intent_id');
        });

        // Note: status column already exists as VARCHAR(50) with default 'pending'
        // No need to modify it as it already supports our new statuses: pending, approved, denied, cancelled
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropForeign(['approved_by']);
            $table->dropForeign(['denied_by']);
            $table->dropColumn([
                'approved_at',
                'approved_by',
                'denied_at',
                'denied_by',
                'denial_reason',
                'stripe_payment_link',
                'stripe_payment_intent_id',
                'payment_link_sent_at',
                'paid_at',
            ]);
        });
    }
};
