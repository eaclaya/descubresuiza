
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Blog = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-red-600 mb-4">Blog</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Descubre consejos, historias y recomendaciones para tu viaje a Suiza.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Placeholder blog posts */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80" alt="Paisaje suizo" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Los mejores miradores de Suiza</h3>
                <p className="text-gray-600 mb-4">
                  Descubre los puntos panorámicos más impresionantes de los Alpes Suizos.
                </p>
                <div className="text-red-600 font-medium">Leer más →</div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80" alt="Tren suizo" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Guía de transporte en Suiza</h3>
                <p className="text-gray-600 mb-4">
                  Todo lo que necesitas saber sobre cómo moverte por Suiza de forma eficiente.
                </p>
                <div className="text-red-600 font-medium">Leer más →</div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80" alt="Restaurante suizo" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Gastronomía suiza: platos que debes probar</h3>
                <p className="text-gray-600 mb-4">
                  Un recorrido por los sabores y platos típicos que no puedes perderte en tu visita.
                </p>
                <div className="text-red-600 font-medium">Leer más →</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Blog;
