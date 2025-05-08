
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguage } from "@/hooks/useLanguage";

interface TourPlan {
  id: string;
  name: string;
  discountPrice?: number;
}

interface AddToCartButtonProps {
  tourId: string;
  tourTitle: string;
  plan: TourPlan;
  tourImage?: string;
  tourImages?: string[];
}

const AddToCartButton = ({ tourId, tourTitle }: AddToCartButtonProps) => {
  const { t, i18n } = useTranslation();
  const { currentLanguage } = useLanguage();
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  
  // Prepare contact path with current language prefix
  const contactPath = currentLanguage.code === 'es' ? '/contacto' : `/${currentLanguage.code}/contacto`;
  
  const handleRequestBudget = () => {
    setLoading(true);
    
    // Simulate process
    setTimeout(() => {
      toast({
        title: t('tours.requestReceived'),
        description: t('tours.redirectingToContact'),
        duration: 3000,
      });
      
      // Navigate to contact with a small delay so the notification is visible
      setTimeout(() => {
        window.scrollTo(0, 0); 
        navigate(contactPath);
      }, 800);
    }, 500);
  };
  
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2">
      <Button
        onClick={handleRequestBudget}
        disabled={loading}
        className="bg-red-600 hover:bg-red-700 text-white transition-colors duration-300"
        asChild
      >
        <Link to={contactPath}>
          <Mail className="mr-2 h-4 w-4" /> {t('tours.requestBudget')}
        </Link>
      </Button>
      
      <Button 
        variant="outline" 
        asChild
        className="border-red-600 text-red-600 hover:bg-red-50"
      >
        <Link to="#itinerario">{t('tours.viewItinerary')}</Link>
      </Button>
    </div>
  );
};

export default AddToCartButton;
