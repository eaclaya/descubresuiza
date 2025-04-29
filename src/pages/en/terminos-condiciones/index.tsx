
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const TermsAndConditions_EN = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Terms and Conditions | Discover Switzerland</title>
        <meta 
          name="description" 
          content="Terms and conditions for using Discover Switzerland services. Learn about our policies and contractual agreements." 
        />
        <link rel="canonical" href="https://descubresuiza.com/en/terminos-condiciones" />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-white">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Terms and Conditions
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="mb-4">
                <strong>Last updated:</strong> April 6, 2025
              </p>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">1. Introduction</h2>
                <p>
                  These Terms and Conditions govern the use of services provided by Discover Switzerland, including our website and tour services. By accessing or using our services, you agree to be bound by these terms.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">2. Reservations and Payments</h2>
                <p className="mb-4">
                  To confirm a reservation, a deposit of 30% of the total tour value is required. The remaining balance must be paid at least 15 days before the tour start date.
                </p>
                <p>
                  We accept payments by credit card, bank transfer, and other methods specified in the booking process. All prices are expressed in Swiss Francs (CHF) and include applicable VAT.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">3. Cancellation Policy</h2>
                <ul className="list-disc pl-6 mb-4">
                  <li>Cancellations made more than 30 days before the tour date: full refund minus administrative expenses (5%).</li>
                  <li>Cancellations between 15 and 30 days before the tour: 50% refund.</li>
                  <li>Cancellations made less than 15 days before the tour: no refund.</li>
                  <li>In case of exceptional circumstances (serious illness, family death), we will evaluate each case individually.</li>
                </ul>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">4. Modifications</h2>
                <p>
                  Reservation modifications are subject to availability and may incur additional charges. Any changes must be requested in writing to info@discoverswitzerland.com.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">5. Discover Switzerland Responsibilities</h2>
                <p className="mb-4">
                  We are committed to providing services as described on our website and in the booking confirmation. In case of unavoidable changes due to circumstances beyond our control, we will do our best to offer equivalent alternatives.
                </p>
                <p>
                  We reserve the right to modify the itinerary due to adverse weather conditions, attraction closures, or other unforeseen situations, always prioritizing the safety of our customers.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">6. Client Responsibilities</h2>
                <p className="mb-4">
                  The client is responsible for:
                </p>
                <ul className="list-disc pl-6 mb-4">
                  <li>Providing correct and complete information when making the reservation.</li>
                  <li>Having valid travel documents (passport, visas if necessary).</li>
                  <li>Following the guide's instructions during tours.</li>
                  <li>Respecting local laws and regulations.</li>
                  <li>Getting appropriate travel insurance.</li>
                </ul>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">7. Limitation of Liability</h2>
                <p>
                  Discover Switzerland is not responsible for losses, damages, injuries, delays, or additional expenses resulting from causes beyond our control, including but not limited to natural disasters, weather conditions, strikes, civil disturbances, or government actions.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">8. Privacy and Data Protection</h2>
                <p>
                  The information provided by clients is protected under our Privacy Policy. We do not share personal information with third parties except when necessary to provide the contracted services.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">9. Applicable Law and Jurisdiction</h2>
                <p>
                  These Terms and Conditions are governed by the laws of Switzerland. Any dispute arising from these terms will be subject to the exclusive jurisdiction of the courts of Zurich.
                </p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">10. Contact</h2>
                <p>
                  If you have any questions about these Terms and Conditions, please contact us at info@discoverswitzerland.com or through our website contact form.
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

export default TermsAndConditions_EN;
