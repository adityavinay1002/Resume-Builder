import React from 'react';

const CleanGrey = ({ data }) => {
    const { personalInfo, education, experience, skills, languages, projects, certifications, customSections } = data;

    return (
        <div className="flex flex-col min-h-[1123px] w-full bg-[#f8f9fa] p-12 font-sans text-gray-700 shadow-inner">
            <div className="bg-white p-12 shadow-sm border border-gray-100 flex flex-col gap-12">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b-2 border-gray-100 pb-8 gap-6">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-4xl font-bold text-gray-900">{personalInfo.fullName}</h1>
                        <p className="text-lg text-gray-500 font-medium">{personalInfo.title}</p>
                    </div>
                    <div className="flex flex-col gap-1 text-sm text-right">
                        <p className="font-semibold text-gray-400 uppercase tracking-widest text-[10px] mb-1">Contact Info</p>
                        <p>{personalInfo.email}</p>
                        <p>{personalInfo.phone}</p>
                        <p>{personalInfo.location}</p>
                    </div>
                </header>

                <section>
                    <h2 className="text-xs font-black text-gray-400 uppercase tracking-[0.4em] mb-6 inline-block border-b-2 border-blue-500 pb-1">Our Journey</h2>
                    <p className="text-sm leading-relaxed text-gray-600 font-medium text-justify">{personalInfo.summary}</p>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="md:col-span-3 flex flex-col gap-12">
                        {experience && experience.length > 0 && (
                            <section>
                                <h2 className="text-xs font-black text-gray-400 uppercase tracking-[0.4em] mb-8 border-b border-gray-100 pb-2">Experience</h2>
                                <div className="flex flex-col gap-12">
                                    {experience.map((exp, i) => (
                                        <div key={i} className="flex flex-col gap-4">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex justify-between items-baseline">
                                                    <h3 className="font-bold text-lg text-gray-800">{exp.jobTitle}</h3>
                                                    <span className="text-[10px] font-bold text-blue-500 px-2 py-0.5 bg-blue-50 rounded italic">{exp.startDate} - {exp.endDate}</span>
                                                </div>
                                                <p className="text-sm font-semibold text-gray-400">{exp.company} • {exp.location}</p>
                                            </div>
                                            <ul className="space-y-3">
                                                {exp.responsibilities.map((resp, j) => (
                                                    <li key={j} className="text-sm text-gray-600 leading-relaxed flex items-start gap-3">
                                                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></span>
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
                                <h2 className="text-xs font-black text-gray-400 uppercase tracking-[0.4em] mb-8 border-b border-gray-100 pb-2">Projects</h2>
                                <div className="flex flex-col gap-12">
                                    {projects.map((proj, i) => (
                                        <div key={i} className="flex flex-col gap-3">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex justify-between items-baseline">
                                                    <h3 className="font-bold text-lg text-gray-800">{proj.title}</h3>
                                                    <span className="text-[10px] font-bold text-blue-500 px-2 py-0.5 bg-blue-50 rounded italic">{proj.startDate} {proj.endDate ? `- ${proj.endDate}` : ''}</span>
                                                </div>
                                            </div>
                                            <p className="text-sm text-gray-600 leading-relaxed">
                                                {proj.description}
                                            </p>
                                            {(proj.githubLink || proj.liveLink) && (
                                                <div className="flex gap-4 mt-2 text-xs font-bold text-gray-400 uppercase">
                                                    {proj.githubLink && <a href={proj.githubLink} className="hover:text-blue-500 transition-colors">GitHub</a>}
                                                    {proj.liveLink && <a href={proj.liveLink} className="hover:text-blue-500 transition-colors">Live Link</a>}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    <div className="flex flex-col gap-12">
                        {skills.list.length > 0 && (
                            <section>
                                <h2 className="text-xs font-black text-gray-400 uppercase tracking-[0.4em] mb-6 border-b border-gray-100 pb-2">Skills</h2>
                                <div className="flex flex-col gap-2">
                                    {skills.list.map((skill, i) => (
                                        <div key={i} className="flex justify-between items-center text-xs text-gray-600 border-b border-gray-50 pb-1 last:border-0">
                                            <span>{skill.name}</span>
                                            <span className="text-[8px] font-bold text-gray-300 uppercase">{skill.proficiency}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {education && education.length > 0 && (
                            <section>
                                <h2 className="text-xs font-black text-gray-400 uppercase tracking-[0.4em] mb-6 border-b border-gray-100 pb-2">Education</h2>
                                <div className="flex flex-col gap-6">
                                    {education.map((edu, i) => (
                                        <div key={i} className="flex flex-col gap-1">
                                            <h3 className="font-bold text-xs text-gray-800">{edu.degree}</h3>
                                            <p className="text-[10px] text-gray-500 font-medium italic">{edu.institution}</p>
                                            <p className="text-[10px] text-blue-400 font-bold mt-1">{edu.startDate} - {edu.endDate}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CleanGrey;
