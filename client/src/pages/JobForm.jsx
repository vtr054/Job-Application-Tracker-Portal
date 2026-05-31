import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getJobsAPI, createJobAPI, updateJobAPI } from '../services/api';
import { Briefcase, ArrowLeft, Save, Building, User, MapPin, DollarSign, Calendar, Info } from 'lucide-react';

const JobForm = () => {
  const { id } = useParams(); // Holds job ID if in Edit Mode
  const isEditMode = !!id;
  const navigate = useNavigate();
  const { user, loading: authLoading } = useContext(AuthContext);

  // Form State
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    status: 'Applied',
    salary: 0,
    jobType: 'Full-time',
    location: 'Remote',
    appliedAt: new Date().toISOString().split('T')[0], // Default YYYY-MM-DD
    interviewDate: '',
  });

  const [loading, setLoading] = useState(false);
  const [fetchingJob, setFetchingJob] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Protect route
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  // Load job details in Edit Mode
  useEffect(() => {
    if (isEditMode && user) {
      const fetchJobDetails = async () => {
        try {
          setFetchingJob(true);
          setErrorMessage('');
          const allJobs = await getJobsAPI();
          const targetJob = allJobs.find((j) => j._id === id);

          if (targetJob) {
            setFormData({
              company: targetJob.company || '',
              position: targetJob.position || '',
              status: targetJob.status || 'Applied',
              salary: targetJob.salary || 0,
              jobType: targetJob.jobType || 'Full-time',
              location: targetJob.location || 'Remote',
              appliedAt: targetJob.appliedAt ? targetJob.appliedAt.split('T')[0] : '',
              interviewDate: targetJob.interviewDate ? targetJob.interviewDate.split('T')[0] : '',
            });
          } else {
            setErrorMessage('Job application record not found');
          }
        } catch (err) {
          console.error(err);
          setErrorMessage('Failed to load application data.');
        } finally {
          setFetchingJob(false);
        }
      };

      fetchJobDetails();
    }
  }, [id, isEditMode, user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'salary' ? (value === '' ? 0 : Number(value)) : value,
    }));
    setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.company || !formData.position) {
      return setErrorMessage('Company and Position are required fields.');
    }

    // Clean up empty interview date before sending
    const submitPayload = { ...formData };
    if (submitPayload.status !== 'Interview' || !submitPayload.interviewDate) {
      delete submitPayload.interviewDate;
    }

    try {
      setLoading(true);
      if (isEditMode) {
        await updateJobAPI(id, submitPayload);
      } else {
        await createJobAPI(submitPayload);
      }
      navigate('/');
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || 'Something went wrong saving the application.';
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || fetchingJob) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4">
      {/* Return to Dashboard */}
      <Link to="/" className="inline-flex items-center space-x-2 text-sm text-slate-400 hover:text-white transition-colors mb-6">
        <ArrowLeft size={16} />
        <span>Back to Dashboard</span>
      </Link>

      <div className="glass-panel p-8 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="mb-8 relative flex items-center space-x-3">
          <div className="p-3 bg-brand-500/10 text-brand-400 rounded-xl border border-brand-500/20">
            <Briefcase size={22} />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              {isEditMode ? 'Update Application' : 'Track New Application'}
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              {isEditMode ? 'Modify specific stage settings' : 'Record job details for your pipeline'}
            </p>
          </div>
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 bg-red-950/40 border border-red-900/50 rounded-xl text-red-200 text-sm flex items-start space-x-2">
            <Info size={16} className="text-red-400 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Position Title */}
            <div>
              <label htmlFor="position" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Job Title / Position *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <User size={16} />
                </div>
                <input
                  id="position"
                  name="position"
                  type="text"
                  required
                  placeholder="e.g. Software Engineer"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                  value={formData.position}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Company Name */}
            <div>
              <label htmlFor="company" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Company Name *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Building size={16} />
                </div>
                <input
                  id="company"
                  name="company"
                  type="text"
                  required
                  placeholder="e.g. Google"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Job Location */}
            <div>
              <label htmlFor="location" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Job Location
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <MapPin size={16} />
                </div>
                <input
                  id="location"
                  name="location"
                  type="text"
                  placeholder="e.g. Mountain View, CA or Remote"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Salary */}
            <div>
              <label htmlFor="salary" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Salary ($ / Year)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <DollarSign size={16} />
                </div>
                <input
                  id="salary"
                  name="salary"
                  type="number"
                  placeholder="e.g. 95000"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  value={formData.salary || ''}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Status Option */}
            <div>
              <label htmlFor="status" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Application Status
              </label>
              <select
                id="status"
                name="status"
                className="w-full px-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all cursor-pointer"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            {/* Job Type Option */}
            <div>
              <label htmlFor="jobType" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Job Type
              </label>
              <select
                id="jobType"
                name="jobType"
                className="w-full px-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all cursor-pointer"
                value={formData.jobType}
                onChange={handleChange}
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            {/* Application Date */}
            <div>
              <label htmlFor="appliedAt" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Applied Date
              </label>
              <input
                id="appliedAt"
                name="appliedAt"
                type="date"
                className="w-full px-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all cursor-pointer"
                value={formData.appliedAt}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Conditional Interview Date Input */}
          {formData.status === 'Interview' && (
            <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl space-y-3 animate-pulse-slow">
              <label htmlFor="interviewDate" className="block text-xs font-semibold text-amber-400 uppercase tracking-wider">
                Interview Scheduled Date
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-amber-500">
                  <Calendar size={16} />
                </div>
                <input
                  id="interviewDate"
                  name="interviewDate"
                  type="date"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-amber-500/10 rounded-xl text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all cursor-pointer"
                  value={formData.interviewDate}
                  onChange={handleChange}
                />
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center justify-end space-x-4 pt-4 border-t border-slate-900">
            <Link
              to="/"
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl border border-slate-800 font-medium transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center space-x-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold py-2.5 px-6 rounded-xl transition-colors shadow-lg shadow-brand-500/10 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  <Save size={16} />
                  <span>{isEditMode ? 'Update Application' : 'Save Application'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobForm;
