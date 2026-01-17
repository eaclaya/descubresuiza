<?php

namespace Database\Seeders;

use App\Models\Tour;
use App\Models\TourItineraryTranslation;
use App\Models\TourPricingTranslation;
use App\Models\TourTranslation;
use Illuminate\Database\Seeder;

class EnglishTourTranslationsSeeder extends Seeder
{
    /**
     * English translations for all tours.
     */
    public function run(): void
    {
        $tours = Tour::with(['pricing', 'itineraries'])->get();

        foreach ($tours as $tour) {
            $this->seedEnglishTranslation($tour);
        }

        $this->command->info('✅ English tour translations seeded successfully!');
    }

    private function seedEnglishTranslation(Tour $tour): void
    {
        $translations = $this->getTranslations();

        if (!isset($translations[$tour->slug])) {
            $this->command->warn("⚠️ No English translation found for tour: {$tour->slug}");
            return;
        }

        $data = $translations[$tour->slug];

        // Seed main tour translation
        TourTranslation::firstOrCreate(
            ['tour_id' => $tour->id, 'locale' => 'en'],
            [
                'slug' => $data['slug'],
                'title' => $data['title'],
                'short_description' => $data['short_description'],
                'description' => $data['description'],
                'features' => $data['features'],
                'activities' => $data['activities'],
                'faq' => $data['faq'],
                'stops' => $data['stops'],
                'included_services' => $data['included_services'],
                'not_included_services' => $data['not_included_services'],
                'meta_title' => $data['meta_title'] ?? null,
                'meta_description' => $data['meta_description'] ?? null,
                'seo_keywords' => $data['seo_keywords'] ?? [],
            ]
        );

        // Seed pricing translations
        foreach ($tour->pricing as $pricing) {
            $pricingData = $data['pricing'][$pricing->plan_type] ?? null;
            if ($pricingData) {
                TourPricingTranslation::firstOrCreate(
                    ['tour_pricing_id' => $pricing->id, 'locale' => 'en'],
                    [
                        'title' => $pricingData['title'] ?? null,
                        'description' => $pricingData['description'],
                        'features' => $pricingData['features'],
                    ]
                );
            }
        }

        // Seed itinerary translations
        foreach ($tour->itineraries as $itinerary) {
            $itineraryData = $data['itineraries'][$itinerary->day_number] ?? null;
            if ($itineraryData) {
                TourItineraryTranslation::firstOrCreate(
                    ['tour_itinerary_id' => $itinerary->id, 'locale' => 'en'],
                    [
                        'title' => $itineraryData['title'],
                        'description' => $itineraryData['description'],
                        'activities' => $itineraryData['activities'],
                    ]
                );
            }
        }
    }

