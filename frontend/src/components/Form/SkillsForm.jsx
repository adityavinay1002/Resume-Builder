import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { Plus, Trash2, X, Sparkles, ChevronDown } from 'lucide-react';
import Input from '../Layout/Input';

const SkillsForm = () => {
    const { resumeData, setResumeData } = useResume();
    const { skills } = resumeData;
    const [skillInput, setSkillInput] = useState('');
    const [proficiency, setProficiency] = useState('Intermediate');

    const addSkill = (e) => {
        if (e.key === 'Enter' || e.type === 'click') {
            if (skillInput.trim()) {
                const newSkills = { ...skills };
                newSkills.list = [...skills.list, { name: skillInput.trim(), proficiency }];
                setResumeData({ ...resumeData, skills: newSkills });
                setSkillInput('');
            }
        }
    };

    const removeSkill = (index) => {
        const newSkills = { ...skills };
        newSkills.list = skills.list.filter((_, i) => i !== index);
        setResumeData({ ...resumeData, skills: newSkills });
    };

    return (
        <div className="flex flex-col gap-10">
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100/50 flex flex-col gap-8">
                <div className="flex flex-col gap-2">
                    <h2 className="text-xl font-black text-gray-900 tracking-tight">Skills & Tech Stack</h2>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Showcase your expertise</p>
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <Input
                            label="Skill Name"
                            value={skillInput}
                            onChange={(e) => setSkillInput(e.target.value)}
                            onKeyDown={addSkill}
                            placeholder="e.g. React, Python, UI Design"
                        />
                    </div>
                    <div className="w-full md:w-48 flex flex-col gap-1.5">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Proficiency</label>
                        <div className="relative">
                            <select
                                value={proficiency}
                                onChange={(e) => setProficiency(e.target.value)}
                                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 appearance-none font-medium text-gray-700 shadow-sm pr-10"
                            >
                                <option>Beginner</option>
                                <option>Intermediate</option>
                                <option>Advanced</option>
                                <option>Expert</option>
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                        </div>
                    </div>
                    <button
                        onClick={addSkill}
                        className="mt-6 md:mt-0 flex items-center justify-center bg-blue-600 text-white w-full md:w-16 h-16 rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 self-end"
                    >
                        <Plus size={24} />
                    </button>
                </div>

                <div className="flex flex-wrap gap-3 pt-4">
                    {skills.list.length === 0 ? (
                        <div className="w-full py-12 flex flex-col items-center justify-center border-2 border-dashed border-gray-100 rounded-[2rem] text-gray-300 gap-3">
                            <Sparkles size={32} />
                            <p className="text-[10px] font-black uppercase tracking-[0.2em]">Add skills to see them here</p>
                        </div>
                    ) : (
                        skills.list.map((skill, index) => (
                            <div key={index} className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl border border-gray-100 shadow-sm group hover:border-blue-200 hover:shadow-md transition-all">
                                <div className="flex flex-col">
                                    <span className="text-sm font-black text-gray-900 tracking-tight">{skill.name}</span>
                                    <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">{skill.proficiency}</span>
                                </div>
                                <button
                                    onClick={() => removeSkill(index)}
                                    className="text-gray-300 hover:text-red-500 transition-colors p-1"
                                >
                                    <X size={14} />
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default SkillsForm;
