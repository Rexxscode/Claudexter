<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('startups', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('name');
            $table->enum('tech_stack', ['laravel', 'nodejs', 'golang', 'python', 'ruby']);
            $table->enum('funding_source', ['bootstrapping', 'angel', 'vc']);
            $table->enum('status', ['active', 'game_over', 'won'])->default('active');
            $table->integer('week')->default(1);
            $table->decimal('cash', 15, 2)->default(50000);
            $table->decimal('burn_rate', 10, 2)->default(0);
            $table->decimal('growth_rate', 5, 2)->default(0);
            $table->decimal('market_share', 5, 2)->default(0);
            $table->integer('investor_trust')->default(50);
            $table->integer('team_morale')->default(70);
            $table->integer('product_quality')->default(30);
            $table->decimal('revenue', 15, 2)->default(0);
            $table->integer('difficulty')->default(1); // 1=easy, 2=medium, 3=hard
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('startups');
    }
};
