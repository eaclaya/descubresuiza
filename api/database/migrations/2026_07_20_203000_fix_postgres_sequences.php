<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        if (DB::getDriverName() !== 'pgsql') {
            return;
        }

        DB::statement("
            DO $$
            DECLARE
                r RECORD;
                max_id INT;
            BEGIN
                FOR r IN 
                    SELECT table_name, table_name || '_id_seq' AS sequence_name 
                    FROM information_schema.tables 
                    WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
                LOOP
                    IF EXISTS (
                        SELECT 1 FROM information_schema.sequences WHERE sequence_name = r.sequence_name
                    ) THEN
                        EXECUTE format('SELECT COALESCE(MAX(id), 0) FROM %I', r.table_name) INTO max_id;
                        IF max_id > 0 THEN
                            EXECUTE format('SELECT setval(%L, %s)', r.sequence_name, max_id);
                        END IF;
                    END IF;
                END LOOP;
            END $$;
        ");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // No action required on rollback
    }
};
