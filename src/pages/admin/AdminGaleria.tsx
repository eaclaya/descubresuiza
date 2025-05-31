import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { v4 as uuidv4 } from 'uuid';

interface Image {
  id: string;
  name: string;
  url: string;
  alt: string;
  tour_id?: string;
}

const AdminGaleria = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [alt, setAlt] = useState("");
  const [tourId, setTourId] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<Image | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const queryClient = useQueryClient();

  // Fetch tours for the select dropdown
  const { data: tours, isLoading: isToursLoading, error: toursError } = useQuery({
    queryKey: ['tours'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('tours')
        .select('id, title');

      if (error) {
        throw new Error(error.message);
      }

      return data;
    },
  });

  const { data: images, isLoading, error } = useQuery({
    queryKey: ['images'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('images')
        .select('*');

      if (error) {
        throw new Error(error.message);
      }

      return data;
    },
  });

  const createMutation = useMutation(
    async (newImage: Omit<Image, 'id'>) => {
      const { data, error } = await supabase
        .from('images')
        .insert([
          {
            ...newImage,
            id: uuidv4(),
          },
        ])
        .select()
        .single();

      if (error) {
        throw new Error(error.message);
      }

      return data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['images']);
        toast({
          title: t("admin.gallery.imageCreated"),
        });
        closeModal();
      },
      onError: (err: any) => {
        toast({
          variant: "destructive",
          title: t("admin.gallery.errorCreatingImage"),
          description: err.message,
        });
      },
    }
  );

  const updateMutation = useMutation(
    async (updatedImage: Image) => {
      const { data, error } = await supabase
        .from('images')
        .update(updatedImage)
        .eq('id', updatedImage.id)
        .select()
        .single();

      if (error) {
        throw new Error(error.message);
      }

      return data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['images']);
        toast({
          title: t("admin.gallery.imageUpdated"),
        });
        closeModal();
      },
      onError: (err: any) => {
        toast({
          variant: "destructive",
          title: t("admin.gallery.errorUpdatingImage"),
          description: err.message,
        });
      },
    }
  );

  const deleteMutation = useMutation(
    async (id: string) => {
      const { data, error } = await supabase
        .from('images')
        .delete()
        .eq('id', id);

      if (error) {
        throw new Error(error.message);
      }

      return data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['images']);
        toast({
          title: t("admin.gallery.imageDeleted"),
        });
      },
      onError: (err: any) => {
        toast({
          variant: "destructive",
          title: t("admin.gallery.errorDeletingImage"),
          description: err.message,
        });
      },
    }
  );

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setName("");
    setUrl("");
    setAlt("");
    setTourId(null);
    setSelectedImage(null);
    setIsEditMode(false);
  };

  const handleCreate = async () => {
    if (!name || !url || !alt) {
      toast({
        variant: "destructive",
        title: t("admin.gallery.missingFields"),
      });
      return;
    }

    await createMutation.mutateAsync({
      name,
      url,
      alt,
      tour_id: tourId || undefined,
    });
  };

  const handleEdit = (image: Image) => {
    setSelectedImage(image);
    setName(image.name);
    setUrl(image.url);
    setAlt(image.alt);
    setTourId(image.tour_id || null);
    setIsEditMode(true);
    openModal();
  };

  const handleUpdate = async () => {
    if (!selectedImage) return;

    await updateMutation.mutateAsync({
      id: selectedImage.id,
      name,
      url,
      alt,
      tour_id: tourId || undefined,
    });
  };

  const handleDelete = async (id: string) => {
    await deleteMutation.mutateAsync(id);
  };

  const isLoadingData = isLoading || createMutation.isLoading || updateMutation.isLoading || deleteMutation.isLoading;

  return (
    <PageLayout>
      <Helmet>
        <title>Admin - Galería | Descubre Suiza</title>
        <meta name="description" content="Panel de administración de la galería de imágenes" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold mb-5">{t("admin.gallery.title")}</h1>

        <Button onClick={openModal} className="mb-5">
          <Plus className="mr-2 h-4 w-4" />
          {t("admin.gallery.addImage")}
        </Button>

        {isLoadingData ? (
          <p>{t("admin.loading")}</p>
        ) : error ? (
          <p className="text-red-500">{t("admin.error")} {error.message}</p>
        ) : (
          <Table>
            <TableCaption>{t("admin.gallery.tableCaption")}</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">{t("admin.gallery.name")}</TableHead>
                <TableHead>{t("admin.gallery.url")}</TableHead>
                <TableHead>{t("admin.gallery.alt")}</TableHead>
                <TableHead>{t("admin.gallery.tour")}</TableHead>
                <TableHead className="text-right">{t("admin.actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {images?.map((image) => (
                <TableRow key={image.id}>
                  <TableCell className="font-medium">{image.name}</TableCell>
                  <TableCell>{image.url}</TableCell>
                  <TableCell>{image.alt}</TableCell>
                  <TableCell>{image.tour_id || 'N/A'}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(image)}
                    >
                      <Pencil className="mr-2 h-4 w-4" />
                      {t("admin.edit")}
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="sm" className="text-red-500">
                          <Trash2 className="mr-2 h-4 w-4" />
                          {t("admin.delete")}
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>{t("admin.gallery.deleteConfirmationTitle")}</AlertDialogTitle>
                          <AlertDialogDescription>
                            {t("admin.gallery.deleteConfirmationDescription")}
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>{t("cancel")}</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(image.id)}>
                            {t("admin.delete")}
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <h3 className="text-lg font-medium text-gray-800">
                {isEditMode ? t("admin.gallery.editImage") : t("admin.gallery.addImage")}
              </h3>
              <Label htmlFor="name" className="block mt-3">
                {t("admin.gallery.name")}
              </Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Label htmlFor="url" className="block mt-3">
                {t("admin.gallery.url")}
              </Label>
              <Input
                id="url"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <Label htmlFor="alt" className="block mt-3">
                {t("admin.gallery.alt")}
              </Label>
              <Textarea
                id="alt"
                value={alt}
                onChange={(e) => setAlt(e.target.value)}
                className="resize-none"
              />
              <Label htmlFor="tour" className="block mt-3">
                {t("admin.gallery.tour")}
              </Label>
              <Select onValueChange={setTourId}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={t("admin.gallery.selectTour")} />
                </SelectTrigger>
                <SelectContent>
                  {tours?.map((tour) => (
                    <SelectItem key={tour.id} value={tour.id}>
                      {tour.title}
                    </SelectItem>
                  ))}
                  <SelectItem key="null" value={null}>
                    {t("admin.gallery.noTour")}
                  </SelectItem>
                </SelectContent>
              </Select>
              <div className="mt-6 flex justify-end">
                <Button
                  variant="ghost"
                  className="mr-2"
                  onClick={closeModal}
                >
                  {t("cancel")}
                </Button>
                <Button
                  onClick={isEditMode ? handleUpdate : handleCreate}
                  disabled={createMutation.isLoading || updateMutation.isLoading}
                >
                  {isEditMode ? t("admin.update") : t("admin.create")}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <Footer />
    </PageLayout>
  );
};

export default AdminGaleria;
