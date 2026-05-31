const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Please add a company name'],
      trim: true,
      maxlength: [50, 'Company name cannot be more than 50 characters'],
    },
    position: {
      type: String,
      required: [true, 'Please add a position/job title'],
      trim: true,
      maxlength: [100, 'Position cannot be more than 100 characters'],
    },
    status: {
      type: String,
      enum: ['Applied', 'Interview', 'Offer', 'Rejected'],
      default: 'Applied',
    },
    salary: {
      type: Number,
      default: 0,
    },
    jobType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Internship', 'Contract'],
      default: 'Full-time',
    },
    location: {
      type: String,
      default: 'Remote',
      trim: true,
    },
    appliedAt: {
      type: Date,
      default: Date.now,
    },
    interviewDate: {
      type: Date,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Job', jobSchema);
