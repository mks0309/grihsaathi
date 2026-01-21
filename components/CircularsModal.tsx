
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Plus, Calendar, Building, Upload } from 'lucide-react';
import { UserRole } from '../types';
import { MotionButton, MotionCard } from './MotionComponents';

interface Circular {
  id: number;
  date: string;
  title: string;
  issuedBy: string;
  url: string; 
}

const MOCK_CIRCULARS: Circular[] = [
  { id: 1, date: "20 Jan 2026", title: "Revised Interest Rates for FY 25-26", issuedBy: "Finance Dept", url: "#" },
  { id: 2, date: "15 Dec 2025", title: "Digitization of HBA Process - Guidelines", issuedBy: "HR Dept", url: "#" },
  { id: 3, date: "10 Nov 2025", title: "Property Valuation Norms Update", issuedBy: "Legal Dept", url: "#" },
];

interface Props {
  userRole?: UserRole;
}

export const CircularsView: React.FC<Props> = ({ userRole }) => {
  const [circulars, setCirculars] = useState<Circular[]>(MOCK_CIRCULARS);
  const [isUploading, setIsUploading] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDate) return;

    const newCircular: Circular = {
      id: Date.now(),
      title: newTitle,
      date: newDate,
      issuedBy: userRole === 'HR' ? 'HR Dept' : 'Admin', 
      url: '#'
    };

    setCirculars([newCircular, ...circulars]);
    setNewTitle('');
    setNewDate('');
    setIsUploading(false);
  };

  const canUpload = userRole === 'Admin' || userRole === 'HR';

  return (
    <MotionCard className="w-full h-full min-h-[600px] flex flex-col p-0 overflow-hidden">
      {/* Header */}
      <div className="px-8 py-6 bg-gradient-to-r from-slate-50 to-white border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
           <div className="p-3 bg-blue-50 text-iocl-blue rounded-xl">
             <FileText className="w-6 h-6" />
           </div>
           <div>
             <h2 className="text-2xl font-bold text-slate-800">Official HBA Circulars</h2>
             <p className="text-sm text-slate-500">Policy updates and notifications</p>
           </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 overflow-y-auto custom-scrollbar bg-slate-50/50 flex-1">
        
        {/* Upload Section */}
        {canUpload && (
          <div className="mb-8">
            {!isUploading ? (
               <MotionButton 
                 onClick={() => setIsUploading(true)}
                 className="w-full py-4 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center gap-2 text-slate-500 font-bold hover:border-iocl-saffron hover:text-iocl-saffron hover:bg-orange-50 transition-all bg-white"
               >
                 <Plus className="w-5 h-5" />
                 Upload New Circular
               </MotionButton>
            ) : (
               <motion.form 
                 initial={{ height: 0, opacity: 0 }}
                 animate={{ height: 'auto', opacity: 1 }}
                 onSubmit={handlePublish}
                 className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm"
               >
                  <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide mb-4 flex items-center gap-2">
                    <Upload className="w-4 h-4" /> Publish New Circular
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                     <div>
                       <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Circular Title</label>
                       <input 
                         type="text" 
                         required
                         value={newTitle}
                         onChange={e => setNewTitle(e.target.value)}
                         className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-iocl-blue/20 outline-none"
                         placeholder="e.g. Revised Interest Rates..."
                       />
                     </div>
                     <div>
                       <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Issue Date</label>
                       <input 
                         type="date" 
                         required
                         value={newDate}
                         onChange={e => setNewDate(e.target.value)}
                         className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-iocl-blue/20 outline-none"
                       />
                     </div>
                  </div>
                  <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
                     <button type="button" onClick={() => setIsUploading(false)} className="px-5 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-700">Cancel</button>
                     <button type="submit" className="px-6 py-2.5 bg-iocl-saffron text-white rounded-lg text-sm font-bold hover:bg-orange-600 shadow-md">Publish Circular</button>
                  </div>
               </motion.form>
            )}
          </div>
        )}

        {/* List */}
        <div className="space-y-4">
          {circulars.map((item) => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-white border border-slate-200 rounded-xl hover:border-iocl-blue/30 hover:shadow-md transition-all group"
            >
               <div className="flex-1">
                  <h4 className="font-bold text-lg text-slate-700 group-hover:text-iocl-blue transition-colors">{item.title}</h4>
                  <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                     <span className="flex items-center gap-1.5 font-medium bg-slate-100 px-2.5 py-1 rounded text-slate-600">
                       <Calendar className="w-3.5 h-3.5" /> {item.date}
                     </span>
                     <span className="flex items-center gap-1.5 font-medium bg-slate-100 px-2.5 py-1 rounded text-slate-600">
                       <Building className="w-3.5 h-3.5" /> {item.issuedBy}
                     </span>
                  </div>
               </div>
               
               <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 text-slate-600 rounded-lg text-sm font-bold group-hover:bg-iocl-blue group-hover:text-white transition-colors">
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Download</span>
               </button>
            </motion.div>
          ))}
        </div>
      </div>
    </MotionCard>
  );
};
