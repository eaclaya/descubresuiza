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
        Schema::table('tours', function (Blueprint $table) {
            $table->json('activities')->nullable()->after('features');
            $table->json('faq')->nullable()->after('activities');
            $table->json('stops')->nullable()->after('faq');
            $table->json('included_services')->nullable()->after('stops');
            $table->json('not_included_services')->nullable()->after('included_services');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('tours', function (Blueprint $table) {
            $table->dropColumn(['activities', 'faq', 'stops', 'included_services', 'not_included_services']);
        });
    }
};
