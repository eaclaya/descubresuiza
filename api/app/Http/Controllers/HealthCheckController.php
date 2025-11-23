<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Redis;
use Illuminate\Support\Facades\Cache;

class HealthCheckController extends Controller
{
    /**
     * Simple health check endpoint for load balancers
     */
    public function simple()
    {
        return response()->json(['status' => 'ok'], 200);
    }

    /**
     * Detailed health check with dependency verification
     */
    public function detailed()
    {
        $health = [
            'status' => 'healthy',
            'timestamp' => now()->toIso8601String(),
            'services' => [],
        ];

        // Check Database
        try {
            DB::connection()->getPdo();
            $health['services']['database'] = [
                'status' => 'up',
                'connection' => config('database.default'),
            ];
        } catch (\Exception $e) {
            $health['status'] = 'unhealthy';
            $health['services']['database'] = [
                'status' => 'down',
                'error' => $e->getMessage(),
            ];
        }

        // Check Redis
        try {
            Redis::ping();
            $health['services']['redis'] = [
                'status' => 'up',
            ];
        } catch (\Exception $e) {
            $health['status'] = 'unhealthy';
            $health['services']['redis'] = [
                'status' => 'down',
                'error' => $e->getMessage(),
            ];
        }

        // Check Cache
        try {
            Cache::put('health_check', 'ok', 10);
            $cached = Cache::get('health_check');

            $health['services']['cache'] = [
                'status' => $cached === 'ok' ? 'up' : 'degraded',
                'driver' => config('cache.default'),
            ];
        } catch (\Exception $e) {
            $health['status'] = 'unhealthy';
            $health['services']['cache'] = [
                'status' => 'down',
                'error' => $e->getMessage(),
            ];
        }

        // Check Queue (optional - can be slow)
        if (request()->has('include_queue')) {
            try {
                $queueSize = Redis::llen('queues:default');
                $health['services']['queue'] = [
                    'status' => 'up',
                    'size' => $queueSize,
                    'driver' => config('queue.default'),
                ];
            } catch (\Exception $e) {
                $health['services']['queue'] = [
                    'status' => 'down',
                    'error' => $e->getMessage(),
                ];
            }
        }

        // Application info
        $health['app'] = [
            'name' => config('app.name'),
            'env' => config('app.env'),
            'debug' => config('app.debug'),
            'version' => config('app.version', '1.0.0'),
        ];

        $statusCode = $health['status'] === 'healthy' ? 200 : 503;

        return response()->json($health, $statusCode);
    }

    /**
     * Readiness probe - checks if app is ready to receive traffic
     */
    public function ready()
    {
        try {
            // Check database is accessible
            DB::connection()->getPdo();

            // Check Redis is accessible
            Redis::ping();

            return response()->json([
                'status' => 'ready',
                'timestamp' => now()->toIso8601String(),
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'status' => 'not ready',
                'error' => $e->getMessage(),
            ], 503);
        }
    }

    /**
     * Liveness probe - checks if app is alive
     */
    public function live()
    {
        return response()->json([
            'status' => 'alive',
            'timestamp' => now()->toIso8601String(),
        ], 200);
    }
}
