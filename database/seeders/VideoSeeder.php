<?php

namespace Database\Seeders;

use App\Models\Video;
use Illuminate\Database\Seeder;

class VideoSeeder extends Seeder
{
    public function run(): void
    {
        $videos = [
            [
                'title' => 'TheBetelcoStory',
                'thumbnail' => '/images/hero/slide-1.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'sort_order' => 1,
                'is_active' => true,
            ],
            [
                'title' => '24/7 CUSTOMER SERVICE',
                'thumbnail' => '/images/hero/slide-2.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'sort_order' => 2,
                'is_active' => true,
            ],
            [
                'title' => 'Quality Engineering',
                'thumbnail' => '/images/hero/slide-3.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'sort_order' => 3,
                'is_active' => true,
            ],
            [
                'title' => 'Betelco Events & Expo',
                'thumbnail' => '/images/hero/slide-1.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'sort_order' => 4,
                'is_active' => true,
            ],
        ];

        foreach ($videos as $video) {
            Video::updateOrCreate(['title' => $video['title']], $video);
        }
    }
}
