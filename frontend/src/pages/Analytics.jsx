import React, { useState, useEffect } from 'react';
import {
  BarChart3,
  Loader2,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Clock,
  Trophy,
  RefreshCw,
  BookOpen,
  BrainCircuit,
  List
} from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
BarElement,
PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { analyticsService } from '../services/analyticsService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

// Register chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Analytics = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [dashboardStats, setDashboardStats] = useState(null);
  const [subjectPerformance, setSubjectPerformance] = useState(null);
  const [weeklyProgress, setWeeklyProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch all analytics data in parallel
        const [stats, subjects, weekly] = await Promise.all([
          analyticsService.getDashboardStats(),
          analyticsService.getSubjectPerformance(),
          analyticsService.getWeeklyProgress()
        ]);
        console.log("DASHBOARD:", stats);
console.log("SUBJECTS:", subjects);
console.log("WEEKLY:", weekly);

        setDashboardStats(stats.data);
setSubjectPerformance(subjects.data);
setWeeklyProgress(weekly.data);
        setError(null);
      } catch (err) {
        console.error('Failed to load analytics data:', err);
        setError('Failed to load analytics data');
        showToast('Failed to load analytics data', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [showToast]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {/* Header loading skeleton */}
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <h1 className="h-8 bg-gray-300 rounded w-48"></h1>
                <div className="flex space-x-2">
                  <button className="h-8 w-8 bg-gray-300 rounded flex items-center justify-center"></button>
                </div>
              </div>
            </div>

            {/* Stats cards loading skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="bg-white rounded-lg p-4 h-32">
                  <div className="flex items-center space-x-4">
                    <div className="h-8 w-8 bg-gray-300 rounded flex-shrink-0"></div>
                    <div className="space-y-1">
                      <div className="h-4 bg-gray-300 rounded w-32"></div>
                      <div className="h-2 bg-gray-300 rounded w-24"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Charts loading skeleton */}
            <div class="grid grid-cols-1 gap-6">
              <div className="bg-white rounded-lg p-6 h-64">
                <div className="h-8 bg-gray-300 rounded mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              </div>
              <div className="bg-white rounded-lg p-6 h-64">
                <div className="h-8 bg-gray-300 rounded mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                <div className="mt-4 space-y-2">
                  <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                  <div className="h-4 bg-gray-300 rounded w-2/5"></div>
                </div>
              </div>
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
            <button
              onClick={() => window.location.reload()}
              className="mt-2 text-blue-500 underline"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Prepare chart data
  const subjectChartData = {
    labels: Array.isArray(subjectPerformance)
  ? subjectPerformance.map(subject => subject.name)
  : [],
    datasets: [{
      label: 'Average Score',
      data: Array.isArray(subjectPerformance)
  ? subjectPerformance.map(subject => subject.averageScore)
  : [],
      backgroundColor: 'rgba(59, 130, 246, 0.5)',
      borderColor: 'rgba(59, 130, 246, 1)',
      borderWidth: 1
    }]
  };

  const weeklyChartData = {
    labels: weeklyProgress?.labels || [],
    datasets: [
      {
        label: 'Study Hours',
        data: weeklyProgress?.studyHours || [],
        borderColor: 'rgba(16, 185, 129, 1)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.3,
        fill: true
      },
      {
        label: 'Quiz Scores',
        data: weeklyProgress?.quizScores || [],
        borderColor: 'rgba(245, 158, 11, 1)',
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        tension: 0.3,
        fill: true
      },
      {
        label: 'Tasks Completed',
        data: weeklyProgress?.tasksCompleted || [],
        borderColor: 'rgba(34, 197, 94, 1)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.3,
        fill: true
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-sm text-gray-500">
              Insights into your study performance and progress
            </p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="flex items-center space-x-2 px-3 py-1.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh Data
          </button>
        </div>

        {/* Stats Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Total Study Materials */}
          <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4 transition-transform hover:-translate-y-1">
            <div className="bg-blue-100 p-3 rounded-lg">
              <BookOpen className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Total Study Materials</h3>
              <p className="text-xl font-bold text-gray-900">
  {dashboardStats?.totalQuizzes || 0}
</p>
              <TrendingUp className="ml-2 h-4 w-4 text-green-500" />
            </div>
          </div>

          {/* Quizzes Completed */}
          <div className="bg-white rounded-lg shadow-md p-4 flex items-center space-x-4 transition-transform hover:-translate-y-1">
            <div className="bg-purple-100 p-3 rounded-lg">
              <BrainCircuit className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500">Quizzes Completed</h3>
              <p className="text-xl font-bold text-gray-900">{dashboardStats?.totalQuizzes || 0}</p>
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
                {dashboardStats?.averageScore?.toFixed(1)}%
              </p>
              {dashboardStats?.averageScore && dashboardStats?.averageScore >= 80 ? (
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
              <p className="text-xl font-bold text-gray-900">
                {dashboardStats?.totalStudyHours || 0}h
              </p>
              <TrendingUp className="ml-2 h-4 w-4 text-green-500" />
            </div>
          </div>
        </div>

        {/* Subject Performance Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
            <List className="h-5 w-5 text-indigo-600" />
            Subject Performance
          </h2>

          {subjectPerformance && subjectPerformance.length > 0 ? (
            <div>
              <div className="mb-4">
                <Bar
                  data={subjectChartData}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: {
                        display: false
                      },
                      tooltip: {
                        mode: 'index',
                        intersect: false
                      }
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                          callback: value => value + '%'
                        }
                      }
                    }
                  }}
                />
              </div>

              {/* Subject details table */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Subject
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Average Score
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Improvement Needed
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {subjectPerformance.map((subject, index) => (
                      <tr key={index} className={index % 2 === 1 ? 'bg-gray-50' : ''}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {subject.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {subject.averageScore?.toFixed(1)}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {subject.averageScore && subject.averageScore < 80 ? (
                            <span className="px-2 py-0.5 text-xs font-medium
                              bg-red-100 text-red-800 rounded-full">
                              {100 - subject.averageScore?.toFixed(0)}% to goal
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 text-xs font-medium
                              bg-green-100 text-green-800 rounded-full">
                              On track
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">
              No subject performance data available
            </p>
          )}
        </div>

        {/* Weekly Progress Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
            <List className="h-5 w-5 text-indigo-600" />
            Weekly Progress (Last 7 Days)
          </h2>

          {weeklyProgress && weeklyProgress.labels && weeklyProgress.labels.length > 0 ? (
            <div>
              <div className="mb-6">
                {/* Line chart for weekly progress */}
                <div>
                  <Bar
                    data={weeklyChartData}
                    options={{
                      responsive: true,
                      plugins: {
                        legend: {
                          position: 'top',
                        },
                        tooltip: {
                          mode: 'index',
                          intersect: false
                        }
                      },
                      scales: {
                        y: {
                          beginAtZero: true
                        }
                      }
                    }}
                  />
                </div>
              </div>

              {/* Weekly summary stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-500">Total Study Hours</h3>
                  <p className="text-xl font-bold text-gray-900">
                    {weeklyProgress?.studyHours?.reduce((a, b) => a + b, 0) || 0}h
                  </p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-500">Average Quiz Score</h3>
                  <p className="text-xl font-bold text-gray-900">
                    {weeklyProgress?.quizScores?.length > 0 ?
                      (weeklyProgress?.quizScores.reduce((a, b) => a + b, 0) / weeklyProgress.quizScores.length).toFixed(1) : 0}%
                  </p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h3 className="text-sm font-medium text-gray-500">Tasks Completed</h3>
                  <p className="text-xl font-bold text-gray-900">
                    {weeklyProgress?.tasksCompleted?.reduce((a, b) => a + b, 0) || 0}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">
              No weekly progress data available
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;