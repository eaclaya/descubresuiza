<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'name' => 'Descubre Suiza API',
        'version' => '1.0.0',
        'status' => 'active',
        'documentation' => '/api/documentation',
    ]);
});
