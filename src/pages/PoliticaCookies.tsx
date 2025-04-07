
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const PoliticaCookies = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Política de Cookies | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Política de cookies de Descubre Suiza. Información sobre cómo utilizamos las cookies en nuestro sitio web." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-white">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Política de Cookies
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="mb-4">
                <strong>Última actualización:</strong> 6 de abril de 2025
              </p>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">¿Qué son las cookies?</h2>
                <p>
                  Las cookies son pequeños archivos de texto que se almacenan en su dispositivo (computadora, tablet o móvil) cuando visita un sitio web. Las cookies se utilizan ampliamente para hacer que los sitios web funcionen de manera más eficiente, así como para proporcionar información a los propietarios del sitio.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">¿Cómo utilizamos las cookies?</h2>
                <p className="mb-4">
                  Utilizamos diferentes tipos de cookies para mejorar su experiencia en nuestro sitio web:
                </p>
                <div className="table-responsive">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Tipo de cookie</TableHead>
                        <TableHead>Propósito</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Necesarias</TableCell>
                        <TableCell>Estas cookies son esenciales para que pueda utilizar las características básicas del sitio web, como mantener el inicio de sesión.</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Preferencias</TableCell>
                        <TableCell>Estas cookies nos permiten recordar información que cambia la forma en que se comporta o se ve el sitio, como su idioma preferido.</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Estadísticas</TableCell>
                        <TableCell>Estas cookies nos ayudan a entender cómo los visitantes interactúan con el sitio mediante la recopilación y el informe de información de forma anónima.</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Marketing</TableCell>
                        <TableCell>Estas cookies se utilizan para rastrear a los visitantes en los sitios web. La intención es mostrar anuncios relevantes y atractivos para el usuario individual.</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">Control de cookies</h2>
                <p className="mb-4">
                  Puede controlar y/o eliminar las cookies según lo desee. Puede eliminar todas las cookies que ya están en su dispositivo y puede configurar la mayoría de los navegadores para que no las acepten. Sin embargo, si lo hace, es posible que deba ajustar manualmente algunas preferencias cada vez que visite un sitio y que algunos servicios y funcionalidades no funcionen.
                </p>
                <div className="mt-8 space-y-2">
                  <Button className="w-full md:w-auto bg-red-600 hover:bg-red-700">
                    Aceptar todas las cookies
                  </Button>
                  <Button className="w-full md:w-auto" variant="outline">
                    Solo cookies necesarias
                  </Button>
                  <Button className="w-full md:w-auto" variant="outline">
                    Personalizar preferencias
                  </Button>
                </div>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">Cookies de terceros</h2>
                <p>
                  Nuestro sitio web también utiliza cookies de terceros, principalmente de servicios de análisis como Google Analytics y redes sociales como Facebook y Twitter. Estas cookies nos ayudan a comprender cómo utiliza nuestro sitio web y a mejorar su experiencia.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">Actualización de nuestra política de cookies</h2>
                <p>
                  Esta política de cookies puede actualizarse periódicamente para reflejar, por ejemplo, cambios en las cookies que utilizamos o por otros motivos operativos, legales o reglamentarios. Revise esta página regularmente para estar informado sobre nuestro uso de cookies y tecnologías relacionadas.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">Contacto</h2>
                <p>
                  Si tiene alguna pregunta sobre nuestro uso de cookies, por favor contáctenos en privacy@descubresuiza.com o a través de nuestro formulario de contacto en el sitio web.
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

export default PoliticaCookies;
