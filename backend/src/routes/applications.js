import express from 'express';
import Application from '../models/Application.js';
import User from '../models/User.js';

const router = express.Router();

// Submit application (student)
router.post('/', async (req, res) => {
  try {
    const { studentId, academicRecords, personalInfo } = req.body;
    const user = await User.findById(studentId);
    if (!user || user.role !== 'student') return res.status(403).json({ message: 'Unauthorized' });
    const app = new Application({ student: studentId, academicRecords, personalInfo });
    await app.save();
    res.status(201).json(app);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


// Get all applications (staff/admin)
router.get('/', async (req, res) => {
  try {
    const apps = await Application.find().populate('student', 'name email');
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update application status/feedback (staff)
router.patch('/:id', async (req, res) => {
  try {
    const { status, feedback } = req.body;
    const update = {};
    if (status) update.status = status;
    if (feedback) update.feedback = feedback;
    const app = await Application.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json(app);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: get application stats
router.get('/admin/stats', async (req, res) => {
  try {
    const total = await Application.countDocuments();
    const pending = await Application.countDocuments({ status: 'pending' });
    const accepted = await Application.countDocuments({ status: 'approved' });
    const rejected = await Application.countDocuments({ status: 'rejected' });
    res.json({ total, pending, accepted, rejected });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
