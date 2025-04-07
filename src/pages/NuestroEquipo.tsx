
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const NuestroEquipo = () => {
  // Lista actualizada de miembros del equipo
  const teamMembers = [
    {
      id: 1,
      name: "Roger",
      position: "CEO & Fundador",
      bio: "Fundador y CEO de Descubre Suiza, Roger es el visionario detrás de este proyecto. Con una pasión innata por Suiza y su cultura, ha dedicado su energía a crear experiencias únicas que conectan a las personas con la belleza y los secretos de este país. Su enfoque innovador guía a todo el equipo hacia la excelencia, siempre con el objetivo de ofrecer lo mejor a nuestros clientes.",
      image: "/lovable-uploads/90ed0b20-2053-4f7e-8174-d79aecb72570.png",
      specialties: ["Visión estratégica", "Innovación", "Conocimiento local"]
    },
    {
      id: 2,
      name: "Sara",
      position: "HR & Customer Service Manager",
      bio: "Sara es el puente que conecta a nuestro equipo con las necesidades de nuestros clientes. Con una notable dedicación y empatía, se asegura de que cada miembro del equipo esté motivado y apoyado, mientras garantiza que nuestros visitantes reciban una atención cercana y personalizada. Su organización y dedicación son clave para mantener un ambiente de trabajo armonioso.",
      image: "/lovable-uploads/3d89df83-cdb0-415b-895d-34eceff799e8.png",
      specialties: ["Gestión de personas", "Atención al cliente", "Resolución de problemas"]
    },
    {
      id: 3,
      name: "Álvaro",
      position: "Tour Guide",
      bio: "Como el guía y conductor más veterano de la empresa, Álvaro cuenta con una sólida experiencia y conocimiento en el terreno. Domina el español y el inglés, y ha acompañado a numerosos viajeros, compartiendo historias y secretos que solo un experto local conoce. Su trayectoria y profesionalismo lo convierten en un pilar fundamental del equipo.",
      image: "/lovable-uploads/c7bf7137-53cb-4df2-b3a1-86dd4a263ab5.png",
      specialties: ["Conocimiento local", "Multilingüe", "Atención personalizada"]
    },
    {
      id: 4,
      name: "Jorge",
      position: "Tour Guide",
      bio: "Con más de 15 años de experiencia en el sector turístico, Jorge transforma cada recorrido en una vivencia inolvidable. Habla español e inglés y domina la cultura local, mostrando los rincones más fascinantes de Suiza. Su pasión y entusiasmo hacen que cada viaje sea una experiencia única y llena de descubrimientos.",
      image: "/lovable-uploads/a2749ef4-1093-4c88-bed2-70781d83d12c.png",
      specialties: ["Historia local", "Rutas exclusivas", "Experiencias culturales"]
    },
    {
      id: 5,
      name: "Sebas",
      position: "Tour Guide",
      bio: "Con 10 años de experiencia en el sector de los transportes, Sebas es un guía que combina su dominio del español y el inglés con una gran habilidad para manejar la logística de cada salida. Su eficiencia y dedicación hacen que cada ruta sea cómoda, segura y esté llena de momentos memorables.",
      image: "/lovable-uploads/4bbdf2a4-0694-4fb4-b75d-545d22f7b1c9.png",
      specialties: ["Logística avanzada", "Rutas eficientes", "Atención al detalle"]
    },
    {
      id: 6,
      name: "Sandra",
      position: "Photographer & Social Media Manager",
      bio: "Fotógrafa apasionada y creadora de contenido, Sandra es la encargada de capturar los momentos más especiales de tu viaje. Con un ojo creativo, da vida a las imágenes de la compañía y gestiona nuestras redes sociales. Su talento y dedicación son clave para mostrar la esencia de lo que hacemos.",
      image: "/lovable-uploads/5382c96d-34e4-46cb-bf9d-1c8dc243a4cc.png",
      specialties: ["Fotografía profesional", "Gestión de redes sociales", "Creatividad visual"]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Nuestro Equipo | Descubre Suiza | Guías y Expertos</title>
        <meta 
          name="description" 
          content="Conoce a nuestro equipo de guías y profesionales en Descubre Suiza. Expertos locales apasionados por mostrar la verdadera esencia de Suiza." 
        />
        <link rel="canonical" href="https://descubresuiza.com/nuestro-equipo" />
      </Helmet>
      
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-red-600 text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-40"></div>
          <img 
            src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Equipo de Descubre Suiza" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Nuestro Equipo</h1>
            <p className="text-lg md:text-xl">
              En Descubre Suiza, creemos que la clave de una experiencia inolvidable radica en el talento y la dedicación de nuestro equipo. Cada uno de nuestros profesionales aporta su pasión, conocimiento y compromiso para que descubras lo mejor de Suiza. ¡Conoce a las personas que hacen esto posible!
            </p>
          </div>
        </div>
      </section>
      
      {/* Team Members Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Pasión y Experiencia en cada viaje</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center">
              Nuestro equipo está formado por guías locales y profesionales apasionados por Suiza, 
              su cultura, sus paisajes y su historia. Cada uno aporta su conocimiento y personalidad 
              para crear experiencias únicas y adaptadas a cada viajero.
            </p>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center mt-4">
              Además de nuestro equipo principal, contamos con profesionales adicionales que se unen 
              a nosotros durante temporadas de alta demanda, garantizando siempre la mejor atención 
              y calidad en nuestros servicios.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {teamMembers.map((member) => (
              <Card key={member.id} className="overflow-hidden transition-all duration-300 hover:shadow-lg border border-gray-200">
                <div className="relative h-80">
                  <img 
                    src={member.image} 
                    alt={`${member.name} - ${member.position}`} 
                    className={`w-full h-full object-cover ${member.name === "Roger" ? "object-center" : "object-center"}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-2xl font-bold text-white">{member.name}</h3>
                    <p className="text-white/90 font-medium">{member.position}</p>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <p className="text-gray-700 mb-6">
                    {member.bio}
                  </p>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Especialidades:</h4>
                    <ul className="space-y-2">
                      {member.specialties.map((specialty, idx) => (
                        <li key={idx} className="flex items-start">
                          <Check className="h-5 w-5 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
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
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Pasión, Profesionalidad y Compromiso</h2>
            <div className="prose prose-lg mx-auto text-gray-600">
              <p>
                Nuestro equipo de Descubre Suiza está compuesto por profesionales apasionados y dedicados que garantizan una experiencia inolvidable para cada cliente. Contamos con guías expertos que conocen cada rincón de Suiza y están deseosos de compartir sus conocimientos y vivencias contigo.
              </p>
              <p>
                Además, nuestros fotógrafos profesionales están a tu disposición para capturar cada momento especial de tu viaje, asegurando que te lleves recuerdos tangibles de tus aventuras.
              </p>
              <p>
                Con más de 15 años creando experiencias únicas y un 95% de satisfacción de nuestros clientes, en Descubre Suiza unimos pasión, profesionalidad y atención personalizada para que descubras la magia de este país de la forma más auténtica. ¡Estamos listos para acompañarte en tu próxima aventura!
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Join Our Team Banner */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2 bg-red-600 p-10 text-white">
                <h3 className="text-2xl font-bold mb-4">¿Te apasiona Suiza y el turismo?</h3>
                <p className="text-white/90 mb-6">
                  Si tienes experiencia en el sector turístico, conoces Suiza y te gustaría formar parte 
                  de un equipo dinámico y apasionado, nos encantaría conocerte.
                </p>
                <Link to="/contacto">
                  <Button variant="outline" className="border-white text-white hover:bg-white/10">
                    Contáctanos
                  </Button>
                </Link>
              </div>
              <div className="md:w-1/2 p-10">
                <h3 className="text-2xl font-bold mb-4">Valores que nos definen</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-red-600 mr-2 mt-1" />
                    <div>
                      <span className="font-medium text-gray-900">Pasión</span>
                      <p className="text-gray-600 text-sm">
                        Amamos lo que hacemos y lo transmitimos en cada experiencia.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-red-600 mr-2 mt-1" />
                    <div>
                      <span className="font-medium text-gray-900">Excelencia</span>
                      <p className="text-gray-600 text-sm">
                        Buscamos la perfección en cada detalle de nuestros tours.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-red-600 mr-2 mt-1" />
                    <div>
                      <span className="font-medium text-gray-900">Autenticidad</span>
                      <p className="text-gray-600 text-sm">
                        Creamos experiencias genuinas alejadas del turismo masificado.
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
