<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Redis;

Route::get('/', function () {
    return response()->json([
        'name' => 'Descubre Suiza API',
        'version' => '1.0.0',
    ]);
});

/*
|--------------------------------------------------------------------------
| Health Check Endpoint
|--------------------------------------------------------------------------
| Used by deployment workflow to verify the API is healthy after deploy.
| Returns 200 if all services are operational, 503 otherwise.
*/
Route::get('/health', function () {
    $checks = [
        'status' => 'healthy',
        'timestamp' => now()->toISOString(),
        'services' => [],
    ];

    // Check database connection
    try {
        DB::connection()->getPdo();
        $checks['services']['database'] = 'ok';
    } catch (\Exception $e) {
        $checks['services']['database'] = 'error';
        $checks['status'] = 'unhealthy';
    }

    // Check cache connection
    try {
        Cache::store()->get('health-check');
        $checks['services']['cache'] = 'ok';
    } catch (\Exception $e) {
        $checks['services']['cache'] = 'error';
        $checks['status'] = 'unhealthy';
    }

    // Check Redis if configured
    if (config('database.redis.default.host')) {
        try {
            Redis::ping();
            $checks['services']['redis'] = 'ok';
        } catch (\Exception $e) {
            $checks['services']['redis'] = 'error';
            // Redis failure is warning, not critical
        }
    }

    $statusCode = $checks['status'] === 'healthy' ? 200 : 503;

    return response()->json($checks, $statusCode);
});
