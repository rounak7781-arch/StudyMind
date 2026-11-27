const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide a task title'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    subject: {
      type: String,
      required: [true, 'Please select a subject'],
      enum: [
        'DBMS',
        'Operating Systems',
        'Computer Networks',
        'Data Structures',
        'Web Development',
        'Software Engineering',
        'Artificial Intelligence',
        'DevOps',
        'General'
      ],
      default: 'General',
    },
    deadline: {
      type: Date,
      required: [true, 'Please set a task deadline'],
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
    estimatedMinutes: {
      type: Number,
      default: 45,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    completedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Task', taskSchema);
