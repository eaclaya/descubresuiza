
import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ChevronLeft, Calendar, User, Clock, Tag, Share2, Facebook, Twitter, Linkedin, Copy, ArrowRight, MessageCircle, Bookmark, ThumbsUp, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SwissProgressBar from "@/components/SwissProgressBar";
import { motion } from "framer-motion";
import { useState } from "react";
import DOMPurify from 'dompurify';

// Datos de artículos de blog (estos deberían venir de una API o base de datos)
const blogPosts = [
  {
    id: 1,
    title: "Los 10 paisajes más impresionantes de los Alpes Suizos",
    excerpt: "Descubre los rincones más espectaculares de los Alpes Suizos, desde glaciares majestuosos hasta lagos cristalinos rodeados de montañas.",
    category: "Naturaleza",
    image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Sara López",
    authorImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    date: "15 mayo, 2023",
    readTime: "7 min",
    content: `
      <p class="mb-4">Los Alpes Suizos son, sin duda, uno de los paisajes más espectaculares del mundo. Con sus picos nevados, lagos turquesa y valles verdosos, ofrecen un escenario natural que parece sacado de un cuento de hadas. En este artículo, te llevamos a un recorrido por los 10 paisajes más impresionantes que no puedes perderte en tu próxima visita a Suiza.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4">1. Matterhorn (Cervino)</h2>
      <p class="mb-4">Quizás el pico más emblemático de Suiza, y uno de los más famosos del mundo. Esta pirámide perfecta que se eleva hasta los 4.478 metros sobre el nivel del mar es un símbolo nacional y una visita obligada. El mejor lugar para admirarlo es desde Zermatt, un encantador pueblo libre de coches al pie de la montaña.</p>
      <img src="https://images.unsplash.com/photo-1565108475579-de9ff231af10?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80" alt="Matterhorn" class="w-full h-auto rounded-lg my-6" />
      
      <h2 class="text-2xl font-bold mt-8 mb-4">2. Lago de Lucerna</h2>
      <p class="mb-4">Rodeado de montañas y con la ciudad de Lucerna en sus orillas, este lago es uno de los más hermosos de Suiza. Sus aguas cristalinas reflejan los paisajes circundantes creando postales perfectas. Un paseo en barco es la mejor manera de apreciar toda su belleza.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4">3. Lauterbrunnen</h2>
      <p class="mb-4">Este valle en forma de U es famoso por sus más de 72 cascadas que caen desde acantilados de hasta 300 metros de altura. El más conocido es el Staubbach, pero todo el valle parece sacado de las páginas de "El Señor de los Anillos", tanto que se dice que inspiró a Tolkien para crear Rivendell.</p>
      <img src="https://images.unsplash.com/photo-1580654842920-29493e153ae9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80" alt="Valle de Lauterbrunnen" class="w-full h-auto rounded-lg my-6" />
      
      <h2 class="text-2xl font-bold mt-8 mb-4">4. Jungfraujoch - La Cima de Europa</h2>
      <p class="mb-4">A 3.454 metros sobre el nivel del mar, es la estación de tren más alta de Europa. Las vistas del glaciar Aletsch (el más grande de los Alpes) y los picos circundantes son simplemente impresionantes. El viaje en tren hasta la cima es una experiencia en sí misma.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4">5. Lago Oeschinen</h2>
      <p class="mb-4">Escondido en los Alpes berneses, este lago alpino de aguas turquesas está rodeado de picos montañosos y prados verdes. Es especialmente hermoso en verano, cuando se puede nadar en sus aguas frías pero cristalinas.</p>
      <img src="https://images.unsplash.com/photo-1508233620467-f79f1e317a05?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80" alt="Lago Oeschinen" class="w-full h-auto rounded-lg my-6" />
      
      <h2 class="text-2xl font-bold mt-8 mb-4">6. Interlaken y los Lagos de Thun y Brienz</h2>
      <p class="mb-4">Esta ciudad está ubicada entre dos lagos de color azul intenso: Thun y Brienz. La vista desde el mirador de Harder Kulm permite apreciar ambos lagos y las montañas que los rodean en una panorámica impresionante.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4">7. Gornergrat y el Monte Rosa</h2>
      <p class="mb-4">Desde este mirador se puede ver el macizo del Monte Rosa, el segundo pico más alto de los Alpes. El viaje en el tren cremallera más alto al aire libre de Europa es una aventura que termina con vistas de 29 picos de más de 4.000 metros.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4">8. Glaciar Aletsch</h2>
      <p class="mb-4">Con 23 km de longitud, es el glaciar más grande de los Alpes. Desde el mirador de Eggishorn se puede admirar toda su magnitud, un río de hielo que serpentea entre las montañas. Un paisaje que, lamentablemente, está en retroceso debido al cambio climático.</p>
      <img src="https://images.unsplash.com/photo-1573124288767-155c437f6153?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80" alt="Glaciar Aletsch" class="w-full h-auto rounded-lg my-6" />
      
      <h2 class="text-2xl font-bold mt-8 mb-4">9. Valle de Engadina</h2>
      <p class="mb-4">Esta región en el cantón de los Grisones es famosa por sus lagos alpinos, pueblos pintorescos y el Parque Nacional Suizo. St. Moritz, además de ser un destino de lujo, ofrece vistas espectaculares de los lagos de Engadina y las montañas circundantes.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4">10. Ticino y el Lago Maggiore</h2>
      <p class="mb-4">La región de Ticino, en el sur de Suiza, tiene un clima mediterráneo y paisajes que combinan montañas y lagos. El Lago Maggiore, con sus aguas azules y las Islas Brissago, ofrece una perspectiva diferente de la diversidad paisajística suiza.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4">Consejos para tu visita</h2>
      <ul class="list-disc pl-6 mb-6">
        <li class="mb-2">La mejor época para visitar los Alpes Suizos es de junio a septiembre, cuando los días son largos y las temperaturas agradables.</li>
        <li class="mb-2">Considera adquirir un Swiss Travel Pass si planeas visitar varios de estos lugares, ya que ofrece transporte ilimitado en tren, bus y barco.</li>
        <li class="mb-2">Las condiciones meteorológicas pueden cambiar rápidamente en la montaña, lleva siempre ropa de abrigo y protección para la lluvia.</li>
        <li class="mb-2">Muchos de estos lugares son accesibles mediante transporte público, lo que hace que sea muy conveniente visitarlos sin necesidad de alquilar un coche.</li>
      </ul>
      
      <p class="mb-4">Suiza es un paraíso para los amantes de la naturaleza y la fotografía. Estos 10 paisajes son solo una muestra de la belleza natural que ofrece este pequeño país alpino. ¿Has visitado alguno de estos lugares? ¿Cuál te gustaría conocer primero?</p>
    `,
    tags: ["Alpes", "Montañas", "Paisajes", "Naturaleza", "Lagos", "Glaciares"],
    relatedPosts: [2, 7, 4],
    likes: 245,
    comments: 37,
    shares: 82
  },
  {
    id: 2,
    title: "Guía completa para viajar en tren por Suiza",
    excerpt: "Todo lo que necesitas saber sobre el sistema ferroviario suizo, pases, rutas panorámicas y consejos para aprovechar al máximo tu viaje en tren.",
    category: "Consejos",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Jorge Martínez",
    authorImage: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    date: "2 abril, 2023",
    readTime: "9 min",
    content: `
      <p class="mb-4">Viajar en tren por Suiza es una de las experiencias más placenteras y convenientes que puedes disfrutar en este país alpino. La red ferroviaria suiza es reconocida mundialmente por su eficiencia, puntualidad y las impresionantes vistas que ofrece durante los trayectos. En esta guía completa, te contamos todo lo que necesitas saber para aprovechar al máximo tu viaje en tren por Suiza.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4">El sistema ferroviario suizo: un modelo de eficiencia</h2>
      <p class="mb-4">Los trenes suizos son famosos por su puntualidad casi milimétrica. No es un mito: más del 90% de los trenes llegan a tiempo o con menos de 3 minutos de retraso. Este nivel de precisión hace que moverse por el país sea extremadamente confiable y cómodo. Además, la red ferroviaria cubre prácticamente todo el territorio, llegando incluso a los pueblos más pequeños y remotos de los Alpes.</p>
      <img src="https://images.unsplash.com/photo-1559657693-e816ff3bd9af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80" alt="Tren suizo atravesando los Alpes" class="w-full h-auto rounded-lg my-6" />
      
      <h2 class="text-2xl font-bold mt-8 mb-4">Swiss Travel Pass: tu mejor aliado</h2>
      <p class="mb-4">Si planeas visitar varias ciudades o regiones de Suiza, definitivamente debes considerar el Swiss Travel Pass. Este pase ofrece:</p>
      <ul class="list-disc pl-6 mb-6">
        <li class="mb-2">Viajes ilimitados en tren, autobús y barco por toda la red de transporte público suizo.</li>
        <li class="mb-2">Entrada gratuita a más de 500 museos en todo el país.</li>
        <li class="mb-2">Descuentos de hasta el 50% en la mayoría de los teleféricos y trenes de montaña.</li>
        <li class="mb-2">Transporte gratuito en la mayoría de los transportes públicos urbanos en ciudades suizas.</li>
      </ul>
      <p class="mb-4">El Swiss Travel Pass está disponible para 3, 4, 8 o 15 días consecutivos, o en la modalidad Flex para 3, 4, 8 o 15 días no consecutivos dentro de un mes. Aunque el precio puede parecer elevado a primera vista, si haces las cuentas considerando todos los viajes y entradas a museos, suele ser una opción muy económica.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4">Las rutas panorámicas imprescindibles</h2>
      
      <h3 class="text-xl font-semibold mt-6 mb-2">1. Glacier Express: St. Moritz - Zermatt</h3>
      <p class="mb-4">Conocido como el tren expreso más lento del mundo, este recorrido de 8 horas atraviesa 291 puentes, 91 túneles y el paso alpino de Oberalp a 2.033 metros de altitud. Los enormes ventanales panorámicos permiten disfrutar de vistas espectaculares de valles profundos, picos nevados y pintorescos pueblos alpinos.</p>
      <img src="https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80" alt="Glacier Express" class="w-full h-auto rounded-lg my-6" />
      
      <h3 class="text-xl font-semibold mt-6 mb-2">2. Bernina Express: Chur/St. Moritz - Tirano (Italia)</h3>
      <p class="mb-4">Esta ruta, declarada Patrimonio de la Humanidad por la UNESCO, te lleva desde los glaciares hasta las palmeras. El recorrido incluye el paso por el viaducto circular de Brusio, una obra maestra de la ingeniería ferroviaria, y alcanza su punto más alto en el paso de Bernina a 2.253 metros.</p>
      
      <h3 class="text-xl font-semibold mt-6 mb-2">3. GoldenPass Line: Lucerna - Interlaken - Montreux</h3>
      <p class="mb-4">Este recorrido conecta tres de las regiones más turísticas de Suiza: Lucerna, Interlaken y el Lago Lemán. El tramo entre Zweisimmen y Montreux es especialmente pintoresco, con vistas a los viñedos en terrazas de Lavaux, también Patrimonio de la Humanidad.</p>
      
      <h3 class="text-xl font-semibold mt-6 mb-2">4. Gotthard Panorama Express: Lucerna - Lugano</h3>
      <p class="mb-4">Combina un viaje en barco por el Lago de los Cuatro Cantones con un recorrido en tren panorámico a través del histórico túnel de San Gotardo. Es una forma maravillosa de experimentar el contraste entre la Suiza alpina y la región de Ticino, de influencia mediterránea.</p>
      
      <h2 class="text-2xl font-bold mt-8 mb-4">Consejos prácticos para viajar en tren por Suiza</h2>
      <ul class="list-disc pl-6 mb-6">
        <li class="mb-2"><strong>Reservas:</strong> Para los trenes regulares no es necesario reservar, pero para los trenes panorámicos como el Glacier Express y el Bernina Express sí es obligatorio. Reserva con antelación, especialmente en temporada alta.</li>
        <li class="mb-2"><strong>Aplicación SBB:</strong> Descarga la app oficial de los Ferrocarriles Federales Suizos (SBB CFF FFS). Es extremadamente útil para consultar horarios en tiempo real, conexiones y, en muchos casos, comprar billetes.</li>
        <li class="mb-2"><strong>Equipaje:</strong> Los trenes suizos tienen espacios designados para equipaje grande. No hay límite oficial de peso o tamaño, pero sé considerado con el espacio compartido.</li>
        <li class="mb-2"><strong>Asientos con mejores vistas:</strong> En las rutas panorámicas, intenta sentarte en el lado derecho cuando viajas hacia el sur y en el izquierdo cuando viajas hacia el norte para disfrutar de las mejores vistas (esto puede variar según la ruta específica).</li>
        <li class="mb-2"><strong>Comida a bordo:</strong> Los trenes panorámicos suelen tener servicio de restaurante, pero puedes llevar tu propia comida. En las estaciones principales hay supermercados donde puedes comprar provisiones antes de partir.</li>
      </ul>
      
      <h2 class="text-2xl font-bold mt-8 mb-4">Experiencias ferroviarias únicas</h2>
      <p class="mb-4">Además de los grandes recorridos panorámicos, Suiza ofrece otras experiencias ferroviarias únicas:</p>
      <ul class="list-disc pl-6 mb-6">
        <li class="mb-2"><strong>Jungfraujoch:</strong> El tren a la "Cima de Europa" te lleva a la estación ferroviaria más alta de Europa a 3.454 metros sobre el nivel del mar.</li>
        <li class="mb-2"><strong>Gornergrat:</strong> Un tren cremallera que ofrece vistas espectaculares del Matterhorn y otros 29 picos de más de 4.000 metros.</li>
        <li class="mb-2"><strong>Pilatus:</strong> El tren cremallera más empinado del mundo, con una pendiente máxima del 48%.</li>
        <li class="mb-2"><strong>Chocolate Train:</strong> Una experiencia que combina dos de las cosas por las que Suiza es famosa: los trenes panorámicos y el chocolate, con visitas a la fábrica de chocolate Cailler y la ciudad medieval de Gruyères.</li>
      </ul>
      <img src="https://images.unsplash.com/photo-1504542982118-59308b40fe0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80" alt="Tren al Jungfraujoch" class="w-full h-auto rounded-lg my-6" />
      
      <p class="mb-4">Viajar en tren por Suiza es mucho más que un medio de transporte: es una experiencia en sí misma y una forma maravillosa de apreciar los paisajes de este hermoso país. La combinación de eficiencia, comodidad y vistas espectaculares hace que el sistema ferroviario suizo sea una razón más para visitar este destino alpino. ¿Has tenido la oportunidad de viajar en alguno de estos trenes panorámicos? ¿Cuál te gustaría probar?</p>
    `,
    tags: ["Transporte", "Trenes", "Swiss Pass", "Rutas", "Consejos", "Glacier Express"],
    relatedPosts: [1, 4, 7],
    likes: 189,
    comments: 24,
    shares: 67
  },
  {
    id: 3,
    title: "La fondue suiza: historia, variantes y mejores lugares para probarla",
    excerpt: "Un recorrido por el plato nacional suizo, su origen, las diferentes variantes regionales y los mejores restaurantes para degustarla.",
    category: "Gastronomía",
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Álvaro García",
    authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    date: "18 marzo, 2023",
    readTime: "6 min",
    tags: ["Gastronomía", "Fondue", "Restaurantes", "Queso"],
    likes: 156,
    comments: 19,
    shares: 45
  },
  {
    id: 4,
    title: "Zúrich: qué ver y hacer en 48 horas",
    excerpt: "Guía para aprovechar al máximo un fin de semana en la ciudad más grande de Suiza. Descubre sus rincones, museos y mejores restaurantes.",
    category: "Ciudades",
    image: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Sandra Pérez",
    authorImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    date: "5 febrero, 2023",
    readTime: "8 min",
    tags: ["Zúrich", "Ciudad", "Fin de semana", "Turismo"],
    likes: 134,
    comments: 16,
    shares: 41
  },
  {
    id: 7,
    title: "Las mejores rutas de senderismo en Suiza para todos los niveles",
    excerpt: "Desde paseos familiares hasta desafiantes travesías alpinas, descubre las mejores rutas de senderismo en el paraíso de los excursionistas.",
    category: "Naturaleza",
    image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Jorge Martínez",
    authorImage: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    date: "15 noviembre, 2022",
    readTime: "9 min",
    tags: ["Senderismo", "Rutas", "Montaña", "Deportes"],
    likes: 178,
    comments: 21,
    shares: 53
  }
];

