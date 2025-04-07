import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Check, Users, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SwissProgressBar from "@/components/SwissProgressBar";

const SobreNosotros = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Sobre Nosotros | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Conoce la historia y el equipo detrás de Descubre Suiza, tu agencia de tours especializada en experiencias únicas en Suiza." 
        />
        <link rel="canonical" href="https://descubresuiza.com/sobre-nosotros" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow">
        <section className="relative h-[500px] overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <img 
            src="/lovable-uploads/24704502-60c3-45e2-9c42-788ce8d52347.png" 
            alt="Paisaje de Suiza" 
            className="w-full h-full object-cover"
          />
          
          <div className="absolute inset-0 flex items-center justify-center text-center text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Sobre Descubre Suiza</h1>
              <p className="text-lg md:text-xl max-w-3xl mx-auto">
                Más que una agencia de tours, somos un equipo apasionado por compartir la magia de Suiza, creando experiencias inolvidables que te conectan con el corazón de este país alpino.
              </p>
            </div>
          </div>
        </section>
        
        {/* Barra de progreso */}
        <div className="fixed top-16 md:top-[6.25rem] left-0 right-0 z-40">
          <SwissProgressBar />
        </div>
        
        {/* Hero Section */}
        <section className="relative bg-red-600 text-white py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-black opacity-50"></div>
            <img 
              src="https://images.unsplash.com/photo-1499678329028-101435549a4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
              alt="Paisaje de los Alpes Suizos" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Sobre Nosotros</h1>
              <p className="text-lg md:text-xl mb-8">
                Más de 15 años creando experiencias únicas e inolvidables en los Alpes Suizos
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
        
        {/* Nuestra Historia */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold mb-6">Nuestra Historia</h2>
                <p className="text-gray-600 mb-4">
                  Nacimos en 2008 con la pasión de mostrar la belleza de Suiza a viajeros de habla hispana. 
                  Desde entonces, hemos guiado a miles de personas a través de los paisajes más impresionantes 
                  de los Alpes Suizos.
                </p>
                <p className="text-gray-600 mb-4">
                  Lo que comenzó como un pequeño equipo de guías locales apasionados por su país, ha crecido 
                  hasta convertirse en la empresa de referencia para viajeros de España y Latinoamérica que 
                  buscan descubrir la magia de Suiza.
                </p>
                <p className="text-gray-600 mb-4">
                  Nuestra sede está en Zürich, pero operamos en toda Suiza, ofreciendo tours y experiencias 
                  que combinan los destinos más emblemáticos con esos rincones secretos que solo los locales conocen.
                </p>
                <div className="flex items-center mt-8 space-x-4">
                  <div className="bg-red-100 rounded-lg px-4 py-3 text-center">
                    <div className="text-3xl font-bold text-red-600">15+</div>
                    <div className="text-sm text-gray-600">Años de experiencia</div>
                  </div>
                  <div className="bg-red-100 rounded-lg px-4 py-3 text-center">
                    <div className="text-3xl font-bold text-red-600">10k+</div>
                    <div className="text-sm text-gray-600">Clientes satisfechos</div>
                  </div>
                  <div className="bg-red-100 rounded-lg px-4 py-3 text-center">
                    <div className="text-3xl font-bold text-red-600">500+</div>
                    <div className="text-sm text-gray-600">Tours realizados</div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80" 
                  alt="Paisaje de montañas en Suiza" 
                  className="rounded-lg shadow-lg"
                />
                <div className="absolute -bottom-10 -right-10 bg-red-600 text-white p-8 rounded-lg shadow-xl hidden md:block">
                  <div className="text-4xl font-bold">2008</div>
                  <div className="text-lg">Año de fundación</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Nuestros Valores */}
        <section className="py-12 md:py-16 bg-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Nuestros Valores</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Estos son los principios que guían nuestro trabajo día a día y que nos comprometen a ofrecer experiencias excepcionales.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-600">
                <h3 className="text-xl font-bold mb-4">Excelencia en el servicio</h3>
                <p className="text-gray-600 mb-4">
                  Nos esforzamos por superar las expectativas en cada detalle, con atención personalizada y un compromiso constante con la calidad.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Atención meticulosa a cada detalle</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Servicios adaptados a necesidades específicas</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-600">
                <h3 className="text-xl font-bold mb-4">Respeto por la naturaleza</h3>
                <p className="text-gray-600 mb-4">
                  Promovemos el turismo sostenible, respetando y preservando los impresionantes paisajes naturales de Suiza para las generaciones futuras.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Prácticas de turismo sostenible</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Colaboración con iniciativas de conservación</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-600">
                <h3 className="text-xl font-bold mb-4">Pasión por compartir la cultura</h3>
                <p className="text-gray-600 mb-4">
                  Nos apasiona transmitir las tradiciones, la historia y la forma de vida suiza de manera auténtica y cercana.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Experiencias culturales auténticas</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Guías con profundo conocimiento local</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-600">
                <h3 className="text-xl font-bold mb-4">Innovación constante</h3>
                <p className="text-gray-600 mb-4">
                  Buscamos continuamente nuevas formas de mejorar y enriquecer nuestras experiencias de viaje, incorporando nuevas tecnologías y tendencias.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Actualización constante de rutas y experiencias</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Integración de tecnologías para mejorar la experiencia</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        
        {/* Nuestro Equipo (Resumen) */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Nuestro Equipo</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Un grupo de profesionales apasionados por Suiza, con amplia experiencia y dedicación por ofrecer experiencias inolvidables.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <div className="relative h-[300px]">
                  <img 
                    src="/lovable-uploads/90ed0b20-2053-4f7e-8174-d79aecb72570.png" 
                    alt="Roger - CEO" 
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-xl font-bold text-white">Roger</h3>
                    <p className="text-white/80">CEO & Fundador</p>
                  </div>
                </div>
                
                <div className="relative h-[300px]">
                  <img 
                    src="/lovable-uploads/3d89df83-cdb0-415b-895d-34eceff799e8.png" 
                    alt="Sara - HR & Customer Service" 
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-xl font-bold text-white">Sara</h3>
                    <p className="text-white/80">HR & Customer Service</p>
                  </div>
                </div>
                
                <div className="relative h-[300px] hidden lg:block">
                  <img 
                    src="/lovable-uploads/c7bf7137-53cb-4df2-b3a1-86dd4a263ab5.png" 
                    alt="Álvaro - Tour Guide" 
                    className="w-full h-full object-cover object-center"
                  />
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
                    <span>Equipo de profesionales</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-5 w-5 mr-2 text-red-600" />
                    <span>15+ años de experiencia combinada</span>
                  </div>
                </div>
                <Link to="/nuestro-equipo">
                  <Button className="bg-red-600 hover:bg-red-700">
                    <span>Conoce a todo el equipo</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        
        {/* Testimonios */}
        <section className="py-12 md:py-16 bg-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Lo que dicen nuestros clientes</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                La satisfacción de nuestros clientes es nuestro mejor aval. Estas son algunas de sus experiencias.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <blockquote className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400 flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 italic mb-4">
                  "Una experiencia maravillosa. Nuestro guía Jorge conocía cada rincón y nos mostró lugares que nunca hubiéramos encontrado por nuestra cuenta. Volveremos seguro."
                </p>
                <div className="font-medium">Laura y Pedro</div>
                <div className="text-sm text-gray-500">Madrid, España</div>
              </blockquote>
              
              <blockquote className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400 flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 italic mb-4">
                  "El viaje superó todas nuestras expectativas. La organización fue impecable y la atención personalizada. Sandra capturó momentos inolvidables que ahora son recuerdos preciados."
                </p>
                <div className="font-medium">Familia Rodríguez</div>
                <div className="text-sm text-gray-500">Buenos Aires, Argentina</div>
              </blockquote>
              
              <blockquote className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400 flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 italic mb-4">
                  "He viajado mucho, pero pocas veces he encontrado un servicio tan profesional y cercano a la vez. Álvaro conoce cada sendero de los Alpes y hace que te sientas seguro en todo momento."
                </p>
                <div className="font-medium">Carlos Méndez</div>
                <div className="text-sm text-gray-500">Ciudad de México, México</div>
              </blockquote>
            </div>
          </div>
        </section>
        
        {/* CTA */}
        <section className="py-12 md:py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">¿Listo para descubrir Suiza con nosotros?</h2>
              <p className="text-lg mb-8">
                Déjanos mostrarte la verdadera Suiza, con experiencias personalizadas que se adaptan a tus intereses y necesidades.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button className="bg-white text-red-600 hover:bg-gray-100">
                  Ver nuestros tours
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white/10">
                  Contactar ahora
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default SobreNosotros;
