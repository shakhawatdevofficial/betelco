<?php

namespace Database\Seeders;

use App\Models\ContactSetting;
use Illuminate\Database\Seeder;

class ContactSettingSeeder extends Seeder
{
    public function run(): void
    {
        ContactSetting::updateOrCreate(
            ['id' => 1],
            [
                'office_title' => 'Head Office',
                'address' => "Mahtab Center (11th Flr)\n177 Shaheed Sayed Nazrul Islam Sarani\nBijoynagar, Dhaka 1000, Bangladesh",
                'office_hours' => 'Office Hours: 10AM – 6PM Sat-Thu',
                'email' => 'info@betelcobd.com',
                'phone' => '+88 01742443344',
                'whatsapp_url' => 'https://api.whatsapp.com/send/?phone=8801742443344&text&app_absent=0',
                'facebook_url' => 'https://www.facebook.com/betelco.bd/',
                'instagram_url' => 'http://instagram.com/betelco/',
                'youtube_url' => 'https://www.youtube.com/channel/UCViswmUaxIeCxh3iqjYE9WQ',
                'linkedin_url' => 'https://www.linkedin.com/company/betelco',
            ]
        );
    }
}
