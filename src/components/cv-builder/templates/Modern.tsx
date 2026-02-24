import React from 'react';
import { useCVStore } from '@/stores/cvStore';
import { MapPin, Phone, Mail, Linkedin } from 'lucide-react';
import { formatExperienceDate } from '@/utils/dateFormatter';

export const ModernTemplate = () => {
    const data = useCVStore();

    return (
        <div className="bg-white min-h-full font-sans text-slate-800 flex flex-col">
            {/* Header Section */}
            <header className="bg-slate-900 text-white p-8 flex items-center gap-6">
                {data.foto && (
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/20 shrink-0">
                        <img src={data.foto} alt="Profile" className="w-full h-full object-cover" />
                    </div>
                )}
                <div className="flex-1">
                    <h1 className="text-3xl font-bold tracking-tight mb-1">{data.namaLengkap}</h1>
                    {data.pengalaman.length > 0 && (
                        <p className="text-purple-300 font-medium text-lg mb-4">{data.pengalaman[0].posisi}</p>
                    )}
                    
                    <div className="flex flex-wrap gap-4 text-sm text-slate-300">
                        {data.alamat && (
                            <div className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4 text-purple-400" />
                                {data.alamat}
                            </div>
                        )}
                        {data.phone && (
                            <div className="flex items-center gap-1.5">
                                <Phone className="w-4 h-4 text-purple-400" />
                                {data.phone}
                            </div>
                        )}
                        {data.email && (
                            <div className="flex items-center gap-1.5">
                                <Mail className="w-4 h-4 text-purple-400" />
                                {data.email}
                            </div>
                        )}
                        {data.linkedin && (
                            <div className="flex items-center gap-1.5">
                                <Linkedin className="w-4 h-4 text-purple-400" />
                                {data.linkedin.replace('https://www.', '').replace('https://', '')}
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <div className="p-8 space-y-8 flex-1">
                {/* Summary */}
                {data.summary && (
                    <section>
                        <h2 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                            <span className="w-8 h-px bg-purple-500 rounded"></span>
                            {data.resumeLanguage === 'id' ? 'PROFIL' : 'PROFILE'}
                        </h2>
                        <p className="text-slate-600 leading-relaxed text-sm">{data.summary}</p>
                    </section>
                )}

                {/* Experience */}
                {data.pengalaman.length > 0 && (
                    <section>
                        <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <span className="w-8 h-px bg-purple-500 rounded"></span>
                            {data.resumeLanguage === 'id' ? 'PENGALAMAN KERJA' : 'WORK EXPERIENCE'}
                        </h2>
                        <div className="space-y-5 border-l-2 border-slate-100 pl-4 ml-2">
                            {data.pengalaman.map((exp) => (
                                <div key={exp.id} className="relative">
                                    <div className="absolute w-3 h-3 bg-white border-2 border-purple-500 rounded-full -left-[23px] top-1.5"></div>
                                    <h3 className="font-bold text-slate-900">{exp.posisi}</h3>
                                    <div className="text-purple-600 text-sm font-medium mb-2">
                                        {exp.perusahaan} • <span className="text-slate-500">{formatExperienceDate(exp.mulai, data.resumeLanguage)} - {formatExperienceDate(exp.selesai, data.resumeLanguage)}</span>
                                    </div>
                                    <div 
                                        className="text-sm text-slate-600 [&>p]:mb-1 [&>ul]:list-disc [&>ul]:ml-4 [&>ol]:list-decimal [&>ol]:ml-4" 
                                        dangerouslySetInnerHTML={{ __html: exp.deskripsi }} 
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {/* Left Column in Grid */}
                    <div className="space-y-8">
                        {/* Education */}
                        {data.pendidikan.length > 0 && (
                            <section>
                                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <span className="w-8 h-px bg-purple-500 rounded"></span>
                                    {data.resumeLanguage === 'id' ? 'PENDIDIKAN' : 'EDUCATION'}
                                </h2>
                                <div className="space-y-4">
                                    {data.pendidikan.map(edu => (
                                        <div key={edu.id}>
                                            <h3 className="font-bold text-sm text-slate-900">{edu.jurusan}</h3>
                                            <div className="text-slate-600 text-sm">{edu.institusi}</div>
                                            <div className="text-slate-400 text-xs mt-0.5">{edu.mulai} - {edu.selesai}</div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Right Column in Grid */}
                    <div className="space-y-8">
                        {/* Skills */}
                        {data.skills.length > 0 && (
                            <section>
                                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <span className="w-8 h-px bg-purple-500 rounded"></span>
                                    {data.resumeLanguage === 'id' ? 'KEAHLIAN' : 'SKILLS'}
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {data.skills.map(skill => (
                                        <span key={skill.id} className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium border border-purple-100">
                                            {skill.nama}
                                        </span>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Languages */}
                        {data.bahasa.length > 0 && (
                            <section>
                                <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <span className="w-8 h-px bg-purple-500 rounded"></span>
                                    {data.resumeLanguage === 'id' ? 'BAHASA' : 'LANGUAGES'}
                                </h2>
                                <div className="space-y-2">
                                    {data.bahasa.map(lang => (
                                        <div key={lang.id} className="flex justify-between items-center text-sm">
                                            <span className="font-medium text-slate-700">{lang.nama}</span>
                                            <span className="text-slate-500">{lang.level}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
