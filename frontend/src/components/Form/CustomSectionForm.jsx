import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { Plus, Trash2, Award, Zap } from 'lucide-react';
import Input from '../Layout/Input';
import TextArea from '../Layout/TextArea';

const CustomSectionForm = () => {
    const { resumeData, setResumeData } = useResume();
    const { customSections } = resumeData;

    const handleSectionChange = (index, name, value) => {
        const newSections = [...customSections];
        newSections[index][name] = value;
        setResumeData({ ...resumeData, customSections: newSections });
    };

    const handleEntryChange = (sectionIndex, entryIndex, name, value) => {
        const newSections = [...customSections];
        newSections[sectionIndex].entries[entryIndex][name] = value;
        setResumeData({ ...resumeData, customSections: newSections });
    };

    const addSection = () => {
        setResumeData({
            ...resumeData,
            customSections: [...customSections, {
                sectionName: 'Achievements',
                entries: [{ title: '', subtitle: '', description: '', date: '' }]
            }]
        });
    };

    const removeSection = (index) => {
        const newSections = customSections.filter((_, i) => i !== index);
        setResumeData({ ...resumeData, customSections: newSections });
    };

    const addEntry = (sectionIndex) => {
        const newSections = [...customSections];
        newSections[sectionIndex].entries.push({ title: '', subtitle: '', description: '', date: '' });
        setResumeData({ ...resumeData, customSections: newSections });
    };

    const removeEntry = (sectionIndex, entryIndex) => {
        const newSections = [...customSections];
        newSections[sectionIndex].entries = newSections[sectionIndex].entries.filter((_, i) => i !== entryIndex);
        setResumeData({ ...resumeData, customSections: newSections });
    };

    return (
        <div className="flex flex-col gap-10">
            <div className="flex justify-between items-center bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100/50">
                <div>
                    <h2 className="text-xl font-black text-gray-900 tracking-tight">Custom Sections</h2>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Extra value & unique awards</p>
                </div>
                <button
                    onClick={addSection}
                    className="flex items-center gap-2 bg-amber-500 text-white px-6 py-3 rounded-2xl hover:bg-amber-600 transition-all text-xs font-black uppercase tracking-widest shadow-lg shadow-amber-500/10"
                >
                    <Plus size={16} /> New Section
                </button>
            </div>

            <div className="flex flex-col gap-12">
                {customSections.map((section, sIndex) => (
                    <div key={sIndex} className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100/50 relative overflow-hidden flex flex-col gap-8 group">
                        <div className="absolute top-0 left-0 w-2 h-full bg-amber-500 opacity-20 group-hover:opacity-100 transition-opacity"></div>

                        <div className="flex justify-between items-center border-b border-gray-50 pb-6">
                            <div className="w-full md:w-64">
                                <Input
                                    label="Title of Section"
                                    value={section.sectionName}
                                    onChange={(e) => handleSectionChange(sIndex, 'sectionName', e.target.value)}
                                    placeholder="e.g. Certifications, Languages"
                                />
                            </div>
                            <button
                                onClick={() => removeSection(sIndex)}
                                className="text-gray-300 hover:text-red-500 p-2 hover:bg-red-50 rounded-xl transition-all"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-8">
                            {section.entries.map((entry, eIndex) => (
                                <div key={eIndex} className="bg-gray-50/50 p-8 rounded-[2rem] border border-gray-100 flex flex-col gap-6 relative group/entry">
                                    <button
                                        onClick={() => removeEntry(sIndex, eIndex)}
                                        className="absolute top-6 right-6 text-gray-300 hover:text-red-500 opacity-0 group-hover/entry:opacity-100 transition-opacity"
                                    >
                                        <Trash2 size={16} />
                                    </button>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Input
                                            label="Entry Title"
                                            value={entry.title}
                                            onChange={(e) => handleEntryChange(sIndex, eIndex, 'title', e.target.value)}
                                            placeholder="AWS Certified Architect"
                                        />
                                        <Input
                                            label="Subtitle / Date"
                                            value={entry.subtitle}
                                            onChange={(e) => handleEntryChange(sIndex, eIndex, 'subtitle', e.target.value)}
                                            placeholder="Issued March 2023"
                                        />
                                        <div className="md:col-span-2">
                                            <TextArea
                                                label="Description / Details"
                                                value={entry.description}
                                                onChange={(e) => handleEntryChange(sIndex, eIndex, 'description', e.target.value)}
                                                rows={2}
                                                placeholder="Brief details about this entry..."
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <button
                                onClick={() => addEntry(sIndex)}
                                className="self-center flex items-center gap-2 text-[10px] font-black text-amber-600 uppercase tracking-[0.2em] border-2 border-dashed border-amber-100 px-8 py-3 rounded-2xl hover:bg-amber-50 transition-all"
                            >
                                <Plus size={14} /> Add Another Entry
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CustomSectionForm;
