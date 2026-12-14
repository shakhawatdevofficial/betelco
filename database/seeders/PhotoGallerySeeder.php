<?php

namespace Database\Seeders;

use App\Models\PhotoGallery;
use Illuminate\Database\Seeder;

class PhotoGallerySeeder extends Seeder
{
    public function run(): void
    {
        $photos = [
            ['title' => 'Ready for Export', 'category' => 'Exports', 'image' => '/images/banner/Industrial Transformer at Betelco Factory.png', 'sort_order' => 1],
            ['title' => 'Manufacturing Hall', 'category' => 'Factory', 'image' => '/images/banner/Industrial Transformer Manufacturing Hall.png', 'sort_order' => 2],
            ['title' => 'Power Substation', 'category' => 'Transformers', 'image' => '/images/banner/Sunset Power Transformer Substation.png', 'sort_order' => 3],
            ['title' => 'Switchgear Assembly', 'category' => 'Switchgear', 'image' => '/images/banner/Industrial Transformer Manufacturing Hall.png', 'sort_order' => 4],
        ];

        foreach ($photos as $photo) {
            PhotoGallery::create($photo);
        }
    }
}
