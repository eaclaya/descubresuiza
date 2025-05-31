import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const Blog = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: "5 razones para visitar Suiza en verano",
      excerpt: "Descubre por qué el verano es la temporada perfecta para explorar los paisajes alpinos, ciudades vibrantes y festivales culturales de Suiza.",
      imageUrl: "/lovable-uploads/49995191-495b-413d-9618-468499099549.png",
      date: "2024-07-15",
      link: "/blog/5-razones-para-visitar-suiza-en-verano"
    },
    {
      id: 2,
      title: "Los mejores mercados navideños en Suiza",
      excerpt: "Sumérgete en la magia de la Navidad visitando los encantadores mercados navideños suizos, llenos de luces, artesanías y delicias culinarias.",
      imageUrl: "/lovable-uploads/66119981-b651-4955-894a-534499990a9d.png",
      date: "2024-06-20",
      link: "/blog/los-mejores-mercados-navidenos-en-suiza"
    },
    {
      id: 3,
      title: "Ruta en tren por los Alpes Suizos: una aventura inolvidable",
      excerpt: "Embárcate en un viaje panorámico en tren a través de los impresionantes Alpes Suizos y descubre paisajes de ensueño, pueblos pintorescos y estaciones de esquí de renombre mundial.",
      imageUrl: "/lovable-uploads/75a7f9ea-2164-4b4f-953f-005ae73cd529.png",
      date: "2024-06-10",
      link: "/blog/ruta-en-tren-por-los-alpes-suizos"
    }
  ]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { t } = useTranslation();

  return (
    <PageLayout>
      <Helmet>
        <title>Blog | Descubre Suiza</title>
        <meta name="description" content="Discover the latest news, tips and travel guides about Switzerland. Our experts share their knowledge about the best places to visit." />
      </Helmet>

      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">{t('blog.title')}</h1>
            <p className="text-gray-600">{t('blog.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map(post => (
              <motion.div
                key={post.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img src={post.imageUrl} alt={post.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">{post.title}</h2>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">{post.date}</span>
                    <Link to={post.link} className="text-red-600 hover:text-red-800">{t('blog.readMore')}</Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </PageLayout>
  );
};

export default Blog;
