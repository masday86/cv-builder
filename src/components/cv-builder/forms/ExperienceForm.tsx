import React from 'react';
import dynamic from 'next/dynamic';
import { useCVStore, CVExperience } from '@/stores/cvStore';
import { Plus, Trash2 } from 'lucide-react';
import 'react-quill-new/dist/quill.snow.css';

const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

export const ExperienceForm = () => {
    const { pengalaman, addArrayItem, updateArrayItem, removeArrayItem } = useCVStore();

    const handleAdd = () => {
        const newItem: CVExperience = {
            id: Math.random().toString(36).substring(2, 9),
            perusahaan: '',
            posisi: '',
            mulai: '',
            selesai: '',
            deskripsi: ''
        };
        addArrayItem('pengalaman', newItem);
    };

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                {pengalaman.map((exp) => (
                    <div key={exp.id} className="p-4 bg-slate-50 border border-slate-200 rounded-xl relative group">
                        <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                                onClick={() => removeArrayItem('pengalaman', exp.id)}
                                className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 mt-2">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Company Name</label>
                                <input 
                                    type="text" 
                                    value={exp.perusahaan} 
                                    onChange={(e) => updateArrayItem('pengalaman', exp.id, { perusahaan: e.target.value })}
                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                                    placeholder="e.g. Google"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Position</label>
                                <input 
                                    type="text" 
                                    value={exp.posisi} 
                                    onChange={(e) => updateArrayItem('pengalaman', exp.id, { posisi: e.target.value })}
                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                                    placeholder="e.g. Software Engineer"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Start Date</label>
                                <input 
                                    type="month" 
                                    value={exp.mulai} 
                                    onChange={(e) => updateArrayItem('pengalaman', exp.id, { mulai: e.target.value })}
                                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">End Date</label>
                                <div className="space-y-2.5">
                                    <input 
                                        type="month" 
                                        value={exp.selesai === 'Present' ? '' : exp.selesai} 
                                        onChange={(e) => updateArrayItem('pengalaman', exp.id, { selesai: e.target.value })}
                                        disabled={exp.selesai === 'Present'}
                                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800 disabled:opacity-50 disabled:bg-slate-50"
                                    />
                                    <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                                        <input 
                                            type="checkbox" 
                                            checked={exp.selesai === 'Present'}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    updateArrayItem('pengalaman', exp.id, { selesai: 'Present' });
                                                } else {
                                                    updateArrayItem('pengalaman', exp.id, { selesai: '' });
                                                }
                                            }}
                                            className="rounded border-slate-300 text-purple-600 focus:ring-2 focus:ring-purple-500/20 w-4 h-4 cursor-pointer"
                                        />
                                        <span className="select-none font-medium text-xs">I currently work here</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase">Description</label>
                            <div className="bg-white border border-slate-200 rounded-lg overflow-hidden [&_.quill]:flex [&_.quill]:flex-col [&_.ql-container]:flex-1 [&_.ql-container]:min-h-[150px] [&_.ql-editor]:min-h-[150px] [&_.ql-toolbar]:border-x-0 [&_.ql-toolbar]:border-t-0 [&_.ql-container]:border-0 [&_.ql-editor]:text-sm [&_.ql-editor]:text-slate-800 focus-within:ring-2 focus-within:ring-purple-500/20 focus-within:border-purple-500 transition-all">
                                <ReactQuill 
                                    theme="snow"
                                    value={exp.deskripsi} 
                                    onChange={(content) => updateArrayItem('pengalaman', exp.id, { deskripsi: content })}
                                    placeholder="Describe your responsibilities and achievements..."
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button 
                onClick={handleAdd}
                className="w-full py-2.5 border-2 border-dashed border-slate-300 rounded-xl text-slate-600 font-medium text-sm flex items-center justify-center gap-2 hover:border-purple-500 hover:text-purple-600 transition-colors bg-slate-50"
            >
                <Plus className="w-4 h-4" /> Add Experience
            </button>
        </div>
    );
};
