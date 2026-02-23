<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\GameController;
use App\Http\Controllers\LeaderboardController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/
Route::get('/', function () {
    if (auth()->check()) {
        return redirect()->route('game.dashboard');
    }
    return redirect()->route('login');
});

Route::middleware('guest')->group(function () {
    Route::get('/login',    [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login',   [AuthController::class, 'login']);
    Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
    Route::post('/register',[AuthController::class, 'register']);
});

/*
|--------------------------------------------------------------------------
| Authenticated Routes
|--------------------------------------------------------------------------
*/
Route::middleware('auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

    // Game routes
    Route::get('/game/setup',      [GameController::class, 'setup'])->name('game.setup');
    Route::post('/game/create',    [GameController::class, 'createStartup'])->name('game.create');
    Route::get('/game/dashboard',  [GameController::class, 'dashboard'])->name('game.dashboard');
    Route::get('/game/report',     [GameController::class, 'report'])->name('game.report');
    Route::post('/game/decision',  [GameController::class, 'processDecision'])->name('game.decision');
    Route::post('/game/new',       [GameController::class, 'newGame'])->name('game.new');

    // Leaderboard
    Route::get('/leaderboard', [LeaderboardController::class, 'index'])->name('leaderboard');
});
