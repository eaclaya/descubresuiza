import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import { useTranslation } from "react-i18next";

const PoliticaCookies = () => {
  const { t } = useTranslation();

  return (
    <PageLayout>
      <Helmet>
        <title>{t('cookiesPolicy.title')} | Descubre Suiza</title>
        <meta name="description" content={t('cookiesPolicy.description')} />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <div className="container mx-auto py-16 px-4">
        <h1 className="text-3xl font-bold mb-8">{t('cookiesPolicy.title')}</h1>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('cookiesPolicy.whatAreCookiesTitle')}</h2>
          <p>{t('cookiesPolicy.whatAreCookiesDescription')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('cookiesPolicy.howWeUseCookiesTitle')}</h2>
          <p>{t('cookiesPolicy.howWeUseCookiesDescription')}</p>
          <ul>
            <li>{t('cookiesPolicy.essentialCookies')}</li>
            <li>{t('cookiesPolicy.analyticsCookies')}</li>
            <li>{t('cookiesPolicy.marketingCookies')}</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('cookiesPolicy.thirdPartyCookiesTitle')}</h2>
          <p>{t('cookiesPolicy.thirdPartyCookiesDescription')}</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('cookiesPolicy.controlCookiesTitle')}</h2>
          <p>{t('cookiesPolicy.controlCookiesDescription')}</p>
          <ul>
            <li>{t('cookiesPolicy.browserSettings')}</li>
            <li>{t('cookiesPolicy.cookieConsentTool')}</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{t('cookiesPolicy.changesToPolicyTitle')}</h2>
          <p>{t('cookiesPolicy.changesToPolicyDescription')}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">{t('cookiesPolicy.contactUsTitle')}</h2>
          <p>{t('cookiesPolicy.contactUsDescription')}</p>
        </section>
      </div>
      
      <Footer />
    </PageLayout>
  );
};

export default PoliticaCookies;
