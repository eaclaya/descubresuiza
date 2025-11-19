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
        Schema::table('tour_images', function (Blueprint $table) {
            // Rename existing column
            $table->renameColumn('url', 'image_url');

            // Add new columns
            $table->string('image_path')->after('tour_id')->nullable();
            $table->integer('file_size')->after('image_url')->nullable();
            $table->string('mime_type', 100)->after('file_size')->nullable();
            $table->integer('width')->after('mime_type')->nullable();
            $table->integer('height')->after('width')->nullable();
            $table->renameColumn('display_order', 'sort_order');

            // Add index
            $table->index('sort_order');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('tour_images', function (Blueprint $table) {
            $table->renameColumn('image_url', 'url');
            $table->dropColumn(['image_path', 'file_size', 'mime_type', 'width', 'height']);
            $table->renameColumn('sort_order', 'display_order');
            $table->dropIndex(['sort_order']);
        });
    }
};
