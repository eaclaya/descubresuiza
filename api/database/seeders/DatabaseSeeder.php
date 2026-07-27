<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Tour;
use App\Models\TourItineraryTranslation;
use App\Models\TourTranslation;
use App\Models\TourImage;
use App\Models\TourItinerary;
use App\Models\Testimonial;
use App\Models\TourPricing;
use App\Models\TourPricingTranslation;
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
                'slug' => 'zurich',
                'description' => 'Descubre la hermosa ciudad de Zúrich, su impresionante lago y su vibrante centro histórico. Este tour incluye visitas a los principales puntos de interés, un paseo en barco por el lago y tiempo libre para explorar. Visitarás la Bahnhofstrasse, el casco antiguo, la Fraumünster con sus vidrieras de Chagall, y disfrutarás de un crucero panorámico por el Lago de Zúrich.',
                'short_description' => 'Explora Zúrich y su hermoso lago en un tour completo de día.',
                'features' => [
                    'Paseo en barco por el Lago de Zúrich',
                    'Visita al casco antiguo medieval',
                    'Tour por Bahnhofstrasse (calle comercial)',
                    'Iglesia Fraumünster con vidrieras de Chagall',
                    'Tiempo libre para explorar',
                    'Guía experto en español',
                ],
                'duration_days' => 1,
                'duration_hours' => 8.0,
                'max_participants' => 15,
                'min_participants' => 2,
                'difficulty' => 'easy',
                'category' => 'grupal',
                'base_price' => 195.00,
                'is_active' => true,
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Alpes Suizos: Jungfraujoch y Interlaken',
                'slug' => 'alpes',
                'description' => 'Viaja al "Top of Europe" en Jungfraujoch a 3,454 metros de altura. Experimenta vistas panorámicas de los Alpes, glaciares eternos y el encantador pueblo de Interlaken. Incluye tren cremallera, visita al Palacio de Hielo, terraza panorámica Sphinx, y tiempo para actividades en la nieve. El viaje en tren es una experiencia única a través de los Alpes.',
                'short_description' => 'Visita el Top of Europe y explora los Alpes Suizos.',
                'features' => [
                    'Tren cremallera a Jungfraujoch (3,454m)',
                    'Terraza panorámica Sphinx',
                    'Visita al Palacio de Hielo',
                    'Vistas de glaciares Aletsch',
                    'Tiempo libre en Interlaken',
                    'Actividades en la nieve',
                ],
                'duration_days' => 1,
                'duration_hours' => 10.0,
                'max_participants' => 12,
                'min_participants' => 4,
                'difficulty' => 'moderate',
                'category' => 'grupal',
                'base_price' => 250.00,
                'is_active' => true,
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'title' => 'Appenzell: Tradición Suiza y Naturaleza',
                'slug' => 'appenzell',
                'description' => 'Sumérgete en la auténtica cultura suiza en Appenzell, una región conocida por sus tradiciones preservadas, arquitectura pintoresca y paisajes alpinos. Visita pueblos con casas decoradas, degusta queso Appenzeller en queserías locales, explora el Museo Folclórico y disfruta de caminatas por verdes praderas alpinas con vistas espectaculares.',
                'short_description' => 'Descubre la Suiza tradicional en Appenzell.',
                'features' => [
                    'Visita a pueblos tradicionales',
                    'Degustación de queso Appenzeller',
                    'Museo Folclórico de Appenzell',
                    'Caminatas por praderas alpinas',
                    'Casas pintadas tradicionales',
                    'Cultura suiza auténtica',
                ],
                'duration_days' => 1,
                'duration_hours' => 9.0,
                'max_participants' => 10,
                'min_participants' => 2,
                'difficulty' => 'easy',
                'category' => 'grupal',
                'base_price' => 205.00,
                'is_active' => true,
                'is_featured' => true,
                'sort_order' => 3,
            ],
            [
                'title' => 'Pack Tours Suiza - 3 Días',
                'slug' => 'pack',
                'description' => 'Paquete completo de 3 días descubriendo lo mejor de Suiza. Día 1: Zúrich y alrededores. Día 2: Alpes Suizos y Jungfraujoch. Día 3: Lucerna y Monte Pilatus. Incluye transporte, guía experto, entradas a atracciones, y 2 noches de hotel 3 estrellas. Precio especial para paquete completo.',
                'short_description' => 'Paquete completo de 3 días por Suiza.',
                'features' => [
                    '2 noches de hotel 3 estrellas',
                    'Transporte incluido todos los días',
                    'Guía experto en español',
                    'Entradas a todas las atracciones',
                    'Tour completo de Zúrich',
                    'Jungfraujoch y Alpes Suizos',
                    'Lucerna y Monte Pilatus',
                    'Desayuno incluido',
                ],
                'duration_days' => 3,
                'duration_hours' => 24.0,
                'max_participants' => 12,
                'min_participants' => 4,
                'difficulty' => 'moderate',
                'category' => 'grupal',
                'base_price' => 595.00,
                'is_active' => true,
                'is_featured' => true,
                'sort_order' => 4,
            ],
            [
                'title' => 'Tour Personalizado Privado',
                'slug' => 'personalizado',
                'description' => 'Crea tu experiencia única en Suiza con un tour completamente personalizado. Tú decides los destinos, horarios y actividades. Incluye guía privado en español, vehículo exclusivo, y itinerario flexible adaptado a tus intereses. Ideal para familias, grupos especiales, o celebraciones. Mínimo 4 horas, máximo personalización.',
                'short_description' => 'Tu tour a medida con guía privado.',
                'features' => [
                    'Guía privado en español',
                    'Vehículo exclusivo',
                    'Itinerario 100% personalizable',
                    'Flexibilidad total de horarios',
                    'Adaptado a tus intereses',
                    'Ideal para familias',
                    'Mínimo 4 horas',
                ],
                'duration_days' => 1,
                'duration_hours' => 8.0,
                'max_participants' => 6,
                'min_participants' => 1,
                'difficulty' => 'easy',
                'category' => 'privado',
                'base_price' => 850.00,
                'is_active' => true,
                'is_featured' => true,
                'sort_order' => 5,
            ],
        ];

        // Load common.json data for additional tour fields
        $commonDataPath = database_path('data/common.json');
        $commonData = json_decode(file_get_contents($commonDataPath), true);
        $toursCommonData = collect($commonData['tours'])->keyBy('slug');

        foreach ($tours as $tourData) {
            // Use firstOrCreate to avoid duplicate tours
            $tour = Tour::firstOrCreate(
                ['slug' => $tourData['slug']],
                $tourData
            );

            // Update tour with additional data from common.json
            if ($toursCommonData->has($tour->slug)) {
                $commonTourData = $toursCommonData->get($tour->slug);
                $tour->update([
                    'activities' => $commonTourData['activities'] ?? [],
                    'faq' => $commonTourData['faq'] ?? [],
                    'stops' => $commonTourData['stops'] ?? [],
                    'included_services' => $commonTourData['included_services'] ?? [],
                    'not_included_services' => $commonTourData['not_included_services'] ?? [],
                ]);
            }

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

            // Add pricing plans if they don't exist
            $this->seedTourPricing($tour);

            // Ensure Spanish translations exist (default language)
            $this->seedTranslationsForTour($tour);
        }

        // Seed English translations for all tours
        $this->call(EnglishTourTranslationsSeeder::class);

        $this->command->info('✅ Database seeded successfully!');
        $this->command->info('📧 Admin: admin@descubresuiza.com / password');
        $this->command->info('📧 Customer: customer@example.com / password');
    }

    /**
     * Seed Spanish translations based on canonical fields
     */
    private function seedTranslationsForTour(Tour $tour): void
    {
        $tour->loadMissing(['pricing', 'itineraries']);

        $seoKeywords = $tour->seo_keywords;
        if (is_string($seoKeywords)) {
            $seoKeywords = array_filter(array_map('trim', explode(',', $seoKeywords)));
        }

        TourTranslation::firstOrCreate(
            ['tour_id' => $tour->id, 'locale' => 'es'],
            [
                'slug' => $tour->slug,
                'title' => $tour->title,
                'short_description' => $tour->short_description,
                'description' => $tour->description,
                'features' => $tour->features ?? [],
                'activities' => $tour->activities ?? [],
                'faq' => $tour->faq ?? [],
                'stops' => $tour->stops ?? [],
                'included_services' => $tour->included_services ?? [],
                'not_included_services' => $tour->not_included_services ?? [],
                'meta_title' => $tour->meta_title,
                'meta_description' => $tour->meta_description,
                'seo_keywords' => $seoKeywords ?? [],
            ]
        );

        foreach ($tour->itineraries as $itinerary) {
            TourItineraryTranslation::firstOrCreate(
                ['tour_itinerary_id' => $itinerary->id, 'locale' => 'es'],
                [
                    'title' => $itinerary->title,
                    'description' => $itinerary->description,
                    'activities' => $itinerary->activities ?? [],
                ]
            );
        }

        foreach ($tour->pricing as $pricing) {
            TourPricingTranslation::firstOrCreate(
                ['tour_pricing_id' => $pricing->id, 'locale' => 'es'],
                [
                    'title' => null,
                    'description' => $pricing->description,
                    'features' => $pricing->features ?? [],
                ]
            );
        }
    }

    /**
     * Seed tour pricing based on tour category and base_price
     */
    private function seedTourPricing(Tour $tour): void
    {
        // Skip if pricing already exists
        if ($tour->pricing()->count() > 0) {
            return;
        }

        // Default pricing based on tour category
        $pricingPlans = [];

        // Group tour pricing (if category is grupal)
        if ($tour->category === 'grupal') {
            $pricingPlans[] = [
                'plan_type' => 'group',
                'regular_price' => $tour->base_price,
                'discount_price' => round($tour->base_price * 0.9, 2), // 10% discount
                'features' => [
                    'Grupo pequeño (máximo ' . $tour->max_participants . ' personas)',
                    'Guía multilingüe profesional',
                    'Itinerario establecido',
                    'Mejor precio por persona',
                ],
                'description' => 'Tour en grupo pequeño con itinerario fijo y horarios establecidos.',
                'allow_direct_payment' => $tour->slug === 'zurich', // Zúrich allows direct booking!
                'is_active' => true,
                'sort_order' => 1,
            ];
        }

        // Private tour pricing (available for all tours)
        if ($tour->category === 'privado' || $tour->slug === 'personalizado') {
            $pricingPlans[] = [
                'plan_type' => 'private',
                'regular_price' => $tour->base_price,
                'discount_price' => null,
                'features' => [
                    'Exclusivo para tu grupo',
                    'Itinerario personalizable',
                    'Elige el idioma del guía',
                    'Flexibilidad de horarios',
                    'Atención personalizada',
                ],
                'description' => 'Tour privado completamente personalizable según tus preferencias.',
                'allow_direct_payment' => false,
                'is_active' => true,
                'sort_order' => 2,
            ];
        } else {
            // Offer private option for group tours at higher price
            $pricingPlans[] = [
                'plan_type' => 'private',
                'regular_price' => round($tour->base_price * 2.5, 2),
                'discount_price' => round($tour->base_price * 2.3, 2),
                'features' => [
                    'Exclusivo para tu grupo',
                    'Itinerario personalizable',
                    'Elige el idioma del guía',
                    'Flexibilidad de horarios',
                    'Atención personalizada',
                ],
                'description' => 'Tour privado completamente personalizable según tus preferencias.',
                'allow_direct_payment' => false,
                'is_active' => true,
                'sort_order' => 2,
            ];
        }

        // Create pricing records
        foreach ($pricingPlans as $pricing) {
            TourPricing::firstOrCreate(
                [
                    'tour_id' => $tour->id,
                    'plan_type' => $pricing['plan_type'],
                ],
                $pricing
            );
        }
    }
}
