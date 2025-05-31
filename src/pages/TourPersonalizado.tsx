import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Footer from "@/components/Footer";
import PageLayout from "@/components/PageLayout";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { sendCustomTourRequest } from "@/utils/emailUtils";

const TourPersonalizado = () => {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState("1");
  const [children, setChildren] = useState("0");
  const [duration, setDuration] = useState("");
  const [interests, setInterests] = useState("");
  const [budget, setBudget] = useState("");
  const [transfer, setTransfer] = useState(false);
  const [accommodation, setAccommodation] = useState(false);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = {
      name,
      email,
      phone,
      date,
      adults,
      children,
      duration,
      interests,
      budget,
      transfer,
      accommodation,
      notes
    };

    try {
      await sendCustomTourRequest(formData, t);
      toast({
        title: t('contact.form.success'),
        description: t('contact.form.successDescription'),
      });
      // Clear form
      setName("");
      setEmail("");
      setPhone("");
      setDate("");
      setAdults("1");
      setChildren("0");
      setDuration("");
      setInterests("");
      setBudget("");
      setTransfer(false);
      setAccommodation(false);
      setNotes("");
    } catch (error) {
      console.error("Form submission error:", error);
      toast({
        variant: "destructive",
        title: t('contact.form.error'),
        description: t('contact.form.errorDescription'),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageLayout>
      <Helmet>
        <title>{t('customTour.title')} | Descubre Suiza</title>
        <meta name="description" content={t('customTour.metaDescription')} />
        <meta name="keywords" content="custom tour switzerland, personalized tour switzerland, private tour switzerland, design your swiss tour" />
      </Helmet>

      <section className="bg-white py-12 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto text-center mb-10 md:mb-14"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t('customTour.title')}
            </h1>
            <p className="text-gray-600 text-lg">
              {t('customTour.subtitle')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-4xl mx-auto"
          >
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contact Information */}
              <div>
                <div className="mb-4">
                  <Label htmlFor="name" className="block text-gray-700 text-sm font-bold mb-2">
                    {t('contact.form.name')}
                  </Label>
                  <Input
                    type="text"
                    id="name"
                    placeholder={t('contact.form.namePlaceholder')}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-4">
                  <Label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
                    {t('contact.form.email')}
                  </Label>
                  <Input
                    type="email"
                    id="email"
                    placeholder={t('contact.form.emailPlaceholder')}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-4">
                  <Label htmlFor="phone" className="block text-gray-700 text-sm font-bold mb-2">
                    {t('contact.form.phone')}
                  </Label>
                  <Input
                    type="tel"
                    id="phone"
                    placeholder={t('contact.form.phonePlaceholder')}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="mb-4">
                  <Label htmlFor="date" className="block text-gray-700 text-sm font-bold mb-2">
                    {t('customTour.form.date')}
                  </Label>
                  <Input
                    type="date"
                    id="date"
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Tour Details */}
              <div>
                <div className="mb-4">
                  <Label htmlFor="adults" className="block text-gray-700 text-sm font-bold mb-2">
                    {t('customTour.form.adults')}
                  </Label>
                  <Select value={adults} onValueChange={setAdults}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder={t('customTour.form.adults')} />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                        <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="mb-4">
                  <Label htmlFor="children" className="block text-gray-700 text-sm font-bold mb-2">
                    {t('customTour.form.children')}
                  </Label>
                  <Select value={children} onValueChange={setChildren}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder={t('customTour.form.children')} />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 10 }, (_, i) => i).map((num) => (
                        <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="mb-4">
                  <Label htmlFor="duration" className="block text-gray-700 text-sm font-bold mb-2">
                    {t('customTour.form.duration')}
                  </Label>
                  <Input
                    type="text"
                    id="duration"
                    placeholder={t('customTour.form.durationPlaceholder')}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-4">
                  <Label htmlFor="interests" className="block text-gray-700 text-sm font-bold mb-2">
                    {t('customTour.form.interests')}
                  </Label>
                  <Input
                    type="text"
                    id="interests"
                    placeholder={t('customTour.form.interestsPlaceholder')}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-4">
                  <Label htmlFor="budget" className="block text-gray-700 text-sm font-bold mb-2">
                    {t('customTour.form.budget')}
                  </Label>
                  <Input
                    type="text"
                    id="budget"
                    placeholder={t('customTour.form.budgetPlaceholder')}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  />
                </div>
              </div>

              {/* Additional Preferences */}
              <div className="md:col-span-2">
                <div className="mb-4 flex items-center">
                  <Checkbox
                    id="transfer"
                    checked={transfer}
                    onCheckedChange={(checked) => setTransfer(!!checked)}
                    className="mr-2"
                  />
                  <Label htmlFor="transfer" className="text-gray-700 text-sm font-bold">
                    {t('customTour.form.transfer')}
                  </Label>
                </div>
                <div className="mb-4 flex items-center">
                  <Checkbox
                    id="accommodation"
                    checked={accommodation}
                    onCheckedChange={(checked) => setAccommodation(!!checked)}
                    className="mr-2"
                  />
                  <Label htmlFor="accommodation" className="text-gray-700 text-sm font-bold">
                    {t('customTour.form.accommodation')}
                  </Label>
                </div>
                <div className="mb-6">
                  <Label htmlFor="notes" className="block text-gray-700 text-sm font-bold mb-2">
                    {t('customTour.form.notes')}
                  </Label>
                  <Textarea
                    id="notes"
                    placeholder={t('customTour.form.notesPlaceholder')}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="md:col-span-2 text-center">
                <Button
                  type="submit"
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                  disabled={loading}
                >
                  {loading ? t('contact.form.sending') : t('customTour.form.submit')}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </PageLayout>
  );
};

export default TourPersonalizado;
