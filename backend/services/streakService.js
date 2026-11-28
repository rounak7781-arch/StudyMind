const User = require('../models/User');

const updateStudyStreak = async (userId) => {
  const user = await User.findById(userId);

  if (!user) return;

  // Current date in India
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
  }).format(new Date());

  const yesterday = new Date(`${today}T00:00:00`);
  yesterday.setDate(yesterday.getDate() - 1);

  const yesterdayKey = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
  }).format(yesterday);

  // Already studied today
  if (user.lastStudyDate === today) return;

  if (user.lastStudyDate === yesterdayKey) {
    user.currentStreak += 1;
  } else {
    user.currentStreak = 1;
  }

  user.longestStreak = Math.max(
    user.longestStreak,
    user.currentStreak
  );

  user.totalActiveDays += 1;
  user.lastStudyDate = today;

  await user.save();
};

module.exports = updateStudyStreak;