import React from 'react';
import { useCVStore } from '@/stores/cvStore';

export const PersonalInfoForm = () => {
    const { 
        namaLengkap, email, phone, alamat, linkedin, foto, 
        updateField 
    } = useCVStore();

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                updateField('foto', reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Full Name</label>
                <input 
                    type="text" 
                    value={namaLengkap} 
                    onChange={(e) => updateField('namaLengkap', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                    placeholder="e.g. John Doe"
                />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Email</label>
                    <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => updateField('email', e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                        placeholder="john@example.com"
                    />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Phone</label>
                    <input 
                        type="tel" 
                        value={phone} 
                        onChange={(e) => updateField('phone', e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                        placeholder="+62 812..."
                    />
                </div>
            </div>

            <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Address / City</label>
                <input 
                    type="text" 
                    value={alamat} 
                    onChange={(e) => updateField('alamat', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                    placeholder="e.g. Jakarta, Indonesia"
                />
            </div>

            <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">LinkedIn (Optional)</label>
                <input 
                    type="url" 
                    value={linkedin} 
                    onChange={(e) => updateField('linkedin', e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-slate-800"
                    placeholder="https://linkedin.com/in/..."
                />
            </div>

            <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider">Photo (Optional)</label>
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                        {foto ? (
                            <img src={foto} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-slate-400 text-xs text-center px-2">No Photo</span>
                        )}
                    </div>
                    <div className="flex-1">
                        <label className="cursor-pointer inline-flex items-center justify-center px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 transition-colors shadow-sm w-full">
                            Upload Image
                            <input 
                                type="file" 
                                className="hidden" 
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handlePhotoUpload}
                            />
                        </label>
                        <p className="text-xs text-slate-400 mt-1.5">JPG, PNG. Max 2MB.</p>
                        {foto && (
                            <button 
                                onClick={() => updateField('foto', '')}
                                className="text-xs text-red-500 hover:text-red-700 mt-1"
                            >
                                Remove Photo
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
