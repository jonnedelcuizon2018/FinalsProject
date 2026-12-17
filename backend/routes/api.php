<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ServiceRequestController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Stateless Bearer token authentication via Laravel Sanctum.
| All responses are forced to JSON by the ForceJsonResponse middleware.
|
*/

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('/requests', [ServiceRequestController::class, 'index']);
    Route::post('/requests', [ServiceRequestController::class, 'store']);
    Route::get('/requests/{id}', [ServiceRequestController::class, 'show']);
    Route::patch('/requests/{id}', [ServiceRequestController::class, 'update']);
    Route::delete('/requests/{id}', [ServiceRequestController::class, 'destroy']);
});
