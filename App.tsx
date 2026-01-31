
import React, { useState, useEffect, createContext, useContext } from 'react';
import { Language, LandListing } from './types';
import { TRANSLATIONS, SUPPORTED_LANGUAGES } from './constants';
import { INITIAL_LISTINGS } from './mockData';
import Header from './components/Header';
import Home from './components/Home';
import Search from './components/Search';
import AddListingForm from './components/AddListingForm';
import MyListings from './components/MyListings';
import AIAssistant from './components/AIAssistant';
import AdminPanel from './components/AdminPanel';
import LandDetails from './components/LandDetails';
import DigitalAgreement from './components/DigitalAgreement';

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: (k) => k,
});

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [view, setView] = useState<string>('home');
  const [selectedLand, setSelectedLand] = useState<LandListing | null>(null);
  const [listings, setListings] = useState<LandListing[]>(INITIAL_LISTINGS);
  const [userRole, setUserRole] = useState<'owner' | 'seeker' | 'admin'>('seeker');

  const t = (key: string) => {
    return TRANSLATIONS[lang][key] || TRANSLATIONS['en'][key] || key;
  };

  const navigateTo = (viewName: string, data?: any) => {
    if (viewName === 'landDetails') {
      setSelectedLand(data);
    }
    setView(viewName);
    window.scrollTo(0, 0);
  };

  const handleAddListing = (newLand: LandListing) => {
    setListings([newLand, ...listings]);
    setView('myListings');
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
        <Header activeView={view} onNavigate={navigateTo} />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {view === 'home' && <Home onNavigate={navigateTo} listings={listings} />}
          {view === 'search' && <Search listings={listings} onNavigate={navigateTo} />}
          {view === 'addListing' && <AddListingForm onSubmit={handleAddListing} />}
          {view === 'myListings' && <MyListings listings={listings.filter(l => l.ownerName === 'Deenatha Deenu')} onNavigate={navigateTo} />}
          {view === 'admin' && <AdminPanel listings={listings} />}
          {view === 'landDetails' && selectedLand && <LandDetails land={selectedLand} onNavigate={navigateTo} />}
          {view === 'agreement' && <DigitalAgreement onNavigate={navigateTo} />}
          {view === 'history' && (
            <div className="text-center py-20">
              <h2 className="text-2xl font-bold mb-4">{t('history')}</h2>
              <p className="text-gray-500">History feature is coming soon...</p>
              <button onClick={() => navigateTo('home')} className="mt-4 text-green-600 font-semibold">{t('home')}</button>
            </div>
          )}
        </main>

        <AIAssistant listings={listings} />
      </div>
    </LanguageContext.Provider>
  );
};

export default App;
