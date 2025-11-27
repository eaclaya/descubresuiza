<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('tour_pricing', function (Blueprint $table) {
            $table->boolean('allow_direct_payment')
                ->default(false)
                ->after('description');
        });
    }

    public function down(): void
    {
        Schema::table('tour_pricing', function (Blueprint $table) {
            $table->dropColumn('allow_direct_payment');
        });
    }
};
