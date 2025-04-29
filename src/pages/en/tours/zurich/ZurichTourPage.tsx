
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const TourZurichDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>Zurich Tour | Guided Tour in English | Discover Switzerland</title>
        <meta 
          name="description" 
          content="Private Zurich tour with local guide ✓ Visit the Rhine Falls and Lindt chocolate factory ✓ Customized tours ✓ 15+ years experience" 
        />
        <meta 
          name="keywords" 
          content="zurich tour, zurich guided tour, rhine falls, lindt chocolate, zurich tourism, english guide zurich" 
        />
        <link rel="canonical" href="https://descubresuiza.com/en/tours/zurich" />
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/tours/zurich" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/zurich" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com/tours/zurich" />
      </Helmet>
      
      <TourDetail 
        tourId="zurich" 
        makeStickyBookingForm={true} 
        tourImage="/lovable-uploads/ed41a584-8320-48ad-a714-1af1ce53d80a.png"
      />
    </>
  );
};

export default TourZurichDetail;
