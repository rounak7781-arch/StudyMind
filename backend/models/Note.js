const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide a note title'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    subject: {
      type: String,
      required: [true, 'Please provide a subject name'],
      trim: true,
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
      default: 'General',
    },
    content: {
      type: String,
      required: [true, 'Note content cannot be empty'],
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    isAiSummarized: {
      type: Boolean,
      default: false,
    },
    summary: {
      type: String,
      default: '',
    },
    keyPoints: [
      {
        type: String,
      },
    ],
    importantTerms: [
      {
        type: String,
      },
    ],
    isPinned: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Add text search index for title, subject, and content
noteSchema.index({ title: 'text', content: 'text', tags: 'text' });

module.exports = mongoose.model('Note', noteSchema);
