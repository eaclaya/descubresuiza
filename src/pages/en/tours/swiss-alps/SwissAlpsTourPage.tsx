
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import TourDetail from "@/pages/TourDetail";

const TourSwissAlpsDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>Swiss Alps Tour | Grindelwald, Lauterbrunnen | Discover Switzerland</title>
        <meta 
          name="description" 
          content="Private tour of the Swiss Alps ✓ Visit Grindelwald and Lauterbrunnen ✓ Expert local guides ✓ Lake Lungern and Giessbach Waterfalls ✓ 15+ years experience" 
        />
        <meta 
          name="keywords" 
          content="swiss alps, swiss alps tour, grindelwald, lauterbrunnen, lake lungern, giessbach waterfalls, private tour swiss mountains" 
        />
        <link rel="canonical" href="https://descubresuiza.com/en/tours/swiss-alps" />
        <link rel="alternate" hrefLang="es" href="https://descubresuiza.com/tours/alpes" />
        <link rel="alternate" hrefLang="en" href="https://descubresuiza.com/en/tours/swiss-alps" />
        <link rel="alternate" hrefLang="x-default" href="https://descubresuiza.com/tours/alpes" />
      </Helmet>
      
      <TourDetail tourId="alpes" makeStickyBookingForm={true} />
    </>
  );
};

export default TourSwissAlpsDetail;
