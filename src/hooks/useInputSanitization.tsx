
import { useMemo } from 'react';

export const useInputSanitization = () => {
  const sanitizeInput = useMemo(() => {
    return (input: string, options?: { allowHTML?: boolean; maxLength?: number }) => {
      if (!input) return '';
      
      let sanitized = input.trim();
      
      // Apply length limit
      if (options?.maxLength) {
        sanitized = sanitized.substring(0, options.maxLength);
      }
      
      // Remove or escape HTML if not allowed
      if (!options?.allowHTML) {
        sanitized = sanitized
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#x27;')
          .replace(/\//g, '&#x2F;');
      }
      
      // Remove potentially dangerous patterns
      sanitized = sanitized
        .replace(/javascript:/gi, '')
        .replace(/data:/gi, '')
        .replace(/vbscript:/gi, '')
        .replace(/on\w+=/gi, '');
      
      return sanitized;
    };
  }, []);

  const sanitizeFormData = useMemo(() => {
    return (data: Record<string, any>, rules?: Record<string, { maxLength?: number; allowHTML?: boolean }>) => {
      const sanitized: Record<string, any> = {};
      
      Object.keys(data).forEach(key => {
        if (typeof data[key] === 'string') {
          const rule = rules?.[key];
          sanitized[key] = sanitizeInput(data[key], rule);
        } else {
          sanitized[key] = data[key];
        }
      });
      
      return sanitized;
    };
  }, [sanitizeInput]);

  return {
    sanitizeInput,
    sanitizeFormData
  };
};
