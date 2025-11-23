
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Check, Users, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SwissProgressBar from "@/components/SwissProgressBar";
import { useTranslation } from "react-i18next";

const SobreNosotros = () => {
  const { t } = useTranslation('sobre-nosotros');

  return (
    <div className="min-h-screen bg-gray-50 px-0 py-[80px]">
      <Helmet>
        <title>{t('sobreNosotros.meta.title')}</title>
        <meta name="description" content={t('sobreNosotros.meta.description')} />
        <meta property="og:title" content={t('sobreNosotros.meta.title')} />
        <meta property="og:description" content={t('sobreNosotros.meta.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/sobre-nosotros" />
        <meta property="og:image" content="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png" />
        <link rel="canonical" href="https://descubresuiza.com/sobre-nosotros" />
      </Helmet>
      
      <Header />
      
      {/* Progress Bar */}
      <div className="fixed top-16 md:top-[6.25rem] left-0 right-0 z-40">
        <SwissProgressBar />
      </div>
      
      {/* Hero Section */}
      <section className="relative bg-red-600 text-white py-20 overflow-hidden mx-0 px-0 md:py-[222px]">
        <div className="absolute inset-0 overflow-hidden my-0 py-0 px-0 mx-0">
          <div className="absolute inset-0 bg-black opacity-40 mx-0 py-[19px] px-[7px]"></div>
          <img src="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/60130944-7953-4dc1-b8bb-d0a6e7719167.png" alt="Railway bridge in Swiss winter landscape" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">{t('sobreNosotros.hero.title')}</h1>
            <p className="text-lg md:text-xl mb-8 drop-shadow-lg">{t('sobreNosotros.hero.description')}</p>
          </div>
        </div>
      </section>
      
      {/* Our Story */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-6">{t('sobreNosotros.story.title')}</h2>
              <p className="text-gray-600 mb-4">{t('sobreNosotros.story.description1')}</p>
              <p className="text-gray-600 mb-4">{t('sobreNosotros.story.description2')}</p>
              <p className="text-gray-600 mb-4">{t('sobreNosotros.story.description3')}</p>
              <div className="flex items-center mt-8 space-x-4">
                <div className="bg-red-100 rounded-lg px-4 py-3 text-center">
                  <div className="text-3xl font-bold text-red-600">5</div>
                  <div className="text-sm text-gray-600">{t('sobreNosotros.story.stats.experience')}</div>
                </div>
                <div className="bg-red-100 rounded-lg px-4 py-3 text-center">
                  <div className="text-3xl font-bold text-red-600">2,550+</div>
                  <div className="text-sm text-gray-600">{t('sobreNosotros.story.stats.tours')}</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img alt="Swiss mountain landscape" className="rounded-lg shadow-lg" src="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg" />
              <div className="absolute -bottom-10 -right-10 bg-red-600 text-white p-8 rounded-lg shadow-xl hidden md:block">
                <div className="text-4xl font-bold">2019</div>
                <div className="text-lg">{t('sobreNosotros.story.stats.founded')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Values */}
      <section className="py-12 md:py-16 bg-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{t('sobreNosotros.values.title')}</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('sobreNosotros.values.description')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-600">
              <h3 className="text-xl font-bold mb-4">{t('sobreNosotros.values.excellence.title')}</h3>
              <p className="text-gray-600 mb-4">{t('sobreNosotros.values.excellence.description')}</p>
              <ul className="space-y-2">
                {(t('sobreNosotros.values.excellence.points', { returnObjects: true }) as string[]).map((point, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-600">
              <h3 className="text-xl font-bold mb-4">{t('sobreNosotros.values.nature.title')}</h3>
              <p className="text-gray-600 mb-4">{t('sobreNosotros.values.nature.description')}</p>
              <ul className="space-y-2">
                {(t('sobreNosotros.values.nature.points', { returnObjects: true }) as string[]).map((point, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-600">
              <h3 className="text-xl font-bold mb-4">{t('sobreNosotros.values.culture.title')}</h3>
              <p className="text-gray-600 mb-4">{t('sobreNosotros.values.culture.description')}</p>
              <ul className="space-y-2">
                {(t('sobreNosotros.values.culture.points', { returnObjects: true }) as string[]).map((point, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-600">
              <h3 className="text-xl font-bold mb-4">{t('sobreNosotros.values.innovation.title')}</h3>
              <p className="text-gray-600 mb-4">{t('sobreNosotros.values.innovation.description')}</p>
              <ul className="space-y-2">
                {(t('sobreNosotros.values.innovation.points', { returnObjects: true }) as string[]).map((point, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Team */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{t('sobreNosotros.team.title')}</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('sobreNosotros.team.description')}
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              <div className="relative h-[300px]">
                <img src="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/90ed0b20-2053-4f7e-8174-d79aecb72570.png" alt="Roger - CEO" className="w-full h-full object-cover object-center object-top" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-xl font-bold text-white">Roger</h3>
                  <p className="text-white/80">CEO & Founder</p>
                </div>
              </div>
              
              <div className="relative h-[300px]">
                <img src="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/3d89df83-cdb0-415b-895d-34eceff799e8.png" alt="Sara - HR & Customer Service" className="w-full h-full object-cover object-center" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-xl font-bold text-white">Sara</h3>
                  <p className="text-white/80">HR & Customer Service</p>
                </div>
              </div>
              
              <div className="relative h-[300px] hidden lg:block">
                <img src="https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/c7bf7137-53cb-4df2-b3a1-86dd4a263ab5.png" alt="Álvaro - Tour Guide" className="w-full h-full object-cover object-center" />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-xl font-bold text-white">Álvaro</h3>
                  <p className="text-white/80">Tour Guide</p>
                </div>
              </div>
            </div>
            
            <div className="p-8 text-center">
              <div className="flex items-center justify-center mb-6 space-x-4">
                <div className="flex items-center text-gray-600">
                  <Users className="h-5 w-5 mr-2 text-red-600" />
                  <span>{t('sobreNosotros.team.stats.professional')}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="h-5 w-5 mr-2 text-red-600" />
                  <span>{t('sobreNosotros.team.stats.experience')}</span>
                </div>
              </div>
              {/* Temporalmente oculto mientras se actualiza el equipo */}
              <div className="inline-block opacity-50 cursor-not-allowed">
                <Button className="bg-red-600 hover:bg-red-700 opacity-50 cursor-not-allowed" disabled>
                  <span>{t('sobreNosotros.team.cta')}</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <p className="text-sm text-gray-500 mt-2">Actualizando información del equipo</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="py-12 md:py-16 bg-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">{t('sobreNosotros.testimonials.title')}</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('sobreNosotros.testimonials.description')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {(t('sobreNosotros.testimonials.reviews', { returnObjects: true }) as any[]).map((review, index) => (
              <blockquote key={index} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400 flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 italic mb-4">{review.text}</p>
                <div className="font-medium">{review.author}</div>
                <div className="text-sm text-gray-500">{review.location}</div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-12 md:py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">{t('sobreNosotros.cta.title')}</h2>
            <p className="text-lg mb-8">{t('sobreNosotros.cta.description')}</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button className="bg-white text-red-600 hover:bg-gray-100">
                {t('sobreNosotros.cta.buttons.tours')}
              </Button>
              <Button variant="outline" className="bg-white text-red-600 border-white hover:bg-white hover:text-red-700 hover:-translate-y-1 transition-transform border-2">
                {t('sobreNosotros.cta.buttons.contact')}
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default SobreNosotros;
