import React from 'react';

const ModernCard = ({ data }) => {
    const { personalInfo, education, experience, skills, languages, projects, certifications, customSections } = data;

    return (
        <div className="flex flex-col min-h-[1123px] w-full bg-slate-50 p-8 font-sans text-slate-900 shadow-xl overflow-hidden rounded-xl">
            <div className="bg-white rounded-3xl p-10 shadow-sm border border-slate-100 mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-bl-full opacity-10"></div>
                <div className="flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10">
                    {personalInfo.image && (
                        <img src={personalInfo.image} alt={personalInfo.fullName} className="w-40 h-40 rounded-3xl shadow-lg border-4 border-white object-cover" />
                    )}
                    <div className="flex flex-col gap-4 text-center md:text-left flex-grow">
                        <h1 className="text-5xl font-black tracking-tight text-slate-800">{personalInfo.fullName}</h1>
                        <p className="text-xl text-blue-600 font-bold tracking-wide">{personalInfo.title}</p>
                        <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-sm font-medium text-slate-500">
                            <span className="flex items-center gap-2">📍 {personalInfo.location}</span>
                            <span className="flex items-center gap-2">✉️ {personalInfo.email}</span>
                            <span className="flex items-center gap-2">📱 {personalInfo.phone}</span>
                        </div>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-slate-100">
                    <p className="text-slate-600 leading-relaxed font-medium italic">{personalInfo.summary}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 flex flex-col gap-8">
                    <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                        <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-3">
                            <span className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center text-sm">💼</span>
                            Experience
                        </h2>
                        <div className="flex flex-col gap-10">
                            {experience.map((exp, i) => (
                                <div key={i} className="relative pl-8 border-l-2 border-slate-100 last:border-0 pb-2">
                                    <div className="absolute -left-1.5 top-2 w-3 h-3 bg-blue-600 rounded-full border-2 border-white"></div>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-black text-lg text-slate-800">{exp.jobTitle}</h3>
                                            <span className="bg-slate-100 px-3 py-1 rounded-full text-[10px] font-bold text-slate-500">{exp.startDate} — {exp.endDate}</span>
                                        </div>
                                        <p className="text-blue-500 font-bold text-sm uppercase tracking-wider">{exp.company} • {exp.location}</p>
                                        <ul className="mt-2 space-y-2">
                                            {exp.responsibilities.map((resp, j) => (
                                                <li key={j} className="text-sm text-slate-600 leading-relaxed flex items-start gap-2">
                                                    <span className="text-blue-500 mt-1">•</span> {resp}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="flex flex-col gap-8">
                    <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                        <h2 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center text-sm">🎓</span>
                            Education
                        </h2>
                        <div className="space-y-6">
                            {education.map((edu, i) => (
                                <div key={i} className="flex flex-col gap-1">
                                    <h3 className="font-bold text-slate-800 text-sm">{edu.degree}</h3>
                                    <p className="text-xs text-indigo-600 font-bold">{edu.institution}</p>
                                    <p className="text-[10px] text-slate-400 font-medium italic">{edu.startDate} - {edu.endDate}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {projects && projects.length > 0 && (
                        <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                            <h2 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3">
                                <span className="w-8 h-8 bg-purple-600 text-white rounded-lg flex items-center justify-center text-sm">🚀</span>
                                Projects
                            </h2>
                            <div className="space-y-6">
                                {projects.map((proj, i) => (
                                    <div key={i} className="flex flex-col gap-1">
                                        <h3 className="font-bold text-slate-800 text-sm">{proj.title}</h3>
                                        <p className="text-[10px] text-slate-400 font-medium italic">{proj.startDate} {proj.endDate ? `- ${proj.endDate}` : ''}</p>
                                        <p className="text-xs text-slate-600 mt-1">{proj.description}</p>
                                        {(proj.githubLink || proj.liveLink) && (
                                            <div className="flex gap-3 mt-1 text-[10px] font-bold text-purple-600 uppercase">
                                                {proj.githubLink && <span>GitHub: {proj.githubLink}</span>}
                                                {proj.liveLink && <span>Live: {proj.liveLink}</span>}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {skills && skills.list && skills.list.length > 0 && (
                        <section className="bg-blue-600 rounded-3xl p-8 shadow-lg text-white">
                            <h2 className="text-xl font-black mb-6 flex items-center gap-3">
                                <span className="w-8 h-8 bg-white text-blue-600 rounded-lg flex items-center justify-center text-sm">⚡</span>
                                Skills
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {skills.list.map((skill, i) => (
                                    <span key={i} className="bg-blue-500/30 backdrop-blur-sm border border-blue-400/50 px-3 py-1 rounded-xl text-xs font-bold">{skill.name}</span>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ModernCard;
