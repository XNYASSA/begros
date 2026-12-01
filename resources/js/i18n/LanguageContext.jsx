import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations } from './translations';

const LanguageContext = createContext(null);

function getInitialLanguage() {
    try {
        const stored = window.localStorage.getItem('begros_lang');
        if (stored === 'fr' || stored === 'en') return stored;
    } catch (e) {
        // localStorage unavailable
    }
    return 'fr';
}

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(getInitialLanguage);

    useEffect(() => {
        try {
            window.localStorage.setItem('begros_lang', language);
        } catch (e) {
            // ignore
        }
        document.documentElement.lang = language;
    }, [language]);

    const toggleLanguage = useCallback(() => {
        setLanguage((prev) => (prev === 'fr' ? 'en' : 'fr'));
    }, []);

    const t = useCallback((path) => {
        const keys = path.split('.');
        let value = translations[language];
        for (const key of keys) {
            value = value?.[key];
        }
        if (value === undefined) {
            let fallback = translations.fr;
            for (const key of keys) {
                fallback = fallback?.[key];
            }
            return fallback ?? path;
        }
        return value;
    }, [language]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
