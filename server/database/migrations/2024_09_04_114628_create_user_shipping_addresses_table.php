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
        Schema::create('user_shipping_addresses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->string('title', 100)->nullable();
            $table->string('shipping_name', 100)->nullable();
            $table->string('shipping_phone', 15)->nullable();
            $table->string('shipping_email', 100)->nullable();
            $table->string('shipping_address')->nullable();
            $table->unsignedInteger('shipping_province_id')->nullable();
            $table->unsignedInteger('shipping_city_id')->nullable();
            $table->unsignedInteger('shipping_subdistrict_id')->nullable();
            $table->string('shipping_province_name')->nullable();
            $table->string('shipping_city_name')->nullable();
            $table->string('shipping_subdistrict_name')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_shipping_addresses');
    }
};
