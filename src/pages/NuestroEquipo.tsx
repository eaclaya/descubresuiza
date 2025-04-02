
import { Helmet } from "react-helmet-async";
import { Mail, Linkedin, Instagram, MapPin, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SwissProgressBar from "@/components/SwissProgressBar";

// Datos del equipo
const teamMembers = [
  {
    id: 1,
    name: "Roger",
    role: "CEO & Fundador",
    description: "Fundador y CEO de Descubre Suiza, Roger es el visionario detrás de este proyecto. Con una pasión innata por Suiza y su cultura, ha dedicado su energía a crear experiencias únicas que conectan a las personas con la belleza y los secretos de este país. Su enfoque innovador guía a todo el equipo hacia la excelencia, siempre con el objetivo de ofrecer lo mejor a nuestros clientes.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    socialMedia: {
      email: "roger@descubresuiza.com",
      linkedin: "https://linkedin.com/in/roger",
      instagram: "https://instagram.com/roger"
    },
    details: {
      languages: ["Español", "Inglés", "Alemán", "Italiano"],
      specialties: ["Estrategia", "Innovación", "Desarrollo de productos"],
      location: "Zürich, Suiza",
      experience: "15+ años en turismo"
    }
  },
  {
    id: 2,
    name: "Sara",
    role: "HR & Customer Service Manager",
    description: "Sara es el puente que conecta a nuestro equipo con las necesidades de nuestros clientes. Con una notable dedicación y empatía, se asegura de que cada miembro del equipo esté motivado y apoyado, mientras garantiza que nuestros visitantes reciban una atención cercana y personalizada. Su organización y dedicación son clave para mantener un ambiente de trabajo armonioso.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    socialMedia: {
      email: "sara@descubresuiza.com",
      linkedin: "https://linkedin.com/in/sara",
      instagram: "https://instagram.com/sara"
    },
    details: {
      languages: ["Español", "Inglés", "Francés"],
      specialties: ["Atención al cliente", "Gestión de personal", "Resolución de problemas"],
      location: "Lucerna, Suiza",
      experience: "8 años en servicio al cliente"
    }
  },
  {
    id: 3,
    name: "Álvaro",
    role: "Tour Guide",
    description: "Como el guía y conductor más veterano de la empresa, Álvaro cuenta con una sólida experiencia y conocimiento en el terreno. Domina el español y el inglés, y ha acompañado a numerosos viajeros, compartiendo historias y secretos que solo un experto local conoce. Su trayectoria y profesionalismo lo convierten en un pilar fundamental del equipo.",
    image: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    socialMedia: {
      email: "alvaro@descubresuiza.com",
      linkedin: "https://linkedin.com/in/alvaro",
      instagram: "https://instagram.com/alvaro"
    },
    details: {
      languages: ["Español", "Inglés", "Alemán"],
      specialties: ["Senderismo", "Historia local", "Gastronomía"],
      location: "Interlaken, Suiza",
      experience: "12 años como guía"
    }
  },
  {
    id: 4,
    name: "Jorge",
    role: "Tour Guide",
    description: "Con más de 15 años de experiencia en el sector turístico, Jorge transforma cada recorrido en una vivencia inolvidable. Habla español e inglés y domina la cultura local, mostrando los rincones más fascinantes de Suiza. Su pasión y entusiasmo hacen que cada viaje sea una experiencia única y llena de descubrimientos.",
    image: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    socialMedia: {
      email: "jorge@descubresuiza.com",
      linkedin: "https://linkedin.com/in/jorge",
      instagram: "https://instagram.com/jorge"
    },
    details: {
      languages: ["Español", "Inglés", "Francés"],
      specialties: ["Montañismo", "Fotografía", "Deportes de invierno"],
      location: "Zermatt, Suiza",
      experience: "15 años en turismo de aventura"
    }
  },
  {
    id: 5,
    name: "Sebas",
    role: "Tour Guide",
    description: "Con 10 años de experiencia en el sector de los transportes, Sebas es un guía que combina su dominio del español y el inglés con una gran habilidad para manejar la logística de cada salida. Su eficiencia y dedicación hacen que cada ruta sea cómoda, segura y esté llena de momentos memorables.",
    image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    socialMedia: {
      email: "sebas@descubresuiza.com",
      linkedin: "https://linkedin.com/in/sebas",
      instagram: "https://instagram.com/sebas"
    },
    details: {
      languages: ["Español", "Inglés", "Italiano"],
      specialties: ["Logística", "Conducción", "Primeros auxilios"],
      location: "Ginebra, Suiza",
      experience: "10 años en transporte turístico"
    }
  },
  {
    id: 6,
    name: "Sandra",
    role: "Photographer & Social Media Manager",
    description: "Fotógrafa apasionada y creadora de contenido, Sandra es la encargada de capturar los momentos más especiales de tu viaje. Con un ojo creativo, da vida a las imágenes de la compañía y gestiona nuestras redes sociales. Su talento y dedicación son clave para mostrar la esencia de lo que hacemos.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    socialMedia: {
      email: "sandra@descubresuiza.com",
      linkedin: "https://linkedin.com/in/sandra",
      instagram: "https://instagram.com/sandra"
    },
    details: {
      languages: ["Español", "Inglés", "Alemán"],
      specialties: ["Fotografía", "Social Media", "Diseño gráfico"],
      location: "Berna, Suiza",
      experience: "7 años en marketing digital"
    }
  }
];

