<?php

namespace Database\Seeders;

use App\Models\TrustBadge;
use Illuminate\Database\Seeder;

class TrustBadgeSeeder extends Seeder
{
    public function run(): void
    {
        $badges = [
            ['title' => 'ISO/BSTI', 'subtitle' => 'Certified', 'icon' => 'ShieldCheck', 'sort_order' => 1, 'is_active' => true],
            ['title' => 'High', 'subtitle' => 'Efficiency', 'icon' => 'Zap', 'sort_order' => 2, 'is_active' => true],
            ['title' => 'Custom', 'subtitle' => 'Engineering', 'icon' => 'Settings', 'sort_order' => 3, 'is_active' => true],
            ['title' => 'After-Sales', 'subtitle' => 'Support', 'icon' => 'Headphones', 'sort_order' => 4, 'is_active' => true],
            ['title' => 'Sustainable', 'subtitle' => '& Reliable', 'icon' => 'Leaf', 'sort_order' => 5, 'is_active' => true],
        ];

        foreach ($badges as $badge) {
            TrustBadge::create($badge);
        }
    }
}
