
import { TourBookingFormProps } from "./types";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

const TourBookingForm = ({ tourId, tourTitle, planId, planName, price }: TourBookingFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    people: "2",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar la reserva
    console.log({
      ...formData,
      tourId,
      tourTitle,
      planId,
      planName,
      price
    });
    alert("¡Gracias por tu solicitud! Te contactaremos pronto.");
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Solicitar Reserva</CardTitle>
        <CardDescription>Completa el formulario para reservar este tour</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="name">Nombre completo</label>
            <Input 
              id="name" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="email">Email</label>
            <Input 
              id="email" 
              name="email" 
              type="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="phone">Teléfono</label>
            <Input 
              id="phone" 
              name="phone" 
              value={formData.phone} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="date">Fecha</label>
              <Input 
                id="date" 
                name="date" 
                type="date" 
                value={formData.date} 
                onChange={handleChange} 
                required 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="people">Personas</label>
              <select 
                id="people" 
                name="people" 
                className="w-full border rounded-md px-3 py-2"
                value={formData.people} 
                onChange={handleChange}
              >
                {[1, 2, 3, 4, 5, 6, 7].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="message">Mensaje o Solicitudes especiales</label>
            <Textarea 
              id="message" 
              name="message" 
              rows={3}
              value={formData.message} 
              onChange={handleChange} 
            />
          </div>
          
          <Button type="submit" className="w-full bg-red-600 hover:bg-red-700">
            Enviar Solicitud
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default TourBookingForm;
