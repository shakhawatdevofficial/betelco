<?php

namespace Database\Seeders;

use App\Models\SocialLink;
use Illuminate\Database\Seeder;

class SocialLinkSeeder extends Seeder
{
    public function run(): void
    {
        $links = [
            ['name' => 'Facebook', 'icon' => 'fa-brands fa-facebook-f', 'url' => 'https://www.facebook.com/betelco.bd/', 'sort_order' => 1],
            ['name' => 'Instagram', 'icon' => 'fa-brands fa-instagram', 'url' => 'http://instagram.com/betelco/', 'sort_order' => 2],
            ['name' => 'YouTube', 'icon' => 'fa-brands fa-youtube', 'url' => 'https://www.youtube.com/channel/UCViswmUaxIeCxh3iqjYE9WQ', 'sort_order' => 3],
            ['name' => 'LinkedIn', 'icon' => 'fa-brands fa-linkedin-in', 'url' => 'https://www.linkedin.com/company/betelco', 'sort_order' => 4],
            ['name' => 'WhatsApp', 'icon' => 'fa-brands fa-whatsapp', 'url' => 'https://api.whatsapp.com/send/?phone=8801742443344&text&app_absent=0', 'sort_order' => 5],
        ];

        foreach ($links as $link) {
            SocialLink::updateOrCreate(['name' => $link['name']], $link);
        }
    }
}
