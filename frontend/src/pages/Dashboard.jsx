import React, { useState, useEffect } from 'react';
import { BookOpen, BrainCircuit, Trophy, Clock, CheckSquare, Target, TrendingUp, TrendingDown, Loader2, ArrowRight, RefreshCw } from 'lucide-react';
import { analyticsService } from '../services/analyticsService';
import { recommendationService } from '../services/recommendationService';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const dashboardStats = await analyticsService.getDashboardStats();
setStats(dashboardStats.data);
        const recs = await recommendationService.getRecommendations();
        setRecommendations(recs);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Loading skeleton */}
          <div className="space-y-6">
            <div className="h-8 bg-gray-300 rounded w-96"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="bg-white rounded-lg p-4 h-32">
                  <div className="h-8 bg-gray-300 rounded mb-2"></div>
                  <div className="h-6 bg-gray-300 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-50 text-red-600 p-4 rounded-lg">
            <p>{error}</p>
            <button onClick={() => window.location.reload()} className="mt-2 text-blue-500 underline">
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Banner */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 10c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0-10c2.21 0 4 1.343 4 3h2c0-2.757-2.243-5-5-5z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Welcome back, {user?.name || 'Studymind'}! 👋
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <p className="text-gray-600 mt-2">
                Keep pushing forward! Every study session brings you closer to your goals.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4">
            <a href="/notes" className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
              <BookOpen className="mr-2 h-4 w-4" />
              Create Note
            </a>
            <a href="/quiz" className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <BrainCircuit className="mr-2 h-4 w-4" />
              Start Quiz
            </a>
            <a href="/planner" className="flex items-center px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
              <CheckSquare className="mr-2 h-4 w-4" />
              Add Task
            </a>
          </div>
        </div>
        {/* Study Streak Card */}
<div className="bg-white rounded-lg shadow-md p-5 mb-6">
  <div className="flex items-center gap-3">
    <span className="text-3xl">🔥</span>
    <div>
      <h3 className="text-sm font-medium text-gray-500">
        Current Study Streak
      </h3>
      <p className="text-2xl font-bold text-orange-600">
        {stats?.currentStreak || 0} Days
      </p>
      <p className="text-sm text-gray-500">
        Longest Streak: {stats?.longestStreak || 0} Days
      </p>
    </div>
  </div>
</div>

        {/* Stat Cards Grid */}
        {/* Study Streak */}
<div className="bg-white rounded-lg shadow-md p-5 mb-6">
  <h3 className="text-sm font-medium text-gray-500">
    🔥 Current Study Streak
  </h3>

  <p className="text-2xl font-bold text-orange-600">
    {stats?.currentStreak || 0} Days
  </p>

  <p className="text-sm text-gray-500">
    Longest Streak: {stats?.longestStreak || 0} Days
  </p>
</div>
          {/* Quizzes Completed */}
          <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4 transition-transform hover:-translate-y-1">
            <div className="bg-purple-100 p-3 rounded-lg">
              <BrainCircuit className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Quizzes Completed</h3>
              <p className="text-xl font-bold text-gray-900">{stats?.totalQuizzes || 0}</p>
              <TrendingUp className="ml-2 h-4 w-4 text-green-500" />
            </div>
          </div>

          {/* Average Score */}
          <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4 transition-transform hover:-translate-y-1">
            <div className="bg-amber-100 p-3 rounded-lg">
              <Trophy className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Average Score</h3>
              <p className="text-xl font-bold text-gray-900">
  {(stats?.averageScore ?? 0).toFixed(1)}%
</p>

{(stats?.averageScore ?? 0) >= 70 ? (
  <TrendingUp className="ml-2 h-4 w-4 text-green-500" />
) : (
  <TrendingDown className="ml-2 h-4 w-4 text-red-500" />
)}
            </div>
          </div>

          {/* Study Hours */}
          <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4 transition-transform hover:-translate-y-1">
            <div className="bg-teal-100 p-3 rounded-lg">
              <Clock className="h-5 w-5 text-teal-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Study Hours</h3>
              <p className="text-xl font-bold text-gray-900">{stats?.totalStudyHours || 0}h</p>
              <TrendingUp className="ml-2 h-4 w-4 text-green-500" />
            </div>
          </div>

          {/* Tasks Completed */}
          <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4 transition-transform hover:-translate-y-1">
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckSquare className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Tasks Completed</h3>
              <p className="text-xl font-bold text-gray-900">{stats?.completedTasks || 0}</p>
              <TrendingUp className="ml-2 h-4 w-4 text-green-500" />
            </div>
          </div>

          {/* Task Completion Rate */}
          <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4 transition-transform hover:-translate-y-1">
            <div className="bg-rose-100 p-3 rounded-lg">
              <Target className="h-5 w-5 text-rose-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Task Completion Rate</h3>
              <p className="text-xl font-bold text-gray-900">{(stats?.taskCompletionRate ?? 0).toFixed(1)}%</p>
              {stats?.taskCompletionRate && stats?.taskCompletionRate >= 70 ? (
                <TrendingUp className="ml-2 h-4 w-4 text-green-500" />
              ) : (
                <TrendingDown className="ml-2 h-4 w-4 text-red-500" />
              )}
            </div>
          </div>
        </div>

        {/* AI Recommendations Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">AI Recommendations</h2>
          {recommendations.length > 0 ? (
            <div className="space-y-3">
              {recommendations.slice(0, 3).map((rec, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md p-4 flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.5 6H21m0 0L15.5 18m0 0l3-3m-3 3H9" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{rec.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{rec.description}</p>
                    <div className="mt-2 flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs rounded-full
                        ${rec.priority === 'high' ? 'bg-red-100 text-red-800' :
                          rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'}`}>
                        {rec.priority}
                      </span>
                      <button
                        onClick={() => {
                          // Handle dismiss (could call recommendationService.dismissRecommendation(rec.id))
                          console.log('Dismiss recommendation:', rec.id);
                        }}
                        className="ml-auto text-gray-400 hover:text-gray-500"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No recommendations available at the moment.</p>
          )}
        </div>

        {/* Recent Activity Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Activity</h2>
          {/* Placeholder for recent activity - in a real app, this would come from an API */}
          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0">
                <BookOpen className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Reviewed Biology Notes</h3>
                <p className="text-sm text-gray-500">Completed 2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0">
                <BrainCircuit className="h-5 w-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Quiz: Algebra Basics</h3>
                <p className="text-sm text-gray-500">Score: 85% • Completed 1 day ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex-shrink-0">
                <CheckSquare className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Task: Finish Math Homework</h3>
                <p className="text-sm text-gray-500">Due today • 30% complete</p>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default Dashboard;