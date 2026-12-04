import { createRoot } from 'react-dom/client';
import { AppRoot } from './AppRoot';
import { LanguageProvider } from './i18n/LanguageContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <LanguageProvider>
    <AppRoot />
  </LanguageProvider>
);
