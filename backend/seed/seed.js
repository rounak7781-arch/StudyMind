require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Note = require('../models/Note');
const Task = require('../models/Task');
const Quiz = require('../models/Quiz');
const QuizResult = require('../models/QuizResult');
const StudySession = require('../models/StudySession');
const Recommendation = require('../models/Recommendation');
const { sampleNotes, sampleTasks, sampleQuizzes, sampleStudySessions } = require('./seedData');

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/studymind_ai';
    console.log(`Connecting to MongoDB at: ${mongoUri}...`);
    await mongoose.connect(mongoUri);
    console.log('MongoDB Connected.');

    // Clear existing demo data
    console.log('Clearing existing database collections...');
    await User.deleteMany({});
    await Note.deleteMany({});
    await Task.deleteMany({});
    await Quiz.deleteMany({});
    await QuizResult.deleteMany({});
    await StudySession.deleteMany({});
    await Recommendation.deleteMany({});

    // 1. Create Sample Demo Student
    console.log('Creating demo student account...');
    const demoStudent = await User.create({
      name: 'Alex Sharma',
      email: 'student@studymind.ai',
      password: 'Student@123',
      college: 'Apex Institute of Computer Applications',
      course: 'BCA (Bachelor of Computer Applications)',
      semester: '6th Semester',
      targetWeeklyHours: 18,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    });
    console.log(`Created user: ${demoStudent.name} (${demoStudent.email})`);

    // 2. Seed Notes
    console.log('Seeding study notes...');
    const notesWithUser = sampleNotes.map((n) => ({ ...n, user: demoStudent._id }));
    await Note.insertMany(notesWithUser);

    // 3. Seed Tasks
    console.log('Seeding study planner tasks...');
    const tasksWithUser = sampleTasks.map((t) => ({ ...t, user: demoStudent._id }));
    await Task.insertMany(tasksWithUser);

    // 4. Seed Quizzes
    console.log('Seeding pre-built AI quizzes...');
    const createdQuizzes = [];
    for (const q of sampleQuizzes) {
      const quiz = await Quiz.create({
        user: demoStudent._id,
        title: q.title,
        subject: q.subject,
        difficulty: q.difficulty,
        questions: q.questions,
        totalQuestions: q.questions.length,
        isAiGenerated: true,
      });
      createdQuizzes.push(quiz);
    }

    // 5. Seed Quiz Results (creating realistic history with DBMS slightly lower)
    console.log('Seeding historical quiz results...');
    const dbmsQuiz = createdQuizzes.find((q) => q.subject === 'DBMS');
    const osQuiz = createdQuizzes.find((q) => q.subject === 'Operating Systems');

    if (dbmsQuiz) {
      await QuizResult.create({
        user: demoStudent._id,
        quiz: dbmsQuiz._id,
        quizTitle: dbmsQuiz.title,
        subject: 'DBMS',
        score: 2,
        totalQuestions: 4,
        percentage: 50,
        passed: false,
        timeTakenSeconds: 95,
        userResponses: [
          {
            questionId: 1,
            questionText: dbmsQuiz.questions[0].question,
            selectedOption: '1NF',
            correctAnswer: '2NF',
            isCorrect: false,
            explanation: dbmsQuiz.questions[0].explanation,
          },
          {
            questionId: 2,
            questionText: dbmsQuiz.questions[1].question,
            selectedOption: 'Deletion Anomaly',
            correctAnswer: 'Deletion Anomaly',
            isCorrect: true,
            explanation: dbmsQuiz.questions[1].explanation,
          },
          {
            questionId: 3,
            questionText: dbmsQuiz.questions[2].question,
            selectedOption: 'A Candidate Key or Super Key',
            correctAnswer: 'A Candidate Key or Super Key',
            isCorrect: true,
            explanation: dbmsQuiz.questions[2].explanation,
          },
          {
            questionId: 4,
            questionText: dbmsQuiz.questions[3].question,
            selectedOption: 'Consistency',
            correctAnswer: 'Atomicity',
            isCorrect: false,
            explanation: dbmsQuiz.questions[3].explanation,
          },
        ],
      });
    }

    if (osQuiz) {
      await QuizResult.create({
        user: demoStudent._id,
        quiz: osQuiz._id,
        quizTitle: osQuiz.title,
        subject: 'Operating Systems',
        score: 3,
        totalQuestions: 3,
        percentage: 100,
        passed: true,
        timeTakenSeconds: 70,
        userResponses: osQuiz.questions.map((q) => ({
          questionId: q.id,
          questionText: q.question,
          selectedOption: q.correctAnswer,
          correctAnswer: q.correctAnswer,
          isCorrect: true,
          explanation: q.explanation,
        })),
      });
    }

    // 6. Seed Study Sessions
    console.log('Seeding study sessions...');
    const sessionsWithUser = sampleStudySessions.map((s) => ({ ...s, user: demoStudent._id }));
    await StudySession.insertMany(sessionsWithUser);

    // 7. Seed Initial AI Recommendations
    console.log('Seeding explainable AI recommendations...');
    await Recommendation.create([
      {
        user: demoStudent._id,
        subject: 'DBMS',
        priority: 'high',
        title: 'Priority Revision: Database Normalization (Score: 50%)',
        message: 'Your recent DBMS quiz score is lower than your target (50%). Consider revising 2NF partial dependencies and transaction atomicity.',
        recommendedTopics: ['1NF, 2NF, 3NF & BCNF', 'ACID Properties in SQL', 'Multi-attribute Keys'],
        actionType: 'quiz_revision',
      },
      {
        user: demoStudent._id,
        subject: 'Operating Systems',
        priority: 'low',
        title: 'Mastery in Operating Systems (Score: 100%)',
        message: 'Outstanding performance! You achieved a perfect score on Processes and Deadlock concepts. Proceed to Memory Management.',
        recommendedTopics: ['Virtual Memory & Paging', 'Page Replacement Algorithms (LRU)', 'Disk Scheduling (SSTF, SCAN)'],
        actionType: 'practice',
      },
      {
        user: demoStudent._id,
        subject: 'Computer Networks',
        priority: 'medium',
        title: 'Complete Weekly Study Goal for Computer Networks',
        message: 'You have completed 1.25 hours of study this week. Practice 10 more MCQs on TCP vs UDP to solidify your knowledge.',
        recommendedTopics: ['TCP 3-Way Handshake', 'UDP Streaming Protocols', 'Subnet Mask Calculation'],
        actionType: 'study_time',
      },
    ]);

    console.log('\n=========================================');
    console.log('✅ Demo Database Seeded Successfully!');
    console.log('=========================================');
    console.log('Login Credentials for Demo:');
    console.log('Email:    student@studymind.ai');
    console.log('Password: Student@123');
    console.log('=========================================\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Database Seeding Error:', error);
    process.exit(1);
  }
};

seedDB();
