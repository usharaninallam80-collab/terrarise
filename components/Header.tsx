
import React, { useContext } from 'react';
import { Home, Search, PlusCircle, LayoutList, FileText, History, Languages, User, Bell } from 'lucide-react';
import { LanguageContext } from '../App';
import { SUPPORTED_LANGUAGES } from '../constants';

interface HeaderProps {
  activeView: string;
  onNavigate: (view: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, onNavigate }) => {
  const { t, lang, setLang } = useContext(LanguageContext);

  const NavItem = ({ icon: Icon, label, view }: { icon: any, label: string, view: string }) => (
    <button
      onClick={() => onNavigate(view)}
      className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
        activeView === view ? 'text-green-600 bg-green-50' : 'text-gray-600 hover:text-green-500 hover:bg-gray-50'
      }`}
    >
      <Icon size={24} />
      <span className="text-xs font-medium mt-1">{label}</span>
    </button>
  );

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center cursor-pointer group" onClick={() => onNavigate('home')}>
          <div className="bg-green-600 px-4 py-2 rounded-2xl flex items-center space-x-3 group-hover:scale-105 transition-transform">
            <div className="bg-white/20 p-1 rounded-lg">
               <LayoutList size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black text-orange-500 leading-tight tracking-tight uppercase">Bhoomi</h1>
              <p className="text-[9px] text-white font-bold tracking-wider uppercase opacity-90">Lands for Dreams</p>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <NavItem icon={Home} label={t('home')} view="home" />
          <NavItem icon={Search} label={t('search')} view="search" />
          <NavItem icon={PlusCircle} label={t('addListing')} view="addListing" />
          <NavItem icon={LayoutList} label={t('myListings')} view="myListings" />
          <NavItem icon={FileText} label={t('agreement')} view="agreement" />
          <NavItem icon={History} label={t('history')} view="history" />
        </nav>

        {/* User & Actions */}
        <div className="flex items-center space-x-4">
          <div className="relative group">
            <button className="flex items-center space-x-1 p-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors">
              <Languages size={18} className="text-gray-500" />
              <span className="text-xs font-bold uppercase ml-1">{lang}</span>
            </button>
            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <div className="py-2 grid grid-cols-1 gap-1 px-2">
                {SUPPORTED_LANGUAGES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`w-full text-left px-4 py-2.5 text-sm rounded-xl transition-colors ${lang === l.code ? 'bg-green-600 text-white font-bold' : 'text-gray-700 hover:bg-green-50'}`}
                  >
                    {l.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button className="p-2 text-gray-400 hover:text-green-600">
            <Bell size={20} />
          </button>

          <div className="flex items-center space-x-2 pl-2 border-l border-gray-200">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-bold text-gray-900">Deenatha Deenu</p>
              <p className="text-[10px] text-gray-500 uppercase font-medium">Verified User</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-green-100 border-2 border-white shadow-sm flex items-center justify-center text-green-700 font-black">
              D
            </div>
          </div>
          
          <button onClick={() => onNavigate('admin')} className="hidden lg:flex items-center px-4 py-1.5 bg-gray-100 rounded-full text-[10px] font-bold text-gray-600 hover:bg-green-600 hover:text-white transition-all uppercase tracking-tighter">
            Dashboard
          </button>
        </div>
      </div>

      {/* Mobile Navigation (Bottom) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex justify-around items-center py-2 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
        <NavItem icon={Home} label={t('home')} view="home" />
        <NavItem icon={Search} label={t('search')} view="search" />
        <NavItem icon={PlusCircle} label={t('addListing')} view="addListing" />
        <NavItem icon={LayoutList} label={t('myListings')} view="myListings" />
        <NavItem icon={History} label={t('history')} view="history" />
      </nav>
    </header>
  );
};

export default Header;
