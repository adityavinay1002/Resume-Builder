import React from 'react';
import AtlanticBlue from './AtlanticBlue';
import Classic from './Classic';
import Corporate from './Corporate';
import ModernCard from './ModernCard';
import TwoColumnLight from './TwoColumnLight';
import CleanGrey from './CleanGrey';

const TemplateRenderer = ({ data }) => {
    // Filter out completely empty entries so they don't render on the templates
    const filteredData = {
        ...data,
        experience: data.experience?.filter(exp => exp.jobTitle || exp.company || exp.startDate || exp.endDate || (exp.responsibilities && exp.responsibilities.some(r => r.trim() !== ''))) || [],
        education: data.education?.filter(edu => edu.degree || edu.institution || edu.field || edu.startDate || edu.endDate) || [],
        projects: data.projects?.filter(proj => proj.title || proj.description || proj.githubLink || proj.liveLink || proj.startDate || proj.endDate) || [],
        customSections: data.customSections?.filter(sec => sec.sectionName && sec.entries && sec.entries.some(entry => entry.title || entry.subtitle || entry.description || entry.date)) || []
    };

    switch (data.template) {
        case 'atlantic-blue':
            return <AtlanticBlue data={filteredData} />;
        case 'classic':
            return <Classic data={filteredData} />;
        case 'corporate':
            return <Corporate data={filteredData} />;
        case 'modern-card':
            return <ModernCard data={filteredData} />;
        case 'two-column-light':
            return <TwoColumnLight data={filteredData} />;
        case 'clean-grey':
            return <CleanGrey data={filteredData} />;
        default:
            return <AtlanticBlue data={filteredData} />;
    }
};

export default TemplateRenderer;
