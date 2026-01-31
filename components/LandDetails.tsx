
import React, { useContext } from 'react';
import { ChevronLeft, MapPin, Calendar, Ruler, Droplets, Zap, ShieldCheck, Phone, User, MessageSquare, IndianRupee } from 'lucide-react';
import { LandListing } from '../types';
import { LanguageContext } from '../App';

interface LandDetailsProps {
  land: LandListing;
  onNavigate: (view: string) => void;
}

const LandDetails: React.FC<LandDetailsProps> = ({ land, onNavigate }) => {
  const { t } = useContext(LanguageContext);

  return (
    <div className="max-w-4xl mx-auto pb-24">
      <button 
        onClick={() => onNavigate('home')}
        className="flex items-center text-gray-600 hover:text-green-600 mb-6 font-semibold"
      >
        <ChevronLeft size={20} /> Back to Browse
      </button>

      <div className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-gray-100">
        {/* Gallery */}
        <div className="aspect-video w-full relative group">
          <img src={land.images[0]} alt={land.title} className="w-full h-full object-cover" />
          <div className="absolute top-6 left-6 flex gap-3">
             <span className="bg-white/95 backdrop-blur shadow-lg px-4 py-1.5 rounded-full text-xs font-bold text-gray-800 uppercase tracking-wider">
               {land.landType === 'Agricultural' ? t('agricultural') : t('commercial')}
             </span>
             {land.isVerified && (
               <span className="bg-green-600 text-white px-4 py-1.5 rounded-full text-xs font-black shadow-lg flex items-center gap-1 uppercase">
                 <ShieldCheck size={14} /> {t('highlyVerified')}
               </span>
             )}
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Main Title & Info */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">{land.title}</h1>
              <div className="flex items-center text-gray-500 font-medium">
                <MapPin size={20} className="mr-2 text-green-600" />
                {land.city}, {land.district}, {land.state}
              </div>
            </div>
            <div className="bg-green-50 p-6 rounded-3xl border border-green-100">
              <div className="flex items-center gap-1 text-green-600">
                 <IndianRupee size={24} className="stroke-[3]" />
                 <span className="text-4xl font-black">{land.rentalPrice.toLocaleString('en-IN')}</span>
              </div>
              <p className="text-xs text-green-700 font-bold uppercase tracking-widest mt-1">{t('perMonth')} • {land.rentalDuration}</p>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 p-5 rounded-2xl">
              <Ruler className="text-green-600 mb-2" size={24} />
              <p className="text-[10px] text-gray-400 font-bold uppercase">{t('area')}</p>
              <p className="text-lg font-black text-gray-800">{land.areaSize} {t('acres')}</p>
            </div>
            <div className="bg-gray-50 p-5 rounded-2xl">
              <Droplets className="text-blue-500 mb-2" size={24} />
              <p className="text-[10px] text-gray-400 font-bold uppercase">{t('water')}</p>
              <p className="text-lg font-black text-gray-800">{land.waterSource}</p>
            </div>
            <div className="bg-gray-50 p-5 rounded-2xl">
              <Zap className="text-yellow-500 mb-2" size={24} />
              <p className="text-[10px] text-gray-400 font-bold uppercase">{t('electricity')}</p>
              <p className="text-lg font-black text-gray-800">{land.hasElectricity ? 'Available' : 'No'}</p>
            </div>
            <div className="bg-gray-50 p-5 rounded-2xl">
              <Calendar className="text-purple-500 mb-2" size={24} />
              <p className="text-[10px] text-gray-400 font-bold uppercase">Duration</p>
              <p className="text-lg font-black text-gray-800">{land.rentalDuration}</p>
            </div>
          </div>

          {/* Detailed Content */}
          <div className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <span className="w-1.5 h-6 bg-green-600 rounded-full mr-3"></span>
                  {t('description')}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">{land.description}</p>
              </section>

              <section>
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <span className="w-1.5 h-6 bg-orange-500 rounded-full mr-3"></span>
                  Soil & Terrain
                </h3>
                <div className="grid grid-cols-2 gap-6 bg-orange-50/50 p-6 rounded-3xl border border-orange-100">
                   <div>
                     <p className="text-xs text-orange-700 font-bold uppercase mb-1">Soil Type</p>
                     <p className="text-gray-900 font-bold">{land.soilType}</p>
                   </div>
                   <div>
                     <p className="text-xs text-orange-700 font-bold uppercase mb-1">Road Access</p>
                     <p className="text-gray-900 font-bold">{land.hasRoadAccess ? 'Tar Road' : 'Kutcha Road'}</p>
                   </div>
                </div>
              </section>
            </div>

            {/* Sidebar Sticky Actions */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-xl space-y-6 sticky top-24">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-700 text-xl font-black">
                    {land.ownerName[0]}
                  </div>
                  <div>
                    <p className="text-lg font-black text-gray-900">{land.ownerName}</p>
                    <p className="text-xs text-gray-400 font-bold uppercase">Verified Land Owner</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-green-700 shadow-lg shadow-green-200 transition-all">
                    <Phone size={18} /> Contact Owner
                  </button>
                  <button className="w-full bg-white text-green-600 border-2 border-green-600 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-green-50 transition-all">
                    <MessageSquare size={18} /> Send Interest
                  </button>
                </div>

                <div className="pt-4 border-t border-gray-50">
                   <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500 font-medium">Security Deposit</span>
                      <span className="text-gray-900 font-black">₹{ (land.rentalPrice * 3).toLocaleString('en-IN') }</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandDetails;
