
const StudySession = require('../models/StudySession');
const QuizResult = require('../models/QuizResult');
const Task = require('../models/Task');
const User = require('../models/User');

// 1. Dashboard Statistics
const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;

    const [studyStats, quizStats, taskStats] = await Promise.all([
      StudySession.aggregate([
        { $match: { user: userId } },
        {
          $group: {
            _id: null,
            totalMinutes: { $sum: '$durationMinutes' },
            totalSessions: { $sum: 1 },
          },
        },
      ]),

      QuizResult.aggregate([
        { $match: { user: userId } },
        {
          $group: {
            _id: null,
            totalQuizzes: { $sum: 1 },
            averageScore: { $avg: '$percentage' },
          },
        },
      ]),

      Task.aggregate([
        { $match: { user: userId } },
        {
          $group: {
            _id: null,
            totalTasks: { $sum: 1 },
            completedTasks: {
              $sum: { $cond: ['$isCompleted', 1, 0] },
            },
          },
        },
      ]),
    ]);

    const userStats = await User.findById(userId)
      .select('currentStreak longestStreak totalActiveDays');

    const totalMinutes = studyStats[0]?.totalMinutes || 0;

    res.status(200).json({
      success: true,
      data: {
        totalStudyHours: Number((totalMinutes / 60).toFixed(2)),
        totalStudyMinutes: totalMinutes,
        totalStudySessions: studyStats[0]?.totalSessions || 0,
        totalQuizzes: quizStats[0]?.totalQuizzes || 0,
        averageScore: Number(
          (quizStats[0]?.averageScore || 0).toFixed(2)
        ),

        totalTasks: taskStats[0]?.totalTasks || 0,
        completedTasks: taskStats[0]?.completedTasks || 0,
        taskCompletionRate: taskStats[0]?.totalTasks
          ? Number(
              (
                (taskStats[0].completedTasks /
                  taskStats[0].totalTasks) *
                100
              ).toFixed(1)
            )
          : 0,

        currentStreak: userStats?.currentStreak || 0,
        longestStreak: userStats?.longestStreak || 0,
        totalActiveDays: userStats?.totalActiveDays || 0,
      },
    });
  } catch (error) {
    console.error('Dashboard analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to load dashboard statistics',
    });
  }
};
// 2. Subject-wise Performance
const getSubjectPerformance = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;

    const subjects = await QuizResult.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: '$subject',
          averageScore: { $avg: '$percentage' },
          totalQuizzes: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 0,
          name: '$_id',
          averageScore: { $round: ['$averageScore', 2] },
          totalQuizzes: 1,
        },
      },
      { $sort: { averageScore: -1 } },
    ]);

    res.status(200).json({
      success: true,
      data: subjects,
    });
  } catch (error) {
    console.error('Subject performance error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to load subject performance',
    });
  }
};


// 3. Weekly Study Progress
const getWeeklyProgress = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;

    const today = new Date();
    today.setUTCHours(23, 59, 59, 999);

    const startDate = new Date();
    startDate.setUTCHours(0, 0, 0, 0);
    startDate.setUTCDate(startDate.getUTCDate() - 6);

    const weeklyData = await StudySession.aggregate([
      {
        $match: {
          user: userId,
          sessionDate: {
            $gte: startDate,
            $lte: today,
          },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: '%Y-%m-%d',
              date: '$sessionDate',
              timezone: 'Asia/Kolkata',
            },
          },
          totalMinutes: { $sum: '$durationMinutes' },
          sessions: { $sum: 1 },
        },
      },
    ]);

    const progress = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setUTCHours(0, 0, 0, 0);
      date.setUTCDate(date.getUTCDate() - i);

      const dateKey = date.toLocaleDateString('en-CA', {
        timeZone: 'Asia/Kolkata',
      });

      const dayData = weeklyData.find(
        (item) => item._id === dateKey
      );

      progress.push({
        date: dateKey,
        day: date.toLocaleDateString('en-US', {
          weekday: 'short',
          timeZone: 'Asia/Kolkata',
        }),
        totalMinutes: dayData?.totalMinutes || 0,
        studyHours: Number(
          ((dayData?.totalMinutes || 0) / 60).toFixed(2)
        ),
        sessions: dayData?.sessions || 0,
      });
    }

    res.status(200).json({
      success: true,
      data: progress,
    });
  } catch (error) {
    console.error('Weekly progress error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to load weekly progress',
    });
  }
};


module.exports = {
  getDashboardStats,
  getSubjectPerformance,
  getWeeklyProgress,
};
