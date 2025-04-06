
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const TerminosCondiciones = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Términos y Condiciones | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Términos y condiciones de uso de los servicios de Descubre Suiza. Conozca nuestras políticas y acuerdos contractuales." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-white">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Términos y Condiciones
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="mb-4">
                <strong>Última actualización:</strong> 6 de abril de 2025
              </p>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">1. Introducción</h2>
                <p>
                  Estos Términos y Condiciones rigen el uso de los servicios proporcionados por Descubre Suiza, incluyendo nuestro sitio web y servicios de tours. Al acceder o utilizar nuestros servicios, usted acepta estar sujeto a estos términos.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">2. Reservas y Pagos</h2>
                <p className="mb-4">
                  Para confirmar una reserva, se requiere un depósito del 30% del valor total del tour. El saldo restante debe pagarse al menos 15 días antes de la fecha de inicio del tour.
                </p>
                <p>
                  Aceptamos pagos mediante tarjeta de crédito, transferencia bancaria y otros métodos especificados en el proceso de reserva. Todos los precios están expresados en Francos Suizos (CHF) e incluyen el IVA aplicable.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">3. Política de Cancelación</h2>
                <ul className="list-disc pl-6 mb-4">
                  <li>Cancelaciones realizadas más de 30 días antes de la fecha del tour: reembolso completo menos gastos administrativos (5%).</li>
                  <li>Cancelaciones entre 15 y 30 días antes del tour: reembolso del 50%.</li>
                  <li>Cancelaciones realizadas menos de 15 días antes del tour: no hay reembolso.</li>
                  <li>En caso de circunstancias excepcionales (enfermedad grave, fallecimiento familiar), evaluaremos cada caso individualmente.</li>
                </ul>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">4. Modificaciones</h2>
                <p>
                  Las modificaciones de reservas están sujetas a disponibilidad y pueden incurrir en cargos adicionales. Cualquier cambio debe solicitarse por escrito a info@descubresuiza.com.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">5. Responsabilidades de Descubre Suiza</h2>
                <p className="mb-4">
                  Nos comprometemos a proporcionar los servicios tal como se describen en nuestro sitio web y en la confirmación de reserva. En caso de cambios inevitables debido a circunstancias fuera de nuestro control, haremos todo lo posible para ofrecer alternativas equivalentes.
                </p>
                <p>
                  Nos reservamos el derecho de modificar el itinerario debido a condiciones climáticas adversas, cierres de atracciones u otras situaciones imprevistas, siempre priorizando la seguridad de nuestros clientes.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">6. Responsabilidades del Cliente</h2>
                <p className="mb-4">
                  El cliente es responsable de:
                </p>
                <ul className="list-disc pl-6 mb-4">
                  <li>Proporcionar información correcta y completa al realizar la reserva.</li>
                  <li>Poseer documentos de viaje válidos (pasaporte, visados si son necesarios).</li>
                  <li>Seguir las indicaciones del guía durante los tours.</li>
                  <li>Respetar las leyes y regulaciones locales.</li>
                  <li>Contratar un seguro de viaje adecuado.</li>
                </ul>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">7. Limitación de Responsabilidad</h2>
                <p>
                  Descubre Suiza no se hace responsable de pérdidas, daños, lesiones, retrasos o gastos adicionales resultantes de causas fuera de nuestro control, incluidos pero no limitados a desastres naturales, huelgas, actos terroristas, cambios en horarios de transportes públicos, etc.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">8. Legislación Aplicable</h2>
                <p>
                  Estos términos y condiciones se rigen por la legislación suiza. Cualquier disputa derivada de estos términos será sometida a la jurisdicción exclusiva de los tribunales de Zúrich, Suiza.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">9. Contacto</h2>
                <p>
                  Para cualquier consulta relacionada con estos Términos y Condiciones, por favor contáctenos en legal@descubresuiza.com o a través de nuestro formulario de contacto en el sitio web.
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

export default TerminosCondiciones;
