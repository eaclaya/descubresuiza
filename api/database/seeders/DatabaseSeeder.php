<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Tour;
use App\Models\TourImage;
use App\Models\TourItinerary;
use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create test users with firstOrCreate to avoid duplicates
        $admin = User::firstOrCreate(
            ['email' => 'admin@descubresuiza.com'],
            [
                'name' => 'Admin User',
                'password' => bcrypt('password'),
                'email_verified_at' => now(),
            ]
        );

        // Only create profile if it doesn't exist
        if (!$admin->profile) {
            $admin->profile()->create([
                'phone' => '+41 123 456 789',
                'language_preference' => 'es',
            ]);
        }

        // Only create admin role if it doesn't exist
        if (!$admin->roles()->where('role', 'admin')->exists()) {
            $admin->roles()->create(['role' => 'admin']);
        }

        $customer = User::firstOrCreate(
            ['email' => 'customer@example.com'],
            [
                'name' => 'Test Customer',
                'password' => bcrypt('password'),
                'email_verified_at' => now(),
            ]
        );

        // Only create profile if it doesn't exist
        if (!$customer->profile) {
            $customer->profile()->create([
                'phone' => '+41 987 654 321',
                'language_preference' => 'es',
            ]);
        }

        // Only create user role if it doesn't exist
        if (!$customer->roles()->where('role', 'user')->exists()) {
            $customer->roles()->create(['role' => 'user']);
        }

        // Create sample tours
        $tours = [
            [
                'title' => 'Tour de Zúrich: Ciudad y Lago',
                'slug' => 'tour-zurich-ciudad-lago',
                'description' => 'Descubre la hermosa ciudad de Zúrich, su impresionante lago y su vibrante centro histórico. Este tour incluye visitas a los principales puntos de interés, un paseo en barco por el lago y tiempo libre para explorar.',
                'short_description' => 'Explora Zúrich y su hermoso lago en un tour completo de día.',
                'duration_days' => 1,
                'duration_hours' => 8.0,
                'max_participants' => 15,
                'min_participants' => 2,
                'difficulty' => 'easy',
                'category' => 'city',
                'base_price' => 150.00,
                'is_active' => true,
                'is_featured' => true,
            ],
            [
                'title' => 'Alpes Suizos: Jungfraujoch y Interlaken',
                'slug' => 'alpes-suizos-jungfraujoch-interlaken',
                'description' => 'Viaja al "Top of Europe" en Jungfraujoch. Experimenta vistas panorámicas de los Alpes, glaciares eternos y el encantador pueblo de Interlaken. Incluye tren cremallera y tiempo para actividades en la nieve.',
                'short_description' => 'Visita el Top of Europe y explora los Alpes Suizos.',
                'duration_days' => 1,
                'duration_hours' => 10.0,
                'max_participants' => 12,
                'min_participants' => 4,
                'difficulty' => 'moderate',
                'category' => 'nature',
                'base_price' => 280.00,
                'is_active' => true,
                'is_featured' => true,
            ],
            [
                'title' => 'Tour de Lucerna y Monte Pilatus',
                'slug' => 'tour-lucerna-monte-pilatus',
                'description' => 'Explora la pintoresca Lucerna y asciende al Monte Pilatus en teleférico. Disfruta de vistas espectaculares, el puente de la Capilla y el centro medieval de Lucerna.',
                'short_description' => 'Lucerna y Monte Pilatus en un tour memorable.',
                'duration_days' => 1,
                'duration_hours' => 9.0,
                'max_participants' => 10,
                'min_participants' => 2,
                'difficulty' => 'easy',
                'category' => 'nature',
                'base_price' => 220.00,
                'is_active' => true,
                'is_featured' => true,
            ],
            [
                'title' => 'Tour del Chocolate Suizo',
                'slug' => 'tour-chocolate-suizo',
                'description' => 'Visita las mejores chocolaterías de Suiza. Aprende sobre la historia del chocolate suizo, participa en talleres de elaboración y degusta deliciosos chocolates artesanales.',
                'short_description' => 'Descubre los secretos del chocolate suizo.',
                'duration_days' => 1,
                'duration_hours' => 6.0,
                'max_participants' => 20,
                'min_participants' => 5,
                'difficulty' => 'easy',
                'category' => 'cultural',
                'base_price' => 120.00,
                'is_active' => true,
                'is_featured' => false,
            ],
            [
                'title' => 'Aventura en Paragliding - Interlaken',
                'slug' => 'aventura-paragliding-interlaken',
                'description' => 'Vuela sobre los Alpes Suizos en una experiencia de parapente inolvidable. Incluye instrucción, equipo completo y vuelo tándem con instructor certificado.',
                'short_description' => 'Parapente sobre los Alpes Suizos.',
                'duration_days' => 1,
                'duration_hours' => 3.0,
                'max_participants' => 4,
                'min_participants' => 1,
                'difficulty' => 'challenging',
                'category' => 'adventure',
                'base_price' => 180.00,
                'is_active' => true,
                'is_featured' => false,
            ],
        ];

        foreach ($tours as $tourData) {
            // Use firstOrCreate to avoid duplicate tours
            $tour = Tour::firstOrCreate(
                ['slug' => $tourData['slug']],
                $tourData
            );

            // Add sample images only if they don't exist
            if ($tour->images()->count() === 0) {
                $tour->images()->createMany([
                    [
                        'image_url' => 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7',
                        'alt_text' => $tour->title . ' - Image 1',
                        'is_primary' => true,
                        'sort_order' => 1,
                    ],
                    [
                        'image_url' => 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3',
                        'alt_text' => $tour->title . ' - Image 2',
                        'is_primary' => false,
                        'sort_order' => 2,
                    ],
                ]);
            }

            // Add sample itinerary only if it doesn't exist
            if ($tour->duration_days == 1 && $tour->itineraries()->count() === 0) {
                $tour->itineraries()->create([
                    'day_number' => 1,
                    'title' => 'Día Completo de Exploración',
                    'description' => 'Día completo explorando los mejores lugares de ' . $tour->title,
                    'activities' => ['Visita guiada', 'Tiempo libre', 'Almuerzo incluido'],
                    'meals_included' => ['Almuerzo'],
                ]);
            }

            // Add sample testimonials only if none exist for this tour
            if (!Testimonial::where('tour_id', $tour->id)->where('user_id', $customer->id)->exists()) {
                Testimonial::create([
                    'user_id' => $customer->id,
                    'tour_id' => $tour->id,
                    'customer_name' => $customer->name,
                    'customer_email' => $customer->email,
                    'rating' => 5,
                    'title' => '¡Experiencia increíble!',
                    'content' => 'Este tour superó todas mis expectativas. La organización fue perfecta y los guías muy profesionales. Definitivamente lo recomiendo.',
                    'is_verified' => true,
                    'is_featured' => $tour->is_featured,
                ]);
            }
        }

        $this->command->info('✅ Database seeded successfully!');
        $this->command->info('📧 Admin: admin@descubresuiza.com / password');
        $this->command->info('📧 Customer: customer@example.com / password');
    }
}
