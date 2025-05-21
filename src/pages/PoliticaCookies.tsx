
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useTranslation } from "react-i18next";

const PoliticaCookies = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{t('cookies.title')}</title>
        <meta name="description" content={t('cookies.description')} />
      </Helmet>
      <Header />
      <main className="flex-grow bg-white">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {t('cookies.title')}
            </h1>
            <div className="prose prose-lg max-w-none">
              <p className="mb-4">
                <strong>{t('cookies.lastUpdateLabel')}</strong> {t('cookies.lastUpdateDate')}
              </p>
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">{t('cookies.whatAreCookiesTitle')}</h2>
                <p>{t('cookies.whatAreCookiesDescription')}</p>
              </section>
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">{t('cookies.howWeUseCookiesTitle')}</h2>
                <p className="mb-4">{t('cookies.howWeUseCookiesDescription')}</p>
                <div className="table-responsive">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{t('cookies.table.type')}</TableHead>
                        <TableHead>{t('cookies.table.purpose')}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">{t('cookies.table.necessary')}</TableCell>
                        <TableCell>{t('cookies.table.necessaryDesc')}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">{t('cookies.table.preferences')}</TableCell>
                        <TableCell>{t('cookies.table.preferencesDesc')}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">{t('cookies.table.statistics')}</TableCell>
                        <TableCell>{t('cookies.table.statisticsDesc')}</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">{t('cookies.table.marketing')}</TableCell>
                        <TableCell>{t('cookies.table.marketingDesc')}</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </section>
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">{t('cookies.controlTitle')}</h2>
                <p className="mb-4">{t('cookies.controlDescription')}</p>
                <div className="mt-8 space-y-2">
                  <Button className="w-full md:w-auto bg-red-600 hover:bg-red-700">
                    {t('cookies.button.acceptAll')}
                  </Button>
                  <Button className="w-full md:w-auto" variant="outline">
                    {t('cookies.button.onlyNecessary')}
                  </Button>
                  <Button className="w-full md:w-auto" variant="outline">
                    {t('cookies.button.customize')}
                  </Button>
                </div>
              </section>
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">{t('cookies.thirdPartyTitle')}</h2>
                <p>
                  {t('cookies.thirdPartyDescription')}
                </p>
              </section>
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">{t('cookies.updateTitle')}</h2>
                <p>
                  {t('cookies.updateDescription')}
                </p>
              </section>
              <section className="mb-8">
                <h2 className="text-xl font-bold mb-4">{t('cookies.contactTitle')}</h2>
                <p>{t('cookies.contactDescription')}</p>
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

