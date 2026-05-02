import React from 'react';
import { useResume } from '../../context/ResumeContext';
import Input from '../Layout/Input';
import TextArea from '../Layout/TextArea';

const PersonalInfoForm = () => {
    const { resumeData, updatePersonalInfo } = useResume();
    const { personalInfo } = resumeData;

    const handleChange = (e) => {
        updatePersonalInfo({ [e.target.name]: e.target.value });
    };

    return (
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-gray-100/50 flex flex-col gap-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Input
                    label="Full Name"
                    name="fullName"
                    value={personalInfo.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                />
                <Input
                    label="Job Title"
                    name="title"
                    value={personalInfo.title}
                    onChange={handleChange}
                    placeholder="Software Engineer"
                />
                <Input
                    label="Email"
                    name="email"
                    type="email"
                    value={personalInfo.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                />
                <Input
                    label="Phone"
                    name="phone"
                    value={personalInfo.phone}
                    onChange={handleChange}
                    placeholder="+1 234 567 890"
                />
                <Input
                    label="Date of Birth"
                    name="dob"
                    type="date"
                    value={personalInfo.dob || ''}
                    onChange={handleChange}
                    placeholder="YYYY-MM-DD"
                />
                <Input
                    label="Nationality"
                    name="nationality"
                    value={personalInfo.nationality || ''}
                    onChange={handleChange}
                    placeholder="American, Indian, etc."
                />
                <Input
                    label="Location"
                    name="location"
                    value={personalInfo.location}
                    onChange={handleChange}
                    placeholder="New York, USA"
                />
                <Input
                    label="Personal Website"
                    name="portfolio"
                    value={personalInfo.portfolio || ''}
                    onChange={handleChange}
                    placeholder="https://mywebsite.com"
                />
                <Input
                    label="LinkedIn URL"
                    name="linkedin"
                    value={personalInfo.linkedin || ''}
                    onChange={handleChange}
                    placeholder="linkedin.com/in/username"
                />
                <Input
                    label="GitHub URL"
                    name="github"
                    value={personalInfo.github || ''}
                    onChange={handleChange}
                    placeholder="github.com/username"
                />
                <div className="md:col-span-2">
                    <TextArea
                        label="Profile Summary"
                        name="summary"
                        value={personalInfo.summary}
                        onChange={handleChange}
                        placeholder="Briefly describe your professional background and key strengths..."
                    />
                </div>
            </div>
        </div>
    );
};

export default PersonalInfoForm;
