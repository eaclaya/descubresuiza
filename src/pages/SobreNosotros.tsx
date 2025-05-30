
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Check, Users, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";

const SobreNosotros = () => {
  return (
    <PageLayout>
      <Helmet>
        <title>About Us | Discover Switzerland | Tours and Experiences</title>
        <meta name="description" content="Learn more about Discover Switzerland ✓ 15+ years of experience in Swiss tours ✓ Expert local guides ✓ Company committed to excellence and sustainability" />
        <meta property="og:title" content="About Us | Discover Switzerland | Tours and Experiences" />
        <meta property="og:description" content="Learn more about Discover Switzerland ✓ 15+ years of experience in Swiss tours ✓ Expert local guides ✓ Company committed to excellence and sustainability" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://descubresuiza.com/sobre-nosotros" />
        <meta property="og:image" content="/lovable-uploads/b0b5b7c7-fa64-45a8-862a-ad2a763b55d3.png" />
        <link rel="canonical" href="https://descubresuiza.com/sobre-nosotros" />
      </Helmet>
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section - New impressive image */}
        <section className="relative bg-red-600 text-white py-20 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-black opacity-40"></div>
            <img src="/lovable-uploads/60130944-7953-4dc1-b8bb-d0a6e7719167.png" alt="Railway bridge in Swiss winter landscape" className="w-full h-full object-cover" />
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">About Us</h1>
              <p className="text-lg md:text-xl mb-8 drop-shadow-lg">Over 5 years creating unique and unforgettable experiences in the Swiss Alps</p>
            </div>
          </div>
        </section>
        
        {/* Our Story */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <p className="text-gray-600 mb-4">We were born in 2019 from the passion to show the beauty of Switzerland to Spanish-speaking travelers. Since then, we have guided thousands of people through the most stunning landscapes of the Swiss Alps.</p>
                <p className="text-gray-600 mb-4">What started as a small team of local guides passionate about their country has grown to become the go-to company for travelers worldwide seeking to discover the magic of Switzerland.</p>
                <p className="text-gray-600 mb-4">
                  Our headquarters are in Zürich, but we operate throughout Switzerland, offering tours and experiences
                  that combine the most iconic destinations with those hidden gems that only locals know.
                </p>
                <div className="flex items-center mt-8 space-x-4">
                  <div className="bg-red-100 rounded-lg px-4 py-3 text-center">
                    <div className="text-3xl font-bold text-red-600">5</div>
                    <div className="text-sm text-gray-600">Years of experience</div>
                  </div>
                  <div className="bg-red-100 rounded-lg px-4 py-3 text-center">
                    <div className="text-3xl font-bold text-red-600">2,550+</div>
                    <div className="text-sm text-gray-600">Tours delivered</div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <img alt="Swiss mountain landscape" className="rounded-lg shadow-lg" src="/lovable-uploads/2e4a632a-6c46-4fe3-a70d-f6dd4c5f0447.jpg" />
                <div className="absolute -bottom-10 -right-10 bg-red-600 text-white p-8 rounded-lg shadow-xl hidden md:block">
                  <div className="text-4xl font-bold">2019</div>
                  <div className="text-lg">Year founded</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Our Values */}
        <section className="py-12 md:py-16 bg-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                These are the principles that guide our work every day and commit us to delivering exceptional experiences.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-600">
                <h3 className="text-xl font-bold mb-4">Excellence in service</h3>
                <p className="text-gray-600 mb-4">
                  We strive to exceed expectations in every detail, with personalized attention and an ongoing commitment to quality.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Meticulous attention to every detail</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Services tailored to specific needs</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-600">
                <h3 className="text-xl font-bold mb-4">Respect for nature</h3>
                <p className="text-gray-600 mb-4">
                  We promote sustainable tourism, respecting and preserving Switzerland&apos;s breathtaking natural scenery for future generations.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Sustainable tourism practices</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Collaboration with conservation initiatives</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-600">
                <h3 className="text-xl font-bold mb-4">Passion for sharing culture</h3>
                <p className="text-gray-600 mb-4">
                  We are passionate about sharing Swiss traditions, history, and way of life in an authentic and approachable way.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Authentic cultural experiences</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Guides with deep local knowledge</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-600">
                <h3 className="text-xl font-bold mb-4">Constant innovation</h3>
                <p className="text-gray-600 mb-4">
                  We continuously seek new ways to enhance and enrich our travel experiences, incorporating new technologies and trends.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Constantly updating routes and experiences</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="w-5 h-5 text-red-600 mr-2 mt-1" />
                    <span className="text-gray-600">Integration of technologies to improve the experience</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        
        {/* Our Team - Adjusted Roger's photo position */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Team</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                A group of professionals passionate about Switzerland, with ample experience and dedication to offering unforgettable experiences.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                <div className="relative h-[300px]">
                  <img src="/lovable-uploads/90ed0b20-2053-4f7e-8174-d79aecb72570.png" alt="Roger - CEO" className="w-full h-full object-cover object-center object-top" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-xl font-bold text-white">Roger</h3>
                    <p className="text-white/80">CEO & Founder</p>
                  </div>
                </div>
                
                <div className="relative h-[300px]">
                  <img src="/lovable-uploads/3d89df83-cdb0-415b-895d-34eceff799e8.png" alt="Sara - HR & Customer Service" className="w-full h-full object-cover object-center" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-xl font-bold text-white">Sara</h3>
                    <p className="text-white/80">HR & Customer Service</p>
                  </div>
                </div>
                
                <div className="relative h-[300px] hidden lg:block">
                  <img src="/lovable-uploads/c7bf7137-53cb-4df2-b3a1-86dd4a263ab5.png" alt="Álvaro - Tour Guide" className="w-full h-full object-cover object-center" />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-xl font-bold text-white">Álvaro</h3>
                    <p className="text-white/80">Tour Guide</p>
                  </div>
                </div>
              </div>
              
              <div className="p-8 text-center">
                <div className="flex items-center justify-center mb-6 space-x-4">
                  <div className="flex items-center text-gray-600">
                    <Users className="h-5 w-5 mr-2 text-red-600" />
                    <span>Professional team</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-5 w-5 mr-2 text-red-600" />
                    <span>5+ years combined experience</span>
                  </div>
                </div>
                <Link to="/nuestro-equipo">
                  <Button className="bg-red-600 hover:bg-red-700">
                    <span>Meet the whole team</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        
        {/* Testimonials */}
        <section className="py-12 md:py-16 bg-gray-100">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">What our clients say</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Our clients&apos; satisfaction is our best endorsement. These are some of their experiences.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <blockquote className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400 flex">
                    {[...Array(5)].map((_, i) => <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>)}
                  </div>
                </div>
                <p className="text-gray-600 italic mb-4">
                  "A wonderful experience. Our guide Jorge knew every corner and showed us places we would never have found on our own. We will definitely come back."
                </p>
                <div className="font-medium">Laura & Pedro</div>
                <div className="text-sm text-gray-500">Madrid, Spain</div>
              </blockquote>
              
              <blockquote className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400 flex">
                    {[...Array(5)].map((_, i) => <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>)}
                  </div>
                </div>
                <p className="text-gray-600 italic mb-4">
                  "The trip exceeded all our expectations. The organization was impeccable and the personalized attention. Sandra captured unforgettable moments that are now treasured memories."
                </p>
                <div className="font-medium">Rodríguez Family</div>
                <div className="text-sm text-gray-500">Buenos Aires, Argentina</div>
              </blockquote>
              
              <blockquote className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400 flex">
                    {[...Array(5)].map((_, i) => <svg key={i} xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>)}
                  </div>
                </div>
                <p className="text-gray-600 italic mb-4">
                  "I&apos;ve traveled a lot, but rarely have I found such a professional and friendly service. Álvaro knows every path in the Alps and makes you feel safe at all times."
                </p>
                <div className="font-medium">Carlos Méndez</div>
                <div className="text-sm text-gray-500">Mexico City, Mexico</div>
              </blockquote>
            </div>
          </div>
        </section>
        
        {/* CTA - Improved "Contact Now" button style */}
        <section className="py-12 md:py-16 bg-red-600 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Ready to discover Switzerland with us?</h2>
              <p className="text-lg mb-8">
                Let us show you the real Switzerland, with personalized experiences adapted to your interests and needs.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button className="bg-white text-red-600 hover:bg-gray-100">
                  See our tours
                </Button>
                <Button variant="outline" className="bg-white text-red-600 border-white hover:bg-white hover:text-red-700 hover:-translate-y-1 transition-transform border-2">
                  Contact now
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        <Footer />
      </div>
    </PageLayout>
  );
};

export default SobreNosotros;
