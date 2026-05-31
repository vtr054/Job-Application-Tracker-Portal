import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Briefcase, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-slate-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo/Brand */}
        <Link to="/" className="flex items-center space-x-2 text-xl font-bold text-white tracking-wide hover:opacity-90 transition-opacity">
          <div className="bg-brand-500 p-2 rounded-lg text-white">
            <Briefcase size={20} />
          </div>
          <span>
            Job<span className="text-brand-400">Tracker</span>
          </span>
        </Link>

        {/* User Actions */}
        <div className="flex items-center space-x-6">
          {user ? (
            <>
              {/* Logged in User Profile Info */}
              <div className="flex items-center space-x-2 text-slate-300">
                <div className="bg-slate-800 p-1.5 rounded-full text-slate-400 border border-slate-700">
                  <UserIcon size={16} />
                </div>
                <span className="hidden sm:inline text-sm font-medium">
                  Hi, <span className="text-white font-semibold">{user.name}</span>
                </span>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1.5 px-3 py-1.5 text-sm bg-red-950/40 hover:bg-red-900/60 text-red-300 rounded-lg border border-red-900/50 cursor-pointer transition-colors duration-200"
              >
                <LogOut size={14} />
                <span className="hidden xs:inline">Logout</span>
              </button>
            </>
          ) : (
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="text-sm font-medium bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg transition-colors shadow-lg shadow-brand-500/20"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
