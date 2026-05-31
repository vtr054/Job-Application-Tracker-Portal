const mongoose = require('mongoose');
const Job = require('../models/Job');

// @desc    Get all jobs for authenticated user
// @route   GET /api/jobs
// @access  Private
const getJobs = async (req, res, next) => {
  try {
    const jobs = await Job.find({ createdBy: req.user.id }).sort({ appliedAt: -1 });
    res.json(jobs);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a job application
// @route   POST /api/jobs
// @access  Private
const createJob = async (req, res, next) => {
  try {
    const { company, position, status, salary, jobType, location, appliedAt, interviewDate } = req.body;

    if (!company || !position) {
      res.status(400);
      throw new Error('Please add company and position fields');
    }

    const job = await Job.create({
      company,
      position,
      status: status || 'Applied',
      salary: salary || 0,
      jobType: jobType || 'Full-time',
      location: location || 'Remote',
      appliedAt: appliedAt || Date.now(),
      interviewDate: interviewDate || null,
      createdBy: req.user.id,
    });

    res.status(201).json(job);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a job application
// @route   PUT /api/jobs/:id
// @access  Private
const updateJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      res.status(404);
      throw new Error('Job application not found');
    }

    // Check user ownership
    if (job.createdBy.toString() !== req.user.id) {
      res.status(401);
      throw new Error('Not authorized to update this job application');
    }

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    );

    res.json(updatedJob);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a job application
// @route   DELETE /api/jobs/:id
// @access  Private
const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      res.status(404);
      throw new Error('Job application not found');
    }

    // Check user ownership
    if (job.createdBy.toString() !== req.user.id) {
      res.status(401);
      throw new Error('Not authorized to delete this job application');
    }

    await job.deleteOne();

    res.json({ id: req.params.id, message: 'Job application removed successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get job stats for dashboard analytics
// @route   GET /api/jobs/stats
// @access  Private
const getJobStats = async (req, res, next) => {
  try {
    const defaultStats = {
      Applied: 0,
      Interview: 0,
      Offer: 0,
      Rejected: 0,
    };

    // Use MongoDB aggregation framework to group by status
    const statsArray = await Job.aggregate([
      { $match: { createdBy: new mongoose.Types.ObjectId(req.user.id) } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Format stats array into a key-value object
    const stats = statsArray.reduce((acc, curr) => {
      const { _id: title, count } = curr;
      acc[title] = count;
      return acc;
    }, { ...defaultStats });

    // Also get monthly application counts for timeline chart
    let monthlyApplications = await Job.aggregate([
      { $match: { createdBy: new mongoose.Types.ObjectId(req.user.id) } },
      {
        $group: {
          _id: {
            year: { $year: '$appliedAt' },
            month: { $month: '$appliedAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 6 },
    ]);

    // Map month numbers to name abbreviations (e.g. 1 -> "Jan")
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    monthlyApplications = monthlyApplications
      .map((item) => {
        const {
          _id: { year, month },
          count,
        } = item;
        const name = `${months[month - 1]} ${year}`;
        return { name, count };
      })
      .reverse(); // Chronological order

    res.json({ stats, monthlyApplications });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getJobs,
  createJob,
  updateJob,
  deleteJob,
  getJobStats,
};
