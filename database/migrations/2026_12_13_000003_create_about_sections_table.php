<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('about_sections', function (Blueprint $table) {
            $table->id();
            $table->string('eyebrow')->default('ABOUT BETELCO');
            $table->string('title');
            $table->text('description');
            $table->string('main_image');
            $table->string('secondary_image');
            $table->string('badge_value')->default('20+');
            $table->string('badge_label')->default('Years of Excellence');
            $table->string('button_text')->default('Learn More');
            $table->string('button_url')->default('/about');
            $table->json('stats')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('about_sections');
    }
};
