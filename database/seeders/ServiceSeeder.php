<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            ['name' => 'INSTALLATION & COMMISSIONING', 'icon' => 'Wrench', 'short_description' => 'Complete on-site installation, testing, and commissioning of transformers and substations.', 'sort_order' => 1],
            ['name' => 'SERVICE & MAINTENANCE', 'icon' => 'Settings', 'short_description' => '24/7 preventive and corrective maintenance for transformers, switchgear, and generators.', 'sort_order' => 2],
            ['name' => 'ELB & LOAD SANCTIONING', 'icon' => 'ClipboardCheck', 'short_description' => 'End-to-end Electrical Licensing Board (ELB) approval and utility load sanctioning support.', 'sort_order' => 3],
            ['name' => 'EPC', 'icon' => 'Building2', 'short_description' => 'Turnkey Engineering, Procurement, and Construction (EPC) for industrial power projects.', 'sort_order' => 4],
            ['name' => 'POWDER COATING', 'icon' => 'ShieldCheck', 'short_description' => 'High-durability electrostatic powder coating for panels, tanks, and electrical enclosures.', 'sort_order' => 5],
            ['name' => 'CORE SLITTING', 'icon' => 'Zap', 'short_description' => 'Precision CRGO silicon steel core slitting for low-loss transformer manufacturing.', 'sort_order' => 6],
            ['name' => 'CUT-TO-LENGTH LAMINATIONS', 'icon' => 'Layers', 'short_description' => 'Automated cut-to-length transformer core laminations with minimal burr and high accuracy.', 'sort_order' => 7],
            ['name' => 'CORE ANNEALING', 'icon' => 'Flame', 'short_description' => 'Controlled-atmosphere core annealing to restore magnetic properties and reduce core loss.', 'sort_order' => 8],
            ['name' => 'TANK + RADIATOR MANUFACTURING', 'icon' => 'Factory', 'short_description' => 'Custom transformer tank and corrugated radiator fabrication with pressure & leak testing.', 'sort_order' => 9],
        ];

        foreach ($services as $item) {
            Service::updateOrCreate(
                ['slug' => Str::slug($item['name'])],
                [
                    'name' => $item['name'],
                    'icon' => $item['icon'],
                    'short_description' => $item['short_description'],
                    'description' => '<h2>' . $item['name'] . '</h2><p>' . $item['short_description'] . '</p><p>Contact our engineering team for detailed specifications, project timelines, and customized service contracts.</p>',
                    'sort_order' => $item['sort_order'],
                    'is_active' => true,
                ]
            );
        }
    }
}
