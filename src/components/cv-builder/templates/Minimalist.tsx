import React from 'react';
import { useCVStore } from '@/stores/cvStore';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import { formatExperienceDate } from '@/utils/dateFormatter';

export const MinimalistTemplate = () => {
    const data = useCVStore();

    return (
        <div className="bg-white min-h-full font-sans text-slate-800 p-12 max-w-4xl mx-auto">
            {/* Header / Intro */}
            <header className="mb-12 flex flex-col items-start border-b-2 border-slate-100 pb-8">
                <h1 className="text-4xl font-light text-slate-900 tracking-tight lowercase mb-3">
                    {data.namaLengkap}
                </h1>
                
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500 font-medium mb-6">
                    {data.email && (
                        <span className="flex items-center gap-2">
                            <Mail className="w-4 h-4" /> {data.email}
                        </span>
                    )}
                    {data.phone && (
                        <span className="flex items-center gap-2">
                            <Phone className="w-4 h-4" /> {data.phone}
                        </span>
                    )}
                    {data.alamat && (
                        <span className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" /> {data.alamat}
                        </span>
                    )}
                    {data.linkedin && (
                        <span className="flex items-center gap-2">
                            <Linkedin className="w-4 h-4" /> {data.linkedin.replace('https://www.linkedin.com/in/', '')}
                        </span>
                    )}
                </div>

                {data.summary && (
                    <p className="text-slate-600 font-light leading-relaxed max-w-3xl text-sm">
                        {data.summary}
                    </p>
                )}
            </header>

            {/* Content Array */}
            <div className="space-y-12">
                
                {data.pengalaman.length > 0 && (
                    <section className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-6">
                        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest pt-1">
                            {data.resumeLanguage === 'id' ? 'Pengalaman' : 'Experience'}
                        </h2>
                        <div className="space-y-8">
                            {data.pengalaman.map(exp => (
                                <div key={exp.id}>
                                    <h3 className="text-slate-900 font-medium text-lg">{exp.posisi}</h3>
                                    <div className="flex items-center gap-3 text-sm text-slate-500 mb-3">
                                        <span className="font-medium text-slate-700">{exp.perusahaan}</span>
                                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                        <span>{formatExperienceDate(exp.mulai, data.resumeLanguage)} — {formatExperienceDate(exp.selesai, data.resumeLanguage)}</span>
                                    </div>
                                    <div 
                                        className="text-slate-600 text-sm leading-relaxed [&>p]:mb-1 [&>ul]:list-disc [&>ul]:ml-4 [&>ol]:list-decimal [&>ol]:ml-4"
                                        dangerouslySetInnerHTML={{ __html: exp.deskripsi }} 
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {data.pendidikan.length > 0 && (
                    <section className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-6">
                        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest pt-1">
                            {data.resumeLanguage === 'id' ? 'Pendidikan' : 'Education'}
                        </h2>
                        <div className="space-y-6">
                            {data.pendidikan.map(edu => (
                                <div key={edu.id}>
                                    <h3 className="text-slate-900 font-medium">{edu.jurusan}</h3>
                                    <div className="flex items-center gap-3 text-sm text-slate-500">
                                        <span>{edu.institusi}</span>
                                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                        <span>{edu.mulai} — {edu.selesai}</span>
                                    </div>
                                    {edu.deskripsi && (
                                        <p className="text-slate-600 text-sm mt-2">{edu.deskripsi}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-6">
                    <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest pt-1">
                        {data.resumeLanguage === 'id' ? 'Keahlian' : 'Skills'}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {data.skills.map(skill => (
                            <span key={skill.id} className="text-sm text-slate-600 bg-slate-50 px-3 py-1.5 rounded-md border border-slate-100">
                                {skill.nama}
                            </span>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};