const NuestroEquipo = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Nuestro Equipo | Guías Expertos en Suiza | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Conoce al equipo de Descubre Suiza ✓ Guías locales expertos ✓ Apasionados por mostrar la belleza de Suiza ✓ Experiencia y profesionalismo ✓ Atención personalizada" 
        />
        <meta property="og:title" content="Nuestro Equipo | Guías Expertos en Suiza | Descubre Suiza" />
        <meta property="og:description" content="Conoce al equipo de Descubre Suiza ✓ Guías locales expertos ✓ Apasionados por mostrar la belleza de Suiza ✓ Experiencia y profesionalismo ✓ Atención personalizada" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/nuestro-equipo" />
        <meta property="og:image" content="/lovable-uploads/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png" />
        <link rel="canonical" href="https://descubresuiza.com/nuestro-equipo" />
      </Helmet>
      
      <Header />
      
      {/* Barra de progreso */}
      <div className="fixed top-16 md:top-[6.25rem] left-0 right-0 z-40">
        <SwissProgressBar />
      </div>
      
      {/* Hero Section */}
      <section className="relative bg-red-600 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <img 
            src="https://images.unsplash.com/photo-1625402440019-57c5e2f7eb31?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Equipo en los Alpes Suizos" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Nuestro Equipo</h1>
            <p className="text-lg md:text-xl mb-8">
              Conoce a las personas apasionadas que harán de tu viaje a Suiza una experiencia inolvidable
            </p>
          </div>
        </div>
        
        {/* Decoración geométrica inspirada en diseño suizo */}
        <div className="absolute bottom-0 left-0 w-full h-16 md:h-24">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-full">
            <path 
              d="M1200 0L0 0 598.97 114.72 1200 0z" 
              fill="rgb(249 250 251)" 
              className="shape-fill"
            ></path>
          </svg>
        </div>
      </section>
      
      {/* Introducción */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">En Descubre Suiza, creemos que la clave de una experiencia inolvidable radica en el talento y la dedicación de nuestro equipo.</h2>
            <p className="text-gray-600 text-lg">
              Cada uno de nuestros profesionales aporta su pasión, conocimiento y compromiso para que descubras lo mejor de Suiza. 
              Con años de experiencia y amor por este país, estamos aquí para hacer de tu viaje una experiencia extraordinaria.
            </p>
          </div>
        </div>
      </section>
      
      {/* Miembros del equipo */}
      <section className="py-12 md:py-16 bg-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Conoce a las personas que hacen esto posible</h2>
          
          <div className="grid grid-cols-1 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <div 
                key={member.id} 
                className={`bg-white rounded-xl shadow-md overflow-hidden ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } flex flex-col lg:flex-row`}
              >
                <div className="lg:w-1/3 h-64 lg:h-auto overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:w-2/3 p-6 md:p-8">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{member.name}</h3>
                    <p className="text-red-600 font-medium">{member.role}</p>
                  </div>
                  
                  <p className="text-gray-600 mb-6">
                    {member.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="h-4 w-4 mr-1 text-red-600" />
                      {member.details.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1 text-red-600" />
                      {member.details.experience}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Idiomas:</p>
                    <div className="flex flex-wrap gap-2">
                      {member.details.languages.map((language, i) => (
                        <span key={i} className="bg-red-50 text-red-600 text-xs px-2 py-1 rounded-full">
                          {language}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <p className="text-sm font-medium text-gray-700 mb-2">Especialidades:</p>
                    <div className="flex flex-wrap gap-2">
                      {member.details.specialties.map((specialty, i) => (
                        <span key={i} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <a 
                      href={`mailto:${member.socialMedia.email}`} 
                      className="text-gray-500 hover:text-red-600 transition-colors"
                      aria-label={`Enviar email a ${member.name}`}
                    >
                      <Mail className="h-5 w-5" />
                    </a>
                    <a 
                      href={member.socialMedia.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-gray-500 hover:text-blue-600 transition-colors"
                      aria-label={`LinkedIn de ${member.name}`}
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a 
                      href={member.socialMedia.instagram} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-gray-500 hover:text-pink-600 transition-colors"
                      aria-label={`Instagram de ${member.name}`}
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Valores del equipo */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Nuestros Valores</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-red-600">
                <h3 className="text-xl font-bold mb-3">Pasión por Suiza</h3>
                <p className="text-gray-600">
                  Amamos este país y nos apasiona compartir su belleza, cultura e historia con cada uno de nuestros visitantes.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-red-600">
                <h3 className="text-xl font-bold mb-3">Excelencia en el servicio</h3>
                <p className="text-gray-600">
                  Nos esforzamos por superar las expectativas en cada detalle, ofreciendo experiencias de la más alta calidad.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-red-600">
                <h3 className="text-xl font-bold mb-3">Atención personalizada</h3>
                <p className="text-gray-600">
                  Reconocemos que cada viajero es único, por eso adaptamos nuestros servicios a las necesidades y preferencias individuales.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-red-600">
                <h3 className="text-xl font-bold mb-3">Respeto por la naturaleza</h3>
                <p className="text-gray-600">
                  Promovemos un turismo sostenible que respeta y preserva los impresionantes paisajes naturales de Suiza.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Únete al equipo */}
      <section className="py-12 md:py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold mb-4">¿Te gustaría unirte a nuestro equipo?</h2>
              <p className="text-gray-300 mb-6">
                Si eres apasionado por Suiza, hablas varios idiomas y te encanta compartir experiencias con viajeros de todo el mundo, podría haber un lugar para ti en Descubre Suiza.
              </p>
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <ArrowRight className="mr-2 h-4 w-4" />
                Ver oportunidades
              </Button>
            </div>
            <div className="md:w-1/3">
              <img 
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80" 
                alt="Unirse al equipo" 
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA para reservar un tour */}
      <section className="py-12 md:py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Conoce Suiza con nuestro equipo de expertos</h2>
            <p className="text-lg mb-8">
              Déjanos mostrarte la mejor cara de Suiza con experiencias personalizadas y llenas de pasión por este increíble país.
            </p>
            <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-6 text-lg font-medium">
              Reserva tu experiencia ahora
            </Button>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default NuestroEquipo;
