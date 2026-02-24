import React, { useState } from 'react';
import { useCVStore, CVSkill } from '@/stores/cvStore';
import { Plus, X } from 'lucide-react';

export const SkillsForm = () => {
    const { skills, addArrayItem, removeArrayItem } = useCVStore();
    const [newSkill, setNewSkill] = useState('');

    const handleAdd = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        
        if (newSkill.trim()) {
            const item: CVSkill = {
                id: Math.random().toString(36).substring(2, 9),
                nama: newSkill.trim()
            };
            addArrayItem('skills', item);
            setNewSkill('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAdd();
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <div 
                        key={skill.id} 
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-200 transition-colors group"
                    >
                        {skill.nama}
                        <button 
                            onClick={() => removeArrayItem('skills', skill.id)}
                            className="text-slate-400 hover:text-red-500 transition-colors p-0.5"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    </div>
                ))}
                {skills.length === 0 && (
                    <p className="text-sm text-slate-400 italic">No skills added yet.</p>
                )}
            </div>

            <div className="pt-2 border-t border-slate-100">
                <form onSubmit={handleAdd} className="flex gap-2">
                    <input 
                        type="text" 
                        value={newSkill} 
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                        placeholder="e.g. React.js, Project Management"
                    />
                    <button 
                        type="submit"
                        disabled={!newSkill.trim()}
                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                        Add
                    </button>
                </form>
            </div>
        </div>
    );
};
