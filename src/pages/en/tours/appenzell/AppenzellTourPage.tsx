
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const TourAppenzellDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>Appenzell Tour | Traditional Switzerland | Discover Switzerland</title>
        <meta 
          name="description" 
          content="Private tour of Appenzell ✓ Visit Kronberg Schlitteln, Brauerei Locher and Chocolarium ✓ Local guide ✓ Authentic cuisine ✓ 15+ years experience" 
        />
        <meta 
          name="keywords" 
          content="appenzell switzerland, kronberg schlitteln, brauerei locher, chocolarium, appenzell tour, swiss beer, swiss chocolate, swiss traditions" 
        />
        <link rel="canonical" href="https://descubresuiza.com/en/tours/appenzell" />
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/tours/appenzell" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/appenzell" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com/tours/appenzell" />
      </Helmet>
      
      <TourDetail tourId="appenzell" makeStickyBookingForm={true} />
    </>
  );
};

export default TourAppenzellDetail;
