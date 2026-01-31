
import React, { useState, useContext } from 'react';
import { Camera, MapPin, Loader2 } from 'lucide-react';
import { LanguageContext } from '../App';
import { LandListing, LandType, UsageType } from '../types';
import { LOCATION_DATA } from '../constants';

const AddListingForm: React.FC<{ onSubmit: (l: LandListing) => void }> = ({ onSubmit }) => {
  const { t } = useContext(LanguageContext);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<LandListing>>({
    landType: LandType.AGRICULTURAL,
    usageType: UsageType.FARMING,
    rentalDuration: 'Monthly',
    isVerified: false,
    rating: 0,
    reviewsCount: 0,
    hasElectricity: false,
    hasRoadAccess: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      const newListing: LandListing = {
        ...(formData as LandListing),
        id: Math.random().toString(36).substr(2, 9),
        images: ['https://picsum.photos/seed/new-land/800/600'],
        isVerified: true // Auto-verify for demo
      };
      onSubmit(newListing);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-black text-gray-900 mb-2">{t('addListing')}</h2>
          <p className="text-gray-500">Provide accurate details to attract verified seekers.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Basic Information</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Land Title *</label>
                <input required name="title" onChange={handleChange} placeholder="e.g., 10 Acres Fertile Agricultural Land" className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Owner Name *</label>
                <input required name="ownerName" onChange={handleChange} placeholder="Full Name" className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Contact No *</label>
                <input required name="contactNo" onChange={handleChange} placeholder="9876543210" className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Land Type *</label>
                <select name="landType" onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500">
                   <option value={LandType.AGRICULTURAL}>Agricultural</option>
                   <option value={LandType.COMMERCIAL}>Commercial</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Location Details</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">State *</label>
                <select required name="state" onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500">
                   <option value="">Select State</option>
                   {LOCATION_DATA.states.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">District *</label>
                <select required name="district" onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500">
                   <option value="">Select District</option>
                   {formData.state && LOCATION_DATA.districts[formData.state]?.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-800 border-b pb-2">Land Specifications</h3>
            <div className="grid md:grid-cols-2 gap-6">
               <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Area Size (Acres) *</label>
                <input required type="number" name="areaSize" onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Rental Price (₹/month) *</label>
                <input required type="number" name="rentalPrice" onChange={handleChange} className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-green-500" />
              </div>
              <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-2xl">
                 <input type="checkbox" name="hasElectricity" onChange={handleChange} className="w-5 h-5 accent-green-600 rounded" />
                 <span className="text-sm font-bold text-gray-700">Electricity Available</span>
              </div>
              <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-2xl">
                 <input type="checkbox" name="hasRoadAccess" onChange={handleChange} className="w-5 h-5 accent-green-600 rounded" />
                 <span className="text-sm font-bold text-gray-700">Road Access Available</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
             <label className="text-xs font-bold text-gray-500 uppercase">Upload Images</label>
             <div className="border-2 border-dashed border-gray-200 rounded-[2rem] p-12 text-center hover:border-green-400 transition-colors cursor-pointer group">
                <Camera size={48} className="mx-auto text-gray-300 group-hover:text-green-500 mb-4" />
                <p className="text-gray-500 font-bold">Click to upload images</p>
                <p className="text-[10px] text-gray-400 mt-1 uppercase">Max 5 images • JPEG/PNG</p>
             </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-green-600 text-white font-black py-5 rounded-[1.5rem] shadow-xl shadow-green-200 hover:bg-green-700 flex items-center justify-center transition-all disabled:opacity-70"
          >
            {loading ? <Loader2 className="animate-spin" /> : t('submit')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddListingForm;
