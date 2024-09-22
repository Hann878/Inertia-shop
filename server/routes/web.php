<?php

use App\Http\Controllers\Admin\CategoryCrudController;
use App\Http\Controllers\Admin\MediaCrudController;
use App\Http\Controllers\Admin\OrderCrudController;
use App\Http\Controllers\Admin\ProductCrudController;
use App\Http\Controllers\Admin\RoleCrudController;
use App\Http\Controllers\Admin\UserAddressCrudController;
use App\Http\Controllers\Admin\UserCrudController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::redirect('/', '/dashboard');

Route::prefix('dashboard')->as('dashboard.')->middleware('auth')->group(function () {
    Route::get('/', function () {
        return Inertia::render('Dashboard');
    })->middleware(['auth', 'verified'])->name('index');

    Route::put('/users/{id}/detail', [UserCrudController::class, 'updateDetail'])->name('users.detail.update');
    Route::resource('users', UserCrudController::class)->names('users');
    Route::resource('roles', RoleCrudController::class)->names('roles');
    Route::resource('media', MediaCrudController::class)->names('media');
    Route::resource('categories', CategoryCrudController::class)->names('categories');
    Route::resource('user-addresses', UserAddressCrudController::class)->names('user-addresses');
    Route::resource('products', ProductCrudController::class)->names('products');
    Route::post('orders/expiration/{invoiceId}', [OrderCrudController::class, 'checkExpiredPayment'])->name('orders.expiration');
    Route::resource('orders', OrderCrudController::class)->names('orders');
});



require __DIR__ . '/auth.php';
