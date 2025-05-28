
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/components/AuthContext';

interface SecretSequence {
  keys: string[];
  currentIndex: number;
  timeout: NodeJS.Timeout | null;
}

export const useSecretAdminAccess = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isActivated, setIsActivated] = useState(false);
  const [konamiSequence, setKonamiSequence] = useState<SecretSequence>({
    keys: ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'],
    currentIndex: 0,
    timeout: null
  });
  const [cornerClickSequence, setCornerClickSequence] = useState<{x: number, y: number}[]>([]);
  const [lastCornerClick, setLastCornerClick] = useState<number>(0);

  useEffect(() => {
    let pressedKeys = new Set<string>();

    const handleKeyDown = (event: KeyboardEvent) => {
      pressedKeys.add(event.code);
      
      // Atajo principal: Ctrl + Alt + A
      if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        if (user) {
          setIsActivated(true);
          navigate('/admin/secret-dashboard');
        }
      }

      // Super Admin: Ctrl + Shift + Alt + S
      if (event.ctrlKey && event.shiftKey && event.altKey && event.key.toLowerCase() === 's') {
        event.preventDefault();
        if (user) {
          setIsActivated(true);
          navigate('/admin/super-dashboard');
        }
      }

      // Konami Code
      if (event.code === konamiSequence.keys[konamiSequence.currentIndex]) {
        const newIndex = konamiSequence.currentIndex + 1;
        
        if (newIndex === konamiSequence.keys.length) {
          // Secuencia completa
          if (user) {
            setIsActivated(true);
            navigate('/admin/emergency-dashboard');
          }
          setKonamiSequence(prev => ({ ...prev, currentIndex: 0 }));
        } else {
          setKonamiSequence(prev => ({ ...prev, currentIndex: newIndex }));
          
          // Reset después de 2 segundos de inactividad
          if (konamiSequence.timeout) clearTimeout(konamiSequence.timeout);
          const timeout = setTimeout(() => {
            setKonamiSequence(prev => ({ ...prev, currentIndex: 0 }));
          }, 2000);
          setKonamiSequence(prev => ({ ...prev, timeout }));
        }
      } else if (konamiSequence.currentIndex > 0) {
        // Reset si tecla incorrecta
        setKonamiSequence(prev => ({ ...prev, currentIndex: 0 }));
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      pressedKeys.delete(event.code);
    };

    const handleCornerClick = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      const { innerWidth, innerHeight } = window;
      const cornerThreshold = 50;
      
      let corner = null;
      if (clientX < cornerThreshold && clientY < cornerThreshold) corner = { x: 0, y: 0 }; // Top-left
      else if (clientX > innerWidth - cornerThreshold && clientY < cornerThreshold) corner = { x: 1, y: 0 }; // Top-right
      else if (clientX < cornerThreshold && clientY > innerHeight - cornerThreshold) corner = { x: 0, y: 1 }; // Bottom-left
      else if (clientX > innerWidth - cornerThreshold && clientY > innerHeight - cornerThreshold) corner = { x: 1, y: 1 }; // Bottom-right
      
      if (corner) {
        const now = Date.now();
        if (now - lastCornerClick < 1000) { // Dentro de 1 segundo
          const newSequence = [...cornerClickSequence, corner];
          
          // Secuencia correcta: TL -> TR -> BL -> BR
          const correctSequence = [{x:0,y:0}, {x:1,y:0}, {x:0,y:1}, {x:1,y:1}];
          const isCorrect = newSequence.every((click, index) => 
            correctSequence[index] && click.x === correctSequence[index].x && click.y === correctSequence[index].y
          );
          
          if (newSequence.length === 4 && isCorrect) {
            if (user) {
              setIsActivated(true);
              navigate('/admin/stealth-dashboard');
            }
            setCornerClickSequence([]);
          } else if (newSequence.length >= 4 || !isCorrect) {
            setCornerClickSequence([]);
          } else {
            setCornerClickSequence(newSequence);
          }
        } else {
          setCornerClickSequence([corner]);
        }
        setLastCornerClick(now);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    document.addEventListener('click', handleCornerClick);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
      document.removeEventListener('click', handleCornerClick);
      if (konamiSequence.timeout) clearTimeout(konamiSequence.timeout);
    };
  }, [navigate, user, konamiSequence.currentIndex, cornerClickSequence, lastCornerClick]);

  return { isActivated };
};
