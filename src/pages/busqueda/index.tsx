import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import { TourCard } from "@/components/TourCard";
import { Tour } from "../tours/ToursPage";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const BusquedaPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const { t } = useTranslation();

  useEffect(() => {
    const term = searchParams.get("q") || "";
    setSearchTerm(term);
    if (term) {
      performSearch(term);
    } else {
      setSearchResults([]);
    }
  }, [searchParams]);

  const performSearch = async (term: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/search?q=${term}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setSearchResults(data);
    } catch (e: any) {
      setError(t('search.errorFetchingResults'));
      console.error("Search failed:", e);
    } finally {
      setLoading(false);
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <PageLayout>
      <Helmet>
        <title>{t('search.searchTours')} | Descubre Suiza</title>
        <meta name="description" content={t('search.findPerfectTour')} />
      </Helmet>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            {t('search.searchResultsFor')} "{searchTerm}"
          </h1>

          {loading && <p className="text-gray-600">{t('search.searchingTours')}...</p>}
          {error && <p className="text-red-500">{error}</p>}

          {!loading && searchResults.length === 0 && searchTerm && (
            <p className="text-gray-600">{t('search.noResultsFound')}</p>
          )}

          {searchResults.length > 0 && (
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={container}
              initial="hidden"
              animate="show"
            >
              {searchResults.map((tour) => (
                <motion.div key={tour.id} variants={item}>
                  <TourCard tour={tour} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>
      
      <Footer />
    </PageLayout>
  );
};

export default BusquedaPage;