    /**
     * Get all English translations for tours.
     */
    private function getTranslations(): array
    {
        return [
            'zurich' => [
                'slug' => 'zurich',
                'title' => 'Zurich Tour: City and Lake',
                'short_description' => 'Explore Zurich and its beautiful lake on a full-day tour.',
                'description' => 'Discover the beautiful city of Zurich, its stunning lake and vibrant historic center. This tour includes visits to the main points of interest, a boat ride on the lake, and free time to explore. You will visit Bahnhofstrasse, the old town, Fraumünster with its Chagall stained glass windows, and enjoy a panoramic cruise on Lake Zurich.',
                'features' => [
                    'Boat ride on Lake Zurich',
                    'Visit to the medieval old town',
                    'Tour of Bahnhofstrasse (shopping street)',
                    'Fraumünster Church with Chagall stained glass',
                    'Free time to explore',
                    'Expert guide in English',
                ],
                'activities' => ['Guided tour', 'Tasting', 'River cruise'],
                'faq' => [
                    [
                        'question' => 'Is lunch included?',
                        'answer' => 'No, lunch is not included, but we will stop at a place with various dining options where you can choose according to your preferences.',
                    ],
                    [
                        'question' => 'Is it suitable for children?',
                        'answer' => 'Yes, this tour is suitable for all ages. Children especially enjoy the visit to the Lindt chocolate factory.',
                    ],
                    [
                        'question' => 'What should I bring?',
                        'answer' => 'We recommend comfortable clothing and footwear, sun protection, a water bottle, and depending on the season, an umbrella or raincoat.',
                    ],
                    [
                        'question' => 'Does the price include admission tickets?',
                        'answer' => 'Yes, the price includes admission to the Lindt chocolate factory and the Rhine Falls.',
                    ],
                ],
                'stops' => [
                    [
                        'title' => 'Rhine Falls',
                        'duration' => '1 hour',
                        'description' => 'We start the day with a visit to the impressive Rhine Falls, where you can admire the power and beauty of these majestic waterfalls.',
                        'includes_entry' => true,
                    ],
                    [
                        'title' => 'Zurich City Tour',
                        'duration' => '2 hours',
                        'description' => 'We continue with a walking tour of the city, exploring historic streets and iconic monuments such as Bahnhofstrasse and the old town.',
                        'includes_entry' => false,
                    ],
                    [
                        'title' => 'Lunch Stop',
                        'duration' => '1 hour',
                        'description' => 'We take a break at a local restaurant so you can enjoy authentic Swiss cuisine.',
                        'includes_entry' => false,
                    ],
                    [
                        'title' => 'Lindt Chocolate Factory',
                        'duration' => '2 hours',
                        'description' => 'We visit the famous factory, where you will learn about the chocolate-making process and enjoy tastings.',
                        'includes_entry' => true,
                    ],
                ],
                'included_services' => [
                    'Onboard Wi-Fi connection',
                    'Air-conditioned vehicle',
                    'Driver guide and personalized attention',
                    'Hotel pickup',
                    'Admission to Lindt Chocolate Factory',
                    'Admission to Rhine Falls',
                ],
                'not_included_services' => ['Lunch', 'Tips'],
                'meta_title' => 'Zurich City and Lake Tour | Discover Switzerland',
                'meta_description' => 'Explore Zurich with our guided tour including Lake Zurich cruise, old town visit, and Lindt chocolate factory.',
                'seo_keywords' => ['Zurich tour', 'Lake Zurich', 'Switzerland tours', 'Lindt chocolate', 'Rhine Falls'],
                'pricing' => [
                    'group' => [
                        'title' => 'Group Tour',
                        'description' => 'Small group tour with fixed itinerary and set schedules.',
                        'features' => [
                            'Small group (maximum 15 people)',
                            'Professional multilingual guide',
                            'Fixed itinerary',
                            'Best price per person',
                        ],
                    ],
                    'private' => [
                        'title' => 'Private Tour',
                        'description' => 'Fully customizable private tour according to your preferences.',
                        'features' => [
                            'Exclusive for your group',
                            'Customizable itinerary',
                            'Choose your guide language',
                            'Flexible schedules',
                            'Personalized attention',
                        ],
                    ],
                ],
                'itineraries' => [
                    1 => [
                        'title' => 'Full Day of Exploration',
                        'description' => 'Full day exploring the best places on the Zurich Tour: City and Lake',
                        'activities' => ['Guided tour', 'Free time', 'Lunch included'],
                    ],
                ],
            ],

            'alpes' => [
                'slug' => 'swiss-alps',
                'title' => 'Swiss Alps: Jungfraujoch and Interlaken',
                'short_description' => 'Visit the Top of Europe and explore the Swiss Alps.',
                'description' => 'Travel to the "Top of Europe" at Jungfraujoch at 3,454 meters altitude. Experience panoramic views of the Alps, eternal glaciers, and the charming town of Interlaken. Includes cogwheel train, visit to the Ice Palace, Sphinx panoramic terrace, and time for snow activities. The train journey is a unique experience through the Alps.',
                'features' => [
                    'Cogwheel train to Jungfraujoch (3,454m)',
                    'Sphinx panoramic terrace',
                    'Visit to the Ice Palace',
                    'Views of Aletsch glaciers',
                    'Free time in Interlaken',
                    'Snow activities',
                ],
                'activities' => ['Hiking', 'Landscape photography', 'Cable car rides'],
                'faq' => [
                    [
                        'question' => 'What is the difficulty level of the hikes?',
                        'answer' => 'The hikes are easy to moderate, suitable for most visitors. No prior hiking experience is required.',
                    ],
                    [
                        'question' => 'What is the weather like in the Alps?',
                        'answer' => 'The weather in the Alps can change quickly. We recommend bringing warm clothing even in summer, as well as rain protection.',
                    ],
                    [
                        'question' => 'Is it possible to see snow during the tour?',
                        'answer' => 'Yes, depending on the season. In the higher areas there is usually snow even in summer. In winter, the entire landscape will be covered with snow.',
                    ],
                ],
                'stops' => [
                    [
                        'title' => 'Lake Lungern',
                        'duration' => '1.5 hours',
                        'description' => 'We begin the journey at the spectacular Lake Lungern, known for its turquoise waters and surrounded by imposing mountains.',
                        'includes_entry' => false,
                    ],
                    [
                        'title' => 'Giessbach Falls',
                        'duration' => '2 hours',
                        'description' => 'We will visit the impressive Giessbach Falls, which cascade in 14 stages into Lake Brienz.',
                        'includes_entry' => true,
                    ],
                    [
                        'title' => 'Grindelwald Village',
                        'duration' => '2.5 hours',
                        'description' => 'We will explore the charming alpine village of Grindelwald, located at the foot of the impressive Eiger.',
                        'includes_entry' => false,
                    ],
                    [
                        'title' => 'Lauterbrunnen Valley',
                        'duration' => '2 hours',
                        'description' => 'We end the day in the spectacular Lauterbrunnen Valley, known as the "valley of 72 waterfalls".',
                        'includes_entry' => false,
                    ],
                ],
                'included_services' => [
                    'Transportation in comfortable vehicle',
                    'Specialized mountain guide',
                    'Onboard Wi-Fi',
                    'Complimentary water bottle',
                    'Admission to Giessbach Falls',
                ],
                'not_included_services' => ['Lunch', 'Optional cable cars', 'Tips for the guide', 'Personal hiking equipment'],
                'meta_title' => 'Swiss Alps Tour: Jungfraujoch & Interlaken | Discover Switzerland',
                'meta_description' => 'Experience the Top of Europe at Jungfraujoch with stunning Alpine views, glaciers, and the charming town of Interlaken.',
                'seo_keywords' => ['Swiss Alps tour', 'Jungfraujoch', 'Interlaken', 'Top of Europe', 'Alpine glaciers'],
                'pricing' => [
                    'group' => [
                        'title' => 'Group Tour',
                        'description' => 'Small group tour with fixed itinerary and set schedules.',
                        'features' => [
                            'Small group (maximum 12 people)',
                            'Professional multilingual guide',
                            'Fixed itinerary',
                            'Best price per person',
                        ],
                    ],
                    'private' => [
                        'title' => 'Private Tour',
                        'description' => 'Fully customizable private tour according to your preferences.',
                        'features' => [
                            'Exclusive for your group',
                            'Customizable itinerary',
                            'Choose your guide language',
                            'Flexible schedules',
                            'Personalized attention',
                        ],
                    ],
                ],
                'itineraries' => [
                    1 => [
                        'title' => 'Full Day of Exploration',
                        'description' => 'Full day exploring the best places on the Swiss Alps: Jungfraujoch and Interlaken tour',
                        'activities' => ['Guided tour', 'Free time', 'Lunch included'],
                    ],
                ],
            ],

            'appenzell' => [
                'slug' => 'appenzell',
                'title' => 'Appenzell: Swiss Tradition and Nature',
                'short_description' => 'Discover traditional Switzerland in Appenzell.',
                'description' => 'Immerse yourself in authentic Swiss culture in Appenzell, a region known for its preserved traditions, picturesque architecture, and alpine landscapes. Visit villages with decorated houses, taste Appenzeller cheese at local dairies, explore the Folklore Museum, and enjoy hikes through green alpine meadows with spectacular views.',
                'features' => [
                    'Visit to traditional villages',
                    'Appenzeller cheese tasting',
                    'Appenzell Folklore Museum',
                    'Hikes through alpine meadows',
                    'Traditional painted houses',
                    'Authentic Swiss culture',
                ],
                'activities' => ['Adventure', 'Gastronomy', 'Local culture'],
                'faq' => [
                    [
                        'question' => 'What times of the year is the alpine slide available?',
                        'answer' => 'The Kronberg Schlitteln alpine slide is generally available from May to October, depending on weather conditions.',
                    ],
                    [
                        'question' => 'What type of clothing is recommended?',
                        'answer' => 'We recommend comfortable and warm clothing, as well as suitable footwear for walking. Even in summer, temperatures in the mountains can be cool.',
                    ],
                    [
                        'question' => 'Can you buy cheese and chocolate to take home?',
                        'answer' => 'Yes, both in Appenzell and at the Chocolarium you will have the opportunity to purchase local products.',
                    ],
                ],
                'stops' => [
                    [
                        'title' => 'Kronberg Alpine Slide',
                        'duration' => '2 hours',
                        'description' => 'Start the day with an exciting activity at Kronberg Schlitteln. This alpine slide offers fun and adrenaline with impressive panoramic views.',
                        'includes_entry' => true,
                    ],
                    [
                        'title' => 'Appenzell Village',
                        'duration' => '2.5 hours',
                        'description' => 'Explore the picturesque streets of the traditional village of Appenzell, famous for its colorful houses and painted facades.',
                        'includes_entry' => false,
                    ],
                    [
                        'title' => 'Brauerei Locher Brewery',
                        'duration' => '1.5 hours',
                        'description' => 'Visit the traditional Brauerei Locher brewery, where the famous Appenzeller beer is produced.',
                        'includes_entry' => true,
                    ],
                    [
                        'title' => 'Chocolarium Chocolate Museum',
                        'duration' => '2 hours',
                        'description' => 'End the day with a sweet visit to the Chocolarium, a fascinating interactive museum.',
                        'includes_entry' => true,
                    ],
                ],
                'included_services' => [
                    'Private air-conditioned transportation',
                    'Expert local guide',
                    'Admission to Kronberg alpine slide',
                    'Visit and tasting at Locher Brewery',
                    'Admission to Chocolarium with tasting',
                    'Onboard Wi-Fi',
                ],
                'not_included_services' => ['Lunch', 'Additional beverages', 'Personal shopping items', 'Tips for the guide'],
                'meta_title' => 'Appenzell Tour: Swiss Tradition & Nature | Discover Switzerland',
                'meta_description' => 'Experience authentic Swiss culture in Appenzell with cheese tasting, alpine slides, and traditional villages.',
                'seo_keywords' => ['Appenzell tour', 'Swiss traditions', 'Appenzeller cheese', 'Swiss culture', 'Alpine villages'],
                'pricing' => [
                    'group' => [
                        'title' => 'Group Tour',
                        'description' => 'Small group tour with fixed itinerary and set schedules.',
                        'features' => [
                            'Small group (maximum 10 people)',
                            'Professional multilingual guide',
                            'Fixed itinerary',
                            'Best price per person',
                        ],
                    ],
                    'private' => [
                        'title' => 'Private Tour',
                        'description' => 'Fully customizable private tour according to your preferences.',
                        'features' => [
                            'Exclusive for your group',
                            'Customizable itinerary',
                            'Choose your guide language',
                            'Flexible schedules',
                            'Personalized attention',
                        ],
                    ],
                ],
                'itineraries' => [
                    1 => [
                        'title' => 'Full Day of Exploration',
                        'description' => 'Full day exploring the best places on the Appenzell: Swiss Tradition and Nature tour',
                        'activities' => ['Guided tour', 'Free time', 'Lunch included'],
                    ],
                ],
            ],

            'pack' => [
                'slug' => 'switzerland-pack',
                'title' => 'Switzerland Tour Pack - 3 Days',
                'short_description' => 'Complete 3-day tour package through Switzerland.',
                'description' => 'Complete 3-day package discovering the best of Switzerland. Day 1: Zurich and surroundings. Day 2: Swiss Alps and Jungfraujoch. Day 3: Lucerne and Mount Pilatus. Includes transportation, expert guide, attraction tickets, and 2 nights at a 3-star hotel. Special price for complete package.',
                'features' => [
                    '2 nights at 3-star hotel',
                    'Transportation included every day',
                    'Expert English-speaking guide',
                    'Admission to all attractions',
                    'Complete Zurich tour',
                    'Jungfraujoch and Swiss Alps',
                    'Lucerne and Mount Pilatus',
                    'Breakfast included',
                ],
                'activities' => ['Combined tour', 'Complete experience', 'Multi-destination'],
                'faq' => [
                    [
                        'question' => 'How many days does the pack last?',
                        'answer' => 'The complete pack lasts 3 days with itineraries designed to make the most of each destination.',
                    ],
                    [
                        'question' => 'Does it include accommodation?',
                        'answer' => 'No, accommodation is not included, but we can recommend excellent options.',
                    ],
                    [
                        'question' => 'Can I customize the itinerary?',
                        'answer' => 'Yes, we can adapt the pack according to your preferences and interests.',
                    ],
                ],
                'stops' => [
                    [
                        'title' => 'Day 1: Complete Zurich',
                        'duration' => '8 hours',
                        'description' => 'Complete Zurich tour including Rhine Falls and Lindt chocolate factory.',
                        'includes_entry' => true,
                    ],
                    [
                        'title' => 'Day 2: Swiss Alps',
                        'duration' => '10 hours',
                        'description' => 'Expedition to the Alps visiting Jungfraujoch, Interlaken, and glacial valleys.',
                        'includes_entry' => true,
                    ],
                    [
                        'title' => 'Day 3: Traditional Appenzell',
                        'duration' => '9 hours',
                        'description' => 'Immersion in authentic Swiss culture in Appenzell with local gastronomy.',
                        'includes_entry' => true,
                    ],
                ],
                'included_services' => [
                    'All 3-day tours',
                    'Private transportation throughout the pack',
                    'Expert English-speaking guide',
                    'All attraction admissions',
                    'In-vehicle Wi-Fi',
                    'Hotel pickups and drop-offs',
                ],
                'not_included_services' => ['Accommodation', 'Meals', 'Personal expenses', 'Tips'],
                'meta_title' => 'Switzerland 3-Day Tour Pack | Discover Switzerland',
                'meta_description' => 'Complete 3-day Switzerland tour package including Zurich, Swiss Alps, Jungfraujoch, and Appenzell.',
                'seo_keywords' => ['Switzerland tour pack', '3 day Switzerland', 'Swiss tour package', 'Zurich Alps Appenzell'],
                'pricing' => [
                    'group' => [
                        'title' => 'Group Tour',
                        'description' => 'Small group tour with fixed itinerary and set schedules.',
                        'features' => [
                            'Small group (maximum 12 people)',
                            'Professional multilingual guide',
                            'Fixed itinerary',
                            'Best price per person',
                        ],
                    ],
                    'private' => [
                        'title' => 'Private Tour',
                        'description' => 'Fully customizable private tour according to your preferences.',
                        'features' => [
                            'Exclusive for your group',
                            'Customizable itinerary',
                            'Choose your guide language',
                            'Flexible schedules',
                            'Personalized attention',
                        ],
                    ],
                ],
                'itineraries' => [
                    1 => [
                        'title' => 'Full Day of Exploration',
                        'description' => 'Full day exploring the best places on the Switzerland Tour Pack',
                        'activities' => ['Guided tour', 'Free time', 'Lunch included'],
                    ],
                ],
            ],

            'personalizado' => [
                'slug' => 'custom-tour',
                'title' => 'Custom Private Tour',
                'short_description' => 'Your tailor-made tour with a private guide.',
                'description' => 'Create your unique experience in Switzerland with a fully customized tour. You decide the destinations, schedules, and activities. Includes a private English-speaking guide, exclusive vehicle, and flexible itinerary adapted to your interests. Ideal for families, special groups, or celebrations. Minimum 4 hours, maximum customization.',
                'features' => [
                    'Private English-speaking guide',
                    'Exclusive vehicle',
                    '100% customizable itinerary',
                    'Total schedule flexibility',
                    'Adapted to your interests',
                    'Ideal for families',
                    'Minimum 4 hours',
                ],
                'activities' => ['Full customization', 'Tailor-made tours', 'Unique experiences'],
                'faq' => [
                    [
                        'question' => 'How does the custom tour work?',
                        'answer' => 'We meet with you to understand your interests, preferences, and budget, and we design a completely tailor-made itinerary.',
                    ],
                    [
                        'question' => 'What is the minimum time?',
                        'answer' => 'Custom tours have a minimum duration of 4 hours.',
                    ],
                    [
                        'question' => 'Can I modify the itinerary during the tour?',
                        'answer' => 'Yes, we are flexible and can adjust the itinerary on the go according to your preferences.',
                    ],
                ],
                'stops' => [
                    [
                        'title' => 'Custom Design',
                        'duration' => 'To be defined',
                        'description' => 'We work with you to create the perfect itinerary according to your specific interests.',
                        'includes_entry' => false,
                    ],
                ],
                'included_services' => [
                    'Personalized prior consultation',
                    'Tailor-made itinerary design',
                    'Private expert guide',
                    'Private transportation',
                    'Total schedule flexibility',
                ],
                'not_included_services' => ['Attraction admissions (quoted separately)', 'Meals (quoted separately)', 'Accommodation'],
                'meta_title' => 'Custom Private Tour Switzerland | Discover Switzerland',
                'meta_description' => 'Create your unique Switzerland experience with a fully customized private tour, flexible itinerary, and personal guide.',
                'seo_keywords' => ['custom Switzerland tour', 'private tour Switzerland', 'tailor-made tour', 'personalized Swiss tour'],
                'pricing' => [
                    'private' => [
                        'title' => 'Private Tour',
                        'description' => 'Fully customizable private tour according to your preferences.',
                        'features' => [
                            'Exclusive for your group',
                            'Customizable itinerary',
                            'Choose your guide language',
                            'Flexible schedules',
                            'Personalized attention',
                        ],
                    ],
                ],
                'itineraries' => [
                    1 => [
                        'title' => 'Full Day of Exploration',
                        'description' => 'Full day exploring the best places on your Custom Private Tour',
                        'activities' => ['Guided tour', 'Free time', 'Lunch included'],
                    ],
                ],
            ],
        ];
    }
}
