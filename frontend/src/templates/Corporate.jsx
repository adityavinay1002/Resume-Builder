import React from 'react';

const Corporate = ({ data }) => {
    const { personalInfo, education, experience, skills, languages, projects, certifications, customSections } = data;

    return (
        <div className="flex flex-col min-h-[1123px] w-full bg-white p-10 font-sans text-gray-800 shadow-2xl border-t-[10px] border-gray-800">
            <header className="bg-gray-50 p-6 flex justify-between items-center mb-10 border border-gray-100 rounded">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tight">{personalInfo.fullName}</h1>
                    <p className="text-gray-600 font-semibold">{personalInfo.title}</p>
                </div>
                <div className="text-right text-xs flex flex-col gap-1 font-semibold text-gray-500">
                    <p>{personalInfo.email}</p>
                    <p>{personalInfo.phone}</p>
                    <p>{personalInfo.location}</p>
                    <div className="flex gap-2 mt-1 justify-end">
                        {personalInfo.linkedin && <span className="bg-gray-200 px-2 rounded">LinkedIn</span>}
                        {personalInfo.github && <span className="bg-gray-200 px-2 rounded">GitHub</span>}
                    </div>
                </div>
            </header>

            <section className="mb-10">
                <div className="bg-gray-800 text-white px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] mb-4 inline-block">Professional Summary</div>
                <p className="text-sm leading-relaxed border-l-4 border-gray-200 pl-6 py-2 italic text-gray-600">{personalInfo.summary}</p>
            </section>

            <div className="flex flex-col gap-10">
                {experience && experience.length > 0 && (
                    <section>
                        <h2 className="text-lg font-black uppercase tracking-tighter border-b-2 border-gray-800 pb-1 mb-6 flex justify-between items-baseline">
                            <span>Work Experience</span>
                            <span className="text-[10px] text-gray-400 font-normal tracking-widest">ESTABLISHED CAREER</span>
                        </h2>
                        <div className="flex flex-col gap-8">
                            {experience.map((exp, i) => (
                                <div key={i} className="flex gap-6">
                                    <div className="w-32 flex-shrink-0 text-[10px] font-bold text-gray-400 uppercase tracking-wider pt-1">
                                        {exp.startDate} - {exp.endDate}
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <h3 className="font-bold text-gray-900">{exp.jobTitle}</h3>
                                        <p className="text-xs font-bold text-gray-500 uppercase">{exp.company} | {exp.location}</p>
                                        <ul className="list-disc pl-4 text-xs flex flex-col gap-2 leading-relaxed">
                                            {exp.responsibilities.map((resp, j) => (
                                                <li key={j}>{resp}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {projects && projects.length > 0 && (
                    <section>
                        <h2 className="text-lg font-black uppercase tracking-tighter border-b-2 border-gray-800 pb-1 mb-6 flex justify-between items-baseline">
                            <span>Notable Projects</span>
                            <span className="text-[10px] text-gray-400 font-normal tracking-widest">INNOVATION</span>
                        </h2>
                        <div className="flex flex-col gap-8">
                            {projects.map((proj, i) => (
                                <div key={i} className="flex gap-6">
                                    <div className="w-32 flex-shrink-0 text-[10px] font-bold text-gray-400 uppercase tracking-wider pt-1">
                                        {proj.startDate} {proj.endDate ? `- ${proj.endDate}` : ''}
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <h3 className="font-bold text-gray-900">{proj.title}</h3>
                                        <p className="text-xs text-gray-600 leading-relaxed">{proj.description}</p>
                                        {(proj.githubLink || proj.liveLink) && (
                                            <div className="flex gap-3 text-[10px] font-bold uppercase tracking-wider text-gray-500 mt-1">
                                                {proj.githubLink && <span>GitHub: {proj.githubLink}</span>}
                                                {proj.liveLink && <span>Live: {proj.liveLink}</span>}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <div className="grid grid-cols-2 gap-10">
                    {education && education.length > 0 && (
                        <section>
                            <h2 className="text-lg font-black uppercase tracking-tighter border-b-2 border-gray-800 pb-1 mb-6">Education</h2>
                            <div className="flex flex-col gap-6">
                                {education.map((edu, i) => (
                                    <div key={i} className="flex flex-col gap-1">
                                        <h3 className="font-bold text-gray-900 text-sm">{edu.degree}</h3>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase">{edu.startDate} - {edu.endDate}</p>
                                        <p className="text-xs text-gray-600 italic">{edu.institution}</p>
                                        <p className="text-[10px] text-gray-500">{edu.field}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {skills && skills.list && skills.list.length > 0 && (
                        <section>
                            <h2 className="text-lg font-black uppercase tracking-tighter border-b-2 border-gray-800 pb-1 mb-6">Core Competencies</h2>
                            <div className="grid grid-cols-2 gap-y-3">
                                {skills.list.map((skill, i) => (
                                    <div key={i} className="flex items-center gap-2 text-xs">
                                        <span className="w-1.5 h-1.5 bg-gray-800 rounded-full"></span>
                                        <span className="font-semibold text-gray-700 uppercase tracking-tighter">{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Corporate;
