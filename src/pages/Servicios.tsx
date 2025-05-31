
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import ServicesHeader from "@/components/servicios/ServicesHeader";
import ServicesCardGrid from "@/components/servicios/ServicesCardGrid";
import ServicesFeatures from "@/components/servicios/ServicesFeatures";
import ServicesCTA from "@/components/servicios/ServicesCTA";
import PageLayout from "@/components/PageLayout";

const Servicios = () => {
  return (
    <PageLayout className="min-h-screen flex flex-col">
      <Helmet>
        <title>Exclusive Services in Switzerland | Discover Switzerland</title>
        <meta name="description" content="Customized tour services, private transfers, local guides, and professional photography in Switzerland. Experience Switzerland at its best with certified experts and exclusive attention." />
        <meta name="keywords" content="switzerland tourist services, private tours switzerland, guides switzerland, transfers switzerland, professional photography switzerland, personalized experiences switzerland" />
        <link rel="canonical" href="https://descubresuiza.com/en/services" />
        {/* Open Graph Tags */}
        <meta property="og:title" content="Exclusive Services in Switzerland | Discover Switzerland" />
        <meta property="og:description" content="Customized tour services, private transfers, local guides, and professional photography in Switzerland. Experience Switzerland at its best with certified experts and exclusive attention." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/en/services" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Exclusive Services in Switzerland | Discover Switzerland" />
        <meta name="twitter:description" content="Customized tour services, private transfers, local guides, and professional photography in Switzerland. Experience Switzerland at its best with certified experts and exclusive attention." />
        <meta name="twitter:image" content="https://descubresuiza.com/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Alternate languages, all should point to /en/services */}
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/services" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com/en/services" />
      </Helmet>

      <main className="flex-grow">
        <section className="py-8 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full mb-3">
                Since 2008
              </span>
              <h1 className="text-4xl font-bold mb-4">Exclusive Services in Switzerland</h1>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                At Discover Switzerland we are proud to offer a wide variety of experiences designed to make your visit to Switzerland unforgettable. With over 15 years of experience, we focus on creating unique memories through personalized tours and quality services.
              </p>
              <p className="mt-4 text-md text-gray-500 max-w-2xl mx-auto">
                Our local guides will accompany you every step of the way, sharing privileged knowledge about the culture, history and secrets of every corner you visit. We stand out for offering a completely personalized experience tailored to your interests and needs.
              </p>
            </div>
            <ServicesCardGrid />
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why choose our services?</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                At Discover Switzerland, we pride ourselves on offering more than just tours; we create memorable experiences that connect our clients with the culture, nature and history of Switzerland. With 95% satisfaction among our clients, we work every day to exceed expectations.
              </p>
            </div>
            <ServicesFeatures />
          </div>
        </section>
        
        <section className="py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold mb-6">Ready to experience Switzerland in a unique way?</h2>
              <p className="mb-8 text-lg">
                Contact us and start planning your personalized experience in Switzerland. Our team of local experts will be happy to help you create unforgettable memories.
              </p>
            </div>
            <ServicesCTA />
          </div>
        </section>
      </main>

      <Footer />
    </PageLayout>
  );
};

export default Servicios;
