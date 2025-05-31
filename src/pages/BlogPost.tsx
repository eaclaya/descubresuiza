import React from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "lucide-react";
import { format } from 'date-fns';
import { es, en, de, fr } from 'date-fns/locale';
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

interface BlogPostData {
  id: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  image_url: string;
  category: string;
  slug: string;
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = React.useState<BlogPostData | null>(null);
  const { t, i18n } = useTranslation();

  React.useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`/api/blog?slug=${slug}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setPost(data.post);
      } catch (error) {
        console.error("Could not fetch blog post:", error);
        setPost(null);
      }
    };

    fetchPost();
  }, [slug]);

  const getDateLocale = () => {
    switch (i18n.language) {
      case 'es': return es;
      case 'en': return en;
      case 'de': return de;
      case 'fr': return fr;
      default: return es;
    }
  };

  if (!post) {
    return (
      <PageLayout>
        <Helmet>
          <title>{t('tours.tourNotFound')} | Descubre Suiza Blog</title>
          <meta name="description" content={t('tours.tourNotExistsOrRemoved')} />
        </Helmet>
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{t('blog.postNotFound')}</h2>
            <p className="text-gray-600">{t('blog.tryAgainLater')}</p>
            <Link to="/blog" className="text-red-600 hover:underline">{t('blog.backToBlog')}</Link>
          </div>
        </div>
        <Footer />
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <Helmet>
        <title>{post?.title || "Post not found"} | Descubre Suiza Blog</title>
        <meta name="description" content={post?.excerpt || "Blog post from Descubre Suiza"} />
      </Helmet>

      <motion.div 
        className="container mx-auto px-4 py-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <article className="max-w-3xl mx-auto">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>
            <div className="flex items-center text-gray-500 mb-2">
              <Calendar className="h-4 w-4 mr-2" />
              <time dateTime={post.date}>
                {format(new Date(post.date), 'PPP', { locale: getDateLocale() })}
              </time>
            </div>
            <Badge className="bg-red-100 text-red-800 font-semibold rounded-full px-3 py-1 text-sm">{post.category}</Badge>
          </header>
          
          <img 
            src={post.image_url} 
            alt={post.title} 
            className="w-full rounded-lg shadow-md mb-6" 
          />
          
          <section className="prose prose-lg prose-red max-w-none">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </section>
        </article>
      </motion.div>
      
      <Footer />
    </PageLayout>
  );
};

export default BlogPost;
