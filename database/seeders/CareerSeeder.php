<?php

namespace Database\Seeders;

use App\Models\Career;
use Illuminate\Database\Seeder;

class CareerSeeder extends Seeder
{
    public function run(): void
    {
        Career::updateOrCreate(
            ['title' => 'AGM – To lead Industrial Marketing + Sales Team'],
            [
                'vacancies' => 1,
                'experience' => 'minimum 10 years (Transformer + Substation + BBT + Solar + Generator SALES), must have previous experience in senior sales positions preferably from competitor companies',
                'education' => 'BSc. EEE',
                'email' => 'careers@betelcobd.com',
                'deadline' => 'Open',
                'sort_order' => 1,
                'is_active' => true,
            ]
        );
    }
}
