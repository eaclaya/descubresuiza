import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Edit, Trash2 } from "lucide-react";

const AdminBlog = () => {
  const [posts, setPosts] = useState([
    { id: "1", title: "Primer Post", content: "Contenido del primer post." },
    { id: "2", title: "Segundo Post", content: "Contenido del segundo post." },
  ]);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");
  const [editedContent, setEditedContent] = useState("");

  useEffect(() => {
    // Aquí podrías cargar los posts desde una API o base de datos
  }, []);

  const handleAddPost = () => {
    const newPost = {
      id: String(Date.now()),
      title: newTitle,
      content: newContent,
    };
    setPosts([...posts, newPost]);
    setNewTitle("");
    setNewContent("");
  };

  const handleEditPost = (post) => {
    setEditingId(post.id);
    setEditedTitle(post.title);
    setEditedContent(post.content);
  };

  const handleUpdatePost = () => {
    const updatedPosts = posts.map((post) =>
      post.id === editingId
        ? { ...post, title: editedTitle, content: editedContent }
        : post
    );
    setPosts(updatedPosts);
    setEditingId(null);
  };

  const handleDeletePost = (id) => {
    const updatedPosts = posts.filter((post) => post.id !== id);
    setPosts(updatedPosts);
  };

  return (
    <PageLayout>
      <Helmet>
        <title>Admin - Gestión de Blog | Descubre Suiza</title>
        <meta name="description" content="Panel de administración para gestionar el blog de Descubre Suiza" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="container mx-auto py-8">
        <Card>
          <CardHeader>
            <CardTitle>Administración del Blog</CardTitle>
            <CardDescription>
              Gestiona las entradas de tu blog aquí.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div>
                <Label htmlFor="title">Título del Nuevo Post</Label>
                <Input
                  id="title"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="content">Contenido del Nuevo Post</Label>
                <Input
                  id="content"
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                />
              </div>
              <Button onClick={handleAddPost}>Añadir Post</Button>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-semibold mb-4">Posts Existentes</h2>
              <ScrollArea>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Título</TableHead>
                      <TableHead>Contenido</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {posts.map((post) => (
                      <TableRow key={post.id}>
                        <TableCell>{post.title}</TableCell>
                        <TableCell>{post.content}</TableCell>
                        <TableCell className="text-right">
                          {editingId === post.id ? (
                            <>
                              <Input
                                value={editedTitle}
                                onChange={(e) => setEditedTitle(e.target.value)}
                              />
                              <Input
                                value={editedContent}
                                onChange={(e) => setEditedContent(e.target.value)}
                              />
                              <Button onClick={handleUpdatePost}>
                                Actualizar
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button
                                variant="ghost"
                                onClick={() => handleEditPost(post)}
                              >
                                <Edit className="h-4 w-4 mr-2" />
                                Editar
                              </Button>
                              <Button
                                variant="destructive"
                                onClick={() => handleDeletePost(post.id)}
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Borrar
                              </Button>
                            </>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </ScrollArea>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Footer />
    </PageLayout>
  );
};

export default AdminBlog;
