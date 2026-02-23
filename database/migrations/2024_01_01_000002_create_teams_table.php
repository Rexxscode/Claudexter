<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('teams', function (Blueprint $table) {
            $table->id();
            $table->foreignId('startup_id')->constrained()->onDelete('cascade');
            $table->enum('type', ['engineer', 'designer', 'marketing', 'sales', 'hr']);
            $table->string('name');
            $table->integer('count')->default(1);
            $table->decimal('salary_per_person', 10, 2)->default(5000);
            $table->integer('skill_level')->default(50); // 0-100
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('teams');
    }
};
