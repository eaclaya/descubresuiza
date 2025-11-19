<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('admin_quotes', function (Blueprint $table) {
            $table->id();
            $table->string('customer_name');
            $table->string('customer_email');
            $table->string('customer_phone', 50)->nullable();
            $table->text('tour_interests')->nullable();
            $table->integer('participants')->nullable();
            $table->jsonb('preferred_dates')->default('[]');
            $table->string('budget_range', 100)->nullable();
            $table->text('special_requests')->nullable();
            $table->string('status', 50)->default('pending');
            $table->decimal('quoted_price', 10, 2)->nullable();
            $table->text('quoted_details')->nullable();
            $table->text('notes')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->timestamps();

            $table->index('status');
            $table->index('customer_email');
            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('admin_quotes');
    }
};
