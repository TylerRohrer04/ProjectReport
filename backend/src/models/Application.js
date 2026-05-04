import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  academicRecords: { type: String, required: true },
  personalInfo: { type: String, required: true },
  status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
  feedback: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Application', applicationSchema);
