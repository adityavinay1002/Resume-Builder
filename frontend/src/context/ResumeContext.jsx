import { createContext, useContext, useState, useEffect } from 'react';

const ResumeContext = createContext();

export const useResume = () => useContext(ResumeContext);

export const ResumeProvider = ({ children }) => {
    const [resumeData, setResumeData] = useState({
        title: 'Untitled Resume',
        template: 'atlantic-blue',
        personalInfo: {
            fullName: '',
            title: '',
            email: '',
            phone: '',
            location: '',
            dob: '',
            nationality: '',
            portfolio: '',
            linkedin: '',
            github: '',
            summary: '',
        },
        education: [],
        experience: [],
        skills: {
            mode: 'bullet',
            list: [],
            categories: []
        },
        languages: [],
        projects: [],
        certifications: [],
        customSections: []
    });

    const updatePersonalInfo = (info) => {
        setResumeData(prev => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, ...info }
        }));
    };

    const addEducation = (edu) => {
        setResumeData(prev => ({
            ...prev,
            education: [...prev.education, edu]
        }));
    };

    const addExperience = (exp) => {
        setResumeData(prev => ({
            ...prev,
            experience: [...prev.experience, exp]
        }));
    };

    const addProject = (proj) => {
        setResumeData(prev => ({
            ...prev,
            projects: [...prev.projects, proj]
        }));
    };

    const updateResumeData = (newData) => {
        setResumeData(newData);
    };

    return (
        <ResumeContext.Provider value={{
            resumeData,
            setResumeData,
            updatePersonalInfo,
            addEducation,
            addExperience,
            addProject,
            updateResumeData
        }}>
            {children}
        </ResumeContext.Provider>
    );
};
