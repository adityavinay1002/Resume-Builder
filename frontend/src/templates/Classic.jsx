import React from 'react';
import { Mail, Phone, MapPin, Calendar, Flag, Link as LinkIcon, Linkedin, Github } from 'lucide-react';

const Classic = ({ data }) => {
    const { personalInfo, education, experience, skills, languages, projects, certifications, customSections } = data;

    return (
        <div className="flex flex-col w-full bg-white p-12 font-sans text-gray-900 shadow-xl min-h-[1123px]">
            <header className="mb-8">
                <h1 className="text-[2.5rem] font-bold tracking-tight mb-1">{personalInfo.fullName}</h1>
                <p className="text-xl text-gray-800 mb-4">{personalInfo.title}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-800">
                    {personalInfo.email && (
                        <div className="flex items-center gap-2">
                            <Mail size={16} />
                            <span>{personalInfo.email}</span>
                        </div>
                    )}
                    {personalInfo.phone && (
                        <div className="flex items-center gap-2">
                            <Phone size={16} />
                            <span>{personalInfo.phone}</span>
                        </div>
                    )}
                    {personalInfo.location && (
                        <div className="flex items-center gap-2">
                            <MapPin size={16} />
                            <span>{personalInfo.location}</span>
                        </div>
                    )}
                    {/* Render extra fields if they are ever added to the context by the user */}
                    {personalInfo.dob && (
                        <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <span>{personalInfo.dob}</span>
                        </div>
                    )}
                    {personalInfo.nationality && (
                        <div className="flex items-center gap-2">
                            <Flag size={16} />
                            <span>{personalInfo.nationality}</span>
                        </div>
                    )}
                    {personalInfo.portfolio && (
                        <div className="flex items-center gap-2">
                            <LinkIcon size={16} />
                            <a href={personalInfo.portfolio.startsWith('http') ? personalInfo.portfolio : `https://${personalInfo.portfolio}`} target="_blank" rel="noreferrer" className="hover:underline break-all">{personalInfo.portfolio.startsWith('http') ? personalInfo.portfolio : `https://${personalInfo.portfolio}`}</a>
                        </div>
                    )}
                    {personalInfo.linkedin && (
                        <div className="flex items-center gap-2">
                            <Linkedin size={16} />
                            <a href={personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`} target="_blank" rel="noreferrer" className="hover:underline break-all">{personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`}</a>
                        </div>
                    )}
                    {personalInfo.github && (
                        <div className="flex items-center gap-2">
                            <Github size={16} />
                            <a href={personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}`} target="_blank" rel="noreferrer" className="hover:underline break-all">{personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}`}</a>
                        </div>
                    )}
                </div>
            </header>

            {personalInfo.summary && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold tracking-widest uppercase border-b-2 border-black pb-1 mb-3">Profile</h2>
                    <p className="text-sm leading-relaxed text-justify">{personalInfo.summary}</p>
                </section>
            )}

            {education && education.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold tracking-widest uppercase border-b-2 border-black pb-1 mb-3">Education</h2>
                    <div className="flex flex-col gap-4">
                        {education.map((edu, i) => (
                            <div key={i} className="flex flex-col gap-1 text-sm">
                                <div className="flex justify-between items-baseline">
                                    <div>
                                        <span className="font-bold">
                                            {edu.degree}
                                            {edu.field ? ` in ${edu.field}` : ''}
                                        </span>
                                        {edu.institution && <span className="italic">, {edu.institution}</span>}
                                    </div>
                                    <span>{edu.startDate} {edu.endDate ? `– ${edu.endDate}` : ''}</span>
                                </div>
                                {edu.grade && <p>CGPA: {edu.grade}</p>}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {skills && skills.list && skills.list.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold tracking-widest uppercase border-b-2 border-black pb-1 mb-3">Skills</h2>
                    <ul className="grid grid-cols-2 gap-y-2 gap-x-8 text-sm list-disc pl-5">
                        {skills.list.map((skill, i) => (
                            <li key={i}>{skill.name}</li>
                        ))}
                    </ul>
                </section>
            )}

            {experience && experience.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold tracking-widest uppercase border-b-2 border-black pb-1 mb-3">Experience</h2>
                    <div className="flex flex-col gap-5">
                        {experience.map((exp, i) => (
                            <div key={i} className="flex flex-col gap-1 text-sm">
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold">{exp.jobTitle}</h3>
                                    <span>{exp.startDate} {exp.endDate ? `– ${exp.endDate}` : ''}</span>
                                </div>
                                <p className="italic mb-1">{exp.company}</p>
                                <ul className="list-disc pl-5 flex flex-col gap-1">
                                    {exp.responsibilities.map((resp, j) => (
                                        <li key={j} className="leading-relaxed">{resp}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {projects && projects.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold tracking-widest uppercase border-b-2 border-black pb-1 mb-3">Projects</h2>
                    <div className="flex flex-col gap-5">
                        {projects.map((proj, i) => (
                            <div key={i} className="flex flex-col gap-1 text-sm">
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold">{proj.title}</h3>
                                    <span>{proj.startDate} {proj.endDate ? `– ${proj.endDate}` : ''}</span>
                                </div>
                                <p className="leading-relaxed mb-1">{proj.description}</p>
                                {((proj.githubLink && proj.githubLink.trim() !== '') || (proj.liveLink && proj.liveLink.trim() !== '')) && (
                                    <div className="flex flex-wrap gap-4 text-xs">
                                        {proj.githubLink && proj.githubLink.trim() !== '' && <a href={proj.githubLink.startsWith('http') ? proj.githubLink : `https://${proj.githubLink.trim()}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline break-all">{proj.githubLink.startsWith('http') ? proj.githubLink.trim() : `https://${proj.githubLink.trim()}`}</a>}
                                        {proj.liveLink && proj.liveLink.trim() !== '' && <a href={proj.liveLink.startsWith('http') ? proj.liveLink : `https://${proj.liveLink.trim()}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline break-all">{proj.liveLink.startsWith('http') ? proj.liveLink.trim() : `https://${proj.liveLink.trim()}`}</a>}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}
            {customSections && customSections.length > 0 && customSections.map((section, idx) => (
                <section key={idx} className="mb-6">
                    <h2 className="text-sm font-bold tracking-widest uppercase border-b-2 border-black pb-1 mb-3">{section.sectionName}</h2>
                    <div className="flex flex-col gap-5">
                        {section.entries.map((entry, i) => (
                            <div key={i} className="flex flex-col gap-1 text-sm">
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold">{entry.title}</h3>
                                    <span>{entry.date}</span>
                                </div>
                                {entry.subtitle && <p className="italic mb-1">{entry.subtitle}</p>}
                                {entry.description && <p className="leading-relaxed mb-1">{entry.description}</p>}
                            </div>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
};

export default Classic;
