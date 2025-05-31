
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
const NuestroEquipo = () => {
  // Updated team member list
  const teamMembers = [{
    id: 1,
    name: "Roger",
    position: "CEO & Founder",
    bio: "Founder and CEO of Discover Switzerland, Roger is the visionary behind this project. With an innate passion for Switzerland and its culture, he has dedicated his energy to creating unique experiences that connect people with the beauty and secrets of this country. His innovative approach leads the whole team towards excellence, always aiming to offer the best to our clients.",
    image: "/lovable-uploads/90ed0b20-2053-4f7e-8174-d79aecb72570.png",
    specialties: ["Strategic vision", "Innovation", "Local knowledge"]
  }, {
    id: 2,
    name: "Sara",
    position: "HR & Customer Service Manager",
    bio: "Sara is the bridge that connects our team with our clients' needs. With remarkable dedication and empathy, she ensures that each team member is motivated and supported, while guaranteeing our visitors receive close and personalized attention. Her organization and dedication are key to a harmonious work environment.",
    image: "/lovable-uploads/3d89df83-cdb0-415b-895d-34eceff799e8.png",
    specialties: ["People management", "Customer service", "Problem solving"]
  }, {
    id: 3,
    name: "Álvaro",
    position: "Tour Guide",
    bio: "As the most experienced guide and driver in the company, Álvaro possesses solid expertise and knowledge on the ground. He speaks Spanish and English, and has accompanied numerous travelers, sharing stories and secrets that only a true local expert knows. His track record and professionalism make him a fundamental pillar of the team.",
    image: "/lovable-uploads/c7bf7137-53cb-4df2-b3a1-86dd4a263ab5.png",
    specialties: ["Local knowledge", "Multilingual", "Personalized attention"]
  }, {
    id: 4,
    name: "Jorge",
    position: "Tour Guide",
    bio: "With over 15 years of experience in the tourism sector, Jorge turns every tour into an unforgettable experience. He speaks Spanish and English and is immersed in the local culture, showing the most fascinating corners of Switzerland. His passion and enthusiasm make every trip unique and full of discoveries.",
    image: "/lovable-uploads/a2749ef4-1093-4c88-bed2-70781d83d12c.png",
    specialties: ["Local history", "Exclusive routes", "Cultural experiences"]
  }, {
    id: 5,
    name: "Sebas",
    position: "Tour Guide",
    bio: "With 10 years of experience in the transport sector, Sebas is a guide who combines his mastery of Spanish and English with great skill in managing the logistics of each outing. His efficiency and dedication make every route comfortable, safe, and full of memorable moments.",
    image: "/lovable-uploads/4bbdf2a4-0694-4fb4-b75d-545d22f7b1c9.png",
    specialties: ["Advanced logistics", "Efficient routes", "Attention to detail"]
  }, {
    id: 6,
    name: "Sandra",
    position: "Photographer & Social Media Manager",
    bio: "A passionate photographer and content creator, Sandra is responsible for capturing the most special moments of your trip. With a creative eye, she brings the company's images to life and manages our social networks. Her talent and dedication are key to showing the essence of what we do.",
    image: "/lovable-uploads/5382c96d-34e4-46cb-bf9d-1c8dc243a4cc.png",
    specialties: ["Professional photography", "Social media management", "Visual creativity"]
  }];
  return <div className="min-h-screen bg-white">
      <Helmet>
        <title>Our Team | Discover Switzerland | Guides and Experts</title>
        <meta name="description" content="Meet our team of guides and professionals at Discover Switzerland. Local experts passionate about showing the true essence of Switzerland." />
        <link rel="canonical" href="https://descubresuiza.com/nuestro-equipo" />
      </Helmet>
      
      <Header />
      
      {/* Hero Section with improved parallax effect */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
          <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e" alt="Swiss mountain landscape" className="w-full h-full object-cover scale-110 animate-subtle-zoom" style={{
          transform: "scale(1.05)"
        }} />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white mb-4 animate-fade-in">Since 2019 creating unforgettable experiences</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in">Our Team</h1>
            <p className="text-lg md:text-xl text-white/90 animate-fade-in">
              At Discover Switzerland, we believe that the key to an unforgettable experience lies in the talent and dedication of our team. Each of our professionals brings their passion, knowledge, and commitment so you can discover the best of Switzerland.
            </p>
          </div>
        </div>
      </section>
      
      {/* Team Members Section with improved layout and centered photos */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 max-w-3xl mx-auto text-center">
            <span className="inline-block bg-red-100 text-red-800 text-sm font-medium px-4 py-1.5 rounded-full mb-3">Our professionals</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Passion and Experience in every trip</h2>
            <p className="text-lg text-gray-600">
              Our team is made up of local guides and professionals passionate about Switzerland, its culture, its landscapes, and its history. Each one contributes their knowledge and personality to create unique experiences tailored to each traveler.
            </p>
            <div className="w-20 h-1 bg-red-600 mx-auto my-6"></div>
            <p className="text-lg text-gray-600">
              In addition to our core team, we have additional professionals who join us during peak seasons, always ensuring the best attention and quality in our services.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {teamMembers.map(member => <Card key={member.id} className="overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border-none shadow-lg rounded-xl">
                <div className="relative h-80">
                  <img 
                    src={member.image} 
                    alt={`${member.name} - ${member.position}`} 
                    className="w-full h-full object-cover object-top" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white">{member.name}</h3>
                    <p className="text-white/90 font-medium">{member.position}</p>
                  </div>
                </div>
                
                <CardContent className="p-6 bg-white">
                  <p className="text-gray-700 mb-6 line-clamp-4 sm:line-clamp-none">
                    {member.bio}
                  </p>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                      <span className="w-6 h-0.5 bg-red-600 mr-2"></span>
                      Specialties
                    </h4>
                    <ul className="space-y-2">
                      {member.specialties.map((specialty, idx) => <li key={idx} className="flex items-start">
                          <div className="rounded-full bg-red-100 p-1 mr-3 mt-0.5">
                            <Check className="h-4 w-4 text-red-600" />
                          </div>
                          <span className="text-gray-600">{specialty}</span>
                        </li>)}
                    </ul>
                  </div>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </section>
      
      {/* Credentials and Experience Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-red-600 to-red-700 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-8 md:p-12 text-white">
              <div className="flex justify-center mb-8">
                <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center">
                  <span className="text-3xl font-bold">5+</span>
                </div>
              </div>
              
              <h2 className="text-3xl font-bold mb-6 text-center">Passion, Professionalism, and Commitment</h2>
              <div className="space-y-4">
                <p className="text-white/90 text-center md:text-lg">
                  Our Discover Switzerland team is made up of passionate and dedicated professionals who guarantee an unforgettable experience for every client. We have expert guides who know every corner of Switzerland and are eager to share their knowledge and experiences with you.
                </p>
                <p className="text-white/90 text-center md:text-lg">
                  In addition, our professional photographers are available to capture every special moment of your trip, ensuring you leave with tangible memories of your adventures.
                </p>
                <p className="text-white/90 text-center md:text-lg">With more than 5 years creating unique experiences and a 95% customer satisfaction, at Discover Switzerland we unite passion, professionalism, and personalized attention so that you discover the magic of this country in the most authentic way. We are ready to accompany you on your next adventure!</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Join Our Team Banner */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
            <div className="md:flex">
              <div className="md:w-1/2 bg-gradient-to-br from-red-600 to-red-700 p-10 text-white">
                <h3 className="text-2xl font-bold mb-4">Are you passionate about Switzerland and tourism?</h3>
                <p className="text-white/90 mb-6">
                  If you have experience in the tourism sector, know Switzerland and would like to be part of a dynamic and passionate team, we would love to meet you.
                </p>
                <Link to="/contacto" className="inline-block">
                  <Button className="bg-white text-red-600 hover:bg-red-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 border-none">
                    Contact us
                  </Button>
                </Link>
              </div>
              <div className="md:w-1/2 p-10">
                <h3 className="text-2xl font-bold mb-4">Values that define us</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="rounded-full bg-red-100 p-1.5 mr-3 mt-0.5">
                      <Check className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <span className="font-medium text-gray-900">Passion</span>
                      <p className="text-gray-600 text-sm mt-1">
                        We love what we do and it shows in every experience.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="rounded-full bg-red-100 p-1.5 mr-3 mt-0.5">
                      <Check className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <span className="font-medium text-gray-900">Excellence</span>
                      <p className="text-gray-600 text-sm mt-1">
                        We seek perfection in every detail of our tours.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="rounded-full bg-red-100 p-1.5 mr-3 mt-0.5">
                      <Check className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <span className="font-medium text-gray-900">Authenticity</span>
                      <p className="text-gray-600 text-sm mt-1">
                        We create genuine experiences away from mass tourism.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>;
};
export default NuestroEquipo;

