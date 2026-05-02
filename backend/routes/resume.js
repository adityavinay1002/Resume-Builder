const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Resume = require('../models/Resume');
const User = require('../models/User');

// Get all resumes for a user
router.get('/', auth, async (req, res) => {
    try {
        const resumes = await Resume.find({ userId: req.user.id });
        res.json(resumes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get single resume
router.get('/:id', auth, async (req, res) => {
    try {
        const resume = await Resume.findOne({ _id: req.id, userId: req.user.id });
        if (!resume) return res.status(404).json({ message: 'Resume not found' });
        res.json(resume);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create resume
router.post('/', auth, async (req, res) => {
    try {
        const newResume = new Resume({
            ...req.body,
            userId: req.user.id
        });
        const resume = await newResume.save();

        // Add to user's resumes list
        await User.findByIdAndUpdate(req.user.id, { $push: { resumes: resume._id } });

        res.status(201).json(resume);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update resume
router.put('/:id', auth, async (req, res) => {
    try {
        const resume = await Resume.findOneAndUpdate(
            { _id: req.params.id, userId: req.user.id },
            req.body,
            { new: true }
        );
        if (!resume) return res.status(404).json({ message: 'Resume not found' });
        res.json(resume);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Delete resume
router.delete('/:id', auth, async (req, res) => {
    try {
        const resume = await Resume.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
        if (!resume) return res.status(404).json({ message: 'Resume not found' });

        // Remove from user's resumes list
        await User.findByIdAndUpdate(req.user.id, { $pull: { resumes: resume._id } });

        res.json({ message: 'Resume deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Duplicate resume
router.post('/:id/duplicate', auth, async (req, res) => {
    try {
        const original = await Resume.findOne({ _id: req.params.id, userId: req.user.id });
        if (!original) return res.status(404).json({ message: 'Resume not found' });

        const duplicateData = original.toObject();
        delete duplicateData._id;
        delete duplicateData.createdAt;
        delete duplicateData.updatedAt;
        duplicateData.title = `${duplicateData.title} (Copy)`;

        const newResume = new Resume(duplicateData);
        const resume = await newResume.save();

        await User.findByIdAndUpdate(req.user.id, { $push: { resumes: resume._id } });

        res.status(201).json(resume);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
