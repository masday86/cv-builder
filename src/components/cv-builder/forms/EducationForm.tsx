import React from 'react';
import { useCVStore, CVEducation } from '@/stores/cvStore';
import { Plus, Trash2 } from 'lucide-react';

export const EducationForm = () => {
    const { pendidikan, addArrayItem, updateArrayItem, removeArrayItem } = useCVStore();

    const handleAdd = () => {
        const newItem: CVEducation = {
            id: Math.random().toString(36).substring(2, 9),
            institusi: '',
            jurusan: '',
            mulai: '',
            selesai: '',
            deskripsi: ''
        };
        addArrayItem('pendidikan', newItem);
    };

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                {pendidikan.map((edu) => (
                    <div key={edu.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl relative group">
                        <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                                onClick={() => removeArrayItem('pendidikan', edu.id)}
                                className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 mt-2">
                            <div className="col-span-1 md:col-span-2">
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Institution</label>
                                <input 
                                    type="text" 
                                    value={edu.institusi} 
                                    onChange={(e) => updateArrayItem('pendidikan', edu.id, { institusi: e.target.value })}
                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                                    placeholder="e.g. Harvard University"
                                />
                            </div>
                            <div className="col-span-1 md:col-span-2">
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Degree / Major</label>
                                <input 
                                    type="text" 
                                    value={edu.jurusan} 
                                    onChange={(e) => updateArrayItem('pendidikan', edu.id, { jurusan: e.target.value })}
                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                                    placeholder="e.g. Bachelor of Computer Science"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Start Year</label>
                                <input 
                                    type="text" 
                                    value={edu.mulai} 
                                    onChange={(e) => updateArrayItem('pendidikan', edu.id, { mulai: e.target.value })}
                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                                    placeholder="e.g. 2018"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">End Year</label>
                                <input 
                                    type="text" 
                                    value={edu.selesai} 
                                    onChange={(e) => updateArrayItem('pendidikan', edu.id, { selesai: e.target.value })}
                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                                    placeholder="e.g. 2022 or Present"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Description (Optional)</label>
                            <textarea 
                                value={edu.deskripsi || ''} 
                                onChange={(e) => updateArrayItem('pendidikan', edu.id, { deskripsi: e.target.value })}
                                rows={2}
                                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800 resize-y"
                                placeholder="GPA, honors, relevant coursework..."
                            />
                        </div>
                    </div>
                ))}
            </div>

            <button 
                onClick={handleAdd}
                className="w-full py-2.5 border-2 border-dashed border-slate-300 rounded-xl text-slate-600 font-medium text-sm flex items-center justify-center gap-2 hover:border-purple-500 hover:text-purple-600 transition-colors bg-slate-50"
            >
                <Plus className="w-4 h-4" /> Add Education
            </button>
        </div>
    );
};
