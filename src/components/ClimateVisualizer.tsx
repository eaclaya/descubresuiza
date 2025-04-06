
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sun, CloudRain, Cloud, Snowflake } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface ClimateVisualizerProps {
  imageUrl: string;
  location: string;
}

export const ClimateVisualizer = ({ imageUrl, location }: ClimateVisualizerProps) => {
  const [climate, setClimate] = useState<"sunny" | "rainy" | "cloudy" | "snowy">("sunny");
  
  return (
    <div className="w-full rounded-xl overflow-hidden">
      {/* Título y descripción */}
      <div className="text-center mb-4">
        <h3 className="text-xl font-semibold mb-1">¿Cómo se ve {location} con diferentes climas?</h3>
        <p className="text-sm text-gray-600">
          Visualiza este destino con diferentes condiciones meteorológicas
        </p>
      </div>
      
      {/* Controles de clima */}
      <div className="flex justify-center mb-4 gap-2">
        <Button 
          variant={climate === "sunny" ? "default" : "outline"}
          size="sm"
          onClick={() => setClimate("sunny")}
          className={climate === "sunny" ? "bg-yellow-500 hover:bg-yellow-600" : ""}
        >
          <Sun className="h-4 w-4 mr-1" />
          Soleado
        </Button>
        <Button 
          variant={climate === "cloudy" ? "default" : "outline"}
          size="sm"
          onClick={() => setClimate("cloudy")}
          className={climate === "cloudy" ? "bg-gray-400 hover:bg-gray-500" : ""}
        >
          <Cloud className="h-4 w-4 mr-1" />
          Nublado
        </Button>
        <Button 
          variant={climate === "rainy" ? "default" : "outline"}
          size="sm"
          onClick={() => setClimate("rainy")}
          className={climate === "rainy" ? "bg-blue-500 hover:bg-blue-600" : ""}
        >
          <CloudRain className="h-4 w-4 mr-1" />
          Lluvia
        </Button>
        <Button 
          variant={climate === "snowy" ? "default" : "outline"}
          size="sm"
          onClick={() => setClimate("snowy")}
          className={climate === "snowy" ? "bg-blue-200 hover:bg-blue-300" : ""}
        >
          <Snowflake className="h-4 w-4 mr-1" />
          Nieve
        </Button>
      </div>
      
      {/* Visualizador de imagen con efectos climáticos */}
      <div className="relative aspect-[16/9] rounded-lg overflow-hidden">
        <img 
          src={imageUrl} 
          alt={`Vista de ${location}`} 
          className={`w-full h-full object-cover ${climate === "cloudy" ? "brightness-75" : ""}`}
        />
        
        <AnimatePresence>
          {/* Efecto de lluvia */}
          {climate === "rainy" && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 rain-animation"
            />
          )}
          
          {/* Efecto de nubes */}
          {climate === "cloudy" && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 0.5 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 bg-gradient-to-t from-gray-700/30 to-gray-400/30"
            />
          )}
          
          {/* Efecto de nieve */}
          {climate === "snowy" && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-10 snow-animation"
            />
          )}
          
          {/* Efecto de sol */}
          {climate === "sunny" && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute top-5 right-5 z-10 sun-animation"
            >
              <div className="h-16 w-16 rounded-full bg-yellow-400 shadow-lg shadow-yellow-300/70 animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div 
        dangerouslySetInnerHTML={{ 
          __html: `
            <style>
              .rain-animation {
                background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAAECAYAAABLLYUHAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMC1jMDYwIDYxLjEzNDc3NywgMjAxMC8wMi8xMi0xNzozMjowMCAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNSBNYWNpbnRvc2giIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QkIxOUQzMzlDQTNCMTFFMTlGMjFGRDNGOTMwODhCRUQiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QkIxOUQzM0FDQTNCMTFFMTFGMJFGRDNGOTKZMDG4QkVEIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6QzlCNUY3ODhDQTMyMTFFMTlGMjFGRDNGOTMwODhCRUQiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6QzlCNUY3ODlDQTMyMTFFMTlGMjFGRDNGOTMwODhCRUQiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz7uh53jAAAAMklEQVR42mL4//8/Aww/ffr0P4QGirOwsMAZTAwQABBgAMVVEADj10V5AAAAAElFTkSuQmCC");
                animation: rain 0.3s linear infinite;
              }
              
              @keyframes rain {
                0% { background-position: 0px 0px; }
                100% { background-position: 0px 20px; }
              }
              
              .snow-animation {
                background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAAE3ElEQVR4nO2aXYhVVRTH9+g0OjoOgpMfiBZE9VREg48J0UMJIpEQYFRCL/YQGBSNLxFBFEEQQQ9FED1EfUBUoAl+QGIvallqajlaOpaO2nQ1M870/WPdw9G7zt1nn3PPnTl3zh8W58zee+211l5n77XX2ueORrMaNXLqlXQ3fU9B0zfVzZpVpYfBcZHTmEBdAMby0AQmTQF8wZAdhMYFwGG9jvLSBCZNAfzXR1OYNAXwtDoB/A8AjAuAonmB8QnA/wAw1l/uHJAXzGOgKQAWuTxrAnlfAk0B/A8A4wKgaF5gXCaBPACazQPyiphojnYSLLMNHnSo7NT1ZQVQZhLs9Qj/H+C+AJfaCaAL+B54IVS4KmsAB5wGPu9grKeAnwH5AzWviK7pStbfB8BlYF6AzXypbWa6nqrMAPYA3wI/ZPzsA5ZnGO9u4CJivy2WAOtNfZoA+EuGawVWAcuAlcDKjJ8FGTEAXgXuMNfThkNvqHpZAMhQjvbkXA8Dh9LijnjWJfpnRexA3gX+il1PAhdNHS9Ro27vkWRiZSUxXlNcUgduAW4CeoCdKe2EXeWZP4ohR/wG7DfjdZUFwGngQNaAAT3AIeBvYJWpfxz40dHW2MpI/Gsx3yvAFTsASlsHbAYmatTfAja69Y8APwDngbUWe2NGXXASzAc+cowtATABsJEIvU+UIsWoiB/DTwd8M8jDQ7n2AMC7wA5LCCwB1pi2+4HfgeO2L8A1AA8j5r4TWZAsfxD4OAbCIaAd+AR4DrjHEgDzVXtB/rwCvGZ7qywA5GLXZ4w9HTihASxUdU8DJ1W7HpQnkfO6KLkTOGcBIDXEhQwAC8voSJar+DpVvwT4V7VLl9dZYIAHgOQWGvMBji5sYJIwEJJxwHXAHQleriQBcC1LlXdr1e9ZAUiMl4HVwHxgOXDYB4BYXW0BILPDVo8kHPoQQCywWxMAu3GTRPpdwDP6XdbwRlW/SiK6bmfrOJrm7qXGDmWgZwxGyE7uspFIvMeV5y9nxJnvVfCu2UDmvymA/ZkxBi3LiPJHOSbamPfobIl5PsH7QaL9jqS6jN6Y8n5/ntXfplMfHG9uBa7wbJifsJqdVF4rNq8ALqgQthXYZd6Va1NnPvN4sgt5pWf1l03JmYy2ewIXNS+ZNq863h3jTgdAPWEul/KSp80A8JHZPXUo14rgC+AZ4HMDA7OC7xIQ8jW+mcvjUtoe8fQZBrY42hbi5S8DvwIvJvjZbIZxdo+c5GgBrgLeAB4Cnk95/7h0h8pGqLMP+Aw4FqKMfZwtxWpO8ZtD5YfAf2vGfRdnxEXfWE4BsN+aBRknapUDwERZALwfexYAGBcoAfAScLbK8NAZnwOgDTga+xh4IEQnchSUa80C4BEJpExZCWxXMX+r/U+A5ytU2utwuWn/JeBcpIsSwYdDJQAe9QSQTSOAXk8AZcqgZSp0S8oOM9Rg0+ra02AgSOIpSwAuQ2AmBQXuk+0DnJZoCBDTeHWo1ypLZKwfgecDrLaHanF1KHgXCdnZKKFxLvB4iNWxoFofWhNJ+FzgxYrYt0jIWdBtaA/vK7cZow91OhShGkF2goaA7YXR5wTgojTajT5Qjo1f8eibm4XRGl+zA42r4Fevns3M/MqG4csVug2VO/TOq9GoUbNGHXQVIXMrBEFWAAQAAAAASUVORK5CYII=");
                background-repeat: repeat;
                animation: snow 10s linear infinite;
              }

              @keyframes snow {
                0% { background-position: 0px 0px; }
                100% { background-position: 500px 500px; }
              }
              
              .sun-animation {
                animation: sun-pulse 3s ease-in-out infinite;
              }
              
              @keyframes sun-pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
              }
            </style>
          `
        }}
      />
    </div>
  );
};

export default ClimateVisualizer;
