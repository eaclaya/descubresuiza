
import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAdminQuotes } from "@/hooks/use-admin-quotes";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface ContactForm {
  id: string;
  nombre: string;
  email: string;
  telefono?: string;
  mensaje: string;
  created_at: string;
}

interface CreateQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  contactForms: ContactForm[];
}

export function CreateQuoteModal({ isOpen, onClose, contactForms }: CreateQuoteModalProps) {
  const { createQuote } = useAdminQuotes();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    currency: "CHF",
    valid_until: "",
    contact_form_id: "",
    user_email: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      let userId = null;
      
      // Si se seleccionó un formulario de contacto, obtener user_id desde ahí
      if (formData.contact_form_id) {
        const contactForm = contactForms.find(cf => cf.id === formData.contact_form_id);
        if (contactForm) {
          // Buscar usuario por email
          const { data: users } = await supabase.auth.admin.listUsers();
          const user = users.users.find(u => u.email === contactForm.email);
          if (user) {
            userId = user.id;
          }
        }
      } else if (formData.user_email) {
        // Buscar usuario por email directamente
        const { data: users } = await supabase.auth.admin.listUsers();
        const user = users.users.find(u => u.email === formData.user_email);
        if (user) {
          userId = user.id;
        }
      }

      if (!userId) {
        toast({
          title: "Error",
          description: "No se encontró el usuario especificado",
          variant: "destructive"
        });
        return;
      }

      await createQuote.mutateAsync({
        user_id: userId,
        contact_form_id: formData.contact_form_id || null,
        title: formData.title,
        description: formData.description,
        price: Math.round(parseFloat(formData.price) * 100), // Convertir a centavos
        currency: formData.currency,
        valid_until: formData.valid_until ? new Date(formData.valid_until).toISOString() : null,
        status: "pending"
      });

      // Enviar notificación por email
      await supabase.functions.invoke('send-admin-notification', {
        body: {
          type: 'admin_quote',
          data: {
            title: formData.title,
            description: formData.description,
            price: formData.price,
            currency: formData.currency,
            user_email: formData.user_email || contactForms.find(cf => cf.id === formData.contact_form_id)?.email
          }
        }
      });

      toast({
        title: "Oferta creada",
        description: "La oferta ha sido creada y el cliente ha sido notificado",
      });

      setFormData({
        title: "",
        description: "",
        price: "",
        currency: "CHF",
        valid_until: "",
        contact_form_id: "",
        user_email: ""
      });
      onClose();
    } catch (error) {
      console.error('Error creating quote:', error);
      toast({
        title: "Error",
        description: "No se pudo crear la oferta",
        variant: "destructive"
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Crear Nueva Oferta Personalizada</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contact_form">Formulario de Contacto (Opcional)</Label>
              <Select value={formData.contact_form_id} onValueChange={(value) => setFormData(prev => ({ ...prev, contact_form_id: value, user_email: "" }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar formulario..." />
                </SelectTrigger>
                <SelectContent>
                  {contactForms.map((form) => (
                    <SelectItem key={form.id} value={form.id}>
                      {form.nombre} - {form.email}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {!formData.contact_form_id && (
              <div className="space-y-2">
                <Label htmlFor="user_email">Email del Cliente</Label>
                <Input
                  id="user_email"
                  type="email"
                  value={formData.user_email}
                  onChange={(e) => setFormData(prev => ({ ...prev, user_email: e.target.value }))}
                  placeholder="cliente@email.com"
                  required={!formData.contact_form_id}
                />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Título de la Oferta</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Tour Personalizado a los Alpes Suizos"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción Detallada</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Incluye transporte, guía profesional, almuerzo en restaurante típico..."
              rows={4}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Precio</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                placeholder="250.00"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="currency">Moneda</Label>
              <Select value={formData.currency} onValueChange={(value) => setFormData(prev => ({ ...prev, currency: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CHF">CHF</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="USD">USD</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="valid_until">Válida Hasta (Opcional)</Label>
              <Input
                id="valid_until"
                type="date"
                value={formData.valid_until}
                onChange={(e) => setFormData(prev => ({ ...prev, valid_until: e.target.value }))}
              />
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button 
              type="submit" 
              className="bg-red-600 hover:bg-red-700"
              disabled={createQuote.isPending}
            >
              {createQuote.isPending ? "Creando..." : "Crear Oferta"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default CreateQuoteModal;
