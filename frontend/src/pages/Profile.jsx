import React, { useState } from 'react';
import { authService } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { User, Mail, Edit3, Save, Shield, Calendar, } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    college: user?.college || '',
    course: user?.course || '',
    semester: user?.semester || '',
    targetWeeklyHours: user?.targetWeeklyHours || 15,
    avatar: user?.avatar || '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: parseInt(value) || formData[name] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      showToast('Please provide your name and email.', 'error');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.updateProfile(formData);
      setEditing(false);
      showToast('Profile updated successfully!', 'success');
    } catch (error) {
      console.error('Profile update error:', error);
      showToast('Failed to update profile. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditing(false);
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      college: user?.college || '',
      course: user?.course || '',
      semester: user?.semester || '',
      targetWeeklyHours: user?.targetWeeklyHours || 15,
      avatar: user?.avatar || '',
    });
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <User className="h-8 w-8 text-brand-500" />
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              My Profile
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Manage your account settings & activity
            </p>
          </div>
        </div>

        <button
          onClick={() => setEditing(!editing)}
          className={`px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium ${
            editing
              ? 'bg-brand-50/90 dark:bg-brand-950/90'
              : 'hover:bg-brand-50/90 dark:hover:bg-brand-950/90'
          } transition-colors`}
        >
          {editing ? <Save className="h-4 w-4 mr-2" /> : <Edit3 className="h-4 w-4" />}
          <span>{editing ? 'Save' : 'Edit Profile'}</span>
        </button>
      </div>

      {/* Profile Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-brand-500" />
            <p className="text-slate-500 dark:text-slate-400">Loading profile...</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Profile Header */}
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="relative">
                <img
                  src={formData.avatar}
                  alt={`${formData.name}'s avatar`}
                  className="w-20 h-20 rounded-full border-4 border-brand-500 object-cover"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';
                  }}
                />
                {/* Initials fallback */}
                {!formData.avatar && (
                  <div className="absolute inset-0 flex items-center justify-center bg-brand-500/20 rounded-full">
                    <span className="text-white font-bold text-2xl">
                      {formData.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .toUpperCase()
                        .substring(0, 2)}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {formData.name}
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {formData.email}
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700">
                    {formData.college}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700">
                    {formData.course}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700">
                    {formData.semester}
                  </span>
                </div>
              </div>
            </div>

            {/* Profile Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Weekly Study Goal */}
              <div className="glass-card p-5">
                <div className="flex items-start gap-3 mb-3">
                  <Calendar className="h-5 w-5 text-brand-500" />
                  <div>
                    <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">
                      Weekly Study Goal
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Target hours per week
                    </p>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-brand-500">
                    {formData.targetWeeklyHours}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    hours
                  </p>
                </div>
              </div>

              {/* Account Info */}
              <div className="glass-card p-5">
                <div className="flex items-start gap-3 mb-3">
                  <Mail className="h-5 w-5 text-brand-500" />
                  <div>
                    <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">
                      Account Information
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Registered & verified
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Member since:
                    </span>
                    <span className="text-sm font-medium">
                      Jan 2024
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Last login:
                    </span>
                    <span className="text-sm font-medium">
                      Today
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Timezone:
                    </span>
                    <span className="text-sm font-medium">
                      IST (UTC+5:30)
                    </span>
                  </div>
                </div>
              </div>

              {/* Security */}
              <div className="glass-card p-5">
                <div className="flex items-start gap-3 mb-3">
                  <Shield className="h-5 w-5 text-brand-500" />
                  <div>
                    <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">
                      Account Security
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Protected with JWT authentication
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Password:
                    </span>
                    <span className="text-sm font-medium">
                      ••••••••
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      2FA:
                    </span>
                    <span className="text-sm font-medium">
                      Disabled
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                      Last password change:
                    </span>
                    <span className="text-sm font-medium">
                      Never
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Edit Form */}
            {editing && (
              <div className="glass-card p-6">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-4">
                  Edit Profile
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="college" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                      College / Institution
                    </label>
                    <input
                      id="college"
                      type="text"
                      name="college"
                      value={formData.college}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="course" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                        Course / Program
                      </label>
                      <input
                        id="course"
                        type="text"
                        name="course"
                        value={formData.course}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label htmlFor="semester" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                        Current Semester
                      </label>
                      <input
                        id="semester"
                        type="text"
                        name="semester"
                        value={formData.semester}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="targetWeeklyHours" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                      Weekly Study Goal (hours)
                    </label>
                    <input
                      id="targetWeeklyHours"
                      type="number"
                      min="1"
                      max="40"
                      name="targetWeeklyHours"
                      value={formData.targetWeeklyHours}
                      onChange={handleNumberChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="avatar" className="block mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                      Profile Picture URL (optional)
                    </label>
                    <input
                      id="avatar"
                      type="text"
                      name="avatar"
                      value={formData.avatar}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                      placeholder="https://example.com/your-avatar.jpg"
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className={`px-5 py-2.5 rounded-xl bg-brand-500 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 ${
                        loading ? 'w-20' : ''
                      }`}
                    >
                      {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Save Changes
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-200 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;