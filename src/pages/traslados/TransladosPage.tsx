import React from "react";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import { useTranslation } from "react-i18next";

const TransladosPage = () => {
  const { t } = useTranslation();

  return (
    <PageLayout>
      <Helmet>
        <title>Servicios de Traslados | Descubre Suiza</title>
        <meta name="description" content="Servicios de traslados cómodos y seguros en Suiza" />
      </Helmet>

      <main className="container mx-auto px-4 py-8">
        <section className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {t("traslados.title")}
          </h1>
          <p className="text-gray-600">
            {t("traslados.description")}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            {t("traslados.servicesOffered")}
          </h2>
          <ul className="list-disc list-inside text-gray-600">
            <li>{t("traslados.airportTransfers")}</li>
            <li>{t("traslados.trainStationTransfers")}</li>
            <li>{t("traslados.hotelTransfers")}</li>
            <li>{t("traslados.privateTransfers")}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            {t("traslados.whyChooseUs")}
          </h2>
          <ul className="list-disc list-inside text-gray-600">
            <li>{t("traslados.comfortableVehicles")}</li>
            <li>{t("traslados.professionalDrivers")}</li>
            <li>{t("traslados.punctuality")}</li>
            <li>{t("traslados.personalizedService")}</li>
          </ul>
        </section>
      </main>
      
      <Footer />
    </PageLayout>
  );
};

export default TransladosPage;
