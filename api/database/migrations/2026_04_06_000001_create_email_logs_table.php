<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('email_logs', function (Blueprint $table) {
            $table->id();
            $table->string('mailable_class');
            $table->string('recipient_email');
            $table->string('recipient_name')->nullable();
            $table->string('subject');
            $table->string('locale', 10)->default('es');
            $table->string('status', 20)->default('queued'); // queued, sent, failed
            $table->string('related_type')->nullable(); // Order, Booking, User
            $table->unsignedBigInteger('related_id')->nullable();
            $table->string('related_reference')->nullable(); // ORD-2026-00020, BK-2026-00001
            $table->text('error_message')->nullable();
            $table->timestamp('sent_at')->nullable();
            $table->timestamps();

            $table->index('recipient_email');
            $table->index('status');
            $table->index('mailable_class');
            $table->index(['related_type', 'related_id']);
            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('email_logs');
    }
};
