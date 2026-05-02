import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import PersonalInfoForm from '../components/Form/PersonalInfoForm';
import ExperienceForm from '../components/Form/ExperienceForm';
import EducationForm from '../components/Form/EducationForm';
import SkillsForm from '../components/Form/SkillsForm';
import ProjectsForm from '../components/Form/ProjectsForm';
import CustomSectionForm from '../components/Form/CustomSectionForm';
import TemplateRenderer from '../templates/TemplateRenderer';
import { Download, Save, Layout, Eye, ChevronLeft, ChevronRight, Loader2, Home, Sparkles, FileText, Briefcase, GraduationCap, Award, Puzzle, Palette } from 'lucide-react';
import axios from 'axios';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import toast from 'react-hot-toast';

const Builder = () => {
    const { resumeData, setResumeData } = useResume();
    const [activeTab, setActiveTab] = useState('personal');
    const [isPreviewMode, setIsPreviewMode] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const { id } = useParams();
    const navigate = useNavigate();
    const previewRef = useRef();

    useEffect(() => {
        if (id) {
            fetchResume();
        }
    }, [id]);

    const fetchResume = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get(`http://localhost:5000/api/resumes/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setResumeData(res.data);
        } catch (err) {
            console.error('Failed to fetch resume');
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const token = localStorage.getItem('token');
            if (id) {
                await axios.put(`http://localhost:5000/api/resumes/${id}`, resumeData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                const res = await axios.post('http://localhost:5000/api/resumes', resumeData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                navigate(`/builder/${res.data._id}`);
            }
            toast.success('Resume saved successfully!');
        } catch (err) {
            toast.error('Failed to save resume');
        } finally {
            setIsSaving(false);
        }
    };

    const handleDownloadPDF = async () => {
        const element = previewRef.current;
        const canvas = await html2canvas(element, { scale: 2, useCORS: true });
        const imgData = canvas.toDataURL('image/png');

        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`${resumeData.personalInfo.fullName || 'resume'}.pdf`);
    };

    const templates = [
        { id: 'atlantic-blue', name: 'Atlantic' },
        { id: 'classic', name: 'Classic' },
        { id: 'corporate', name: 'Corporate' },
        { id: 'modern-card', name: 'Modern' },
        { id: 'two-column-light', name: 'Split' },
        { id: 'clean-grey', name: 'Clean' },
    ];

    const tabs = [
        { id: 'personal', label: 'Persona', icon: <FileText size={16} /> },
        { id: 'experience', label: 'Work', icon: <Briefcase size={16} /> },
        { id: 'education', label: 'Study', icon: <GraduationCap size={16} /> },
        { id: 'skills', label: 'Skills', icon: <Sparkles size={16} /> },
        { id: 'projects', label: 'Builds', icon: <Puzzle size={16} /> },
        { id: 'custom', label: 'Extra', icon: <Award size={16} /> },
    ];

    return (
        <div className="flex flex-col h-screen bg-gray-50 overflow-hidden font-sans">
            {/* Premium Glass Header */}
            <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-10 flex items-center justify-between z-50 sticky top-0 shadow-sm">
                <div className="flex items-center gap-6">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                    >
                        <Home size={20} />
                    </button>
                    <div className="h-6 w-px bg-gray-100"></div>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-black text-lg shadow-lg">R</div>
                        <span className="font-black text-lg text-gray-900 tracking-tighter">Editor</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden md:flex bg-gray-100/50 p-1.5 rounded-2xl border border-gray-100">
                        {templates.map((temp) => (
                            <button
                                key={temp.id}
                                onClick={() => setResumeData({ ...resumeData, template: temp.id })}
                                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${resumeData.template === temp.id
                                        ? 'bg-white shadow-md text-blue-600'
                                        : 'text-gray-400 hover:text-gray-600'
                                    }`}
                            >
                                {temp.name}
                            </button>
                        ))}
                    </div>

                    <div className="h-6 w-px bg-gray-100 mx-2"></div>

                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-5 py-2.5 rounded-xl hover:bg-gray-50 font-black text-xs uppercase tracking-widest shadow-sm transition-all disabled:opacity-50 active:scale-95"
                    >
                        {isSaving ? <Loader2 className="animate-spin text-blue-600" size={16} /> : <Save className="text-blue-600" size={16} />}
                        {isSaving ? 'Storing...' : 'Save'}
                    </button>

                    <button
                        onClick={handleDownloadPDF}
                        className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2.5 rounded-xl hover:shadow-[0_10px_20px_rgba(37,99,235,0.2)] font-black text-xs uppercase tracking-widest transition-all active:scale-95"
                    >
                        <Download size={16} /> Get PDF
                    </button>
                </div>
            </header>

            <main className="flex-1 flex overflow-hidden">
                {/* Left Sidebar Navigation */}
                <section className={`w-24 md:w-64 bg-white border-r border-gray-100 flex flex-col py-8 transition-all ${isPreviewMode ? 'hidden' : 'flex'}`}>
                    <div className="flex flex-col gap-2 px-4">
                        <p className="hidden md:block text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-4 ml-4">Architecture</p>
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-4 p-4 rounded-2xl transition-all group ${activeTab === tab.id
                                        ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20'
                                        : 'text-gray-400 hover:bg-gray-50 hover:text-gray-600'
                                    }`}
                            >
                                <div className={`${activeTab === tab.id ? 'text-white' : 'text-gray-400 group-hover:text-blue-600'} transition-colors`}>
                                    {tab.icon}
                                </div>
                                <span className="hidden md:block font-black text-sm tracking-tight">{tab.label}</span>
                            </button>
                        ))}
                    </div>

                    <div className="mt-auto px-4">
                        <div className="bg-gray-50 rounded-[2rem] p-6 border border-gray-100 md:flex flex-col gap-4 hidden">
                            <div className="w-10 h-10 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                                <Palette size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-black text-gray-900 mb-1">Theme Config</p>
                                <p className="text-[10px] text-gray-400 font-bold leading-tight">Switch templates dynamically to see results.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Content Area */}
                <div className="flex-1 flex overflow-hidden relative">
                    {/* Form Section */}
                    <section className={`flex-1 bg-gray-50/50 overflow-y-auto p-8 md:p-12 scrollbar-hide border-r border-gray-100 ${isPreviewMode ? 'hidden md:flex' : 'flex'}`}>
                        <div className="max-w-2xl mx-auto w-full flex flex-col gap-10">
                            <div className="flex flex-col gap-2">
                                <h2 className="text-3xl font-black text-gray-900 tracking-tight capitalize">{activeTab} Section</h2>
                                <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px]">Fill in your details accurately</p>
                            </div>

                            <div className="pb-24">
                                {activeTab === 'personal' && <PersonalInfoForm />}
                                {activeTab === 'experience' && <ExperienceForm />}
                                {activeTab === 'education' && <EducationForm />}
                                {activeTab === 'skills' && <SkillsForm />}
                                {activeTab === 'projects' && <ProjectsForm />}
                                {activeTab === 'custom' && <CustomSectionForm />}
                            </div>
                        </div>
                    </section>

                    {/* Preview Section */}
                    <section className={`flex-1 bg-gray-200/50 overflow-y-auto p-8 md:p-12 flex justify-center scrollbar-hide relative group/preview ${!isPreviewMode ? 'hidden lg:flex' : 'flex'}`}>
                        {/* Floating Indicators */}
                        <div className="absolute top-10 right-10 flex gap-2 z-10 opacity-0 group-hover/preview:opacity-100 transition-opacity">
                            <div className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-xl border border-white text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                A4 Ratio Output
                            </div>
                        </div>

                        <div className="w-full max-w-[210mm] min-h-[297mm] h-fit bg-white shadow-[0_25px_60px_rgba(0,0,0,0.1)] rounded-sm overflow-hidden transform group-hover/preview:scale-[1.01] transition-transform duration-500 origin-top" ref={previewRef}>
                            <TemplateRenderer data={resumeData} />
                        </div>
                    </section>
                </div>
            </main>

            {/* Futuristic Toggle Button */}
            <button
                onClick={() => setIsPreviewMode(!isPreviewMode)}
                className="fixed bottom-10 right-10 lg:hidden bg-gradient-to-tr from-blue-600 to-indigo-600 text-white p-5 rounded-[2rem] shadow-2xl z-50 flex items-center justify-center hover:scale-110 active:scale-90 transition-all border-4 border-white/20 backdrop-blur-md"
            >
                <Eye size={28} />
            </button>

            {/* Corner Glows */}
            <div className="fixed top-0 right-0 w-[30%] h-[30%] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="fixed bottom-0 left-0 w-[30%] h-[30%] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none"></div>
        </div>
    );
};

export default Builder;
