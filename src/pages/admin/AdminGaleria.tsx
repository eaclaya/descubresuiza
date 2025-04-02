
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { PlusCircle, Pencil, Trash2, Image, FolderPlus } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Datos de ejemplo para la galería
const sampleImages = [
  {
    id: "1",
    name: "Matterhorn al amanecer",
    category: "Montañas",
    url: "https://images.unsplash.com/photo-1565108158-702ea6906a69",
    date: "12/04/2023"
  },
  {
    id: "2",
    name: "Lago de Lucerna",
    category: "Lagos",
    url: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95",
    date: "23/05/2023"
  },
  {
    id: "3",
    name: "Tren panorámico en los Alpes",
    category: "Transportes",
    url: "https://images.unsplash.com/photo-1581145667219-83cd2222bc6d",
    date: "05/06/2023"
  },
  {
    id: "4",
    name: "Pueblo de Zermatt",
    category: "Pueblos",
    url: "https://images.unsplash.com/photo-1534430341297-de9fcc6dd4bd",
    date: "18/06/2023"
  },
  {
    id: "5",
    name: "Comida típica suiza: Fondue",
    category: "Gastronomía",
    url: "https://images.unsplash.com/photo-1551893478-d726eac4851a",
    date: "30/06/2023"
  },
  {
    id: "6",
    name: "Catedral de Berna",
    category: "Monumentos",
    url: "https://images.unsplash.com/photo-1615204319319-c96fe5a21522",
    date: "02/07/2023"
  }
];

const AdminGaleria = () => {
  const { user, isAdmin } = useAuth();
  const { toast } = useToast();
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [albumDialogOpen, setAlbumDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Si el usuario no está autenticado o no es admin, redirigir
  if (!user || !isAdmin) {
    return <Navigate to="/" replace />;
  }

  const handleDeleteImage = (id: string) => {
    toast({
      title: "Imagen eliminada",
      description: "La imagen ha sido eliminada permanentemente."
    });
  };

  const handleUploadSubmit = () => {
    toast({
      title: "¡Imagen subida con éxito!",
      description: "La imagen ha sido añadida a la galería."
    });
    setUploadDialogOpen(false);
  };

  const handleCreateAlbum = () => {
    toast({
      title: "¡Álbum creado con éxito!",
      description: "El nuevo álbum ha sido creado."
    });
    setAlbumDialogOpen(false);
  };

  // Filtrar las imágenes por categoría si hay una seleccionada
  const filteredImages = selectedCategory 
    ? sampleImages.filter(img => img.category === selectedCategory)
    : sampleImages;

  // Obtener categorías únicas
  const categories = Array.from(new Set(sampleImages.map(img => img.category)));

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Administrar Galería | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Panel de administración para gestionar la galería de imágenes de Descubre Suiza." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-24 pb-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Administrar Galería</h1>
            <div className="flex space-x-2">
              <Dialog open={albumDialogOpen} onOpenChange={setAlbumDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <FolderPlus className="h-4 w-4 mr-2" />
                    Nuevo Álbum
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Crear Nuevo Álbum</DialogTitle>
                    <DialogDescription>
                      Crea un nuevo álbum para organizar tus imágenes.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="name" className="text-right">
                        Nombre
                      </Label>
                      <Input
                        id="name"
                        placeholder="Nombre del álbum"
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="description" className="text-right">
                        Descripción
                      </Label>
                      <Input
                        id="description"
                        placeholder="Descripción del álbum"
                        className="col-span-3"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setAlbumDialogOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={handleCreateAlbum}>Crear Álbum</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              
              <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-red-600 hover:bg-red-700">
                    <PlusCircle className="h-4 w-4 mr-2" />
                    Subir Imágenes
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Subir Nuevas Imágenes</DialogTitle>
                    <DialogDescription>
                      Sube imágenes a la galería de Descubre Suiza.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <Button variant="outline" className="w-full h-32 flex flex-col justify-center items-center">
                      <Image className="h-6 w-6 mb-2" />
                      <span>Haz clic para seleccionar imágenes</span>
                      <span className="text-xs text-gray-500 mt-1">o arrastra y suelta aquí</span>
                    </Button>
                    
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="title" className="text-right">
                        Título
                      </Label>
                      <Input
                        id="title"
                        placeholder="Título para las imágenes"
                        className="col-span-3"
                      />
                    </div>
                    
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="category" className="text-right">
                        Categoría
                      </Label>
                      <Select>
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Seleccionar categoría" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(category => (
                            <SelectItem key={category} value={category}>
                              {category}
                            </SelectItem>
                          ))}
                          <SelectItem value="nueva">+ Nueva Categoría</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setUploadDialogOpen(false)}>
                      Cancelar
                    </Button>
                    <Button className="bg-red-600 hover:bg-red-700" onClick={handleUploadSubmit}>Subir</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
          
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(null)}
                className={selectedCategory === null ? "bg-red-600 hover:bg-red-700" : ""}
              >
                Todas
              </Button>
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "bg-red-600 hover:bg-red-700" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map(image => (
              <Card key={image.id} className="overflow-hidden">
                <div className="aspect-square relative">
                  <img
                    src={image.url}
                    alt={image.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 flex space-x-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 bg-white/80 hover:bg-white">
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 bg-white/80 hover:bg-white text-red-500" 
                      onClick={() => handleDeleteImage(image.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-3">
                  <h3 className="text-sm font-medium truncate">{image.name}</h3>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500">{image.date}</span>
                    <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full">
                      {image.category}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AdminGaleria;
