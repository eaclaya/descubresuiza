import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import React from "react";

const PoliticaPrivacidad = () => {
  return (
    <PageLayout>
      <Helmet>
        <title>Política de Privacidad | Descubre Suiza</title>
        <meta name="description" content="Política de privacidad de Descubre Suiza. Información sobre cómo protegemos y utilizamos tus datos personales." />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <div className="min-h-screen bg-white">
        <main className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
                Política de Privacidad
              </h1>

              <div className="text-gray-700">
                <p className="mb-4">
                  En Descubre Suiza, nos tomamos muy en serio la privacidad de
                  nuestros usuarios. Esta política de privacidad describe cómo
                  recopilamos, utilizamos y protegemos tu información personal.
                </p>

                <h2 className="text-2xl font-semibold mb-2">
                  Información que recopilamos
                </h2>
                <p className="mb-4">
                  Recopilamos información personal cuando te registras en nuestro
                  sitio, realizas una reserva, te suscribes a nuestro boletín
                  informativo o te pones en contacto con nosotros a través de
                  nuestro formulario de contacto. Esta información puede incluir
                  tu nombre, dirección de correo electrónico, número de teléfono
                  y detalles de tu reserva.
                </p>

                <h2 className="text-2xl font-semibold mb-2">
                  Cómo utilizamos tu información
                </h2>
                <p className="mb-4">
                  Utilizamos tu información personal para procesar tus reservas,
                  enviarte actualizaciones sobre tus viajes, responder a tus
                  consultas y proporcionarte información sobre nuestros servicios.
                  También podemos utilizar tu información para enviarte correos
                  electrónicos promocionales sobre nuevas ofertas y promociones,
                  pero solo si has dado tu consentimiento para recibir dichos
                  correos electrónicos.
                </p>

                <h2 className="text-2xl font-semibold mb-2">
                  Cómo protegemos tu información
                </h2>
                <p className="mb-4">
                  Implementamos medidas de seguridad técnicas y organizativas
                  para proteger tu información personal contra el acceso no
                  autorizado, la divulgación, la alteración o la destrucción.
                  Utilizamos cifrado SSL para proteger la información
                  confidencial que se transmite en línea y almacenamos tu
                  información personal en servidores seguros.
                </p>

                <h2 className="text-2xl font-semibold mb-2">
                  Divulgación a terceros
                </h2>
                <p className="mb-4">
                  No vendemos, intercambiamos ni transferimos de ninguna otra
                  manera tu información personal a terceros sin tu
                  consentimiento, excepto cuando sea necesario para proporcionarte
                  los servicios que has solicitado (por ejemplo, compartir tu
                  información con hoteles o proveedores de transporte para
                  procesar tu reserva).
                </p>

                <h2 className="text-2xl font-semibold mb-2">Cookies</h2>
                <p className="mb-4">
                  Utilizamos cookies para mejorar tu experiencia en nuestro sitio
                  web. Las cookies son pequeños archivos de texto que se almacenan
                  en tu ordenador cuando visitas nuestro sitio. Puedes desactivar
                  las cookies en la configuración de tu navegador, pero esto
                  puede afectar la funcionalidad de nuestro sitio.
                </p>

                <h2 className="text-2xl font-semibold mb-2">
                  Tus derechos
                </h2>
                <p className="mb-4">
                  Tienes derecho a acceder, corregir o eliminar tu información
                  personal. Si deseas ejercer alguno de estos derechos, ponte en
                  contacto con nosotros a través de nuestro formulario de
                  contacto.
                </p>

                <h2 className="text-2xl font-semibold mb-2">
                  Cambios en esta política de privacidad
                </h2>
                <p className="mb-4">
                  Nos reservamos el derecho de modificar esta política de
                  privacidad en cualquier momento. Te notificaremos cualquier
                  cambio publicando la nueva política en nuestro sitio web.
                </p>

                <h2 className="text-2xl font-semibold mb-2">Contacto</h2>
                <p className="mb-4">
                  Si tienes alguna pregunta sobre esta política de privacidad,
                  ponte en contacto con nosotros a través de nuestro formulario de
                  contacto o envíanos un correo electrónico a
                  info@descubresuiza.com.
                </p>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </PageLayout>
  );
};

export default PoliticaPrivacidad;