// Más artículos para los relacionados
const allPosts = [
  ...blogPosts,
  {
    id: 5,
    title: "La historia de los relojes suizos: tradición y excelencia",
    excerpt: "Un fascinante recorrido por la historia de la relojería suiza, sus marcas emblemáticas y por qué es sinónimo de calidad en todo el mundo.",
    category: "Historia",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Roger Federer",
    authorImage: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    date: "20 enero, 2023",
    readTime: "10 min",
    tags: ["Relojes", "Historia", "Artesanía", "Lujo"]
  },
  {
    id: 6,
    title: "Festivales tradicionales suizos que no te puedes perder",
    excerpt: "Conoce las celebraciones más coloridas y auténticas de Suiza, desde carnavales alpinos hasta fiestas de la vendimia y combates de vacas.",
    category: "Festivales",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Sebas Rodríguez",
    authorImage: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    date: "7 diciembre, 2022",
    readTime: "7 min",
    tags: ["Festivales", "Tradiciones", "Cultura", "Eventos"]
  },
  {
    id: 8,
    title: "El chocolate suizo: cata, variedades y fábricas que puedes visitar",
    excerpt: "Una deliciosa guía sobre el chocolate suizo, su historia, las principales marcas y las mejores experiencias para los amantes del cacao.",
    category: "Gastronomía",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80",
    author: "Sandra Pérez",
    authorImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80",
    date: "3 octubre, 2022",
    readTime: "6 min",
    tags: ["Chocolate", "Gastronomía", "Tours", "Degustación"]
  }
];

