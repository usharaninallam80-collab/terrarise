
import React, { useContext, useState } from 'react';
import { FileText, ShieldCheck, Download, Sparkles, AlertCircle } from 'lucide-react';
import { LanguageContext } from '../App';

const DigitalAgreement: React.FC<{ onNavigate: (v: string) => void }> = ({ onNavigate }) => {
  const { t } = useContext(LanguageContext);
  const [explaining, setExplaining] = useState(false);
  const [explanation, setExplanation] = useState('');

  const handleExplain = () => {
    setExplaining(true);
    // Simulate AI response
    setTimeout(() => {
      setExplanation("This agreement is a legally binding document in India. Key points: 1) Rent is due by the 5th of every month. 2) The owner must provide water for irrigation. 3) You cannot build permanent concrete structures without permission.");
      setExplaining(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">{t('agreement')}</h2>
          <p className="text-gray-500">Secure digital land lease documents for peaceful farming.</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-xl font-bold text-sm">
             <Download size={16} className="mr-2" /> Download Template
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-white p-10 rounded-[2rem] shadow-xl border border-gray-100 min-h-[600px] relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 opacity-5 rotate-12">
              <ShieldCheck size={200} />
           </div>
           
           <div className="relative z-10 space-y-8">
              <div className="text-center border-b pb-8">
                 <h3 className="text-xl font-black uppercase tracking-widest">Lease Agreement</h3>
                 <p className="text-xs text-gray-400 mt-1">Document No: BHOOMI/AGR/2024/0082</p>
              </div>

              <div className="space-y-6 text-sm text-gray-700 leading-relaxed font-serif">
                 <p className="font-bold">This LEASE AGREEMENT is made at Ahmedabad, Gujarat on this 1st day of June, 2024.</p>
                 
                 <p>BETWEEN: <span className="font-bold uppercase">Ketan Patel</span>, (hereinafter called the "LESSOR")</p>
                 <p>AND: <span className="font-bold uppercase">Deenatha Deenu</span>, (hereinafter called the "LESSEE")</p>

                 <p>The Lessor hereby leases the agricultural land measuring <span className="font-bold">0.25 Acres</span> situated at Naranpura, Ahmedabad for a period of <span className="font-bold">11 Months</span>.</p>

                 <p>1. <span className="font-bold">RENT:</span> The Lessee shall pay a monthly rent of <span className="font-bold">₹18,000</span>.</p>
                 <p>2. <span className="font-bold">UTILITIES:</span> Water and electricity charges shall be borne by the Lessee as per actual usage.</p>
                 <p>3. <span className="font-bold">USE:</span> The land shall be used strictly for retail shop purposes only.</p>
              </div>

              <div className="pt-20 flex justify-between">
                 <div className="text-center">
                    <div className="w-32 h-1 bg-gray-200 mb-2"></div>
                    <p className="text-[10px] font-bold text-gray-400">Lessor Signature</p>
                 </div>
                 <div className="text-center">
                    <div className="w-32 h-1 bg-gray-200 mb-2"></div>
                    <p className="text-[10px] font-bold text-gray-400">Lessee Signature</p>
                 </div>
              </div>
           </div>
        </div>

        <div className="space-y-6">
           <div className="bg-orange-50 p-6 rounded-[2rem] border border-orange-100 space-y-4">
              <div className="flex items-center text-orange-700 font-black">
                 <Sparkles size={20} className="mr-2" /> AI Explanation
              </div>
              <p className="text-sm text-orange-900 leading-relaxed">
                 Don't understand legal terms? Tap below and our AI will explain the key terms of this agreement in simple language.
              </p>
              <button 
                onClick={handleExplain}
                disabled={explaining}
                className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-orange-200 hover:bg-orange-600 flex items-center justify-center transition-all disabled:opacity-50"
              >
                 {explaining ? "Thinking..." : "Explain Terms"}
              </button>
              {explanation && (
                <div className="mt-4 p-4 bg-white rounded-xl text-xs text-gray-700 leading-relaxed border border-orange-200">
                   {explanation}
                </div>
              )}
           </div>

           <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100 flex items-start space-x-3">
              <AlertCircle className="text-blue-500 flex-shrink-0" />
              <div>
                 <p className="text-xs font-black text-blue-800 uppercase mb-1">Notice</p>
                 <p className="text-[10px] text-blue-700">Digital signatures are verified via Aadhaar-linked e-Sign for full legal validity.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalAgreement;
