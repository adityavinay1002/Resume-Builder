import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Plus, Trash2, Briefcase, Calendar, MapPin, Sparkles } from 'lucide-react';
import Input from '../Layout/Input';
import TextArea from '../Layout/TextArea';

const ExperienceForm = () => {
    const { resumeData, setResumeData } = useResume();
    const { experience } = resumeData;

    const handleChange = (index, e) => {
        const newExperience = [...experience];
        newExperience[index][e.target.name] = e.target.value;
        setResumeData({ ...resumeData, experience: newExperience });
    };

    const handleResponsibilityChange = (expIndex, respIndex, value) => {
        const newExperience = [...experience];
        newExperience[expIndex].responsibilities[respIndex] = value;
        setResumeData({ ...resumeData, experience: newExperience });
    };

    const addExperience = () => {
        setResumeData({
            ...resumeData,
            experience: [...experience, {
                jobTitle: '',
                company: '',
                location: '',
                startDate: '',
                endDate: '',
                responsibilities: [''],
                technologies: []
            }]
        });
    };

    const removeExperience = (index) => {
        const newExperience = experience.filter((_, i) => i !== index);
        setResumeData({ ...resumeData, experience: newExperience });
    };

    const addResponsibility = (index) => {
        const newExperience = [...experience];
        newExperience[index].responsibilities.push('');
        setResumeData({ ...resumeData, experience: newExperience });
    };

    const removeResponsibility = (expIndex, respIndex) => {
        const newExperience = [...experience];
        newExperience[expIndex].responsibilities = newExperience[expIndex].responsibilities.filter((_, i) => i !== respIndex);
        setResumeData({ ...resumeData, experience: newExperience });
    };

    return (
        <div className="flex flex-col gap-10">
            <div className="flex justify-between items-center bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100/50">
                <div>
                    <h2 className="text-xl font-black text-gray-900 tracking-tight">Experience</h2>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Professional timeline</p>
                </div>
                <button
                    onClick={addExperience}
                    className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-2xl hover:bg-blue-700 transition-all text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-500/10"
                >
                    <Plus size={16} /> Add Entry
                </button>
            </div>

            <div className="flex flex-col gap-8">
                {experience.map((exp, index) => (
                    <div key={index} className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100/50 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-2 h-full bg-blue-600 opacity-20 group-hover:opacity-100 transition-opacity"></div>

                        <button
                            onClick={() => removeExperience(index)}
                            className="absolute top-8 right-8 text-gray-300 hover:text-red-500 p-2 hover:bg-red-50 rounded-xl transition-all"
                        >
                            <Trash2 size={20} />
                        </button>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <Input
                                label="Job Title"
                                name="jobTitle"
                                value={exp.jobTitle}
                                onChange={(e) => handleChange(index, e)}
                                placeholder="Software Engineer"
                            />
                            <Input
                                label="Company"
                                name="company"
                                value={exp.company}
                                onChange={(e) => handleChange(index, e)}
                                placeholder="Google"
                            />
                            <Input
                                label="Start Date"
                                name="startDate"
                                value={exp.startDate}
                                onChange={(e) => handleChange(index, e)}
                                placeholder="Jan 2022"
                            />
                            <Input
                                label="End Date"
                                name="endDate"
                                value={exp.endDate}
                                onChange={(e) => handleChange(index, e)}
                                placeholder="Present"
                            />

                            <div className="flex flex-col gap-4 md:col-span-2 mt-4">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                                    <Sparkles size={14} className="text-indigo-600" />
                                    Core Responsibilities
                                </label>
                                <div className="flex flex-col gap-3">
                                    {exp.responsibilities.map((resp, respIndex) => (
                                        <div key={respIndex} className="flex gap-3 group/point">
                                            <input
                                                type="text"
                                                value={resp}
                                                onChange={(e) => handleResponsibilityChange(index, respIndex, e.target.value)}
                                                className="flex-grow p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-sm text-gray-700 placeholder-gray-300"
                                                placeholder="Key achievement or responsibility..."
                                            />
                                            <button
                                                onClick={() => removeResponsibility(index, respIndex)}
                                                className="text-gray-300 hover:text-red-500 p-2 opacity-0 group-hover/point:opacity-100 transition-opacity"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    ))}
                                    <button
                                        onClick={() => addResponsibility(index)}
                                        className="self-start text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] hover:text-indigo-600 flex items-center gap-2 mt-2 px-1"
                                    >
                                        <Plus size={14} /> Add Learning or Goal
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ExperienceForm;
