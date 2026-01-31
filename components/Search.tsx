
import React, { useState, useContext, useMemo } from 'react';
import { Search as SearchIcon, Filter, SlidersHorizontal, ArrowUpDown, CheckCircle2, Star, MapPin } from 'lucide-react';
import { LanguageContext } from '../App';
import { LandListing, LandType, UsageType } from '../types';
import { LOCATION_DATA } from '../constants';

const Search: React.FC<{ listings: LandListing[], onNavigate: (v: string, d?: any) => void }> = ({ listings, onNavigate }) => {
  const { t } = useContext(LanguageContext);
  const [filterType, setFilterType] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');

  const districts = useMemo(() => {
    return selectedState ? LOCATION_DATA.districts[selectedState] || [] : [];
  }, [selectedState]);

  const filtered = listings.filter(l => {
    const matchesType = filterType === 'All' || l.landType === filterType;
    const matchesSearch = l.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          l.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          l.ownerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = !selectedState || l.state === selectedState;
    const matchesDistrict = !selectedDistrict || l.district === selectedDistrict;
    
    return matchesType && matchesSearch && matchesState && matchesDistrict;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">{t('search')}</h2>
          <p className="text-gray-500 font-medium">{filtered.length} listings available for you</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center px-5 py-2.5 bg-white border border-gray-200 rounded-2xl text-xs font-black uppercase tracking-widest text-gray-600 hover:bg-gray-50 shadow-sm transition-all">
             <ArrowUpDown size={16} className="mr-2 text-green-600" /> Sort: Newest
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="space-y-8 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm h-fit">
           <div className="flex items-center justify-between border-b border-gray-50 pb-5">
              <h3 className="font-black uppercase tracking-widest text-sm text-gray-900">Advanced Filters</h3>
              <SlidersHorizontal size={18} className="text-green-600" />
           </div>

           <div className="space-y-5">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Location</p>
              <div className="space-y-3">
                <select 
                  value={selectedState}
                  onChange={(e) => { setSelectedState(e.target.value); setSelectedDistrict(''); }}
                  className="w-full p-4 bg-gray-50 rounded-2xl text-sm border-none font-bold focus:ring-2 focus:ring-green-500 transition-all"
                >
                   <option value="">{t('selectState')}</option>
                   {LOCATION_DATA.states.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <select 
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  disabled={!selectedState}
                  className="w-full p-4 bg-gray-50 rounded-2xl text-sm border-none font-bold focus:ring-2 focus:ring-green-500 disabled:opacity-50 transition-all"
                >
                   <option value="">{t('selectDistrict')}</option>
                   {districts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
           </div>

           <div className="space-y-5">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Property Type</p>
              <div className="grid grid-cols-1 gap-2">
                 {['All', 'Agricultural', 'Commercial'].map(type => (
                   <label key={type} className={`flex items-center p-3 rounded-2xl border-2 transition-all cursor-pointer ${filterType === type ? 'bg-green-50 border-green-500' : 'bg-gray-50 border-transparent hover:border-gray-200'}`}>
                      <input 
                        type="radio" 
                        name="type" 
                        checked={filterType === type}
                        onChange={() => setFilterType(type)}
                        className="hidden" 
                      />
                      <span className={`text-sm font-black uppercase tracking-tighter ${filterType === type ? 'text-green-700' : 'text-gray-500'}`}>{type}</span>
                   </label>
                 ))}
              </div>
           </div>

           <div className="space-y-5">
              <div className="flex justify-between items-center">
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Budget (per Month)</p>
                 <span className="text-xs font-black text-green-600 tracking-tighter">Up to ₹2L</span>
              </div>
              <input type="range" max="200000" step="5000" className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600" />
           </div>

           <div className="space-y-5">
              <div className="flex justify-between items-center">
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Area Size</p>
                 <span className="text-xs font-black text-green-600 tracking-tighter">Up to 100 Ac</span>
              </div>
              <input type="range" max="100" step="1" className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600" />
           </div>
           
           <button 
            onClick={() => {setSelectedState(''); setSelectedDistrict(''); setSearchTerm(''); setFilterType('All');}}
            className="w-full py-4 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors"
           >
            Clear All Filters
           </button>
        </aside>

        {/* Results Grid */}
        <div className="lg:col-span-3">
          <div className="relative mb-10 group">
            <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors" size={24} />
            <input 
              type="text" 
              placeholder="Search by city, owner, or specific crop land..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-5 pl-14 bg-white rounded-[1.5rem] border-2 border-transparent shadow-xl focus:border-green-500 focus:ring-0 transition-all font-bold placeholder:text-gray-300" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-24">
            {filtered.length > 0 ? filtered.map(land => (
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
                        <CheckCircle2 size={12} className="mr-1" /> {t('verified')}
                      </span>
                    )}
                    <span className="bg-white/95 backdrop-blur-sm text-gray-900 px-4 py-1.5 rounded-full text-[10px] font-black shadow-lg uppercase tracking-wider">
                      {land.landType}
                    </span>
                  </div>
                </div>
                <div className="p-8 space-y-4">
                   <h3 className="text-xl font-black text-gray-900 line-clamp-1 group-hover:text-green-600 transition-colors leading-tight tracking-tight uppercase">{land.title}</h3>
                   <div className="flex items-center text-gray-500 font-bold text-xs uppercase tracking-widest">
                      <MapPin size={16} className="mr-2 text-green-500" />
                      {land.city}, {land.state}
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100 text-center">
                         <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Price</p>
                         <p className="text-sm font-black text-green-600">₹{land.rentalPrice.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100 text-center">
                         <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Area</p>
                         <p className="text-sm font-black text-gray-800">{land.areaSize} Ac</p>
                      </div>
                   </div>
                   <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <div className="flex items-center text-yellow-500 font-black text-xs">
                         <Star size={14} className="mr-1 fill-yellow-500" /> {land.rating}
                      </div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Managed by {land.ownerName}</p>
                   </div>
                </div>
              </div>
            )) : (
              <div className="col-span-full py-24 text-center bg-white rounded-[3rem] border-4 border-dashed border-gray-100">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <SearchIcon size={40} className="text-gray-200" />
                </div>
                <h3 className="text-2xl font-black text-gray-800 uppercase tracking-tight">No Land Found</h3>
                <p className="text-gray-400 font-bold mt-2">Try adjusting your filters or search keywords.</p>
                <button 
                  onClick={() => {setSelectedState(''); setSelectedDistrict(''); setSearchTerm(''); setFilterType('All');}}
                  className="mt-8 px-8 py-3 bg-green-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-green-100 hover:bg-green-700 transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
