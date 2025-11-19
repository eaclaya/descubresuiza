<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('order_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained()->onDelete('cascade');
            $table->foreignId('tour_id')->constrained()->onDelete('restrict');
            $table->integer('quantity')->default(1);
            $table->decimal('unit_price', 10, 2);
            $table->decimal('subtotal', 10, 2);
            $table->date('tour_date');
            $table->integer('participants');
            $table->jsonb('participant_details')->default('[]');
            $table->text('special_requests')->nullable();
            $table->timestamps();

            $table->index('order_id');
            $table->index('tour_id');
            $table->index('tour_date');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('order_items');
    }
};
