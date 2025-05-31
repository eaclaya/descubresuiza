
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { MoreVertical, Edit, Trash, Copy, ArrowUpDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { format } from 'date-fns';
import { DatePicker } from "@/components/ui/date-picker"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { es, enGB } from 'date-fns/locale'

interface Quote {
  id: string;
  created_at: string;
  user_id: string;
  name: string;
  email: string;
  phone: string;
  tour_name: string;
  date: string;
  adults: number;
  children: number;
  notes: string;
  response: string | null;
  accepted: boolean | null;
  declined_reason: string | null;
}

const AdminQuotes = () => {
  const { t, i18n } = useTranslation();
  const [search, setSearch] = useState("");
  const [sortColumn, setSortColumn] = useState<keyof Quote | null>("created_at");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  const [response, setResponse] = useState("");
  const [accepted, setAccepted] = useState<boolean | null>(null);
  const [declinedReason, setDeclinedReason] = useState("");
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [datePickerDate, setDatePickerDate] = useState<Date | undefined>(undefined);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: quotes, isLoading, isError, refetch } = useQuery({
    queryKey: ['quotes', search, sortColumn, sortDirection],
    queryFn: async () => {
      let query = supabase
        .from('quotes')
        .select('*');

      if (search) {
        query = query.ilike('name', `%${search}%`);
      }

      if (sortColumn) {
        query = query.order(sortColumn, { ascending: sortDirection === "asc" });
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Quote[];
    },
  });

  const { mutate: updateQuote, isLoading: isUpdating } = useMutation({
    mutationFn: async (quote: Partial<Quote>) => {
      const { data, error } = await supabase
        .from('quotes')
        .update(quote)
        .eq('id', selectedQuote?.id);

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      toast({
        title: t("admin.quotes.updateSuccess"),
        description: t("admin.quotes.quoteUpdated"),
      });
      queryClient.invalidateQueries({ queryKey: ['quotes'] });
      setSelectedQuote(null);
      setResponse("");
      setAccepted(null);
      setDeclinedReason("");
    },
    onError: (error: any) => {
      toast({
        title: t("admin.quotes.updateError"),
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const { mutate: deleteQuote, isLoading: isDeleting } = useMutation({
    mutationFn: async (id: string) => {
      const { data, error } = await supabase
        .from('quotes')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      toast({
        title: t("admin.quotes.deleteSuccess"),
        description: t("admin.quotes.quoteDeleted"),
      });
      queryClient.invalidateQueries({ queryKey: ['quotes'] });
    },
    onError: (error: any) => {
      toast({
        title: t("admin.quotes.deleteError"),
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSort = (column: keyof Quote) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
  };

  const handleEdit = (quote: Quote) => {
    setSelectedQuote(quote);
    setResponse(quote.response || "");
    setAccepted(quote.accepted || null);
    setDeclinedReason(quote.declined_reason || "");
    setDatePickerDate(quote.date ? new Date(quote.date) : undefined);
  };

  const handleCancelEdit = () => {
    setSelectedQuote(null);
    setResponse("");
    setAccepted(null);
    setDeclinedReason("");
    setDatePickerDate(undefined);
  };

  const handleSave = () => {
    if (!selectedQuote) return;

    const updatedQuote: Partial<Quote> = {
      response: response,
      accepted: accepted,
      declined_reason: accepted === false ? declinedReason : null,
      date: datePickerDate ? format(datePickerDate, 'yyyy-MM-dd') : null,
    };

    updateQuote(updatedQuote);
  };

  const handleDelete = (id: string) => {
    deleteQuote(id);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: t("admin.quotes.copySuccess"),
      description: t("admin.quotes.textCopied"),
    });
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const locale = i18n.language === 'es' ? es : enGB;
      return format(date, 'd MMMM yyyy', { locale });
    } catch (error) {
      return t("admin.quotes.invalidDate");
    }
  };

  return (
    <PageLayout>
      <Helmet>
        <title>Admin - Gestión de Presupuestos | Descubre Suiza</title>
        <meta name="description" content="Panel de administración para gestionar presupuestos y ofertas" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="container mx-auto py-8">
        <Card>
          <CardHeader>
            <CardTitle>{t("admin.quotes.title")}</CardTitle>
            <CardDescription>{t("admin.quotes.description")}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <Input
                type="text"
                placeholder={t("admin.quotes.searchPlaceholder")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[150px]">
                      {t("admin.quotes.createdAt")}
                      <Button variant="ghost" size="sm" onClick={() => handleSort("created_at")}>
                        <ArrowUpDown className="h-4 w-4" />
                      </Button>
                    </TableHead>
                    <TableHead>{t("admin.quotes.name")}</TableHead>
                    <TableHead>{t("admin.quotes.email")}</TableHead>
                    <TableHead>{t("admin.quotes.phone")}</TableHead>
                    <TableHead>{t("admin.quotes.tourName")}</TableHead>
                    <TableHead>{t("admin.quotes.date")}</TableHead>
                    <TableHead className="text-right">{t("admin.quotes.actions")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center">
                        {t("admin.quotes.loading")}
                      </TableCell>
                    </TableRow>
                  ) : isError ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center text-red-500">
                        {t("admin.quotes.error")}
                      </TableCell>
                    </TableRow>
                  ) : quotes?.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center">
                        {t("admin.quotes.noQuotes")}
                      </TableCell>
                    </TableRow>
                  ) : (
                    quotes?.map((quote) => (
                      <TableRow key={quote.id}>
                        <TableCell>{formatDate(quote.created_at)}</TableCell>
                        <TableCell>{quote.name}</TableCell>
                        <TableCell>
                          {quote.email}
                          <Button variant="ghost" size="icon" onClick={() => handleCopy(quote.email)}>
                            <Copy className="h-4 w-4" />
                          </Button>
                        </TableCell>
                        <TableCell>
                          {quote.phone}
                          <Button variant="ghost" size="icon" onClick={() => handleCopy(quote.phone)}>
                            <Copy className="h-4 w-4" />
                          </Button>
                        </TableCell>
                        <TableCell>{quote.tour_name}</TableCell>
                        <TableCell>{formatDate(quote.date)}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">{t("admin.quotes.openMenu")}</span>
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>{t("admin.quotes.actions")}</DropdownMenuLabel>
                              <DropdownMenuItem onClick={() => handleEdit(quote)}>
                                <Edit className="mr-2 h-4 w-4" /> {t("admin.quotes.edit")}
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleDelete(quote.id)}>
                                <Trash className="mr-2 h-4 w-4" /> {t("admin.quotes.delete")}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {selectedQuote && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>{t("admin.quotes.editQuote")}</CardTitle>
              <CardDescription>{t("admin.quotes.editQuoteDescription")}</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">{t("admin.quotes.name")}</Label>
                  <Input id="name" defaultValue={selectedQuote.name} disabled />
                </div>
                <div>
                  <Label htmlFor="email">{t("admin.quotes.email")}</Label>
                  <Input id="email" defaultValue={selectedQuote.email} disabled />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">{t("admin.quotes.phone")}</Label>
                  <Input id="phone" defaultValue={selectedQuote.phone} disabled />
                </div>
                <div>
                  <Label htmlFor="tour_name">{t("admin.quotes.tourName")}</Label>
                  <Input id="tour_name" defaultValue={selectedQuote.tour_name} disabled />
                </div>
              </div>

              <div>
                <Label htmlFor="date">{t("admin.quotes.date")}</Label>
                <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-[240px] justify-start text-left font-normal",
                        !datePickerDate && "text-muted-foreground"
                      )}
                    >
                      {datePickerDate ? (
                        format(datePickerDate, "PPP", {locale: i18n.language === 'es' ? es : enGB})
                      ) : (
                        <span>{t("admin.quotes.pickDate")}</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={datePickerDate}
                      onSelect={setDatePickerDate}
                      locale={i18n.language === 'es' ? es : enGB}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <Label htmlFor="response">{t("admin.quotes.response")}</Label>
                <Textarea
                  id="response"
                  value={response}
                  onChange={(e) => setResponse(e.target.value)}
                  placeholder={t("admin.quotes.responsePlaceholder")}
                />
              </div>

              <div>
                <Label>{t("admin.quotes.status")}</Label>
                <Select onValueChange={(value) => setAccepted(value === "true" ? true : value === "false" ? false : null)}>
                  <SelectTrigger>
                    <SelectValue placeholder={t("admin.quotes.selectStatus")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">{t("admin.quotes.pending")}</SelectItem>
                    <SelectItem value="true">{t("admin.quotes.accepted")}</SelectItem>
                    <SelectItem value="false">{t("admin.quotes.declined")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {accepted === false && (
                <div>
                  <Label htmlFor="declined_reason">{t("admin.quotes.declinedReason")}</Label>
                  <Textarea
                    id="declined_reason"
                    value={declinedReason}
                    onChange={(e) => setDeclinedReason(e.target.value)}
                    placeholder={t("admin.quotes.declinedReasonPlaceholder")}
                  />
                </div>
              )}

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={handleCancelEdit}>
                  {t("admin.quotes.cancel")}
                </Button>
                <Button onClick={handleSave} disabled={isUpdating}>
                  {t("admin.quotes.save")}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
      
      <Footer />
    </PageLayout>
  );
};

export default AdminQuotes;
