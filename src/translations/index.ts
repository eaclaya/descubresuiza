
import es from './es';
import en from './en';
import fr from './fr';
import it from './it';
import ch from './ch'; // Alemán (Suiza)

// Import the type definition from LanguageContext
import { TranslationType } from '@/context/LanguageContext';

// Define the type for our translations object
const translations: Record<string, TranslationType> = {
  es,
  en,
  fr,
  it,
  ch
};

export default translations;
