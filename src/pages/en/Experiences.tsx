
import React from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Dribbble, Coffee, UtensilsCrossed, Mountain, Music, Camera, Clock, MapPin, Users, Star, Sparkles } from 'lucide-react';

const Experiences = () => {
  const experiences = [
    {
      id: 'cheese',
      title: 'Swiss Cheese Making Experience',
      description: 'Learn the traditional process of making Swiss cheese in an authentic alpine dairy. Includes tasting of different varieties and a take-home cheese package.',
      icon: <Coffee className="h-8 w-8" />,
      duration: '4 hours',
      location: 'Gruyères Region',
      price: 149
    },
    {
      id: 'chocolate',
      title: 'Chocolate Workshop',
      description: 'Create your own Swiss chocolates under the guidance of a master chocolatier. Learn about cocoa sourcing, tempering techniques, and take home your delicious creations.',
      icon: <Dribbble className="h-8 w-8" />,
      duration: '3 hours',
      location: 'Zurich',
      price: 129
    },
    {
      id: 'culinary',
      title: 'Swiss Culinary Tour',
      description: 'Explore the diverse Swiss gastronomy through a guided food tour with tastings of regional specialties, from rösti to raclette, accompanied by local wines.',
      icon: <UtensilsCrossed className="h-8 w-8" />,
      duration: '5 hours',
      location: 'Basel',
      price: 179
    },
    {
      id: 'hiking',
      title: 'Alpine Sunrise Hike',
      description: 'Experience the magic of a Swiss mountain sunrise on this guided early morning hike. Includes breakfast at a panoramic viewpoint and cable car return journey.',
      icon: <Mountain className="h-8 w-8" />,
      duration: '6 hours',
      location: 'Lucerne Region',
      price: 159
    },
    {
      id: 'folk',
      title: 'Traditional Swiss Folk Evening',
      description: 'Immerse yourself in Swiss culture with an evening of traditional music, dance, and a hearty regional dinner in an authentic mountain chalet setting.',
      icon: <Music className="h-8 w-8" />,
      duration: '4 hours',
      location: 'Interlaken',
      price: 189
    },
    {
      id: 'photo',
      title: 'Photography Tour',
      description: 'Capture the stunning landscapes of Switzerland with guidance from a professional photographer. Learn composition techniques while visiting picturesque locations.',
      icon: <Camera className="h-8 w-8" />,
      duration: '7 hours',
      location: 'Multiple Regions',
      price: 199
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Swiss Experiences | Authentic Activities | Discover Switzerland</title>
        <meta name="description" content="Unique Swiss experiences ✓ Chocolate workshops ✓ Cheese making ✓ Alpine adventures ✓ Culinary tours ✓ Photography experiences ✓ Book your authentic Swiss activity" />
        <link rel="canonical" href="https://descubresuiza.com/en/experiences" />
      </Helmet>

      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-red-600 to-red-700 text-white py-20">
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.div 
              className="max-w-2xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl font-bold mb-4">Authentic Swiss Experiences</h1>
              <p className="text-xl mb-8">
                Immerse yourself in Swiss culture, traditions and landscapes through our carefully curated experiences
              </p>
              <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100">
                Explore All Experiences
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Experiences Grid */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Our Featured Experiences</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {experiences.map(exp => (
                <motion.div 
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * experiences.indexOf(exp) }}
                  className="bg-white rounded-xl shadow-md overflow-hidden"
                >
                  <div className="p-6">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                      {exp.icon}
                    </div>
                    <h3 className="font-bold text-xl mb-2">{exp.title}</h3>
                    <p className="text-gray-600 mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {exp.duration}
                      </span>
                      <span className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {exp.location}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="text-lg font-bold">
                        CHF {exp.price}
                        <span className="text-sm font-normal text-gray-500"> per person</span>
                      </div>
                      <Button size="sm" className="bg-red-600 hover:bg-red-700">
                        Book Now
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Choose Our Experiences</h2>
              <p className="text-gray-600">
                We carefully craft each experience to provide authentic, immersive, and meaningful connections with Swiss culture and nature
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-xl mb-2">Small Groups</h3>
                <p className="text-gray-600">
                  We keep our groups small (maximum 8 people) to ensure personal attention and an intimate experience
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Star className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-xl mb-2">Local Experts</h3>
                <p className="text-gray-600">
                  Our experiences are led by passionate local experts who share authentic insights and knowledge
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-600">
                  <Sparkles className="h-8 w-8" />
                </div>
                <h3 className="font-bold text-xl mb-2">Unique Access</h3>
                <p className="text-gray-600">
                  Enjoy special access to places, people and activities not available to the general public
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Create Your Own Swiss Experience</h2>
              <p className="text-xl mb-8">
                Don't see what you're looking for? Let us design a custom experience tailored to your interests and preferences
              </p>
              <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100">
                Contact Us for a Custom Experience
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Experiences;
