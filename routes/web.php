<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home');
});

// Contact form
Route::post('/contact', [App\Http\Controllers\ContactController::class, 'store'])->name('contact.store');

// Hotel booking request
Route::post('/hotel-booking', [App\Http\Controllers\HotelBookingController::class, 'store'])->name('hotel-booking.store');

// Quotation request
Route::post('/quotation', [App\Http\Controllers\QuotationController::class, 'store'])->name('quotation.store');

Route::get('/dashboard', [App\Http\Controllers\DashboardController::class, 'index'])
    ->middleware(['auth'])
    ->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth', 'super_admin'])->group(function () {
    Route::get('/admins', [App\Http\Controllers\AdminUserController::class, 'index'])->name('admins.index');
    Route::post('/admins', [App\Http\Controllers\AdminUserController::class, 'store'])->name('admins.store');
    Route::delete('/admins/{user}', [App\Http\Controllers\AdminUserController::class, 'destroy'])->name('admins.destroy');
});

require __DIR__.'/auth.php';
