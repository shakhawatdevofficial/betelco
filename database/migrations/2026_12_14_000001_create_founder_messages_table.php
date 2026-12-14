<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('founder_messages', function (Blueprint $table) {
            $table->id();
            $table->string('title_highlight')->default("Founder's");
            $table->string('title')->default('Message');
            $table->text('message');
            $table->string('image');
            $table->string('video_url')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('founder_messages');
    }
};
