'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { useReactToPrint } from 'react-to-print';
import { ArrowLeft, Download, Settings, Languages, Palette, LayoutTemplate, Edit3, Eye } from 'lucide-react';
import { useCVStore } from '@/stores/cvStore';

import { Accordion } from '@/components/cv-builder/Accordion';
import { PersonalInfoForm } from '@/components/cv-builder/forms/PersonalInfoForm';
import { SummaryForm } from '@/components/cv-builder/forms/SummaryForm';
import { ExperienceForm } from '@/components/cv-builder/forms/ExperienceForm';
import { EducationForm } from '@/components/cv-builder/forms/EducationForm';
import { SkillsForm } from '@/components/cv-builder/forms/SkillsForm';
import { CertificationsForm } from '@/components/cv-builder/forms/CertificationsForm';
import { LanguagesForm } from '@/components/cv-builder/forms/LanguagesForm';
import { User, AlignLeft, Briefcase, GraduationCap, Wrench, Award, Globe2 } from 'lucide-react';

import { ClassicTemplate } from '@/components/cv-builder/templates/Classic';
import { ExecutiveTemplate } from '@/components/cv-builder/templates/Executive';
import { HarvardATSTemplate } from '@/components/cv-builder/templates/HarvardATS';
import { MinimalistTemplate } from '@/components/cv-builder/templates/Minimalist';
import { ModernTemplate } from '@/components/cv-builder/templates/Modern';
import { SidebarTemplate } from '@/components/cv-builder/templates/SidebarDualColumn';

