
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const PoliticaPrivacidad = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Política de Privacidad | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Política de privacidad de Descubre Suiza. Conozca cómo recopilamos, utilizamos y protegemos su información personal." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-white">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Política de Privacidad
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="mb-4">
                <strong>Última actualización:</strong> 6 de abril de 2025
              </p>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">1. Introducción</h2>
                <p>
                  Bienvenido a Descubre Suiza. Valoramos y respetamos su privacidad. Esta Política de Privacidad explica cómo recopilamos, utilizamos y protegemos la información personal que usted nos proporciona cuando utiliza nuestro sitio web y servicios.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">2. Información que recopilamos</h2>
                <p className="mb-4">
                  Podemos recopilar los siguientes tipos de información:
                </p>
                <ul className="list-disc pl-6 mb-4">
                  <li>Información de identificación personal como nombre, dirección de correo electrónico, número de teléfono cuando realiza una reserva o nos contacta.</li>
                  <li>Información de pago cuando realiza una transacción con nosotros.</li>
                  <li>Información técnica como dirección IP, tipo de navegador, proveedor de servicios de internet, páginas de referencia/salida, sistema operativo, fecha/hora y datos de clickstream.</li>
                  <li>Información de cookies y tecnologías similares.</li>
                </ul>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">3. Cómo utilizamos su información</h2>
                <p className="mb-4">Utilizamos la información recopilada para:</p>
                <ul className="list-disc pl-6 mb-4">
                  <li>Procesar y gestionar sus reservas y solicitudes.</li>
                  <li>Proporcionar y mantener nuestros servicios.</li>
                  <li>Notificarle sobre cambios en nuestros servicios.</li>
                  <li>Proporcionar atención al cliente.</li>
                  <li>Mejorar nuestro sitio web y servicios.</li>
                  <li>Enviar comunicaciones promocionales si ha dado su consentimiento.</li>
                </ul>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">4. Compartir información</h2>
                <p>
                  No vendemos, comerciamos ni transferimos su información personal a terceros sin su consentimiento, excepto a aquellos que nos ayudan a operar nuestro sitio web, realizar nuestro negocio o brindarle servicio, siempre que esas partes acuerden mantener esta información confidencial.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">5. Seguridad de los datos</h2>
                <p>
                  Implementamos medidas de seguridad adecuadas para proteger su información personal contra acceso no autorizado, alteración, divulgación o destrucción.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">6. Sus derechos</h2>
                <p className="mb-4">Usted tiene derecho a:</p>
                <ul className="list-disc pl-6 mb-4">
                  <li>Acceder a sus datos personales.</li>
                  <li>Corregir información inexacta.</li>
                  <li>Solicitar la eliminación de sus datos.</li>
                  <li>Oponerse al procesamiento de sus datos.</li>
                  <li>Solicitar la restricción del procesamiento de sus datos.</li>
                  <li>Solicitar la portabilidad de sus datos.</li>
                </ul>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">7. Contacto</h2>
                <p>
                  Si tiene alguna pregunta sobre esta Política de Privacidad, por favor contáctenos en privacy@descubresuiza.com o a través de nuestro formulario de contacto en el sitio web.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PoliticaPrivacidad;
