import React from 'react';
import { useCVStore, CVCertification } from '@/stores/cvStore';
import { Plus, Trash2 } from 'lucide-react';

export const CertificationsForm = () => {
    const { sertifikasi, addArrayItem, updateArrayItem, removeArrayItem } = useCVStore();

    const handleAdd = () => {
        const newItem: CVCertification = {
            id: Math.random().toString(36).substring(2, 9),
            nama: '',
            penerbit: '',
            tahun: '',
            deskripsi: ''
        };
        addArrayItem('sertifikasi', newItem);
    };

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                {sertifikasi.map((cert) => (
                    <div key={cert.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl relative group">
                        <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                                onClick={() => removeArrayItem('sertifikasi', cert.id)}
                                className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 gap-4 mb-4 mt-2">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Certification Name</label>
                                <input 
                                    type="text" 
                                    value={cert.nama} 
                                    onChange={(e) => updateArrayItem('sertifikasi', cert.id, { nama: e.target.value })}
                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                                    placeholder="e.g. AWS Certified Solutions Architect"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Issuer / Organization</label>
                                    <input 
                                        type="text" 
                                        value={cert.penerbit} 
                                        onChange={(e) => updateArrayItem('sertifikasi', cert.id, { penerbit: e.target.value })}
                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                                        placeholder="e.g. Amazon Web Services"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Year</label>
                                    <input 
                                        type="text" 
                                        value={cert.tahun} 
                                        onChange={(e) => updateArrayItem('sertifikasi', cert.id, { tahun: e.target.value })}
                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                                        placeholder="e.g. 2023"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                {sertifikasi.length === 0 && (
                    <p className="text-sm text-slate-400 italic px-2">No certifications added.</p>
                )}
            </div>

            <button 
                onClick={handleAdd}
                className="w-full py-2.5 border-2 border-dashed border-slate-300 rounded-xl text-slate-600 font-medium text-sm flex items-center justify-center gap-2 hover:border-purple-500 hover:text-purple-600 transition-colors bg-slate-50"
            >
                <Plus className="w-4 h-4" /> Add Certification
            </button>
        </div>
    );
};
