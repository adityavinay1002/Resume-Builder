const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, default: 'Untitled Resume' },
    template: { type: String, default: 'atlantic-blue' },
    personalInfo: {
        fullName: String,
        title: String,
        email: String,
        phone: String,
        location: String,
        dob: String,
        nationality: String,
        portfolio: String,
        linkedin: String,
        github: String,
        summary: String,
        image: String,
    },
    education: [{
        institution: String,
        degree: String,
        field: String,
        startDate: String,
        endDate: String,
        description: String,
        grade: String,
    }],
    experience: [{
        jobTitle: String,
        company: String,
        location: String,
        startDate: String,
        endDate: String,
        responsibilities: [String],
        technologies: [String],
    }],
    skills: {
        mode: { type: String, enum: ['bullet', 'categorized'], default: 'bullet' },
        list: [{ name: String, proficiency: String }],
        categories: [{
            categoryName: String,
            items: [{ name: String, proficiency: String }]
        }]
    },
    languages: [{ name: String, proficiency: String }],
    projects: [{
        title: String,
        description: String,
        technologies: [String],
        githubLink: String,
        liveLink: String,
        startDate: String,
        endDate: String,
        image: String,
    }],
    certifications: [{
        name: String,
        organization: String,
        date: String,
        link: String,
    }],
    customSections: [{
        sectionName: String,
        entries: [{
            title: String,
            subtitle: String,
            description: String,
            date: String,
        }]
    }]
}, { timestamps: true });

module.exports = mongoose.model('Resume', resumeSchema);
