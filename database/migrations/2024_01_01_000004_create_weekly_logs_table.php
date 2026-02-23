<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('weekly_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('startup_id')->constrained()->onDelete('cascade');
            $table->integer('week');
            $table->decimal('cash', 15, 2);
            $table->decimal('burn_rate', 10, 2);
            $table->decimal('growth_rate', 5, 2);
            $table->decimal('market_share', 5, 2);
            $table->integer('investor_trust');
            $table->integer('team_morale');
            $table->integer('product_quality');
            $table->decimal('revenue', 15, 2);
            $table->string('decision_made')->nullable();
            $table->json('decision_details')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('weekly_logs');
    }
};