const BlogPost = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  
  // Encontrar el post actual
  const post = blogPosts.find(post => post.id === Number(postId));
  
  // Si no existe el post, redirigir a la página de blog
  if (!post) {
    navigate('/blog');
    return null;
  }
  
  // Obtener posts relacionados
  const relatedPosts = post.relatedPosts
    ? post.relatedPosts.map(id => allPosts.find(p => p.id === id)).filter(Boolean)
    : [];
  
  // Función para compartir el artículo
  const shareUrl = window.location.href;
  
  const handleShare = (platform: string) => {
    let shareLink = '';
    
    switch (platform) {
      case 'facebook':
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        shareLink = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`;
        break;
      case 'linkedin':
        shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(shareUrl);
        toast.success('Enlace copiado al portapapeles');
        return;
    }
    
    if (shareLink) {
      window.open(shareLink, '_blank', 'width=600,height=400');
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    toast.success(isLiked ? 'Has quitado tu like' : 'Has dado like al artículo');
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    toast.success(isSaved ? 'Artículo eliminado de guardados' : 'Artículo guardado en tu perfil');
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>{post.title} | Blog | Descubre Suiza</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:image" content={post.image} />
        <link rel="canonical" href={window.location.href} />
      </Helmet>
      
      <Header />
      
      {/* Barra de progreso */}
      <div className="fixed top-16 md:top-[6.25rem] left-0 right-0 z-40">
        <SwissProgressBar />
      </div>
      
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs y botón de volver */}
          <motion.div 
            className="flex items-center text-sm mb-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/" className="text-gray-500 hover:text-red-600">Inicio</Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link to="/blog" className="text-gray-500 hover:text-red-600">Blog</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-700 truncate max-w-[200px]">{post.title}</span>
          </motion.div>
          
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Contenido principal */}
            <div className="lg:w-3/4">
              <motion.article 
                className="bg-white rounded-xl shadow-md overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {/* Imagen principal */}
                <div className="h-[300px] sm:h-[400px] md:h-[500px] relative">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Button
                      onClick={() => navigate('/blog')}
                      variant="outline"
                      size="sm"
                      className="bg-white/80 backdrop-blur-sm hover:bg-white"
                    >
                      <ChevronLeft className="h-4 w-4 mr-1" />
                      Volver al blog
                    </Button>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                    <div className="flex items-center text-sm text-white mb-3">
                      <span className="bg-red-600 px-3 py-1 rounded-full text-xs font-medium">
                        {post.category}
                      </span>
                    </div>
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">{post.title}</h1>
                  </div>
                </div>
                
                {/* Metadatos del artículo */}
                <div className="p-6 border-b">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center">
                      <img 
                        src={post.authorImage} 
                        alt={post.author} 
                        className="w-10 h-10 rounded-full mr-3"
                      />
                      <div>
                        <div className="font-medium">{post.author}</div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {post.date}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{post.readTime} de lectura</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={handleLike}
                          className={`p-2 rounded-full ${isLiked ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-500'} hover:bg-red-50 hover:text-red-500 transition-colors`}
                          aria-label="Me gusta"
                        >
                          <ThumbsUp className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={handleSave}
                          className={`p-2 rounded-full ${isSaved ? 'bg-blue-50 text-blue-500' : 'bg-gray-100 text-gray-500'} hover:bg-blue-50 hover:text-blue-500 transition-colors`}
                          aria-label="Guardar"
                        >
                          <Bookmark className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Contenido del artículo */}
                <div className="p-6 md:p-8 lg:p-10">
                  <div 
                    className="prose prose-red max-w-none"
                    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.content) }}
                  />
                  
                  {/* Etiquetas */}
                  <div className="mt-10 flex flex-wrap gap-2">
                    {post.tags.map((tag, index) => (
                      <Link 
                        key={index}
                        to={`/blog?tag=${tag}`}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
                      >
                        <Tag className="h-3 w-3 mr-1" />
                        {tag}
                      </Link>
                    ))}
                  </div>
                  
                  {/* Interacción social */}
                  <div className="mt-8 p-6 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-6">
                        <button 
                          onClick={handleLike}
                          className="flex items-center space-x-1 text-gray-700 hover:text-red-600 transition-colors"
                        >
                          <ThumbsUp className={`h-5 w-5 ${isLiked ? 'text-red-500 fill-red-500' : ''}`} />
                          <span className="font-medium">{isLiked ? post.likes + 1 : post.likes}</span>
                        </button>
                        <button 
                          className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors"
                        >
                          <MessageCircle className="h-5 w-5" />
                          <span className="font-medium">{post.comments}</span>
                        </button>
                        <button 
                          onClick={handleSave}
                          className="flex items-center space-x-1 text-gray-700 hover:text-amber-600 transition-colors"
                        >
                          <Bookmark className={`h-5 w-5 ${isSaved ? 'text-amber-500 fill-amber-500' : ''}`} />
                          <span className="sr-only">Guardar</span>
                        </button>
                      </div>
                      
                      <div className="flex items-center">
                        <span className="text-sm font-medium mr-2 text-gray-700">Compartir:</span>
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => handleShare('facebook')}
                            className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700"
                            aria-label="Compartir en Facebook"
                          >
                            <Facebook className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleShare('twitter')}
                            className="p-2 rounded-full bg-sky-500 text-white hover:bg-sky-600"
                            aria-label="Compartir en Twitter"
                          >
                            <Twitter className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleShare('linkedin')}
                            className="p-2 rounded-full bg-blue-700 text-white hover:bg-blue-800"
                            aria-label="Compartir en LinkedIn"
                          >
                            <Linkedin className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleShare('copy')}
                            className="p-2 rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300"
                            aria-label="Copiar enlace"
                          >
                            <Copy className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Autor info */}
                  <div className="mt-10 p-6 bg-gray-50 rounded-lg border border-gray-100 flex flex-col md:flex-row items-center md:items-start gap-6">
                    <img 
                      src={post.authorImage} 
                      alt={post.author} 
                      className="w-20 h-20 rounded-full"
                    />
                    <div>
                      <h3 className="text-lg font-bold mb-2">{post.author}</h3>
                      <p className="text-gray-600 mb-3">
                        Especialista en tours por Suiza con más de 10 años de experiencia mostrando los tesoros escondidos de este hermoso país alpino.
                      </p>
                      <div className="flex space-x-2">
                        <Button size="sm" className="bg-red-600 hover:bg-red-700">
                          Seguir
                        </Button>
                        <Button size="sm" variant="outline" className="border-red-200 text-red-600">
                          Ver perfil
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
              
              {/* Artículos relacionados */}
              {relatedPosts.length > 0 && (
                <motion.div 
                  className="mt-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Artículos relacionados</h2>
                    <Link to="/blog" className="text-red-600 hover:text-red-700 flex items-center text-sm font-medium">
                      Ver todos <ChevronRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {relatedPosts.map((relatedPost) => (
                      <div key={relatedPost.id} className="bg-white rounded-lg overflow-hidden shadow-md transition-transform hover:shadow-lg hover:-translate-y-1">
                        <div className="h-40 overflow-hidden">
                          <img 
                            src={relatedPost.image} 
                            alt={relatedPost.title} 
                            className="w-full h-full object-cover transition-transform hover:scale-105"
                          />
                        </div>
                        <div className="p-4">
                          <div className="text-xs text-gray-500 mb-2">{relatedPost.category}</div>
                          <h3 className="text-lg font-semibold mb-2 line-clamp-2 hover:text-red-600 transition-colors">
                            <Link to={`/blog/${relatedPost.id}`}>{relatedPost.title}</Link>
                          </h3>
                          <Link 
                            to={`/blog/${relatedPost.id}`}
                            className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center mt-2"
                          >
                            Leer artículo
                            <ArrowRight className="h-4 w-4 ml-1" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Comentarios - Solo un teaser */}
              <motion.div 
                className="mt-10 bg-white rounded-xl shadow-md p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <h3 className="text-xl font-bold mb-4">Comentarios ({post.comments})</h3>
                <div className="flex items-center gap-4 border-b pb-6 mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" 
                    alt="Usuario" 
                    className="w-10 h-10 rounded-full"
                  />
                  <input 
                    type="text" 
                    placeholder="Escribe un comentario..." 
                    className="w-full rounded-full border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  Iniciar sesión para comentar
                </Button>
              </motion.div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:w-1/4">
              <div className="sticky top-28">
                {/* Sobre el autor */}
                <motion.div 
                  className="bg-white rounded-xl shadow-md p-6 mb-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-lg font-bold mb-4">Sobre el autor</h2>
                  <div className="flex items-center mb-4">
                    <img 
                      src={post.authorImage} 
                      alt={post.author} 
                      className="w-14 h-14 rounded-full mr-4"
                    />
                    <div>
                      <div className="font-medium">{post.author}</div>
                      <div className="text-sm text-gray-500">Guía experto</div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Especialista en tours por Suiza con más de 10 años de experiencia mostrando los tesoros escondidos de este hermoso país alpino.
                  </p>
                  <Button variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50">
                    Ver perfil
                  </Button>
                </motion.div>
                
                {/* Artículos populares */}
                <motion.div 
                  className="bg-white rounded-xl shadow-md p-6 mb-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  <h2 className="text-lg font-bold mb-4">Artículos populares</h2>
                  <div className="space-y-4">
                    {blogPosts
                      .filter(p => p.id !== post.id)
                      .sort((a, b) => (b.likes || 0) - (a.likes || 0))
                      .slice(0, 3)
                      .map((popularPost) => (
                      <div key={popularPost.id} className="flex items-start">
                        <img 
                          src={popularPost.image} 
                          alt={popularPost.title} 
                          className="w-16 h-16 object-cover rounded-md mr-3 flex-shrink-0"
                        />
                        <div>
                          <h3 className="font-medium text-sm line-clamp-2 hover:text-red-600 transition-colors">
                            <Link to={`/blog/${popularPost.id}`}>{popularPost.title}</Link>
                          </h3>
                          <div className="text-xs text-gray-500 mt-1">{popularPost.date}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link to="/blog" className="text-red-600 hover:text-red-700 flex items-center justify-center text-sm font-medium mt-4">
                    Ver más artículos 
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Link>
                </motion.div>
                
                {/* Etiquetas */}
                <motion.div 
                  className="bg-white rounded-xl shadow-md p-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <h2 className="text-lg font-bold mb-4">Etiquetas</h2>
                  <div className="flex flex-wrap gap-2">
                    {Array.from(new Set(blogPosts.flatMap(p => p.tags))).slice(0, 12).map((tag, index) => (
                      <Link 
                        key={index} 
                        to={`/blog?tag=${tag}`}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700 hover:bg-red-100 hover:text-red-600 transition-colors"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                </motion.div>

                {/* Anuncio de tour */}
                <motion.div 
                  className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl shadow-md p-6 text-white mt-6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                >
                  <h2 className="text-lg font-bold mb-2">¿Te gustaría visitar Suiza?</h2>
                  <p className="text-sm mb-4 text-white/90">
                    Descubre nuestros tours guiados por los lugares más impresionantes de Suiza.
                  </p>
                  <Link to="/tours">
                    <Button className="w-full bg-white text-red-600 hover:bg-gray-100">
                      Ver tours disponibles
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* CTA Newsletter */}
      <section className="bg-red-600 text-white py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">¿Te ha gustado este artículo?</h2>
            <p className="mb-6">
              Suscríbete a nuestra newsletter y recibe más contenido como este directamente en tu correo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input 
                type="email" 
                placeholder="Tu correo electrónico" 
                className="w-full px-5 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-300"
                aria-label="Correo electrónico para suscripción"
              />
              <Button className="bg-white text-red-600 hover:bg-gray-100 rounded-full px-6">
                Suscribirme
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default BlogPost;