export default function CVBuilderPage() {
    const { template, resumeLanguage, updateField } = useCVStore();
    const printRef = useRef<HTMLDivElement>(null);
    const [mobileTab, setMobileTab] = useState<'edit' | 'preview'>('edit');

    const handlePrint = useReactToPrint({
        contentRef: printRef,
        documentTitle: 'CV-Builder',
    });

    const renderTemplate = () => {
        switch (template) {
            case 'modern': return <ModernTemplate />;
            case 'classic': return <ClassicTemplate />;
            case 'executive': return <ExecutiveTemplate />;
            case 'minimalist': return <MinimalistTemplate />;
            case 'sidebar': return <SidebarTemplate />;
            case 'harvard':
            default:
                return <HarvardATSTemplate />;
        }
    };

    return (
        <div className="flex flex-col md:flex-row h-[100dvh] w-full bg-slate-50 overflow-hidden font-sans">
            {/* Left Sidebar - Forms */}
            <aside className={`w-full md:w-[450px] flex flex-col bg-white border-r border-slate-200 shadow-sm z-10 shrink-0 h-full print:hidden ${mobileTab === 'edit' ? 'flex' : 'hidden md:flex'}`}>
                <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-white sticky top-0 z-20 shrink-0">
                    <div className="flex items-center gap-3">
                        <Link href="/dashboard" className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600">
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <div>
                            <h1 className="font-semibold text-slate-800">CV Builder</h1>
                            <p className="text-xs text-slate-500">Auto-saved to your device</p>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar p-4 pb-24 md:pb-8">
                    <Accordion title="Personal Info" icon={User} defaultOpen>
                        <PersonalInfoForm />
                    </Accordion>
                    
                    <Accordion title="Professional Summary" icon={AlignLeft}>
                        <SummaryForm />
                    </Accordion>
                    
                    <Accordion title="Work Experience" icon={Briefcase}>
                        <ExperienceForm />
                    </Accordion>
                    
                    <Accordion title="Education" icon={GraduationCap}>
                        <EducationForm />
                    </Accordion>
                    
                    <Accordion title="Skills" icon={Wrench}>
                        <SkillsForm />
                    </Accordion>
                    
                    <Accordion title="Certifications" icon={Award}>
                        <CertificationsForm />
                    </Accordion>
                    
                    <Accordion title="Languages" icon={Globe2}>
                        <LanguagesForm />
                    </Accordion>
                </div>
            </aside>

            {/* Right Main Area - Preview */}
            <main className={`flex-1 flex flex-col h-full bg-slate-100/50 relative overflow-hidden ${mobileTab === 'preview' ? 'flex' : 'hidden md:flex'}`}>
                {/* Top Toolbar */}
                <header className="py-3 px-4 md:h-16 md:px-6 bg-white border-b border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between shrink-0 z-10 shadow-sm print:hidden gap-3 sm:gap-0">
                    <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
                        <div className="flex items-center gap-2 shrink-0">
                            <LayoutTemplate className="w-4 h-4 text-slate-400" />
                            <select 
                                value={template}
                                onChange={(e) => updateField('template', e.target.value as any)}
                                className="bg-transparent border-none text-sm font-medium text-slate-700 focus:ring-0 cursor-pointer outline-none"
                            >
                                <option value="harvard">Harvard ATS</option>
                                <option value="modern">Modern</option>
                                <option value="classic">Classic</option>
                                <option value="executive">Executive</option>
                                <option value="minimalist">Minimalist</option>
                                <option value="sidebar">Sidebar Layout</option>
                            </select>
                        </div>

                        <div className="w-px h-6 bg-slate-200 hidden sm:block"></div>

                        <div className="flex items-center gap-2 shrink-0">
                            <Languages className="w-4 h-4 text-slate-400" />
                            <select 
                                value={resumeLanguage}
                                onChange={(e) => updateField('resumeLanguage', e.target.value as any)}
                                className="bg-transparent border-none text-sm font-medium text-slate-700 focus:ring-0 cursor-pointer outline-none"
                            >
                                <option value="id">Indonesia (ID)</option>
                                <option value="en">English (EN)</option>
                            </select>
                        </div>
                    </div>

                    <button 
                        onClick={handlePrint}
                        className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm w-full sm:w-auto shrink-0"
                    >
                        <Download className="w-4 h-4" />
                        Download PDF
                    </button>
                </header>

                {/* Canvas Area */}
                <div className="flex-1 overflow-auto p-4 md:p-8 flex justify-center pb-24 md:pb-8 print:p-0 print:overflow-visible custom-scrollbar">
                    <div 
                        ref={printRef}
                        className="w-full max-w-[210mm] min-h-[297mm] bg-white shadow-xl print:shadow-none print:w-full print:h-full print:m-0 transition-all duration-300 transform origin-top md:transform-none"
                    >
                        {renderTemplate()}
                    </div>
                </div>
            </main>

            {/* Mobile Bottom Navigation */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex p-2 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] print:hidden">
                <button 
                    onClick={() => setMobileTab('edit')}
                    className={`flex-1 flex flex-col items-center justify-center py-2 gap-1 rounded-lg transition-colors ${mobileTab === 'edit' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                    <Edit3 className="w-5 h-5" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider">Edit</span>
                </button>
                <button 
                    onClick={() => setMobileTab('preview')}
                    className={`flex-1 flex flex-col items-center justify-center py-2 gap-1 rounded-lg transition-colors ${mobileTab === 'preview' ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                    <Eye className="w-5 h-5" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider">Preview</span>
                </button>
            </div>

            {/* Print CSS Injection */}
            <style jsx global>{`
                @media print {
                    @page {
                        size: A4;
                        margin: 0;
                    }
                    html, body {
                        background: white !important;
                    }
                    .custom-scrollbar {
                        display: none !important;
                    }
                }
                
                /* Responsive Canvas scaling for small screens */
                @media (max-width: 768px) {
                    main .max-w-\\[210mm\\] {
                        /* On mobile, scale down the A4 preview so it fits the screen width */
                        transform: scale(calc(100vw / 220mm)); /* 210mm + some padding */
                        transform-origin: top center;
                        margin-bottom: calc(-297mm * (1 - (100vw / 220mm)));
                    }
                }
            `}</style>
        </div>
    );
}
