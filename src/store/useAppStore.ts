import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, Language, Theme } from '../types';

const languages: Language[] = [
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'en', name: 'English', flag: '🇺🇸' }
];

const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      language: languages[0],
      theme: { mode: 'dark' },
      
      setLanguage: (language: Language) => {
        set({ language });
      },
      
      setTheme: (theme: Theme) => {
        set({ theme });
        // Aplicar tema al DOM
        if (theme.mode === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      },
      
      toggleTheme: () => {
        const currentTheme = get().theme;
        const newTheme: Theme = {
          mode: currentTheme.mode === 'light' ? 'dark' : 'light'
        };
        get().setTheme(newTheme);
      },
    }),
    {
      name: 'cv-app-storage',
      partialize: (state) => ({
        language: state.language,
        theme: state.theme,
      }),
    }
  )
);

export default useAppStore;

