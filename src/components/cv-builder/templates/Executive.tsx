import React from 'react';
import { useCVStore } from '@/stores/cvStore';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import { formatExperienceDate } from '@/utils/dateFormatter';

export const ExecutiveTemplate = () => {
    const data = useCVStore();

    return (
        <div className="bg-white min-h-full font-serif text-slate-800 p-10 border-t-12 border-slate-900 mx-auto max-w-4xl shadow-[0_0_15px_rgba(0,0,0,0.05)]">
            <header className="mb-8 text-center border-b-2 border-slate-200 pb-8">
                <h1 className="text-[2.5rem] font-bold text-slate-900 tracking-tight uppercase mb-4">
                    {data.namaLengkap}
                </h1>
                
                <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-sm text-slate-600">
                    {data.alamat && (
                        <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" /> {data.alamat}
                        </span>
                    )}
                    {data.alamat && (data.phone || data.email) && <span className="text-slate-300">|</span>}
                    {data.phone && (
                        <span className="flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5" /> {data.phone}
                        </span>
                    )}
                    {data.phone && data.email && <span className="text-slate-300">|</span>}
                    {data.email && (
                        <span className="flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5" /> {data.email}
                        </span>
                    )}
                    {data.linkedin && <span className="text-slate-300">|</span>}
                    {data.linkedin && (
                        <span className="flex items-center gap-1">
                            <Linkedin className="w-3.5 h-3.5" /> {data.linkedin.replace('https://www.linkedin.com/in/', '')}
                        </span>
                    )}
                </div>
            </header>

            {data.summary && (
                <section className="mb-8">
                    <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest text-center mb-4 pb-2 border-b border-slate-200">
                        {data.resumeLanguage === 'id' ? 'Ringkasan Eksekutif' : 'Executive Summary'}
                    </h2>
                    <p className="text-slate-700 leading-relaxed text-center max-w-3xl mx-auto italic text-[15px]">
                        &quot;{data.summary}&quot;
                    </p>
                </section>
            )}

            <div className="grid grid-cols-1 md:grid-cols-[2.5fr_1fr] gap-10">
                <div className="space-y-8">
                    {data.pengalaman.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest mb-4 pb-2 border-b border-slate-200">
                                {data.resumeLanguage === 'id' ? 'Pengalaman Profesional' : 'Professional Experience'}
                            </h2>
                            <div className="space-y-6">
                                {data.pengalaman.map(exp => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-slate-900 text-lg">{exp.perusahaan}</h3>
                                            <span className="text-sm font-semibold text-slate-500 whitespace-nowrap">
                                                {formatExperienceDate(exp.mulai, data.resumeLanguage)} — {formatExperienceDate(exp.selesai, data.resumeLanguage)}
                                            </span>
                                        </div>
                                        <div className="text-slate-700 font-medium italic mb-2">{exp.posisi}</div>
                                        <div 
                                            className="leading-relaxed text-sm text-slate-700 ml-4 space-y-1 [&>p]:mb-1 [&>ul]:list-disc [&>ul]:ml-4 [&>ol]:list-decimal [&>ol]:ml-4"
                                            dangerouslySetInnerHTML={{ __html: exp.deskripsi }} 
                                        />
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.pendidikan.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest mb-4 pb-2 border-b border-slate-200">
                                {data.resumeLanguage === 'id' ? 'Pendidikan' : 'Education'}
                            </h2>
                            <div className="space-y-4">
                                {data.pendidikan.map(edu => (
                                    <div key={edu.id}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-slate-900">{edu.institusi}</h3>
                                            <span className="text-sm font-semibold text-slate-500 whitespace-nowrap">
                                                {edu.mulai} — {edu.selesai}
                                            </span>
                                        </div>
                                        <div className="text-slate-700 italic text-sm">{edu.jurusan}</div>
                                        {edu.deskripsi && <p className="text-sm mt-1 text-slate-600">{edu.deskripsi}</p>}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div className="space-y-8">
                    {data.skills.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest mb-4 pb-2 border-b border-slate-200">
                                {data.resumeLanguage === 'id' ? 'Kompetensi Inti' : 'Core Competencies'}
                            </h2>
                            <ul className="space-y-2 text-sm text-slate-700">
                                {data.skills.map(skill => (
                                    <li key={skill.id} className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-slate-400 rounded-full"></div>
                                        {skill.nama}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {data.sertifikasi.length > 0 && (
                        <section>
                            <h2 className="text-lg font-bold text-slate-900 uppercase tracking-widest mb-4 pb-2 border-b border-slate-200">
                                {data.resumeLanguage === 'id' ? 'Sertifikasi' : 'Certifications'}
                            </h2>
                            <div className="space-y-3">
                                {data.sertifikasi.map(cert => (
                                    <div key={cert.id} className="text-sm flex justify-between gap-2">
                                        <div className="text-slate-800 font-medium leading-tight">
                                            {cert.nama}
                                            <div className="text-slate-500 text-xs mt-0.5">{cert.penerbit}</div>
                                        </div>
                                        <div className="text-slate-400 shrink-0">{cert.tahun}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};
