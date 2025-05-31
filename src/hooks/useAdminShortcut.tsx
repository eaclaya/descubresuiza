
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/components/AuthContext';

export const useAdminShortcut = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Detectar Ctrl + Alt + A
      if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        
        // Solo permitir acceso si el usuario está logueado y es admin
        if (user && isAdmin) {
          setIsPressed(true);
          navigate('/admin/dashboard');
        }
      }
    };

    // Agregar el event listener al documento
    document.addEventListener('keydown', handleKeyDown);

    // Cleanup
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [navigate, user, isAdmin]);

  return { isPressed };
};
