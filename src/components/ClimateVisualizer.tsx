
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Cloud, Sun, CloudRain, CloudSnow, CloudFog } from "lucide-react";

type WeatherType = "sunny" | "cloudy" | "rainy" | "snowy" | "foggy";

interface ClimateVisualizerProps {
  location: string;
  imageSrc: string;
}

const ClimateVisualizer = ({ location, imageSrc }: ClimateVisualizerProps) => {
  const [selectedWeather, setSelectedWeather] = useState<WeatherType>("sunny");
  const [isLoading, setIsLoading] = useState(false);

  const weatherOptions: { type: WeatherType; icon: React.ReactNode; label: string }[] = [
    { type: "sunny", icon: <Sun className="h-5 w-5" />, label: "Soleado" },
    { type: "cloudy", icon: <Cloud className="h-5 w-5" />, label: "Nublado" },
    { type: "rainy", icon: <CloudRain className="h-5 w-5" />, label: "Lluvioso" },
    { type: "snowy", icon: <CloudSnow className="h-5 w-5" />, label: "Nevado" },
    { type: "foggy", icon: <CloudFog className="h-5 w-5" />, label: "Neblina" }
  ];

  // Simulamos un efecto de carga al cambiar el clima
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [selectedWeather]);

  // Función para aplicar efectos visuales según el clima seleccionado
  const getWeatherEffect = () => {
    switch (selectedWeather) {
      case "sunny":
        return "brightness-110 contrast-110";
      case "cloudy":
        return "brightness-90 contrast-90";
      case "rainy":
        return "brightness-75 contrast-105 saturate-90";
      case "snowy":
        return "brightness-100 contrast-95 saturate-75";
      case "foggy":
        return "brightness-90 contrast-75 saturate-75";
      default:
        return "";
    }
  };

  // Componente para el overlay de clima
  const WeatherOverlay = () => {
    switch (selectedWeather) {
      case "rainy":
        return (
          <div className="absolute inset-0 bg-blue-900/10 pointer-events-none">
            <div className="rain"></div>
          </div>
        );
      case "snowy":
        return (
          <div className="absolute inset-0 pointer-events-none">
            <div className="snow"></div>
          </div>
        );
      case "foggy":
        return (
          <div className="absolute inset-0 bg-gray-200/40 backdrop-blur-sm pointer-events-none"></div>
        );
      case "cloudy":
        return (
          <div className="absolute inset-0 bg-gradient-to-b from-gray-400/10 to-transparent pointer-events-none"></div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative rounded-lg overflow-hidden shadow-xl">
      <div className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-sm py-2 px-3 rounded-lg shadow-md">
        <h3 className="font-medium text-gray-800">{location}</h3>
      </div>

      <div className="absolute bottom-4 left-4 right-4 z-10 bg-white/80 backdrop-blur-sm py-2 px-3 rounded-lg shadow-md">
        <p className="text-sm text-gray-700 mb-2">¿Cómo se vería en diferentes climas?</p>
        <div className="flex flex-wrap gap-2">
          {weatherOptions.map((option) => (
            <Button
              key={option.type}
              size="sm"
              variant={selectedWeather === option.type ? "default" : "outline"}
              className={`flex items-center gap-1 ${selectedWeather === option.type ? "bg-red-600 hover:bg-red-700" : ""}`}
              onClick={() => setSelectedWeather(option.type)}
            >
              {option.icon}
              <span className="text-xs">{option.label}</span>
            </Button>
          ))}
        </div>
      </div>

      <div className="relative h-[400px] w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedWeather}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            {isLoading ? (
              <div className="flex h-full items-center justify-center bg-gray-100">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-red-600 border-t-transparent"></div>
              </div>
            ) : (
              <>
                <img
                  src={imageSrc}
                  alt={`Vista de ${location}`}
                  className={`h-full w-full object-cover transition-all duration-700 ${getWeatherEffect()}`}
                />
                <WeatherOverlay />
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Estilos para los efectos de clima */}
      <style dangerouslySetInnerHTML={{ __html: `
        .rain {
          position: absolute;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.8) 100%);
          background-size: 20px 100%;
          background-repeat: repeat-x;
          animation: rain 0.6s linear infinite;
        }

        .snow {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(circle at 25% 25%, white 1%, transparent 1%),
            radial-gradient(circle at 75% 75%, white 0.5%, transparent 0.5%),
            radial-gradient(circle at 50% 50%, white 0.7%, transparent 0.7%);
          background-size: 100px 100px;
          animation: snow 8s linear infinite;
        }

        @keyframes rain {
          0% {
            background-position: 0 0;
            opacity: 0.6;
          }
          100% {
            background-position: 0 100%;
            opacity: 0;
          }
        }

        @keyframes snow {
          0% {
            background-position: 0 0, 0 0, 0 0;
          }
          100% {
            background-position: 500px 500px, 400px 200px, 300px 300px;
          }
        }
      `}} />
    </div>
  );
};

export default ClimateVisualizer;
