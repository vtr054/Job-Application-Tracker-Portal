import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getJobsAPI, getJobStatsAPI, deleteJobAPI } from '../services/api';
import StatCard from '../components/StatCard';
import Analytics from '../components/Analytics';
import {
  Briefcase,
  Calendar,
  CheckCircle,
  XCircle,
  Plus,
  Search,
  MapPin,
  DollarSign,
  Clock,
  Edit2,
  Trash2,
  CalendarDays,
  ChevronDown
} from 'lucide-react';

const Dashboard = () => {
  const { user, loading: authLoading } = useContext(AuthContext);
  const navigate = useNavigate();

  // Component states
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState({ Applied: 0, Interview: 0, Offer: 0, Rejected: 0 });
  const [timelineData, setTimelineData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filtering states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [jobTypeFilter, setJobTypeFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  // Authorization check
  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  // Fetch data function
  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      const jobsData = await getJobsAPI();
      const statsResponse = await getJobStatsAPI();

      setJobs(jobsData);
      setStats(statsResponse.stats);
      setTimelineData(statsResponse.monthlyApplications);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch dashboard data. Please try reloading.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  // Delete handler
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application record?')) {
      try {
        await deleteJobAPI(id);
        // Refresh local data
        fetchData();
      } catch (err) {
        console.error(err);
        alert('Failed to delete the application record.');
      }
    }
  };

  // Client-side filtering, searching & sorting logic
  const filteredAndSortedJobs = jobs
    .filter((job) => {
      const matchesSearch =
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.position.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || job.status === statusFilter;
      const matchesJobType = jobTypeFilter === 'All' || job.jobType === jobTypeFilter;
      return matchesSearch && matchesStatus && matchesJobType;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.appliedAt) - new Date(a.appliedAt);
      } else if (sortBy === 'oldest') {
        return new Date(a.appliedAt) - new Date(b.appliedAt);
      } else if (sortBy === 'salary-high') {
        return b.salary - a.salary;
      } else if (sortBy === 'salary-low') {
        return a.salary - b.salary;
      }
      return 0;
    });

  // Date formatting helper
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Status Badge styling helper
  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'Applied':
        return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
      case 'Interview':
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'Offer':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'Rejected':
        return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border border-slate-500/20';
    }
  };

  if (authLoading || (loading && jobs.length === 0)) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-2xl border border-slate-800">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Dashboard
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Track and manage your target companies and job pipelines.
          </p>
        </div>
        <Link
          to="/add-job"
          className="flex items-center justify-center space-x-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold py-3 px-5 rounded-xl transition-colors duration-200 shadow-lg shadow-brand-500/10 w-fit"
        >
          <Plus size={18} />
          <span>Add Application</span>
        </Link>
      </div>

      {error && (
        <div className="p-4 bg-red-950/40 border border-red-900/50 rounded-xl text-red-200 text-sm flex items-center">
          {error}
        </div>
      )}

      {/* Stats Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Applications"
          count={jobs.length}
          icon={Briefcase}
          color="blue"
        />
        <StatCard
          title="Interview Stages"
          count={stats.Interview}
          icon={Calendar}
          color="amber"
        />
        <StatCard
          title="Offers Received"
          count={stats.Offer}
          icon={CheckCircle}
          color="emerald"
        />
        <StatCard
          title="Rejected / Closed"
          count={stats.Rejected}
          icon={XCircle}
          color="rose"
        />
      </div>

      {/* Analytics Visualization Section */}
      <Analytics stats={stats} timelineData={timelineData} />

      {/* Search and Filters Section */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search bar */}
          <div className="md:col-span-5 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <Search size={16} />
            </div>
            <input
              type="text"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all duration-200"
              placeholder="Search by company or position..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Status Filter */}
          <div className="md:col-span-2 relative">
            <select
              className="w-full px-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-300 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all duration-200 appearance-none cursor-pointer"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          </div>

          {/* Job Type Filter */}
          <div className="md:col-span-2 relative">
            <select
              className="w-full px-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-300 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all duration-200 appearance-none cursor-pointer"
              value={jobTypeFilter}
              onChange={(e) => setJobTypeFilter(e.target.value)}
            >
              <option value="All">All Job Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          </div>

          {/* Sorting */}
          <div className="md:col-span-3 relative">
            <select
              className="w-full px-4 py-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-300 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all duration-200 appearance-none cursor-pointer"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Sort by: Newest</option>
              <option value="oldest">Sort by: Oldest</option>
              <option value="salary-high">Sort by: Salary (High)</option>
              <option value="salary-low">Sort by: Salary (Low)</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Grid List of Job Applications */}
      {filteredAndSortedJobs.length === 0 ? (
        <div className="glass-panel rounded-2xl border border-slate-800 py-16 px-6 text-center shadow-xl">
          <div className="w-16 h-16 bg-slate-900/80 rounded-full flex items-center justify-center text-slate-500 mx-auto mb-4 border border-slate-800">
            <Briefcase size={28} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No job records found</h3>
          <p className="text-slate-400 max-w-sm mx-auto text-sm mb-6">
            We couldn't find any applications matching your filter parameters. Try expanding your search queries or add your first job.
          </p>
          <Link
            to="/add-job"
            className="inline-flex items-center space-x-2 bg-brand-500 hover:bg-brand-600 text-white font-medium py-2.5 px-5 rounded-xl transition-colors shadow-lg shadow-brand-500/10 cursor-pointer"
          >
            <Plus size={16} />
            <span>Add Application</span>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedJobs.map((job) => (
            <div
              key={job._id}
              className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col justify-between glass-panel-hover"
            >
              {/* Header Info */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h5 className="text-lg font-bold text-white tracking-tight line-clamp-1">{job.position}</h5>
                    <p className="text-slate-400 text-sm font-medium mt-0.5 line-clamp-1">{job.company}</p>
                  </div>
                  <span className={`px-2.5 py-1 text-xs font-semibold rounded-lg ${getStatusBadgeStyle(job.status)}`}>
                    {job.status}
                  </span>
                </div>

                {/* Details list */}
                <div className="space-y-2 pt-2 border-t border-slate-900 text-xs sm:text-sm text-slate-400">
                  <div className="flex items-center space-x-2">
                    <MapPin size={14} className="text-slate-500 shrink-0" />
                    <span className="line-clamp-1">{job.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DollarSign size={14} className="text-slate-500 shrink-0" />
                    <span>
                      {job.salary && job.salary > 0 
                        ? `$${job.salary.toLocaleString()}/yr` 
                        : 'Not specified'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock size={14} className="text-slate-500 shrink-0" />
                    <span>{job.jobType}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CalendarDays size={14} className="text-slate-500 shrink-0" />
                    <span>Applied: {formatDate(job.appliedAt)}</span>
                  </div>
                </div>

                {/* Conditional interview block */}
                {job.status === 'Interview' && job.interviewDate && (
                  <div className="mt-4 p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl flex items-center space-x-2.5 text-xs text-amber-300">
                    <Calendar size={14} className="text-amber-400 shrink-0" />
                    <span>Interview: <strong className="font-semibold text-white">{formatDate(job.interviewDate)}</strong></span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end space-x-3 mt-6 pt-4 border-t border-slate-900">
                <Link
                  to={`/edit-job/${job._id}`}
                  className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg border border-slate-800 cursor-pointer transition-colors"
                  title="Edit application details"
                >
                  <Edit2 size={14} />
                </Link>
                <button
                  onClick={() => handleDelete(job._id)}
                  className="p-2 bg-red-950/20 hover:bg-red-900/30 text-red-400 rounded-lg border border-red-900/30 cursor-pointer transition-colors"
                  title="Remove application record"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
