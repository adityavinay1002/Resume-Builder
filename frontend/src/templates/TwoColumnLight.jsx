import React from 'react';

const TwoColumnLight = ({ data }) => {
    const { personalInfo, education, experience, skills, languages, projects, certifications, customSections } = data;

    return (
        <div className="flex flex-col min-h-[1123px] w-full bg-white font-sans text-slate-700 shadow-lg">
            <header className="bg-slate-50 p-12 border-b border-slate-100 flex flex-col items-center">
                <h1 className="text-5xl font-extralight text-slate-900 tracking-tight mb-4">{personalInfo.fullName}</h1>
                <p className="text-xl text-slate-500 font-light tracking-widest uppercase mb-8">{personalInfo.title}</p>
                <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-400 font-medium">
                    <span>{personalInfo.email}</span>
                    <span className="text-slate-200">|</span>
                    <span>{personalInfo.phone}</span>
                    <span className="text-slate-200">|</span>
                    <span>{personalInfo.location}</span>
                </div>
            </header>

            <div className="flex flex-1">
                {/* Left Column */}
                <div className="w-1/3 p-10 bg-white border-r border-slate-50 flex flex-col gap-10">
                    <section>
                        <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6 pb-2 border-b border-slate-100 text-center">Summary</h2>
                        <p className="text-sm leading-relaxed text-slate-500 text-center italic">{personalInfo.summary}</p>
                    </section>

                    {skills.list.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6 pb-2 border-b border-slate-100">Expertise</h2>
                            <div className="flex flex-col gap-3">
                                {skills.list.map((skill, i) => (
                                    <div key={i} className="flex flex-col gap-1">
                                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
                                            <span>{skill.name}</span>
                                            <span className="text-slate-300">{skill.proficiency}</span>
                                        </div>
                                        <div className="w-full h-1 bg-slate-50 rounded-full overflow-hidden">
                                            <div className="h-full bg-slate-300" style={{ width: '80%' }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {education && education.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-6 pb-2 border-b border-slate-100">Education</h2>
                            <div className="flex flex-col gap-6">
                                {education.map((edu, i) => (
                                    <div key={i} className="flex flex-col gap-1">
                                        <h3 className="font-bold text-slate-900 text-xs uppercase tracking-tight">{edu.degree}</h3>
                                        <p className="text-[10px] text-slate-400 font-bold uppercase">{edu.institution}</p>
                                        <p className="text-[10px] text-slate-300 italic">{edu.startDate} - {edu.endDate}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Right Column */}
                <div className="w-2/3 p-12 flex flex-col gap-12">
                    {experience && experience.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-[0.3em] mb-8 border-l-4 border-slate-900 pl-4">Professional Path</h2>
                            <div className="flex flex-col gap-10">
                                {experience.map((exp, i) => (
                                    <div key={i} className="flex flex-col gap-3">
                                        <div className="flex justify-between items-baseline border-b border-slate-50 pb-2">
                                            <h3 className="font-bold text-lg text-slate-900">{exp.jobTitle}</h3>
                                            <span className="text-[10px] text-slate-400 font-bold uppercase">{exp.startDate} – {exp.endDate}</span>
                                        </div>
                                        <p className="text-slate-500 font-bold text-xs uppercase tracking-wider">{exp.company} • {exp.location}</p>
                                        <ul className="space-y-2 mt-2">
                                            {exp.responsibilities.map((resp, j) => (
                                                <li key={j} className="text-sm text-slate-500 leading-relaxed list-inside list-square">
                                                    {resp}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {projects && projects.length > 0 && (
                        <section>
                            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-[0.3em] mb-8 border-l-4 border-slate-900 pl-4">Key Projects</h2>
                            <div className="flex flex-col gap-10">
                                {projects.map((proj, i) => (
                                    <div key={i} className="flex flex-col gap-3">
                                        <div className="flex justify-between items-baseline border-b border-slate-50 pb-2">
                                            <h3 className="font-bold text-lg text-slate-900">{proj.title}</h3>
                                            <span className="text-[10px] text-slate-400 font-bold uppercase">{proj.startDate} {proj.endDate ? `– ${proj.endDate}` : ''}</span>
                                        </div>
                                        <p className="text-sm text-slate-500 leading-relaxed">
                                            {proj.description}
                                        </p>
                                        {(proj.githubLink || proj.liveLink) && (
                                            <div className="flex gap-4 mt-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                                {proj.githubLink && <a href={proj.githubLink} className="hover:text-slate-900 transition-colors">GitHub</a>}
                                                {proj.liveLink && <a href={proj.liveLink} className="hover:text-slate-900 transition-colors">Live Link</a>}
                                            </div>
                                        )}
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

export default TwoColumnLight;
