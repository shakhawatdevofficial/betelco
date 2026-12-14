<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

class SiteSettingSeeder extends Seeder
{
    public function run(): void
    {
        SiteSetting::updateOrCreate(
            ['id' => 1],
            [
                'site_title' => 'Betelco - Electrical Power Products & Services',
                'logo' => '/images/logo.png',
                'favicon' => '/images/favicon.png',
                'meta_title' => 'Betelco | Transformer & Switchgear Manufacturer in Bangladesh',
                'meta_description' => 'Bengal Telecommunication & Electric Corp. (Pvt.) Ltd. — leading manufacturer of transformers, switchgear, substations, generators, and solar solutions in Bangladesh.',
                'meta_keywords' => 'Betelco, Transformer Manufacturer Bangladesh, Switchgear, Substation, Busduct, Generators, Solar',
                'custom_css' => '',
                'custom_script' => '',
            ]
        );
    }
}
