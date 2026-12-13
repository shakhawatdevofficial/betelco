<?php

namespace Database\Seeders;

use App\Models\AboutSection;
use Illuminate\Database\Seeder;

class AboutSectionSeeder extends Seeder
{
    public function run(): void
    {
        AboutSection::updateOrCreate(
            ['id' => 1],
            [
                'eyebrow' => 'ABOUT BETELCO',
                'title' => 'A Leading Transformer Manufacturer in Bangladesh',
                'description' => 'Betelco is a trusted name in transformer manufacturing, providing reliable, efficient and innovative power solutions for utilities, industries and commercial projects across Bangladesh and beyond.',
                'main_image' => '/images/banner/Industrial Transformer Manufacturing Hall.png',
                'secondary_image' => '/images/banner/Industrial Transformer at Betelco Factory.png',
                'badge_value' => '20+',
                'badge_label' => 'Years of Excellence',
                'button_text' => 'Learn More',
                'button_url' => '/about',
                'stats' => [
                    ['value' => '500+', 'label' => 'Transformers', 'sublabel' => 'Manufactured', 'icon' => 'Factory'],
                    ['value' => '200+', 'label' => 'Projects', 'sublabel' => 'Completed', 'icon' => 'Users'],
                    ['value' => '100+', 'label' => 'Satisfied', 'sublabel' => 'Clients', 'icon' => 'Handshake'],
                    ['value' => '20+', 'label' => 'Years of', 'sublabel' => 'Experience', 'icon' => 'Award'],
                ],
            ]
        );
    }
}
