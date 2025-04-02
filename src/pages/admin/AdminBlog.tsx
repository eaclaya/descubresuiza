
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { PlusCircle, Pencil, Trash2, Image, Save, Eye } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const AdminBlog = () => {
  const { user, isAdmin } = useAuth();
  const { toast } = useToast();
  const [isCreating, setIsCreating] = useState(false);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [newPost, setNewPost] = useState({
    title: "",
    summary: "",
    content: "",
    imageUrl: "",
  });

  // Datos de ejemplo para la demostración
  const samplePosts = [
    {
      id: "1",
      title: "Los mejores lugares para visitar en Suiza en primavera",
      date: "15/03/2023",
      status: "Publicado",
      views: 1245,
    },
    {
      id: "2",
      title: "Guía completa para disfrutar del chocolate suizo",
      date: "02/05/2023",
      status: "Publicado",
      views: 867,
    },
    {
      id: "3",
      title: "5 rutas de senderismo imprescindibles en los Alpes suizos",
      date: "20/06/2023",
      status: "Borrador",
      views: 0,
    }
  ];

  // Si el usuario no está autenticado o no es admin, redirigir
  if (!user || !isAdmin) {
    return <Navigate to="/" replace />;
  }

  const handleCreateSubmit = () => {
    toast({
      title: "¡Artículo creado con éxito!",
      description: "El artículo ha sido guardado y está listo para ser publicado."
    });
    setIsCreating(false);
    setNewPost({
      title: "",
      summary: "",
      content: "",
      imageUrl: "",
    });
  };

  const handleUpdateSubmit = () => {
    toast({
      title: "¡Artículo actualizado con éxito!",
      description: "Los cambios han sido guardados correctamente."
    });
    setIsEditing(null);
  };

  const handleDeletePost = (id: string) => {
    toast({
      title: "Artículo eliminado",
      description: "El artículo ha sido eliminado permanentemente."
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Administrar Blog | Descubre Suiza</title>
        <meta 
          name="description" 
          content="Panel de administración para gestionar el blog de Descubre Suiza." 
        />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-24 pb-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Administrar Blog</h1>
            <Dialog open={isCreating} onOpenChange={setIsCreating}>
              <DialogTrigger asChild>
                <Button className="bg-red-600 hover:bg-red-700">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Nuevo Artículo
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[800px]">
                <DialogHeader>
                  <DialogTitle>Crear Nuevo Artículo</DialogTitle>
                  <DialogDescription>
                    Completa el formulario para crear un nuevo artículo para el blog.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Input
                      id="title"
                      placeholder="Título del artículo"
                      className="col-span-4"
                      value={newPost.title}
                      onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Textarea
                      id="summary"
                      placeholder="Resumen del artículo"
                      className="col-span-4"
                      value={newPost.summary}
                      onChange={(e) => setNewPost({...newPost, summary: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <div className="col-span-4">
                      <Button variant="outline" className="w-full h-32 flex flex-col justify-center items-center">
                        <Image className="h-6 w-6 mb-2" />
                        <span>Subir imagen destacada</span>
                        <span className="text-xs text-gray-500 mt-1">Recomendado: 1200 x 800 px</span>
                      </Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Textarea
                      id="content"
                      placeholder="Contenido del artículo"
                      className="col-span-4 min-h-[200px]"
                      value={newPost.content}
                      onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsCreating(false)}>Cancelar</Button>
                  <Button className="bg-red-600 hover:bg-red-700" onClick={handleCreateSubmit}>
                    <Save className="h-4 w-4 mr-2" />
                    Guardar Artículo
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Artículos del Blog</CardTitle>
              <CardDescription>
                Gestiona los artículos existentes o crea nuevos contenidos para tu blog.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Título</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Vistas</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {samplePosts.map((post) => (
                    <TableRow key={post.id}>
                      <TableCell className="font-medium">{post.title}</TableCell>
                      <TableCell>{post.date}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          post.status === 'Publicado' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {post.status}
                        </span>
                      </TableCell>
                      <TableCell>{post.views}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Dialog open={isEditing === post.id} onOpenChange={(open) => setIsEditing(open ? post.id : null)}>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Pencil className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-[800px]">
                            <DialogHeader>
                              <DialogTitle>Editar Artículo</DialogTitle>
                              <DialogDescription>
                                Realiza cambios en tu artículo del blog.
                              </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <div className="grid grid-cols-4 items-center gap-4">
                                <Input
                                  id="edit-title"
                                  placeholder="Título del artículo"
                                  className="col-span-4"
                                  defaultValue={post.title}
                                />
                              </div>
                              {/* Más campos de edición similares a los de creación */}
                            </div>
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setIsEditing(null)}>Cancelar</Button>
                              <Button className="bg-red-600 hover:bg-red-700" onClick={handleUpdateSubmit}>
                                <Save className="h-4 w-4 mr-2" />
                                Guardar Cambios
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500" onClick={() => handleDeletePost(post.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline">Artículos Archivados</Button>
              <Button className="bg-red-600 hover:bg-red-700">
                <PlusCircle className="h-4 w-4 mr-2" />
                Nuevo Artículo
              </Button>
            </CardFooter>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AdminBlog;
