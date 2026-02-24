import React from 'react';
import { useCVStore, CVLanguage } from '@/stores/cvStore';
import { Plus, Trash2 } from 'lucide-react';

export const LanguagesForm = () => {
    const { bahasa, addArrayItem, updateArrayItem, removeArrayItem } = useCVStore();

    const handleAdd = () => {
        const newItem: CVLanguage = {
            id: Math.random().toString(36).substring(2, 9),
            nama: '',
            level: 'Intermediate'
        };
        addArrayItem('bahasa', newItem);
    };

    const levels = ['Beginner', 'Intermediate', 'Advanced', 'Fluent', 'Native', 'Bilingual'];

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                {bahasa.map((lang) => (
                    <div key={lang.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl relative group">
                        <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                                onClick={() => removeArrayItem('bahasa', lang.id)}
                                className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2 mt-2">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Language</label>
                                <input 
                                    type="text" 
                                    value={lang.nama} 
                                    onChange={(e) => updateArrayItem('bahasa', lang.id, { nama: e.target.value })}
                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                                    placeholder="e.g. English"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Proficiency</label>
                                <select 
                                    value={lang.level} 
                                    onChange={(e) => updateArrayItem('bahasa', lang.id, { level: e.target.value })}
                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                                >
                                    {levels.map(level => (
                                        <option key={level} value={level}>{level}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                ))}
                {bahasa.length === 0 && (
                    <p className="text-sm text-slate-400 italic px-2">No languages added.</p>
                )}
            </div>

            <button 
                onClick={handleAdd}
                className="w-full py-2.5 border-2 border-dashed border-slate-300 rounded-xl text-slate-600 font-medium text-sm flex items-center justify-center gap-2 hover:border-purple-500 hover:text-purple-600 transition-colors bg-slate-50"
            >
                <Plus className="w-4 h-4" /> Add Language
            </button>
        </div>
    );
};
