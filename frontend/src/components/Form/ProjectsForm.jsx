import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Plus, Trash2, Rocket, Link as LinkIcon, Github } from 'lucide-react';
import Input from '../Layout/Input';
import TextArea from '../Layout/TextArea';

const ProjectsForm = () => {
    const { resumeData, setResumeData } = useResume();
    const { projects } = resumeData;

    const handleChange = (index, e) => {
        const newProjects = [...projects];
        newProjects[index][e.target.name] = e.target.value;
        setResumeData({ ...resumeData, projects: newProjects });
    };

    const addProject = () => {
        setResumeData({
            ...resumeData,
            projects: [...projects, {
                title: '',
                description: '',
                technologies: [''],
                githubLink: '',
                liveLink: '',
                startDate: '',
                endDate: '',
            }]
        });
    };

    const removeProject = (index) => {
        const newProjects = projects.filter((_, i) => i !== index);
        setResumeData({ ...resumeData, projects: newProjects });
    };

    return (
        <div className="flex flex-col gap-10">
            <div className="flex justify-between items-center bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100/50">
                <div>
                    <h2 className="text-xl font-black text-gray-900 tracking-tight">Personal Projects</h2>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Innovation & Building</p>
                </div>
                <button
                    onClick={addProject}
                    className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-2xl hover:bg-blue-700 transition-all text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-500/10"
                >
                    <Plus size={16} /> Add Project
                </button>
            </div>

            <div className="flex flex-col gap-8">
                {projects.map((proj, index) => (
                    <div key={index} className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100/50 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-2 h-full bg-blue-500 opacity-20 group-hover:opacity-100 transition-opacity"></div>

                        <button
                            onClick={() => removeProject(index)}
                            className="absolute top-8 right-8 text-gray-300 hover:text-red-500 p-2 hover:bg-red-50 rounded-xl transition-all"
                        >
                            <Trash2 size={20} />
                        </button>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="md:col-span-2">
                                <Input
                                    label="Project Title"
                                    name="title"
                                    value={proj.title}
                                    onChange={(e) => handleChange(index, e)}
                                    placeholder="E-commerce Platform / AI Chatbot"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <TextArea
                                    label="Description"
                                    name="description"
                                    value={proj.description}
                                    onChange={(e) => handleChange(index, e)}
                                    placeholder="Describe what you built, your tech stack, and the impact..."
                                />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                                    <Github size={12} /> Source Code
                                </label>
                                <input
                                    type="text"
                                    name="githubLink"
                                    value={proj.githubLink}
                                    onChange={(e) => handleChange(index, e)}
                                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-sm text-gray-700 placeholder-gray-300 shadow-sm"
                                    placeholder="https://github.com/..."
                                />
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                                    <LinkIcon size={12} /> Live URL
                                </label>
                                <input
                                    type="text"
                                    name="liveLink"
                                    value={proj.liveLink}
                                    onChange={(e) => handleChange(index, e)}
                                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-sm text-gray-700 placeholder-gray-300 shadow-sm"
                                    placeholder="https://myproject.com"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProjectsForm;
