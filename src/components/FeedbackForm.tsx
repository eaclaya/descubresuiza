
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, Send, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/AuthContext';
import { useInputSanitization } from '@/hooks/useInputSanitization';
import { useRateLimiter } from '@/hooks/useRateLimiter';

interface FeedbackFormProps {
  tourId: string;
  onSubmitSuccess?: () => void;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ tourId, onSubmitSuccess }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  const { sanitizeInput } = useInputSanitization();
  
  const rateLimiter = useRateLimiter({
    maxAttempts: 3,
    windowMs: 10 * 60 * 1000, // 10 minutes
    blockDurationMs: 30 * 60 * 1000, // 30 minutes
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: "Error",
        description: "Debes iniciar sesión para enviar una reseña",
        variant: "destructive"
      });
      return;
    }

    const identifier = user.email || user.id;
    
    if (rateLimiter.isBlocked(identifier)) {
      const timeRemaining = rateLimiter.getBlockTimeRemaining(identifier);
      const minutesRemaining = Math.ceil(timeRemaining / 60000);
      toast({
        title: "Límite de envíos alcanzado",
        description: `Espera ${minutesRemaining} minutos antes de enviar otra reseña`,
        variant: "destructive"
      });
      return;
    }

    if (rating === 0) {
      toast({
        title: "Error",
        description: "Por favor, selecciona una calificación",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Sanitize input
      const sanitizedComment = sanitizeInput(comment, { maxLength: 1000 });

      // Check if user already reviewed this tour
      const { data: existingReview, error: checkError } = await supabase
        .from('user_reviews')
        .select('id')
        .eq('user_id', user.id)
        .eq('tour_id', tourId)
        .single();

      if (checkError && checkError.code !== 'PGRST116') {
        throw checkError;
      }

      if (existingReview) {
        // Update existing review
        const { error: updateError } = await supabase
          .from('user_reviews')
          .update({
            rating,
            comment: sanitizedComment,
          })
          .eq('id', existingReview.id);

        if (updateError) throw updateError;
      } else {
        // Create new review
        const { error: insertError } = await supabase
          .from('user_reviews')
          .insert({
            user_id: user.id,
            tour_id: tourId,
            rating,
            comment: sanitizedComment,
          });

        if (insertError) throw insertError;
      }

      rateLimiter.reset(identifier);
      
      toast({
        title: "¡Gracias por tu reseña!",
        description: "Tu opinión nos ayuda a mejorar nuestros servicios",
      });

      setRating(0);
      setComment('');
      
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
    } catch (error: any) {
      console.error('Error submitting review:', error);
      
      const { remainingAttempts } = rateLimiter.recordAttempt(identifier);
      
      toast({
        title: "Error",
        description: error.message || "No se pudo enviar la reseña. Inténtalo de nuevo.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const StarRating = () => (
    <div className="flex gap-1 mb-4">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => setRating(star)}
          className={`text-2xl transition-colors ${
            star <= rating ? 'text-yellow-400' : 'text-gray-300'
          } hover:text-yellow-400`}
        >
          <Star className={`w-6 h-6 ${star <= rating ? 'fill-current' : ''}`} />
        </button>
      ))}
    </div>
  );

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star className="w-5 h-5 text-yellow-400" />
          Deja tu reseña
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Calificación *
            </label>
            <StarRating />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">
              Comentario (opcional)
            </label>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Comparte tu experiencia..."
              className="resize-none"
              rows={4}
              maxLength={1000}
            />
            <div className="text-xs text-gray-500 mt-1">
              {comment.length}/1000 caracteres
            </div>
          </div>
          
          <Button 
            type="submit" 
            disabled={isSubmitting || rating === 0}
            className="w-full bg-red-600 hover:bg-red-700"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Enviando...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Enviar reseña
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default FeedbackForm;
