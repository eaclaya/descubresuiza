import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const PoliticaPrivacidad = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>
          {t("legal.privacy.title")}
        </title>
        <meta
          name="description"
          content={t("legal.privacy.description")}
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow bg-white">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t("legal.privacy.title")}
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="mb-4">
                <strong>{t("legal.privacy.lastUpdatedLabel")}</strong> {t("legal.privacy.lastUpdatedDate")}
              </p>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">{t("legal.privacy.introTitle")}</h2>
                <p>{t("legal.privacy.introText")}</p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">{t("legal.privacy.infoCollectedTitle")}</h2>
                <p className="mb-4">{t("legal.privacy.infoCollectedText")}</p>
                <ul className="list-disc pl-6 mb-4">
                  <li>{t("legal.privacy.personalInfo")}</li>
                  <li>{t("legal.privacy.paymentInfo")}</li>
                  <li>{t("legal.privacy.technicalInfo")}</li>
                  <li>{t("legal.privacy.cookiesInfo")}</li>
                </ul>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">{t("legal.privacy.useInfoTitle")}</h2>
                <p className="mb-4">{t("legal.privacy.useInfoText")}</p>
                <ul className="list-disc pl-6 mb-4">
                  <li>{t("legal.privacy.processRequests")}</li>
                  <li>{t("legal.privacy.provideService")}</li>
                  <li>{t("legal.privacy.notifyChanges")}</li>
                  <li>{t("legal.privacy.customerService")}</li>
                  <li>{t("legal.privacy.improveService")}</li>
                  <li>{t("legal.privacy.promotionalCommunications")}</li>
                </ul>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">{t("legal.privacy.shareInfoTitle")}</h2>
                <p>{t("legal.privacy.shareInfoText")}</p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">{t("legal.privacy.dataSecurityTitle")}</h2>
                <p>{t("legal.privacy.dataSecurityText")}</p>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">{t("legal.privacy.yourRightsTitle")}</h2>
                <p className="mb-4">{t("legal.privacy.yourRightsText")}</p>
                <ul className="list-disc pl-6 mb-4">
                  <li>{t("legal.privacy.rightAccess")}</li>
                  <li>{t("legal.privacy.rightRectify")}</li>
                  <li>{t("legal.privacy.rightDelete")}</li>
                  <li>{t("legal.privacy.rightObject")}</li>
                  <li>{t("legal.privacy.rightRestrict")}</li>
                  <li>{t("legal.privacy.rightPortability")}</li>
                </ul>
              </section>
              
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">{t("legal.privacy.contactTitle")}</h2>
                <p>{t("legal.privacy.contactText")}</p>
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
