
import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage }) => {
  const t = TRANSLATIONS[language].nav;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b-2 border-gold/30">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-saffron rounded-full flex items-center justify-center text-white shadow-lg">
             <span className="text-xl">🪔</span>
          </div>
          <span className="font-spiritual text-xl font-bold tracking-tight text-deep-blue hidden sm:block">
            {language === Language.EN ? 'GANGA AARTI HERITAGE' : 'गंगा आरती हेरिटेज'}
          </span>
        </div>

        <nav className="hidden md:flex items-center space-x-8 font-medium text-slate-600">
          <a href="#destinations" className="hover:text-saffron transition-colors">{t.dest}</a>
          <a href="#booking" className="hover:text-saffron transition-colors">{t.book}</a>
          <a href="#about" className="hover:text-saffron transition-colors">{t.about}</a>
          <a href="#support" className="hover:text-saffron transition-colors">{t.support}</a>
        </nav>

        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setLanguage(language === Language.EN ? Language.HI : Language.EN)}
            className="px-3 py-1 rounded-full border border-slate-200 text-sm font-semibold hover:bg-slate-50 transition-colors flex items-center space-x-1"
          >
            <span>🌐</span>
            <span>{language}</span>
          </button>
          <a 
            href="#booking" 
            className="bg-saffron text-white px-6 py-2 rounded-lg font-bold shadow-md hover:bg-orange-600 transition-all transform hover:scale-105"
          >
            {t.bookBtn}
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
