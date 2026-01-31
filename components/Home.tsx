
import React, { useState, useContext, useMemo } from 'react';
import { Search, MapPin, Tractor, Bird, Store, Warehouse, Star, CheckCircle2 } from 'lucide-react';
import { LanguageContext } from '../App';
import { LOCATION_DATA } from '../constants';
import { LandListing } from '../types';

interface HomeProps {
  onNavigate: (view: string, data?: any) => void;
  listings: LandListing[];
}

const Home: React.FC<HomeProps> = ({ onNavigate, listings }) => {
  const { t } = useContext(LanguageContext);
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');

  const districts = useMemo(() => {
    return selectedState ? LOCATION_DATA.districts[selectedState] || [] : [];
  }, [selectedState]);

  const categories = [
    { id: 'farming', icon: Tractor, label: t('farming'), image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=400', color: 'bg-green-100 text-green-700' },
    { id: 'poultry', icon: Bird, label: t('poultry'), image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=400', color: 'bg-orange-100 text-orange-700' },
    { id: 'shop', icon: Store, label: t('shop'), image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&q=80&w=400', color: 'bg-blue-100 text-blue-700' },
    { id: 'warehouse', icon: Warehouse, label: t('warehouse'), image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=400', color: 'bg-purple-100 text-purple-700' }
  ];

  // Prioritize Poultry in featured as requested
  const featuredListings = useMemo(() => {
    const poultry = listings.find(l => l.usageType.includes('Poultry'));
    const others = listings.filter(l => !l.usageType.includes('Poultry')).slice(0, 2);
    return poultry ? [poultry, ...others] : listings.slice(0, 3);
  }, [listings]);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative rounded-[3rem] overflow-hidden bg-green-900 text-white p-8 md:p-16 shadow-2xl">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200" alt="field" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-black uppercase tracking-widest">
            <Star size={14} className="text-yellow-400 mr-2 fill-yellow-400" /> #1 Trusted Rural Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
            <span className="text-orange-500">Bhoomi</span> - {t('tagline')}
          </h1>
          <p className="text-lg text-green-100 font-medium">Empowering Indian farmers and small businesses with verified land rentals.</p>
          
          <div className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] p-3 md:p-5 flex flex-col md:flex-row gap-4 shadow-2xl border border-white">
            <div className="flex-1">
              <select 
                value={selectedState}
                onChange={(e) => { setSelectedState(e.target.value); setSelectedDistrict(''); }}
                className="w-full h-full p-4 bg-gray-50 rounded-2xl text-gray-800 font-bold focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">{t('selectState')}</option>
                {LOCATION_DATA.states.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex-1">
              <select 
                value={selectedDistrict}
                disabled={!selectedState}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full h-full p-4 bg-gray-50 rounded-2xl text-gray-800 font-bold focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50"
              >
                <option value="">{t('selectDistrict')}</option>
                {districts.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <button 
              onClick={() => onNavigate('search')}
              className="px-10 py-4 bg-green-600 hover:bg-green-700 text-white rounded-2xl font-black uppercase tracking-tighter flex items-center justify-center transition-all shadow-lg active:scale-95"
            >
              <Search size={22} className="mr-2" /> {t('searchLands')}
            </button>
          </div>
        </div>
      </section>

      {/* Categories / Needs - "Land for every need" is UP */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">{t('landForEveryNeed')}</h2>
          <div className="w-20 h-1.5 bg-orange-500 mx-auto mt-2 rounded-full"></div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div key={cat.id} className="group relative rounded-[2.5rem] overflow-hidden shadow-md hover:shadow-2xl transition-all cursor-pointer border border-gray-100" onClick={() => onNavigate('search')}>
              <div className="aspect-[4/5]">
                <img src={cat.image} alt={cat.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-8 flex flex-col justify-end">
                <div className={`${cat.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-xl`}>
                  <cat.icon size={24} />
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{cat.label}</h3>
                <p className="text-xs text-white/70 font-bold uppercase mt-1">Explore Listings</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Listings - is DOWN */}
      <section className="pb-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">{t('featuredListings')}</h2>
            <p className="text-gray-500 font-medium">Hand-picked verified premium lands</p>
          </div>
          <button onClick={() => onNavigate('search')} className="bg-green-50 text-green-600 px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest hover:bg-green-100 transition-colors">
            View All Lands
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredListings.map((land) => (
            <div 
              key={land.id} 
              className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-100 group cursor-pointer"
              onClick={() => onNavigate('landDetails', land)}
            >
              <div className="relative aspect-video">
                <img src={land.images[0]} alt={land.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-5 left-5 flex gap-2">
                  {land.isVerified && (
                    <span className="bg-green-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black flex items-center shadow-lg uppercase tracking-wider">
                      <CheckCircle2 size={14} className="mr-1" /> {t('highlyVerified')}
                    </span>
                  )}
                </div>
                <div className="absolute bottom-5 right-5 bg-black/70 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-black flex items-center">
                  <Star size={16} className="text-yellow-400 mr-1.5 fill-yellow-400" /> {land.rating}
                </div>
              </div>
              <div className="p-8 space-y-6">
                <h3 className="text-2xl font-black text-gray-900 group-hover:text-green-600 transition-colors line-clamp-1 leading-tight tracking-tight uppercase">{land.title}</h3>
                <div className="flex items-center text-gray-500 font-bold text-sm">
                  <MapPin size={18} className="mr-2 text-green-600" />
                  {land.city}, {land.state}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-gray-50 p-3 rounded-2xl text-center border border-gray-100">
                    <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest mb-1">{t('area')}</p>
                    <p className="text-sm font-black text-gray-800">{land.areaSize} {t('acres')}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-2xl text-center border border-gray-100">
                    <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest mb-1">{t('water')}</p>
                    <p className="text-sm font-black text-gray-800">{land.waterSource}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-2xl text-center border border-gray-100">
                    <p className="text-[9px] text-gray-400 uppercase font-black tracking-widest mb-1">{t('soil')}</p>
                    <p className="text-sm font-black text-gray-800 line-clamp-1">{land.soilType}</p>
                  </div>
                </div>
                <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-black text-green-600 tracking-tighter">₹{land.rentalPrice.toLocaleString('en-IN')}</p>
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{t('perMonth')}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-2xl bg-green-100 flex items-center justify-center text-green-700 font-black shadow-sm">
                      {land.ownerName[0]}
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-xs font-black text-gray-900 uppercase tracking-tighter">{land.ownerName}</p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase">Land Owner</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
