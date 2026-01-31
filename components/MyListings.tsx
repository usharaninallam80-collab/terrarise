
import React, { useContext } from 'react';
import { PlusCircle, Search, Inbox } from 'lucide-react';
import { LanguageContext } from '../App';
import { LandListing } from '../types';

interface MyListingsProps {
  listings: LandListing[];
  onNavigate: (v: string, d?: any) => void;
}

const MyListings: React.FC<MyListingsProps> = ({ listings, onNavigate }) => {
  const { t } = useContext(LanguageContext);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">{t('myListings')}</h2>
          <p className="text-gray-500">{listings.length} listings managed by you</p>
        </div>
        <button 
          onClick={() => onNavigate('addListing')}
          className="bg-green-600 text-white font-bold px-6 py-3 rounded-2xl flex items-center hover:bg-green-700 shadow-lg shadow-green-100 transition-all"
        >
          <PlusCircle size={20} className="mr-2" /> {t('addListing')}
        </button>
      </div>

      {listings.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] p-20 text-center border-2 border-dashed border-gray-100">
           <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <Inbox size={40} className="text-gray-300" />
           </div>
           <h3 className="text-2xl font-bold text-gray-900 mb-2">{t('noListings')}</h3>
           <p className="text-gray-500 mb-8">{t('startByAdding')}</p>
           <button 
            onClick={() => onNavigate('addListing')}
            className="bg-green-600 text-white font-bold px-8 py-4 rounded-2xl hover:bg-green-700 transition-all shadow-xl"
          >
            {t('addListing')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listings.map(land => (
            <div 
              key={land.id} 
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group"
            >
              <div className="relative aspect-video">
                <img src={land.images[0]} alt={land.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-[10px] font-bold flex items-center shadow-lg uppercase">
                    Active
                  </span>
                </div>
              </div>
              <div className="p-6">
                 <h3 className="text-lg font-bold text-gray-900 mb-4">{land.title}</h3>
                 <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                    <button className="text-sm font-bold text-green-600 hover:underline">Edit Details</button>
                    <button onClick={() => onNavigate('landDetails', land)} className="text-sm font-bold text-gray-400 hover:text-gray-600">View Public Page</button>
                 </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyListings;
