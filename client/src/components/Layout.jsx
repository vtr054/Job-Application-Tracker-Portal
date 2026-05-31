import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Universal header navigation */}
      <Navbar />

      {/* Main page content area */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* Simple footer for GitHub credentials */}
      <footer className="border-t border-slate-900 bg-[#060813]/60 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4">
          <p>© {new Date().getFullYear()} Job Tracker Portal. All rights reserved.</p>
          <p className="mt-1">
            Built as a Portfolio Proof-of-Work Project. View on{' '}
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="text-brand-400 hover:underline hover:text-brand-300 transition-colors"
            >
              GitHub
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
