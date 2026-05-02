import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Plus, Trash2, GraduationCap } from 'lucide-react';
import Input from '../Layout/Input';

const EducationForm = () => {
    const { resumeData, setResumeData } = useResume();
    const { education } = resumeData;

    const handleChange = (index, e) => {
        const newEducation = [...education];
        newEducation[index][e.target.name] = e.target.value;
        setResumeData({ ...resumeData, education: newEducation });
    };

    const addEducation = () => {
        setResumeData({
            ...resumeData,
            education: [...education, {
                institution: '',
                degree: '',
                field: '',
                startDate: '',
                endDate: '',
                description: '',
                grade: ''
            }]
        });
    };

    const removeEducation = (index) => {
        const newEducation = education.filter((_, i) => i !== index);
        setResumeData({ ...resumeData, education: newEducation });
    };

    return (
        <div className="flex flex-col gap-10">
            <div className="flex justify-between items-center bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100/50">
                <div>
                    <h2 className="text-xl font-black text-gray-900 tracking-tight">Education</h2>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Academic background</p>
                </div>
                <button
                    onClick={addEducation}
                    className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-2xl hover:bg-indigo-700 transition-all text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-500/10"
                >
                    <Plus size={16} /> Add Study
                </button>
            </div>

            <div className="flex flex-col gap-8">
                {education.map((edu, index) => (
                    <div key={index} className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100/50 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600 opacity-20 group-hover:opacity-100 transition-opacity"></div>

                        <button
                            onClick={() => removeEducation(index)}
                            className="absolute top-8 right-8 text-gray-300 hover:text-red-500 p-2 hover:bg-red-50 rounded-xl transition-all"
                        >
                            <Trash2 size={20} />
                        </button>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <Input
                                label="Institution"
                                name="institution"
                                value={edu.institution}
                                onChange={(e) => handleChange(index, e)}
                                placeholder="Harvard Architecture School"
                            />
                            <Input
                                label="Degree"
                                name="degree"
                                value={edu.degree}
                                onChange={(e) => handleChange(index, e)}
                                placeholder="Bachelor of Science"
                            />
                            <Input
                                label="Field of Study"
                                name="field"
                                value={edu.field}
                                onChange={(e) => handleChange(index, e)}
                                placeholder="Computer Science"
                            />
                            <Input
                                label="Grade / CGPA"
                                name="grade"
                                value={edu.grade}
                                onChange={(e) => handleChange(index, e)}
                                placeholder="3.9 / 4.0"
                            />
                            <Input
                                label="Start Date"
                                name="startDate"
                                value={edu.startDate}
                                onChange={(e) => handleChange(index, e)}
                                placeholder="Sep 2018"
                            />
                            <Input
                                label="End Date"
                                name="endDate"
                                value={edu.endDate}
                                onChange={(e) => handleChange(index, e)}
                                placeholder="May 2022"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EducationForm;
