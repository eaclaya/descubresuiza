import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Settings, Star, Check, MapPin, CalendarClock, Compass, Heart, Map, Wand, Camera, MessageSquare, Award, Coffee, Mountain, Sparkles, GlassWater, Send, ChevronRight, PlayCircle, Clock8, Smile, Ticket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ToursCTA } from "../components/ToursCTA";
import { useToast } from "@/components/ui/use-toast";
import { useTranslation, Trans } from "react-i18next";
const PersonalizadoPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const {
    t
  } = useTranslation();
  const {
    toast
  } = useToast();
  const handleSubscribe = e => {
    e.preventDefault();
    toast({
      title: t("tours.personalized.thankYou", "Thank you for your interest!"),
      description: t("tours.personalized.notifications", "We will send you updates about personalized tours."),
      variant: "default"
    });
  };
  const fadeInUp = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };
  const staggerContainer = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  return <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{t("tours.personalized.metaTitle", "Customized Tour in Switzerland | Tailored for You | Discover Switzerland")}</title>
        <meta name="description" content={t("tours.personalized.metaDesc", "Design your own tour in Switzerland with local experts. Fully personalized tours to your interests, time, and budget. Exclusive, tailor-made experience.")} />
        <link rel="canonical" href="https://descubresuiza.com/tours/personalizado" />
        {/* Open Graph Tags */}
        <meta property="og:title" content="Customized Tour in Switzerland | Tailored for You | Discover Switzerland" />
        <meta property="og:description" content="Design your own tour in Switzerland with local experts. Fully personalized tours to your interests, time, and budget." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/tours/personalizado" />
        <meta property="og:image" content="https://descubresuiza.com/lovable-uploads/518e23a1-0e57-48c5-86b5-75da53e07e13.png" />
      </Helmet>
      
      <main className="flex-grow">
        <section className="bg-gradient-to-b from-white via-blue-50 to-sky-100 pt-16 pb-20 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="swiss-pattern" patternUnits="userSpaceOnUse" width="100" height="100" patternTransform="scale(2) rotate(0)">
                  <rect x="0" y="0" width="100%" height="100%" fill="rgba(255,255,255,0.4)" />
                  <path d="M25,25 L75,25 L75,75 L25,75 Z" fill="rgba(255,0,0,0.05)" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#swiss-pattern)" />
            </svg>
          </div>
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col justify-center items-center text-center mb-12 py-[80px]">
              <motion.div initial={{
              opacity: 0,
              scale: 0.9
            }} animate={{
              opacity: 1,
              scale: 1
            }} transition={{
              duration: 0.5
            }} className="inline-block px-4 py-1.5 bg-gradient-to-r from-red-600 to-red-500 text-white text-sm font-semibold rounded-full mb-3 shadow-md">
                {t("tours.personalized.badge", "Premium Experience")}
              </motion.div>
              <motion.h1 initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              delay: 0.2
            }} className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                <Trans i18nKey="tours.personalized.heroTitle" defaults="Your Switzerland, <1>Your Way</1>">
                  Your Switzerland, <span className="text-red-600 italic">Your Way</span>
                </Trans>
              </motion.h1>
              <motion.p initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              delay: 0.3
            }} className="text-lg md:text-xl text-gray-700 max-w-3xl mb-8">
                {t("tours.personalized.heroSubtitle", "We design unforgettable experiences completely adapted to your interests, time and budget. Your Swiss adventure, exactly as you imagine.")}
              </motion.p>
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              delay: 0.4
            }} className="flex flex-wrap justify-center gap-6 mb-10">
                <div className="flex items-center space-x-2 text-sm font-medium bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <Clock className="h-5 w-5 text-red-500" aria-hidden="true" />
                  <span>{t("tours.personalized.flexibleDuration", "Flexible Duration")}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm font-medium bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <Users className="h-5 w-5 text-red-500" aria-hidden="true" />
                  <span>{t("tours.personalized.groups", "Custom Groups")}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm font-medium bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <Settings className="h-5 w-5 text-red-500" aria-hidden="true" />
                  <span>{t("tours.personalized.configurable", "Fully Configurable")}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm font-medium bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                  <Star className="h-5 w-5 text-yellow-500" aria-hidden="true" />
                  <span className="font-semibold">{t("tours.personalized.rating", "5.0/5")}</span>
                  <span className="text-gray-600">{t("tours.personalized.reviewsCount", "(146 reviews)")}</span>
                </div>
              </motion.div>
              <motion.div initial={{
              opacity: 0,
              y: 40
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.6,
              delay: 0.5
            }} className="w-full max-w-4xl relative">
                <div className="absolute -right-4 -top-4 md:-right-10 md:-top-10 bg-red-600 text-white p-3 md:p-4 rounded-lg shadow-lg z-10 transform rotate-6">
                  <Wand className="h-6 w-6 md:h-8 md:w-8" />
                </div>
                <div className="w-full h-auto rounded-xl shadow-xl overflow-hidden aspect-video relative">
                  <iframe src="https://www.youtube.com/embed/aZh_U6_Vf8g" title="Customized Tour in Switzerland - video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="w-full h-full absolute inset-0 rounded-xl"></iframe>
                </div>
                <motion.div initial={{
                opacity: 0,
                y: 10
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.5,
                delay: 0.6
              }} className="w-full flex justify-center mt-4">
                  <div className="bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg flex items-center space-x-2 max-w-xs">
                    <div className="bg-red-600 rounded-full p-2 flex items-center justify-center">
                      <PlayCircle className="h-4 w-4 text-white" />
                    </div>
                    <p className="text-sm font-medium">{t("tours.personalized.howWeCreate", "See how we create unique experiences")}</p>
                  </div>
                </motion.div>
              </motion.div>
              
              <motion.div initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} transition={{
              duration: 1,
              delay: 0.8
            }} className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="swiss" className="text-base shadow-lg group focus:ring-2 focus:ring-red-400 focus:ring-offset-2">
                  <Link to="/contacto" className="flex items-center">
                    {t("tours.personalized.designNow", "Design my tour now")}
                    <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </Button>
                <Button size="lg" variant="swissOutline" className="text-base hover:bg-red-50">
                  <Link to="#como-funciona" className="flex items-center">
                    {t("tours.personalized.seeHow", "See how it works")}
                    <ChevronRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {t("tours.personalized.uniqueExperienceTitle", "An Unparalleled Experience")}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t("tours.personalized.uniqueExperienceDescription", "Discover why our personalized tours offer a unique experience you won't find at any conventional agency.")}
              </p>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[{
              icon: <Clock className="h-10 w-10" />,
              title: t("tours.personalized.features.yourPace.title", "At Your Own Pace"),
              description: t("tours.personalized.features.yourPace.description", "No rush or imposed schedules. Dedicate as much time as you want to each place and fully enjoy.")
            }, {
              icon: <Heart className="h-10 w-10" />,
              title: t("tours.personalized.features.byPassion.title", "By Your Passions"),
              description: t("tours.personalized.features.byPassion.description", "Do you love photography, gastronomy or history? We design the tour around your interests.")
            }, {
              icon: <Users className="h-10 w-10" />,
              title: t("tours.personalized.features.forYourGroup.title", "For Your Group"),
              description: t("tours.personalized.features.forYourGroup.description", "Whether you're a family with kids, a couple or a group of friends, we adapt the experience.")
            }, {
              icon: <MapPin className="h-10 w-10" />,
              title: t("tours.personalized.features.secretSpots.title", "Secret Spots"),
              description: t("tours.personalized.features.secretSpots.description", "You'll discover magical places off the beaten path that only locals know.")
            }, {
              icon: <CalendarClock className="h-10 w-10" />,
              title: t("tours.personalized.features.flexDates.title", "Flexible Dates"),
              description: t("tours.personalized.features.flexDates.description", "Choose the perfect time for your trip, even on short notice subject to availability.")
            }, {
              icon: <Compass className="h-10 w-10" />,
              title: t("tours.personalized.features.exclusiveExperiences.title", "Exclusive Experiences"),
              description: t("tours.personalized.features.exclusiveExperiences.description", "Access to activities and places not usually included in conventional tours.")
            }].map((feature, index) => <motion.div key={index} variants={fadeInUp} className="group">
                <Card className="border-none shadow-md hover:shadow-xl transition-all h-full">
                  <CardContent className="pt-6 flex flex-col h-full">
                    <div className="rounded-full bg-gradient-to-br from-swiss-red-500 to-swiss-red-600 p-4 w-16 h-16 mb-4 flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform" aria-hidden="true">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-swiss-red-600 transition-colors">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>)}
            </motion.div>
          </div>
        </section>
        
        <section id="como-funciona" className="py-16 bg-white scroll-mt-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div initial="hidden" whileInView="visible" viewport={{
              once: true
            }} variants={fadeInUp}>
                <Badge className="bg-red-100 text-red-600 hover:bg-red-100 mb-4">{t("tours.personalized.howItWorksTitle", "Four Steps to Your Perfect Adventure")}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                  {t("tours.personalized.howItWorksTitle", "Four Steps to Your Perfect Adventure")}
                </h2>
                
                <div className="space-y-12">
                  {[{
                  number: "01",
                  icon: <MessageSquare className="h-6 w-6 text-white" />,
                  title: t("tours.personalized.howItWorksSteps.01.title", "Share Your Dreams"),
                  description: t("tours.personalized.howItWorksSteps.01.description", "Tell us your interests, your available time, travel dates, and any special preferences you have for your Swiss adventure.")
                }, {
                  number: "02",
                  icon: <Map className="h-6 w-6 text-white" />,
                  title: t("tours.personalized.howItWorksSteps.02.title", "Receive a Personalized Proposal"),
                  description: t("tours.personalized.howItWorksSteps.02.description", "Our team will design a bespoke itinerary with relevant options for you and a detailed quote—no obligation.")
                }, {
                  number: "03",
                  icon: <Settings className="h-6 w-6 text-white" />,
                  title: t("tours.personalized.howItWorksSteps.03.title", "We Fine-Tune Every Detail"),
                  description: t("tours.personalized.howItWorksSteps.03.description", "We review the proposal together and make any needed changes until it's exactly what you want, with no extra cost.")
                }, {
                  number: "04",
                  icon: <Sparkles className="h-6 w-6 text-white" />,
                  title: t("tours.personalized.howItWorksSteps.04.title", "Live the Experience!"),
                  description: t("tours.personalized.howItWorksSteps.04.description", "Enjoy Switzerland in a unique way, with the support of our local expert guides at all times.")
                }].map((step, index) => <motion.div key={index} className="flex gap-4" initial={{
                  opacity: 0,
                  x: -20
                }} whileInView={{
                  opacity: 1,
                  x: 0
                }} transition={{
                  delay: index * 0.2
                }} viewport={{
                  once: true
                }}>
                      <div className="relative">
                        <div className="bg-gradient-to-br from-swiss-red-500 to-swiss-red-600 rounded-full w-14 h-14 flex items-center justify-center shadow-lg">
                          {step.icon}
                        </div>
                        {index < 3 && <div className="absolute top-14 left-1/2 w-px h-14 bg-gray-200 transform -translate-x-1/2"></div>}
                      </div>
                      <div>
                        <div className="flex items-center mb-2">
                          <span className="text-xl font-semibold text-red-600 mr-2">{step.number}</span>
                          <h3 className="text-xl font-semibold">{step.title}</h3>
                        </div>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </motion.div>)}
                </div>
                
                <div className="mt-10">
                  <Button size="xl" variant="swiss" className="shadow-lg font-medium" aria-label="Request personalized tour">
                    <Link to="/contacto" className="flex items-center">
                      <Send className="mr-2 h-5 w-5" aria-hidden="true" />
                      {t("tours.personalized.subscribeButton", "Request my personalized tour")}
                    </Link>
                  </Button>
                </div>
              </motion.div>
              
              <motion.div initial="hidden" whileInView="visible" viewport={{
              once: true
            }} variants={fadeInUp} className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <motion.img whileHover={{
                  scale: 1.03,
                  transition: {
                    duration: 0.3
                  }
                }} src="/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png" alt="Family enjoying a walk in Zurich's old town" title="Enjoy unforgettable family moments in Switzerland" className="rounded-lg shadow-md h-40 w-full object-cover sm:h-48 lg:h-64" />
                  <motion.img whileHover={{
                  scale: 1.03,
                  transition: {
                    duration: 0.3
                  }
                }} src="/lovable-uploads/7b816b98-bd5a-481a-96a8-4ab2dc689acc.png" alt="Chillon Castle by Lake Geneva in Switzerland" title="Discover Switzerland's historic castles" className="rounded-lg shadow-md h-48 w-full object-cover lg:h-60" />
                </div>
                <div className="space-y-4 mt-6">
                  <motion.img whileHover={{
                  scale: 1.03,
                  transition: {
                    duration: 0.3
                  }
                }} src="/lovable-uploads/b9a78f74-eda7-44ce-9086-f969292e4dd1.png" alt="Stunning alpine mountains during a personalized tour in Switzerland" title="Exclusive tours through the Swiss Alps" className="rounded-lg shadow-md h-48 w-full object-cover lg:h-60" />
                  <motion.img whileHover={{
                  scale: 1.03,
                  transition: {
                    duration: 0.3
                  }
                }} src="/lovable-uploads/e5980464-5641-464f-a41c-a1de107a15d3.png" alt="Alpine valley with waterfall and traditional Swiss villages" title="Unique experiences in Swiss valleys" className="rounded-lg shadow-md h-40 w-full object-cover sm:h-48 lg:h-64" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={fadeInUp} className="text-center mb-12">
              <Badge className="bg-red-100 text-red-600 hover:bg-red-100 mb-4">{t("tours.personalized.testimonialsTitle", "Experiences from Travelers Like You")}</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {t("tours.personalized.testimonialsTitle", "Experiences from Travelers Like You")}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t("tours.personalized.testimonialsTitle", "Discover what our customers say about their personalized tours")}
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[{
              name: "Maria and Pedro",
              image: "/lovable-uploads/b091155b-81ca-4f6a-a3f1-3f6ab0a5821b.png",
              tour: "Romantic Tour in Switzerland",
              quote: t("tours.personalized.testimonials.mariaQuote", "Our guide designed the perfect trip to celebrate our anniversary. Every detail was magical, from the private picnic with views of the Matterhorn to the romantic dinner in a castle. An unforgettable experience!"),
              rating: 5
            }, {
              name: "Gonzalez Family",
              image: "/lovable-uploads/1ac5e7cc-93ba-4844-8f65-d79d2ee0b890.png",
              tour: "Family Adventure in the Alps",
              quote: t("tours.personalized.testimonials.gonzalezQuote", "Traveling with three small children seemed complicated, but the guides adapted perfectly to our pace and needs. The kids enjoyed as much as we did with activities designed for all ages."),
              rating: 5
            }, {
              name: "Group of Friends",
              image: "/lovable-uploads/71be63df-adad-4f30-b149-b36586480a37.png",
              tour: "Adventures in Switzerland",
              quote: t("tours.personalized.testimonials.friendsQuote", "We wanted to combine adrenaline with culture and gastronomy, and they managed to create a perfect itinerary. Paragliding over the lakes, followed by chocolate tasting was spectacular. We'll definitely do it again!"),
              rating: 5
            }].map((testimonial, index) => <motion.div key={index} initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              delay: index * 0.2
            }} className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-lg p-6 h-full">
                  <div className="flex items-center mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                      <p className="text-sm text-gray-600">{testimonial.tour}</p>
                    </div>
                  </div>
                  <div className="mb-4 flex">
                    {Array(testimonial.rating).fill(null).map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />)}
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                </motion.div>)}
            </div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={fadeInUp} className="text-center mt-12">
              <Link to="/testimonios" className="text-red-600 hover:text-red-700 font-medium inline-flex items-center">
                {t("tours.personalized.viewMoreTestimonials", "See more testimonials")}
                <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </section>
        
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={fadeInUp} className="text-center mb-12">
              <Badge className="bg-red-100 text-red-600 hover:bg-red-100 mb-4">{t("tours.personalized.faqTitle", "Frequently Asked Questions")}</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {t("tours.personalized.faqTitle", "Everything You Need to Know")}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t("tours.personalized.faqTitle", "Answers to the most common questions about our personalized tours")}
              </p>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={fadeInUp}>
              <Accordion type="single" collapsible className="w-full">
                {[{
                question: t("tours.personalized.faq.1.question", "How much does a personalized tour cost?"),
                answer: t("tours.personalized.faq.1.answer", "The cost varies based on factors such as duration, number of participants, type of experiences included, and season. Each tour is unique and designed specifically for you, so we will provide a detailed quote based on your preferences and needs without any obligation.")
              }, {
                question: t("tours.personalized.faq.2.question", "How far in advance should I book?"),
                answer: t("tours.personalized.faq.2.answer", "We recommend booking at least 4-6 weeks in advance to ensure availability, especially during peak season. However, we can also arrange tours on shorter notice when possible. Contact us and we will do our best to accommodate!")
              }, {
                question: t("tours.personalized.faq.3.question", "Do the tours include transportation and accommodation?"),
                answer: t("tours.personalized.faq.3.answer", "Yes, we can include all transportation within Switzerland and manage accommodation bookings according to your preferences. We also offer the option to organize just the guide and activities if you already have transportation and accommodation.")
              }, {
                question: t("tours.personalized.faq.4.question", "Do you have guides who speak Spanish?"),
                answer: t("tours.personalized.faq.4.answer", "We have multilingual tour guides who speak Spanish, English, French, Italian, and Arabic.")
              }, {
                question: t("tours.personalized.faq.5.question", "Is it possible to modify the itinerary during the tour?"),
                answer: t("tours.personalized.faq.5.answer", "Yes, we maintain some flexibility during the tours. If something unexpected comes up or you want to spend more time at a particular place, we will make the necessary adjustments to accommodate your wishes, always considering prior reservations and availability.")
              }, {
                question: t("tours.personalized.faq.6.question", "Can I combine several countries in the same personalized tour?"),
                answer: t("tours.personalized.faq.6.answer", "Absolutely. We can design itineraries that include neighboring countries such as France, Italy, Germany, or Austria. Our specialty is Switzerland, but we also have extensive knowledge and contacts in the bordering countries.")
              }].map((item, index) => <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-semibold">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-700">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>)}
              </Accordion>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={fadeInUp} className="bg-red-50 border border-red-100 rounded-lg p-6 mt-10 text-center">
              <p className="text-gray-700 mb-4">
                {t("tours.personalized.contactUs", "Can't find the answer to your question? Contact us directly and we'll get back to you as soon as possible.")}
              </p>
              <Button className="bg-red-600 hover:bg-red-700 text-white shadow-sm">
                <Link to="/contacto">{t("tours.personalized.contactUs", "Make an inquiry")}</Link>
              </Button>
            </motion.div>
          </div>
        </section>
        
        <section className="py-16 bg-gradient-to-br from-swiss-red-600 via-swiss-red-500 to-swiss-red-700 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={fadeInUp} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t("tours.personalized.targetAudienceTitle", "Perfect for...")}
              </h2>
              <p className="text-lg opacity-90 max-w-3xl mx-auto">
                {t("tours.personalized.targetAudienceTitle", "Our tailored tours are ideal for many types of travelers")}
              </p>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[{
              icon: <Users className="h-10 w-10" />,
              title: t("tours.personalized.targetAudience.families.title", "Families"),
              description: t("tours.personalized.targetAudience.families.description", "Activities adapted for all ages and a pace suitable for traveling with children.")
            }, {
              icon: <Heart className="h-10 w-10" />,
              title: t("tours.personalized.targetAudience.couples.title", "Couples"),
              description: t("tours.personalized.targetAudience.couples.description", "Romantic moments and intimate experiences in the most spectacular places.")
            }, {
              icon: <Coffee className="h-10 w-10" />,
              title: t("tours.personalized.targetAudience.friends.title", "Groups of Friends"),
              description: t("tours.personalized.targetAudience.friends.description", "Shared experiences designed according to the group's common interests.")
            }, {
              icon: <Camera className="h-10 w-10" />,
              title: t("tours.personalized.targetAudience.photography.title", "Photography Lovers"),
              description: t("tours.personalized.targetAudience.photography.description", "Routes designed to capture the most stunning landscapes at the best moments.")
            }, {
              icon: <Award className="h-10 w-10" />,
              title: t("tours.personalized.targetAudience.specialEvents.title", "Special Events"),
              description: t("tours.personalized.targetAudience.specialEvents.description", "Anniversaries, marriage proposals, and other important occasions.")
            }, {
              icon: <Ticket className="h-10 w-10" />,
              title: t("tours.personalized.targetAudience.business.title", "Business Travelers"),
              description: t("tours.personalized.targetAudience.business.description", "Corporate travel extensions to make the most of your Swiss stay.")
            }].map((item, index) => <motion.div key={index} variants={fadeInUp} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-colors">
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-white rounded-full p-4 text-red-600 mb-4">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-white/80">{item.description}</p>
                  </div>
                </motion.div>)}
            </motion.div>
          </div>
        </section>
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={fadeInUp} className="bg-gray-50 rounded-2xl shadow-md p-8 md:p-12">
              <div className="text-center mb-8">
                <Badge className="bg-red-100 text-red-600 hover:bg-red-100 mb-4">{t("tours.personalized.subscribeTitle", "Subscribe to our news")}</Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {t("tours.personalized.subscribeTitle", "Subscribe to our news")}
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  {t("tours.personalized.subscribeDescription", "Get inspiration for your next Swiss adventure, tips from local experts, and exclusive offers.")}
                </p>
              </div>
              
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                <input type="email" placeholder="Your email address" className="flex-1 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent" required aria-label="Email" />
                <Button type="submit" variant="swiss" className="sm:whitespace-nowrap" aria-label="Subscribe">
                  {t("tours.personalized.subscribeButton", "Inspire Me")}
                </Button>
              </form>
              
              <p className="text-xs text-gray-500 mt-4 text-center">
                {t("tours.personalized.privacyPolicy", "By subscribing you accept our privacy policy. You can unsubscribe at any time.")}
              </p>
            </motion.div>
          </div>
        </section>
        
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{
            once: true
          }} variants={fadeInUp} className="bg-gradient-to-r from-blue-800 to-indigo-900 rounded-3xl overflow-hidden shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    {t("tours.personalized.designYourExperience", "Ready to design your ideal Switzerland experience?")}
                  </h2>
                  <p className="text-lg text-blue-100 mb-8">
                    {t("tours.personalized.designYourExperienceDescription", "Our local experts are waiting to create an unforgettable trip perfectly tailored to you. Your dream journey is just a message away!")}
                  </p>
                  <div className="space-y-4 sm:space-y-0 sm:flex sm:gap-4">
                    <Button size="lg" className="w-full sm:w-auto bg-white text-blue-900 hover:bg-blue-50 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-800">
                      <Link to="/contacto" className="flex items-center">
                        <Send className="mr-2 h-5 w-5" aria-hidden="true" />
                        {t("tours.personalized.proposal", "Request proposal")}
                      </Link>
                    </Button>
                    <Button size="lg" variant="outline" className="w-full sm:w-auto border-white focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-800 bg-slate-50 text-gray-700">
                      <Link to="/contacto" className="flex items-center">
                        <Clock8 className="mr-2 h-5 w-5" aria-hidden="true" />
                        {t("tours.personalized.scheduleCall", "Schedule a call")}
                      </Link>
                    </Button>
                  </div>
                </div>
                <div className="relative hidden lg:block">
                  <img src="/lovable-uploads/518e23a1-0e57-48c5-86b5-75da53e07e13.png" alt="Alpine landscape in Switzerland" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent"></div>
                  <div className="absolute bottom-12 left-12 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg max-w-sm">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map(star => <Star key={star} className="h-4 w-4 text-yellow-500 fill-current" />)}
                      </div>
                      <span className="font-medium text-sm">5.0/5</span>
                    </div>
                    <p className="text-sm text-gray-700 italic">
                      "{t("tours.personalized.testimonials.sampleQuote", "The best tour we've ever done. Totally personalized and with attention to detail.")}"
                    </p>
                    <div className="flex items-center mt-2">
                      <Smile className="h-4 w-4 text-blue-600 mr-1" />
                      <span className="text-xs text-gray-600">Laura G. - March 2023</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        
        <ToursCTA />
      </main>
      
      <Footer />
    </div>;
};
export default PersonalizadoPage;