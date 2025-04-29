
import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Camera, Users, Car, Calendar, Clock } from "lucide-react";

const ServicesCardGrid: React.FC = () => {
  const services = [
    {
      id: "tours",
      title: "Private Tours",
      description: "Discover the beauty of Switzerland with our expertly guided private tours through the most beautiful cities and landscapes.",
      icon: <MapPin className="h-6 w-6" />,
      link: "/en/tours"
    },
    {
      id: "fotografias",
      title: "Professional Photography",
      description: "Capture the best moments of your visit with our professional photography sessions in the most photogenic locations.",
      icon: <Camera className="h-6 w-6" />,
      link: "/en/services/photography"
    },
    {
      id: "guias",
      title: "Professional Guides",
      description: "Experts in the history, culture, and geography of Switzerland available in multiple languages for personalized service.",
      icon: <Users className="h-6 w-6" />,
      link: "/en/services/guides"
    },
    {
      id: "traslados",
      title: "Premium Transfers",
      description: "Comfortable and punctual transportation service between airports, hotels, and any destination within Switzerland.",
      icon: <Car className="h-6 w-6" />,
      link: "/en/services/transfers"
    },
    {
      id: "consultoria",
      title: "Travel Consulting",
      description: "Expert advice to plan your trip to Switzerland: accommodation, transportation, activities, and reservations.",
      icon: <Calendar className="h-6 w-6" />,
      link: "/en/services/consulting"
    },
    {
      id: "experiencias",
      title: "Swiss Experiences",
      description: "Unique experiences like chocolate workshops, watchmaking visits, alpine adventures, and gastronomic tastings.",
      icon: <Clock className="h-6 w-6" />,
      link: "/en/experiences"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-8">
      {services.map(service => (
        <Link 
          key={service.id} 
          to={service.link}
          className="bg-white rounded-lg shadow-md p-6 transition-transform hover:-translate-y-2 hover:shadow-lg"
        >
          <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4 text-red-600">
            {service.icon}
          </div>
          <h3 className="font-bold text-xl mb-3">{service.title}</h3>
          <p className="text-gray-600 mb-4">{service.description}</p>
          <span className="text-red-600 font-medium inline-flex items-center">
            Learn more 
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </Link>
      ))}
    </div>
  );
};

export default ServicesCardGrid;
