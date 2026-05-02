import React from 'react';

const AtlanticBlue = ({ data }) => {
    const { personalInfo, education, experience, skills, languages, projects, certifications, customSections } = data;

    return (
        <div className="flex flex-col md:flex-row min-h-[1123px] w-full bg-white shadow-lg font-sans text-gray-800">
            {/* Sidebar */}
            <div className="w-full md:w-1/3 bg-[#1e293b] text-white p-8 flex flex-col gap-8">
                <div className="flex flex-col items-center gap-4">
                    {personalInfo.image && (
                        <img src={personalInfo.image} alt={personalInfo.fullName} className="w-32 h-32 rounded-full border-4 border-blue-400 object-cover" />
                    )}
                    <h1 className="text-2xl font-bold text-center uppercase tracking-wider">{personalInfo.fullName}</h1>
                    <p className="text-blue-300 font-medium text-center italic">{personalInfo.title}</p>
                </div>

                <div className="flex flex-col gap-4 text-sm">
                    <h2 className="text-lg font-bold border-b border-blue-400 pb-1 mb-2 uppercase">Contact</h2>
                    <div className="flex flex-col gap-2">
                        <p className="flex items-center gap-2">📧 {personalInfo.email}</p>
                        <p className="flex items-center gap-2">📞 {personalInfo.phone}</p>
                        <p className="flex items-center gap-2">📍 {personalInfo.location}</p>
                        {personalInfo.dob && <p className="flex items-center gap-2">📅 {personalInfo.dob}</p>}
                        {personalInfo.nationality && <p className="flex items-center gap-2">🌍 {personalInfo.nationality}</p>}
                        {personalInfo.portfolio && <div className="flex items-start gap-2"><span>🌐</span> <a href={personalInfo.portfolio.startsWith('http') ? personalInfo.portfolio : `https://${personalInfo.portfolio}`} target="_blank" rel="noreferrer" className="hover:underline break-all">{personalInfo.portfolio.startsWith('http') ? personalInfo.portfolio : `https://${personalInfo.portfolio}`}</a></div>}
                        {personalInfo.linkedin && <div className="flex items-start gap-2"><span>🔗</span> <a href={personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`} target="_blank" rel="noreferrer" className="hover:underline break-all">{personalInfo.linkedin.startsWith('http') ? personalInfo.linkedin : `https://${personalInfo.linkedin}`}</a></div>}
                        {personalInfo.github && <div className="flex items-start gap-2"><span>💻</span> <a href={personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}`} target="_blank" rel="noreferrer" className="hover:underline break-all">{personalInfo.github.startsWith('http') ? personalInfo.github : `https://${personalInfo.github}`}</a></div>}
                    </div>
                </div>

                {skills.list && skills.list.length > 0 && (
                    <div className="flex flex-col gap-4">
                        <h2 className="text-lg font-bold border-b border-blue-400 pb-1 mb-2 uppercase">Skills</h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.list.map((skill, i) => (
                                <span key={i} className="bg-blue-900 px-2 py-1 rounded text-xs">{skill.name}</span>
                            ))}
                        </div>
                    </div>
                )}

                {languages && languages.length > 0 && (
                    <div className="flex flex-col gap-4 text-sm">
                        <h2 className="text-lg font-bold border-b border-blue-400 pb-1 mb-2 uppercase">Languages</h2>
                        <div className="flex flex-col gap-2">
                            {languages.map((lang, i) => (
                                <div key={i} className="flex justify-between">
                                    <span>{lang.name}</span>
                                    <span className="text-blue-300">{lang.proficiency}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Main Content */}
            <div className="w-full md:w-2/3 p-10 flex flex-col gap-8 bg-gray-50">
                {personalInfo.summary && personalInfo.summary.trim() !== '' && (
                    <section>
                        <h2 className="text-xl font-bold text-[#1e293b] flex items-center gap-2 uppercase tracking-wide border-b-2 border-blue-600 pb-1 mb-4">
                            Profile Summary
                        </h2>
                        <p className="text-sm leading-relaxed text-justify">{personalInfo.summary}</p>
                    </section>
                )}

                {experience && experience.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-[#1e293b] flex items-center gap-2 uppercase tracking-wide border-b-2 border-blue-600 pb-1 mb-4">
                            Professional Experience
                        </h2>
                        <div className="flex flex-col gap-6">
                            {experience.map((exp, i) => (
                                <div key={i} className="flex flex-col gap-1">
                                    <div className="flex justify-between items-baseline">
                                        <h3 className="font-bold text-lg">{exp.jobTitle}</h3>
                                        <span className="text-gray-500 text-sm italic">{exp.startDate} - {exp.endDate}</span>
                                    </div>
                                    <div className="flex justify-between text-blue-700 font-semibold mb-2">
                                        <span>{exp.company}</span>
                                        <span className="text-gray-500 text-sm font-normal">{exp.location}</span>
                                    </div>
                                    <ul className="list-disc pl-5 text-sm flex flex-col gap-1">
                                        {exp.responsibilities.map((resp, j) => (
                                            <li key={j}>{resp}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {education && education.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-[#1e293b] flex items-center gap-2 uppercase tracking-wide border-b-2 border-blue-600 pb-1 mb-4">
                            Education
                        </h2>
                        <div className="flex flex-col gap-4">
                            {education.map((edu, i) => (
                                <div key={i} className="flex flex-col gap-1">
                                    <div className="flex justify-between items-baseline">
                                        <h3 className="font-bold text-lg">{edu.degree} in {edu.field}</h3>
                                        <span className="text-gray-500 text-sm italic">{edu.startDate} - {edu.endDate}</span>
                                    </div>
                                    <p className="text-blue-700 font-semibold">{edu.institution}</p>
                                    {edu.grade && <p className="text-sm">CGPA/Grade: {edu.grade}</p>}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {projects && projects.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold text-[#1e293b] flex items-center gap-2 uppercase tracking-wide border-b-2 border-blue-600 pb-1 mb-4">
                            Projects
                        </h2>
                        <div className="flex flex-col gap-4">
                            {projects.map((proj, i) => (
                                <div key={i} className="flex flex-col gap-1">
                                    <div className="flex justify-between items-baseline">
                                        <h3 className="font-bold text-lg">{proj.title}</h3>
                                        {(proj.startDate || proj.endDate) && (
                                            <span className="text-gray-500 text-sm italic">{proj.startDate} {proj.endDate ? `- ${proj.endDate}` : ''}</span>
                                        )}
                                    </div>
                                    <p className="text-sm leading-relaxed text-gray-700">{proj.description}</p>
                                    {((proj.githubLink && proj.githubLink.trim() !== '') || (proj.liveLink && proj.liveLink.trim() !== '')) && (
                                        <div className="flex flex-wrap gap-4 mt-1 text-xs font-bold text-blue-700">
                                            {proj.githubLink && proj.githubLink.trim() !== '' && <a href={proj.githubLink.startsWith('http') ? proj.githubLink : `https://${proj.githubLink.trim()}`} target="_blank" rel="noreferrer" className="hover:underline break-all">{proj.githubLink.startsWith('http') ? proj.githubLink.trim() : `https://${proj.githubLink.trim()}`}</a>}
                                            {proj.liveLink && proj.liveLink.trim() !== '' && <a href={proj.liveLink.startsWith('http') ? proj.liveLink : `https://${proj.liveLink.trim()}`} target="_blank" rel="noreferrer" className="hover:underline break-all">{proj.liveLink.startsWith('http') ? proj.liveLink.trim() : `https://${proj.liveLink.trim()}`}</a>}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}
                {customSections && customSections.length > 0 && customSections.map((section, idx) => (
                    <section key={idx}>
                        <h2 className="text-xl font-bold text-[#1e293b] flex items-center gap-2 uppercase tracking-wide border-b-2 border-blue-600 pb-1 mb-4">
                            {section.sectionName}
                        </h2>
                        <div className="flex flex-col gap-6">
                            {section.entries.map((entry, i) => (
                                <div key={i} className="flex flex-col gap-1">
                                    <div className="flex justify-between items-baseline">
                                        <h3 className="font-bold text-lg">{entry.title}</h3>
                                        <span className="text-gray-500 text-sm italic">{entry.date}</span>
                                    </div>
                                    {entry.subtitle && <p className="text-blue-700 font-semibold">{entry.subtitle}</p>}
                                    {entry.description && <p className="text-sm leading-relaxed text-gray-700">{entry.description}</p>}
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
};

export default AtlanticBlue;
