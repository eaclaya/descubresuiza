
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { 
  validateEmail, 
  validateName, 
  validateMessage, 
  validatePhoneNumber,
  sanitizeInput,
  rateLimitCheck 
} from '@/utils/inputValidation';
import { useSecurityLogger } from '@/hooks/useSecurityLogger';

interface SecureFormProps {
  onSubmit: (data: any) => Promise<void>;
  formType: string;
  children: React.ReactNode;
}

export const SecureForm: React.FC<SecureFormProps> = ({ onSubmit, formType, children }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { logSecurityEvent } = useSecurityLogger();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Rate limiting check
    if (!rateLimitCheck(`form_${formType}`, 5, 300000)) {
      await logSecurityEvent('RATE_LIMIT_EXCEEDED', { formType }, 'warning');
      toast({
        variant: "destructive",
        title: "Demasiados intentos",
        description: "Por favor, espera antes de enviar el formulario nuevamente.",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData.entries());
      
      // Sanitize all string inputs
      const sanitizedData = Object.keys(data).reduce((acc, key) => {
        const value = data[key];
        acc[key] = typeof value === 'string' ? sanitizeInput(value) : value;
        return acc;
      }, {} as any);

      await onSubmit(sanitizedData);
      await logSecurityEvent('FORM_SUBMITTED', { formType }, 'info');
      
    } catch (error) {
      await logSecurityEvent('FORM_SUBMISSION_ERROR', { formType, error: error instanceof Error ? error.message : 'Unknown error' }, 'error');
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {children}
    </form>
  );
};
