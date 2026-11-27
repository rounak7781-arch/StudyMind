const mongoose = require('mongoose');

const studySessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    subject: {
      type: String,
      required: true,
      enum: [
        'DBMS',
        'Operating Systems',
        'Computer Networks',
        'Data Structures',
        'Web Development',
        'Software Engineering',
        'Artificial Intelligence',
        'General'
      ],
    },
    topic: {
      type: String,
      default: 'General Study & Revision',
    },
    durationMinutes: {
      type: Number,
      required: [true, 'Please record study duration in minutes'],
      min: [1, 'Duration must be at least 1 minute'],
    },
    notesReviewed: {
      type: Number,
      default: 0,
    },
    quizzesAttempted: {
      type: Number,
      default: 0,
    },
    sessionDate: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('StudySession', studySessionSchema);
