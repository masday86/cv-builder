import React from 'react';
import { useCVStore } from '@/stores/cvStore';
import { formatExperienceDate } from '@/utils/dateFormatter';

export const SidebarTemplate = () => {
    const data = useCVStore();

    return (
        <div className="bg-white min-h-full font-sans text-slate-800 flex flex-row">
            {/* Left Sidebar */}
            <aside className="w-[30%] bg-slate-50 p-8 border-r border-slate-200 flex flex-col">
                <div className="mb-8 text-center">
                    {data.foto ? (
                        <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-white shadow-md mb-4 bg-slate-100">
                            <img src={data.foto} alt={data.namaLengkap} className="w-full h-full object-cover" />
                        </div>
                    ) : (
                        <div className="w-40 h-40 mx-auto rounded-full bg-slate-200 border-4 border-white shadow-md mb-4 flex items-center justify-center text-slate-400 text-4xl font-bold">
                            {data.namaLengkap.charAt(0)}
                        </div>
                    )}
                    <h2 className="text-lg font-bold text-slate-800">
                        {data.resumeLanguage === 'id' ? 'KONTAK' : 'CONTACT'}
                    </h2>
                    <div className="w-12 h-1 bg-slate-800 mx-auto mt-2 mb-4"></div>
                </div>

                <div className="space-y-4 text-sm text-slate-600 mb-8 wrap-break-word">
                    {data.alamat && <div>{data.alamat}</div>}
                    {data.phone && <div className="font-medium text-slate-800">{data.phone}</div>}
                    {data.email && <div className="text-blue-600 break-all">{data.email}</div>}
                    {data.linkedin && <div className="text-blue-600 break-all">{data.linkedin}</div>}
                </div>

                {data.skills.length > 0 && (
                    <div className="mb-8">
                        <h2 className="text-lg font-bold text-slate-800 text-center mb-2">
                            {data.resumeLanguage === 'id' ? 'KEAHLIAN' : 'SKILLS'}
                        </h2>
                        <div className="w-12 h-1 bg-slate-800 mx-auto mb-4"></div>
                        <div className="flex flex-col gap-2">
                            {data.skills.map(skill => (
                                <div key={skill.id} className="text-center text-sm font-medium text-slate-700 bg-white py-2 rounded shadow-sm border border-slate-100">
                                    {skill.nama}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {data.bahasa.length > 0 && (
                    <div>
                        <h2 className="text-lg font-bold text-slate-800 text-center mb-2">
                            {data.resumeLanguage === 'id' ? 'BAHASA' : 'LANGUAGES'}
                        </h2>
                        <div className="w-12 h-1 bg-slate-800 mx-auto mb-4"></div>
                        <div className="space-y-3">
                            {data.bahasa.map(lang => (
                                <div key={lang.id} className="text-center">
                                    <div className="font-bold text-slate-700">{lang.nama}</div>
                                    <div className="text-xs text-slate-500 uppercase tracking-widest">{lang.level}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </aside>

            {/* Right Main Content */}
            <div className="w-[70%] p-10">
                <header className="mb-8 border-b-2 border-slate-800 pb-8">
                    <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight uppercase mb-2">
                        {data.namaLengkap}
                    </h1>
                    {data.pengalaman[0] && (
                        <h2 className="text-xl font-medium text-slate-500 uppercase tracking-widest">
                            {data.pengalaman[0].posisi}
                        </h2>
                    )}
                </header>

                {data.summary && (
                    <section className="mb-8">
                        <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-3">
                            <span className="w-6 h-6 bg-slate-800 rounded-sm fill-current text-white flex items-center justify-center p-1">
                                {/* Simple icon placeholder */}
                                <svg viewBox="0 0 24 24" className="w-full h-full"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                            </span>
                            {data.resumeLanguage === 'id' ? 'PROFIL PRIBADI' : 'PERSONAL PROFILE'}
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed text-justify">
                            {data.summary}
                        </p>
                    </section>
                )}

                {data.pengalaman.length > 0 && (
                    <section className="mb-8">
                        <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                            <span className="w-6 h-6 bg-slate-800 rounded-sm fill-current text-white flex items-center justify-center p-1">
                                <svg viewBox="0 0 24 24" className="w-full h-full"><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/></svg>
                            </span>
                            {data.resumeLanguage === 'id' ? 'PENGALAMAN KERJA' : 'WORK EXPERIENCE'}
                        </h3>
                        
                        <div className="space-y-6">
                            {data.pengalaman.map(exp => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className="text-lg font-bold text-slate-800">{exp.posisi}</h4>
                                        <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">
                                            {formatExperienceDate(exp.mulai, data.resumeLanguage)} - {formatExperienceDate(exp.selesai, data.resumeLanguage)}
                                        </span>
                                    </div>
                                    <div className="text-slate-500 font-medium text-sm mb-2">{exp.perusahaan}</div>
                                    <div 
                                        className="text-sm text-slate-600 [&>p]:mb-1 [&>ul]:list-disc [&>ul]:ml-4 [&>ol]:list-decimal [&>ol]:ml-4"
                                        dangerouslySetInnerHTML={{ __html: exp.deskripsi }} 
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {data.pendidikan.length > 0 && (
                    <section>
                        <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                            <span className="w-6 h-6 bg-slate-800 rounded-sm fill-current text-white flex items-center justify-center p-1">
                                <svg viewBox="0 0 24 24" className="w-full h-full"><path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2.12-1.15V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72l5 2.73 5-2.73v3.72z"/></svg>
                            </span>
                            {data.resumeLanguage === 'id' ? 'PENDIDIKAN' : 'EDUCATION'}
                        </h3>
                        
                        <div className="space-y-4">
                            {data.pendidikan.map(edu => (
                                <div key={edu.id}>
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className="font-bold text-slate-800">{edu.jurusan}</h4>
                                        <span className="text-xs font-bold text-slate-500">
                                            {edu.mulai} - {edu.selesai}
                                        </span>
                                    </div>
                                    <div className="text-slate-600 text-sm">{edu.institusi}</div>
                                    {edu.deskripsi && <p className="text-sm text-slate-500 mt-1">{edu.deskripsi}</p>}
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};
