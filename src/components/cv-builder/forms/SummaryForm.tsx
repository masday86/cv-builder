import React from 'react';
import { useCVStore } from '@/stores/cvStore';

export const SummaryForm = () => {
    const { summary, updateField } = useCVStore();

    return (
        <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Professional Summary</label>
            <textarea 
                value={summary}
                onChange={(e) => updateField('summary', e.target.value)}
                rows={6}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800 resize-y"
                placeholder="Write a brief summary of your professional background, key skills, and career goals..."
            />
            <p className="text-xs text-slate-400 mt-2">
                Keep it concise. 3-4 sentences highlighting your most impactful achievements and core expertise works best.
            </p>
        </div>
    );
};
