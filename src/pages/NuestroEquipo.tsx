
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const NuestroEquipo = () => {
  const { t } = useTranslation('nuestro-equipo');

  // Updated team member list with translation keys
  const teamMembers = [{
    id: 1,
    name: t('nuestroEquipo.team.roger.name'),
    position: t('nuestroEquipo.team.roger.position'),
    bio: t('nuestroEquipo.team.roger.bio'),
    image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/90ed0b20-2053-4f7e-8174-d79aecb72570.png",
    specialties: t('nuestroEquipo.team.roger.specialties', { returnObjects: true }) as string[]
  }, {
    id: 2,
    name: t('nuestroEquipo.team.sara.name'),
    position: t('nuestroEquipo.team.sara.position'),
    bio: t('nuestroEquipo.team.sara.bio'),
    image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/3d89df83-cdb0-415b-895d-34eceff799e8.png",
    specialties: t('nuestroEquipo.team.sara.specialties', { returnObjects: true }) as string[]
  }, {
    id: 3,
    name: t('nuestroEquipo.team.alvaro.name'),
    position: t('nuestroEquipo.team.alvaro.position'),
    bio: t('nuestroEquipo.team.alvaro.bio'),
    image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/c7bf7137-53cb-4df2-b3a1-86dd4a263ab5.png",
    specialties: t('nuestroEquipo.team.alvaro.specialties', { returnObjects: true }) as string[]
  }, {
    id: 4,
    name: t('nuestroEquipo.team.jorge.name'),
    position: t('nuestroEquipo.team.jorge.position'),
    bio: t('nuestroEquipo.team.jorge.bio'),
    image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/a2749ef4-1093-4c88-bed2-70781d83d12c.png",
    specialties: t('nuestroEquipo.team.jorge.specialties', { returnObjects: true }) as string[]
  }, {
    id: 5,
    name: t('nuestroEquipo.team.sebas.name'),
    position: t('nuestroEquipo.team.sebas.position'),
    bio: t('nuestroEquipo.team.sebas.bio'),
    image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/4bbdf2a4-0694-4fb4-b75d-545d22f7b1c9.png",
    specialties: t('nuestroEquipo.team.sebas.specialties', { returnObjects: true }) as string[]
  }, {
    id: 6,
    name: t('nuestroEquipo.team.sandra.name'),
    position: t('nuestroEquipo.team.sandra.position'),
    bio: t('nuestroEquipo.team.sandra.bio'),
    image: "https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets/5382c96d-34e4-46cb-bf9d-1c8dc243a4cc.png",
    specialties: t('nuestroEquipo.team.sandra.specialties', { returnObjects: true }) as string[]
  }];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>{t('nuestroEquipo.meta.title')}</title>
        <meta name="description" content={t('nuestroEquipo.meta.description')} />
        <link rel="canonical" href="https://descubresuiza.com/nuestro-equipo" />
      </Helmet>
      
      <Header />
      
      {/* Hero Section with improved parallax effect */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
          <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e" alt="Swiss mountain landscape" className="w-full h-full object-cover scale-110 animate-subtle-zoom" style={{
          transform: "scale(1.05)"
        }} />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white mb-4 animate-fade-in">
              {t('nuestroEquipo.hero.badge')}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in">
              {t('nuestroEquipo.hero.title')}
            </h1>
            <p className="text-lg md:text-xl text-white/90 animate-fade-in">
              {t('nuestroEquipo.hero.description')}
            </p>
          </div>
        </div>
      </section>
      
      {/* Team Members Section with improved layout and centered photos */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 max-w-3xl mx-auto text-center">
            <span className="inline-block bg-red-100 text-red-800 text-sm font-medium px-4 py-1.5 rounded-full mb-3">
              {t('nuestroEquipo.section.badge')}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">
              {t('nuestroEquipo.section.title')}
            </h2>
            <p className="text-lg text-gray-600">
              {t('nuestroEquipo.section.description')}
            </p>
            <div className="w-20 h-1 bg-red-600 mx-auto my-6"></div>
            <p className="text-lg text-gray-600">
              {t('nuestroEquipo.section.additionalText')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {teamMembers.map(member => (
              <Card key={member.id} className="overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-none shadow-lg rounded-xl">
                <div className="relative h-80">
                  <img 
                    src={member.image} 
                    alt={`${member.name} - ${member.position}`} 
                    className="w-full h-full object-cover object-top" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white">{member.name}</h3>
                    <p className="text-white/90 font-medium">{member.position}</p>
                  </div>
                </div>
                
                <CardContent className="p-6 bg-white">
                  <p className="text-gray-700 mb-6 line-clamp-4 sm:line-clamp-none">
                    {member.bio}
                  </p>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                      <span className="w-6 h-0.5 bg-red-600 mr-2"></span>
                      {t('nuestroEquipo.common.specialties')}
                    </h4>
                    <ul className="space-y-2">
                      {member.specialties.map((specialty, idx) => (
                        <li key={idx} className="flex items-start">
                          <div className="rounded-full bg-red-100 p-1 mr-3 mt-0.5">
                            <Check className="h-4 w-4 text-red-600" />
                          </div>
                          <span className="text-gray-600">{specialty}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Credentials and Experience Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-red-600 to-red-700 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-8 md:p-12 text-white">
              <div className="flex justify-center mb-8">
                <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center">
                  <span className="text-3xl font-bold">5+</span>
                </div>
              </div>
              
              <h2 className="text-3xl font-bold mb-6 text-center">
                {t('nuestroEquipo.credentials.title')}
              </h2>
              <div className="space-y-4">
                <p className="text-white/90 text-center md:text-lg">
                  {t('nuestroEquipo.credentials.description1')}
                </p>
                <p className="text-white/90 text-center md:text-lg">
                  {t('nuestroEquipo.credentials.description2')}
                </p>
                <p className="text-white/90 text-center md:text-lg">
                  {t('nuestroEquipo.credentials.description3')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Join Our Team Banner */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
            <div className="md:flex">
              <div className="md:w-1/2 bg-gradient-to-br from-red-600 to-red-700 p-10 text-white">
                <h3 className="text-2xl font-bold mb-4">
                  {t('nuestroEquipo.joinTeam.title')}
                </h3>
                <p className="text-white/90 mb-6">
                  {t('nuestroEquipo.joinTeam.description')}
                </p>
                <Link to="/contacto" className="inline-block">
                  <Button className="bg-white text-red-600 hover:bg-red-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 border-none">
                    {t('nuestroEquipo.joinTeam.button')}
                  </Button>
                </Link>
              </div>
              <div className="md:w-1/2 p-10">
                <h3 className="text-2xl font-bold mb-4">
                  {t('nuestroEquipo.joinTeam.valuesTitle')}
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="rounded-full bg-red-100 p-1.5 mr-3 mt-0.5">
                      <Check className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <span className="font-medium text-gray-900">
                        {t('nuestroEquipo.joinTeam.values.passion.title')}
                      </span>
                      <p className="text-gray-600 text-sm mt-1">
                        {t('nuestroEquipo.joinTeam.values.passion.description')}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="rounded-full bg-red-100 p-1.5 mr-3 mt-0.5">
                      <Check className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <span className="font-medium text-gray-900">
                        {t('nuestroEquipo.joinTeam.values.excellence.title')}
                      </span>
                      <p className="text-gray-600 text-sm mt-1">
                        {t('nuestroEquipo.joinTeam.values.excellence.description')}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="rounded-full bg-red-100 p-1.5 mr-3 mt-0.5">
                      <Check className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <span className="font-medium text-gray-900">
                        {t('nuestroEquipo.joinTeam.values.authenticity.title')}
                      </span>
                      <p className="text-gray-600 text-sm mt-1">
                        {t('nuestroEquipo.joinTeam.values.authenticity.description')}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default NuestroEquipo;
