import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Search, Bell, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user } = useAuth();

  const userName = user?.name || 'User';

  const userInitials = userName
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="header bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-indigo-600">
              <Menu className="h-5 w-5 text-white" />
            </div>

            <span className="text-xl font-bold text-indigo-600">
              StudyMind AI
            </span>
          </Link>

          {/* Search */}
          <div className="flex-1 mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />

              <input
                type="text"
                placeholder="Search notes, tasks, quizzes..."
                className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm pl-10 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">

            {/* Notification Bell */}
            <div className="relative">
              <Bell className="h-5 w-5 text-slate-600 hover:text-slate-800 dark:text-slate-300 dark:hover:text-slate-200" />

              <div className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full" />
            </div>

            {/* User Avatar Dropdown */}
            <div className="relative">
              <button
                type="button"
                className="flex items-center space-x-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full p-1"
              >

                {/* Avatar */}
                <div className="h-8 w-8 flex items-center justify-center rounded-full bg-indigo-600 text-white text-sm font-medium">
                  {userInitials || 'U'}
                </div>

                {/* User Name */}
                <span className="hidden md:inline text-sm font-medium text-slate-700 dark:text-slate-200">
                  {userName}
                </span>

                {/* Dropdown Arrow */}
                <svg
                  className="h-4 w-4 ml-1 text-slate-500"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>

              </button>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;