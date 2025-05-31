import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import { useTranslation } from "react-i18next";

const AdminConfiguracion = () => {
  const { t } = useTranslation();

  return (
    <PageLayout>
      <Helmet>
        <title>Admin - Configuración | Descubre Suiza</title>
        <meta name="description" content="Panel de configuración del administrador" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div>
        <h1>{t('admin.configuration')}</h1>
        <p>{t('admin.configurationDescription')}</p>
      </div>
      
      <Footer />
    </PageLayout>
  );
};

export default AdminConfiguracion;
