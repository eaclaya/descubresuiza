
const Footer = () => {
  return (
    <footer className="bg-gray-100 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4 text-red-600">Descubre Suiza</h3>
            <p className="text-sm text-gray-600 mb-4">
              Tours personalizados para descubrir la belleza y cultura de Suiza con guías expertos en español.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Destinos</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-600">Alpes Suizos</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-600">Lagos</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-600">Ciudades</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-600">Pueblos típicos</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Soporte</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-600">FAQ</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-600">Reservas</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-600">Contacto</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-600">Condiciones</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-600">Términos y condiciones</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-600">Política de privacidad</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-600">Cookies</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Descubre Suiza. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-red-600">
              Facebook
            </a>
            <a href="#" className="text-gray-400 hover:text-red-600">
              Twitter
            </a>
            <a href="#" className="text-gray-400 hover:text-red-600">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
