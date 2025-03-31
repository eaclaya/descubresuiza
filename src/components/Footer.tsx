
const Footer = () => {
  return (
    <footer className="bg-gray-100 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">AirFlex</h3>
            <p className="text-sm text-gray-600 mb-4">
              Auriculares premium diseñados para ofrecer la mejor experiencia de audio.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Productos</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">AirFlex Lite</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">AirFlex Pro</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">AirFlex Ultra</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Accesorios</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Soporte</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">FAQ</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Manuales</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Contacto</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Garantía</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-500 mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Términos y condiciones</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Política de privacidad</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-gray-900">Cookies</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} AirFlex. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-gray-500">
              Facebook
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-500">
              Twitter
            </a>
            <a href="#" className="text-gray-400 hover:text-gray-500">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
