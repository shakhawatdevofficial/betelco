<?php

namespace Database\Seeders;

use App\Models\FounderMessage;
use Illuminate\Database\Seeder;

class FounderMessageSeeder extends Seeder
{
    public function run(): void
    {
        FounderMessage::updateOrCreate(
            ['id' => 1],
            [
                'title_highlight' => "Founder's",
                'title' => 'Message',
                'message' => "Our goal is to exceed our customers' expectations. We are focused on continuous improvement in products and services. We aspire to be a leading export-oriented company in terms of the products we manufacture. We will continue to be a leader in the power sector of the country. We provide a safe environment for our employees and reward them with exceptional opportunities for professional growth. We give back to the community we are a part of.",
                'image' => '/images/banner/Industrial Transformer Manufacturing Hall.png',
                'video_url' => '',
            ]
        );
    }
}
