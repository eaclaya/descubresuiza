
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Shield, Bell, User, Award, 
  FileCog, Mail, MessageSquare, 
  Clock, Briefcase, Building, Map
} from "lucide-react";

// Definimos el tipo de icono que aceptaremos
export type IconType = 
  | "shield" 
  | "bell" 
  | "user" 
  | "award" 
  | "file" 
  | "mail" 
  | "message" 
  | "clock" 
  | "briefcase" 
  | "building" 
  | "map";

// Definimos las props del componente
export interface PlaceholderPageProps {
  title: string;
  description: string;
  icon: IconType;
}

const PlaceholderPage = ({ title, description, icon }: PlaceholderPageProps) => {
  // Función para obtener el componente de icono correcto
  const getIcon = () => {
    switch (icon) {
      case "shield": return <Shield className="h-12 w-12 text-red-600" />;
      case "bell": return <Bell className="h-12 w-12 text-red-600" />;
      case "user": return <User className="h-12 w-12 text-red-600" />;
      case "award": return <Award className="h-12 w-12 text-red-600" />;
      case "file": return <FileCog className="h-12 w-12 text-red-600" />;
      case "mail": return <Mail className="h-12 w-12 text-red-600" />;
      case "message": return <MessageSquare className="h-12 w-12 text-red-600" />;
      case "clock": return <Clock className="h-12 w-12 text-red-600" />;
      case "briefcase": return <Briefcase className="h-12 w-12 text-red-600" />;
      case "building": return <Building className="h-12 w-12 text-red-600" />;
      case "map": return <Map className="h-12 w-12 text-red-600" />;
      default: return <FileCog className="h-12 w-12 text-red-600" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{title} | Descubre Suiza</title>
        <meta name="description" content={description} />
      </Helmet>

      <Header />

      <main className="flex-grow pt-24 pb-16 flex items-center justify-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="mb-6 flex justify-center">
              {getIcon()}
            </div>
            <h1 className="text-3xl font-bold mb-4 text-gray-800">{title}</h1>
            <p className="text-gray-600 mb-8">
              {description}
            </p>
            <div className="p-8 bg-gray-50 rounded-lg">
              <p className="text-gray-500 italic">
                Esta página está en construcción. Muy pronto tendrás acceso a esta funcionalidad.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PlaceholderPage;
