<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            AdminSeeder::class,
            SliderSeeder::class,
            TrustBadgeSeeder::class,
            AboutSectionSeeder::class,
            HomeContentSeeder::class,
            ContactSettingSeeder::class,
            ProductCategorySeeder::class,
            NavItemSeeder::class,
            CareerSeeder::class,
            FounderMessageSeeder::class,
            PhotoGallerySeeder::class,
            GalleryCategorySeeder::class,
            PageSeeder::class,
            SiteSettingSeeder::class,
        ]);
    }
}
