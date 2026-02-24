import React from 'react';
import { useCVStore } from '@/stores/cvStore';
import { formatExperienceDate } from '@/utils/dateFormatter';

export const ClassicTemplate = () => {
    const data = useCVStore();

    return (
        <div className="bg-[#fefdfb] min-h-full font-serif text-[#333] p-12 max-w-4xl mx-auto shadow-sm border border-[#e5e5e5]">
            <header className="mb-8 border-b-2 border-double border-[#888] pb-6 flex flex-col items-center">
                <h1 className="text-4xl font-normal text-[#111] uppercase tracking-[0.15em] mb-4 text-center">
                    {data.namaLengkap}
                </h1>
                <div className="text-[#555] text-sm flex flex-wrap justify-center items-center gap-2">
                    {data.alamat && <span>{data.alamat}</span>}
                    {data.phone && <><span className="mx-1">•</span><span>{data.phone}</span></>}
                    {data.email && <><span className="mx-1">•</span><span>{data.email}</span></>}
                    {data.linkedin && <><span className="mx-1">•</span><a href={data.linkedin} className="text-[#333] underline hover:text-black">{data.linkedin.replace('https://www.linkedin.com/in/', '')}</a></>}
                </div>
            </header>

            <main className="space-y-8">
                {data.summary && (
                    <section>
                        <h2 className="text-lg font-semibold uppercase tracking-wider text-[#222] mb-3">
                            {data.resumeLanguage === 'id' ? 'Profil' : 'Profile'}
                        </h2>
                        <div className="w-full h-px bg-[#ccc] mb-4"></div>
                        <p className="leading-relaxed text-justify text-[15px]">{data.summary}</p>
                    </section>
                )}

                {data.pengalaman.length > 0 && (
                    <section>
                        <h2 className="text-lg font-semibold uppercase tracking-wider text-[#222] mb-3">
                            {data.resumeLanguage === 'id' ? 'Pengalaman Profesional' : 'Professional Experience'}
                        </h2>
                        <div className="w-full h-px bg-[#ccc] mb-4"></div>
                        
                        <div className="space-y-6">
                            {data.pengalaman.map(exp => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-[16px] text-[#111]">{exp.posisi}</h3>
                                        <span className="text-sm italic text-[#555]">{formatExperienceDate(exp.mulai, data.resumeLanguage)} — {formatExperienceDate(exp.selesai, data.resumeLanguage)}</span>
                                    </div>
                                    <div className="text-[15px] mb-2 text-[#444]">{exp.perusahaan}</div>
                                    <div 
                                        className="pl-4 text-[14.5px] leading-relaxed [&>p]:mb-1 [&>ul]:list-disc [&>ul]:ml-4 [&>ol]:list-decimal [&>ol]:ml-4"
                                        dangerouslySetInnerHTML={{ __html: exp.deskripsi }} 
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {data.pendidikan.length > 0 && (
                    <section>
                        <h2 className="text-lg font-semibold uppercase tracking-wider text-[#222] mb-3">
                            {data.resumeLanguage === 'id' ? 'Pendidikan' : 'Education'}
                        </h2>
                        <div className="w-full h-px bg-[#ccc] mb-4"></div>
                        
                        <div className="space-y-4">
                            {data.pendidikan.map(edu => (
                                <div key={edu.id}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-[16px] text-[#111]">{edu.jurusan}</h3>
                                        <span className="text-sm italic text-[#555]">{edu.mulai} — {edu.selesai}</span>
                                    </div>
                                    <div className="text-[15px] text-[#444]">{edu.institusi}</div>
                                    {edu.deskripsi && <p className="text-[14.5px] mt-1 italic text-[#666]">{edu.deskripsi}</p>}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid grid-cols-2 gap-8">
                    {data.skills.length > 0 && (
                        <section>
                            <h2 className="text-lg font-semibold uppercase tracking-wider text-[#222] mb-3">
                                {data.resumeLanguage === 'id' ? 'Keterampilan' : 'Skills'}
                            </h2>
                            <div className="w-full h-px bg-[#ccc] mb-4"></div>
                            <div className="text-[15px] leading-loose">
                                {data.skills.map(skill => skill.nama).join(' • ')}
                            </div>
                        </section>
                    )}

                    {data.bahasa.length > 0 && (
                        <section>
                            <h2 className="text-lg font-semibold uppercase tracking-wider text-[#222] mb-3">
                                {data.resumeLanguage === 'id' ? 'Bahasa' : 'Languages'}
                            </h2>
                            <div className="w-full h-px bg-[#ccc] mb-4"></div>
                            <ul className="text-[15px] space-y-1">
                                {data.bahasa.map(lang => (
                                    <li key={lang.id} className="flex justify-between">
                                        <span className="font-medium">{lang.nama}</span>
                                        <span className="italic text-[#555]">{lang.level}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </div>
            </main>
        </div>
    );
};
