
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { MapPin, Clock, Languages, Award, UserCheck, ScreenShare, ShieldCheck, MessageSquareHeart, BookOpen } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SwissProgressBar from "@/components/SwissProgressBar";
import ImageWithFallback from "@/components/ImageWithFallback";
import { useTranslation } from "react-i18next";

// Guide interface
interface GuideProfile {
  id: number;
  name: string;
  role: string;
  languages: string[];
  experience: number;
  specialty: string;
  image: string;
  description: string;
}

// Testimonial interface
interface Testimonial {
  id: number;
  name: string;
  location: string;
  message: string;
  rating: number;
  date: string;
  avatar?: string;
}

const GuiasPage = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  // Sample guides data
  const guides: GuideProfile[] = [{
    id: 1,
    name: "María González",
    role: "Senior Guide",
    languages: ["Spanish", "English", "German"],
    experience: 12,
    specialty: "History and architecture",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
    description: "Specialized in the historical architecture of Zurich, María has a deep knowledge of the city's evolution from the medieval era to the present day."
  }, {
    id: 2,
    name: "Carlos Mendoza",
    role: "Senior Guide",
    languages: ["Spanish", "French", "Italian"],
    experience: 10,
    specialty: "Gastronomy and culture",
    image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
    description: "Carlos is passionate about Swiss gastronomy and can guide you through the best culinary experiences each canton has to offer."
  }, {
    id: 3,
    name: "Sofia Weber",
    role: "Specialized Guide",
    languages: ["German", "Spanish", "English", "French"],
    experience: 8,
    specialty: "Mountain climbing and adventure",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
    description: "Certified in mountaineering and first aid, Sofia is the perfect guide for those seeking adventures in the Swiss Alps."
  }, {
    id: 4,
    name: "Daniel Müller",
    role: "Specialized Guide",
    languages: ["German", "English", "French"],
    experience: 15,
    specialty: "Alpine flora and fauna",
    image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
    description: "A biologist by profession, Daniel offers educational tours about the unique biodiversity found in the Swiss mountains and lakes."
  }];

  // Sample testimonials
  const testimonials: Testimonial[] = [{
    id: 1,
    name: "Juan Pérez",
    location: "Madrid, Spain",
    message: "María guided us through Zurich and it was an amazing experience. Her knowledge of local history brought every building to life. I will definitely book her services again on my next trip to Switzerland.",
    rating: 5,
    date: "March 2023",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  }, {
    id: 2,
    name: "Ana Silva",
    location: "Lisbon, Portugal",
    message: "Carlos took us on a gastronomic tour of Geneva that exceeded all our expectations. His passion for Swiss food and wine is contagious. An experience I recommend to all food lovers.",
    rating: 5,
    date: "June 2023",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  }, {
    id: 3,
    name: "Roberto Gómez",
    location: "Buenos Aires, Argentina",
    message: "Sofia guided us on our excursion to Interlaken and was absolutely professional. Her knowledge of the mountains and safety measures made us feel very comfortable throughout the adventure.",
    rating: 5,
    date: "August 2023",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  }];

  // Animation variants
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const itemVariants = {
    hidden: {
      y: 20,
      opacity: 0
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };
  return <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{t('guides.meta.title')}</title>
        <meta name="description" content={t('guides.meta.description')} />
        <meta name="keywords" content={t('guides.meta.keywords')} />
        <link rel="canonical" href={`https://descubresuiza.com${currentLang !== 'es' ? '/' + currentLang : ''}/servicios/guias`} />

        {/* Open Graph Tags */}
        <meta property="og:title" content={t('guides.meta.title')} />
        <meta property="og:description" content={t('guides.meta.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://descubresuiza.com${currentLang !== 'es' ? '/' + currentLang : ''}/servicios/guias`} />
        <meta property="og:image" content="https://descubresuiza.comhttps://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />

        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t('guides.meta.title')} />
        <meta name="twitter:description" content={t('guides.meta.description')} />
        <meta name="twitter:image" content="https://descubresuiza.comhttps://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />

        {/* Alternate languages */}
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/services/guides" />
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/es/servicios/guias" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com/servicios/guias" />
      </Helmet>

      <Header />

      {/* Swiss Progress Bar below header */}
      <div className="fixed top-16 left-0 right-0 z-40 md:top-[6.25rem]">
        <SwissProgressBar />
      </div>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-gradient-to-b from-gray-50 to-white py-[80px]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-block bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
                {t('guides.hero.badge')}
              </div>
              <h1 className="text-4xl font-bold text-red-600 mb-4">{t('guides.hero.title')}</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">{t('guides.hero.description')}</p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <motion.div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center" initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              delay: 0.1
            }}>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                  <Languages className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{t('guides.features.multilingual.title')}</h3>
                <p className="text-gray-600">{t('guides.features.multilingual.description')}</p>
              </motion.div>

              <motion.div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center" initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              delay: 0.2
            }}>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                  <Award className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{t('guides.features.certified.title')}</h3>
                <p className="text-gray-600">{t('guides.features.certified.description')}</p>
              </motion.div>

              <motion.div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center text-center" initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              delay: 0.3
            }}>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                  <UserCheck className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{t('guides.features.locals.title')}</h3>
                <p className="text-gray-600">{t('guides.features.locals.description')}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services and Benefits */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">{t('guides.benefits.title')}</h2>
                <p className="text-lg text-gray-600">{t('guides.benefits.description')}</p>
              </div>

              <div className="space-y-6">
                <Card className="shadow-sm border-gray-100">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="mr-4 bg-red-100 p-3 rounded-full text-red-600">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{t('guides.benefits.expertKnowledge.title')}</h3>
                        <p className="text-gray-600">{t('guides.benefits.expertKnowledge.description')}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm border-gray-100">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="mr-4 bg-red-100 p-3 rounded-full text-red-600">
                        <ScreenShare className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{t('guides.benefits.exclusiveExperiences.title')}</h3>
                        <p className="text-gray-600">{t('guides.benefits.exclusiveExperiences.description')}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm border-gray-100">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="mr-4 bg-red-100 p-3 rounded-full text-red-600">
                        <ShieldCheck className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{t('guides.benefits.safety.title')}</h3>
                        <p className="text-gray-600">{t('guides.benefits.safety.description')}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm border-gray-100">
                  <CardContent className="p-6">
                    <div className="flex items-start">
                      <div className="mr-4 bg-red-100 p-3 rounded-full text-red-600">
                        <MessageSquareHeart className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{t('guides.benefits.personalizedAttention.title')}</h3>
                        <p className="text-gray-600">{t('guides.benefits.personalizedAttention.description')}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">{t('guides.cta.title')}</h2>
              <p className="mb-8 text-lg">{t('guides.cta.description')}</p>

              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
                <Button className="bg-white text-red-600 hover:bg-gray-100 text-lg py-6">
                  <Link to="/contacto" className="w-full">{t('guides.cta.requestGuide')}</Link>
                </Button>
                <Button variant="outline" className="border-white text-lg py-6 text-neutral-950 bg-slate-50">
                  <Link to="/tours" className="w-full">{t('guides.cta.viewTours')}</Link>
                </Button>
              </div>

              <p className="mt-6 text-sm opacity-80">{t('guides.cta.includes')}</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>;
};
export default GuiasPage;
