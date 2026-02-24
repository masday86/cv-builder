import React from 'react';
import { useCVStore } from '@/stores/cvStore';
import { formatExperienceDate } from '@/utils/dateFormatter';

export const HarvardATSTemplate = () => {
    const data = useCVStore();

    return (
        <div className="bg-white p-8 font-serif text-slate-900 leading-relaxed text-[11pt]">
            {/* Header */}
            <header className="text-center mb-4">
                <h1 className="text-2xl font-bold uppercase tracking-wider mb-2">{data.namaLengkap}</h1>
                <div className="flex flex-wrap justify-center items-center gap-x-2 text-sm">
                    {data.alamat && <span>{data.alamat}</span>}
                    {data.alamat && (data.phone || data.email) && <span>|</span>}
                    {data.phone && <span>{data.phone}</span>}
                    {data.phone && data.email && <span>|</span>}
                    {data.email && <span>{data.email}</span>}
                    {data.linkedin && <span>|</span>}
                    {data.linkedin && (
                        <a href={data.linkedin} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                            {data.linkedin}
                        </a>
                    )}
                </div>
            </header>

            {/* Professional Summary */}
            {data.summary && (
                <section className="mb-3">
                    <h2 className="text-[12pt] font-bold uppercase border-b border-slate-900 pb-1 mb-2">
                        {data.resumeLanguage === 'id' ? 'Ringkasan Profesional' : 'Professional Summary'}
                    </h2>
                    <p className="text-justify">{data.summary}</p>
                </section>
            )}

            {/* Education */}
            {data.pendidikan.length > 0 && (
                <section className="mb-3">
                    <h2 className="text-[12pt] font-bold uppercase border-b border-slate-900 pb-1 mb-2">
                        {data.resumeLanguage === 'id' ? 'Pendidikan' : 'Education'}
                    </h2>
                    <div className="space-y-3">
                        {data.pendidikan.map(edu => (
                            <div key={edu.id}>
                                <div className="flex justify-between items-baseline font-bold">
                                    <span>{edu.institusi}</span>
                                    <span className="text-sm font-normal">{edu.mulai} - {edu.selesai}</span>
                                </div>
                                <div className="italic">{edu.jurusan}</div>
                                {edu.deskripsi && <p className="mt-0.5 text-sm">{edu.deskripsi}</p>}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Work Experience */}
            {data.pengalaman.length > 0 && (
                <section className="mb-3">
                    <h2 className="text-[12pt] font-bold uppercase border-b border-slate-900 pb-1 mb-2">
                        {data.resumeLanguage === 'id' ? 'Pengalaman Kerja' : 'Work Experience'}
                    </h2>
                    <div className="space-y-4">
                        {data.pengalaman.map(exp => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline font-bold">
                                    <span>{exp.perusahaan}</span>
                                    <span className="text-sm font-normal">{formatExperienceDate(exp.mulai, data.resumeLanguage)} - {formatExperienceDate(exp.selesai, data.resumeLanguage)}</span>
                                </div>
                                <div className="italic mb-1">{exp.posisi}</div>
                                <div 
                                    className="text-sm pl-4 [&>p]:mb-1 [&>ul]:list-disc [&>ul]:ml-4 [&>ol]:list-decimal [&>ol]:ml-4" 
                                    dangerouslySetInnerHTML={{ __html: exp.deskripsi }} 
                                />
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {data.skills.length > 0 && (
                <section className="mb-3">
                    <h2 className="text-[12pt] font-bold uppercase border-b border-slate-900 pb-1 mb-2">
                        {data.resumeLanguage === 'id' ? 'Keahlian' : 'Skills'}
                    </h2>
                    <p className="text-sm">
                        {data.skills.map(s => s.nama).join(', ')}
                    </p>
                </section>
            )}

            {/* Certifications */}
            {data.sertifikasi.length > 0 && (
                <section className="mb-3">
                    <h2 className="text-[12pt] font-bold uppercase border-b border-slate-900 pb-1 mb-2">
                        {data.resumeLanguage === 'id' ? 'Sertifikasi' : 'Certifications'}
                    </h2>
                    <div className="space-y-1 text-sm">
                        {data.sertifikasi.map(cert => (
                            <div key={cert.id} className="flex justify-between">
                                <span><span className="font-semibold">{cert.nama}</span>, {cert.penerbit}</span>
                                <span>{cert.tahun}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Languages */}
            {data.bahasa.length > 0 && (
                <section className="mb-3">
                    <h2 className="text-[12pt] font-bold uppercase border-b border-slate-900 pb-1 mb-2">
                        {data.resumeLanguage === 'id' ? 'Bahasa' : 'Languages'}
                    </h2>
                    <p className="text-sm">
                        {data.bahasa.map(lang => `${lang.nama} (${lang.level})`).join('; ')}
                    </p>
                </section>
            )}
        </div>
    );
};
