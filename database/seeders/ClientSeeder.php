<?php

namespace Database\Seeders;

use App\Models\Client;
use Illuminate\Database\Seeder;

class ClientSeeder extends Seeder
{
    public function run(): void
    {
        $clients = [
            ['name' => 'Siemens', 'image' => '/images/clients/01_siemens.png', 'sort_order' => 1, 'is_active' => true],
            ['name' => 'DPDC', 'image' => '/images/clients/02_dpdc.png', 'sort_order' => 2, 'is_active' => true],
            ['name' => 'BPDB', 'image' => '/images/clients/03_bpdb.jpg', 'sort_order' => 3, 'is_active' => true],
            ['name' => 'TK Group', 'image' => '/images/clients/04_tk_group.png', 'sort_order' => 4, 'is_active' => true],
            ['name' => 'Deshbandhu Group', 'image' => '/images/clients/05_deshbandhu_group.png', 'sort_order' => 5, 'is_active' => true],
            ['name' => 'Concord', 'image' => '/images/clients/06_concord.png', 'sort_order' => 6, 'is_active' => true],
            ['name' => 'Anwar Group', 'image' => '/images/clients/07_anwar_group.png', 'sort_order' => 7, 'is_active' => true],
            ['name' => 'Rahimafrooz', 'image' => '/images/clients/08_rahimafrooz.gif', 'sort_order' => 8, 'is_active' => true],
            ['name' => 'BRAC', 'image' => '/images/clients/09_brac.svg', 'sort_order' => 9, 'is_active' => true],
            ['name' => 'Grameenphone', 'image' => '/images/clients/10_grameenphone.svg', 'sort_order' => 10, 'is_active' => true],
            ['name' => 'VF', 'image' => '/images/clients/11_vf.png', 'sort_order' => 11, 'is_active' => true],
            ['name' => 'Palmal Group', 'image' => '/images/clients/12_palmal_group.png', 'sort_order' => 12, 'is_active' => true],
            ['name' => 'Asiatic Group', 'image' => '/images/clients/13_asiatic_group.png', 'sort_order' => 13, 'is_active' => true],
            ['name' => 'Dekko Group', 'image' => '/images/clients/14_dekko_group.svg', 'sort_order' => 14, 'is_active' => true],
            ['name' => 'Reza Group', 'image' => '/images/clients/15_reza_group.png', 'sort_order' => 15, 'is_active' => true],
            ['name' => 'Windy Group', 'image' => '/images/clients/16_windy_group.png', 'sort_order' => 16, 'is_active' => true],
            ['name' => 'Transcom Group', 'image' => '/images/clients/17_transcom_group.png', 'sort_order' => 17, 'is_active' => true],
            ['name' => 'Southern', 'image' => '/images/clients/18_southern.png', 'sort_order' => 18, 'is_active' => true],
            ['name' => 'Meghna Group', 'image' => '/images/clients/19_meghna_group.svg', 'sort_order' => 19, 'is_active' => true],
            ['name' => 'Bata', 'image' => '/images/clients/20_bata.png', 'sort_order' => 20, 'is_active' => true],
            ['name' => 'Chevron', 'image' => '/images/clients/21_chevron.svg', 'sort_order' => 21, 'is_active' => true],
            ['name' => 'Square', 'image' => '/images/clients/22_square.png', 'sort_order' => 22, 'is_active' => true],
            ['name' => 'Monno', 'image' => '/images/clients/24_monno.png', 'sort_order' => 23, 'is_active' => true],
            ['name' => 'Labaid Pharma', 'image' => '/images/clients/25_labaid_pharma.svg', 'sort_order' => 24, 'is_active' => true],
            ['name' => 'Bay Footwear', 'image' => '/images/clients/26_bay_footwear.jpg', 'sort_order' => 25, 'is_active' => true],
            ['name' => 'Bay Group', 'image' => '/images/clients/26_bay_group.png', 'sort_order' => 26, 'is_active' => true],
            ['name' => 'Supersign Cables', 'image' => '/images/clients/27_supersign_cables.png', 'sort_order' => 27, 'is_active' => true],
        ];

        foreach ($clients as $client) {
            Client::updateOrCreate(['name' => $client['name']], $client);
        }
    }
}
