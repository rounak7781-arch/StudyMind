const Task = require('../models/Task');

// @desc    Get all study planner tasks
// @route   GET /api/tasks
// @access  Private
exports.getTasks = async (req, res, next) => {
  try {
    const { isCompleted, subject, priority } = req.query;
    const query = { user: req.user.id };

    if (isCompleted !== undefined) {
      query.isCompleted = isCompleted === 'true';
    }

    if (subject && subject !== 'All') {
      query.subject = subject;
    }

    if (priority && priority !== 'All') {
      query.priority = priority;
    }

    const tasks = await Task.find(query).sort({ isCompleted: 1, deadline: 1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      tasks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new study planner task
// @route   POST /api/tasks
// @access  Private
exports.createTask = async (req, res, next) => {
  try {
    const { title, subject, deadline, priority, estimatedMinutes } = req.body;

    if (!title || !deadline) {
      return res.status(400).json({
        success: false,
        message: 'Please provide task title and deadline.',
      });
    }

    const task = await Task.create({
      user: req.user.id,
      title,
      subject: subject || 'General',
      deadline,
      priority: priority || 'medium',
      estimatedMinutes: estimatedMinutes || 45,
    });

    res.status(201).json({
      success: true,
      message: 'Study task created successfully!',
      task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an existing task
// @route   PUT /api/tasks/:id
// @access  Private
exports.updateTask = async (req, res, next) => {
  try {
    let task = await Task.findOne({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    const { title, subject, deadline, priority, estimatedMinutes, isCompleted } = req.body;

    if (title) task.title = title;
    if (subject) task.subject = subject;
    if (deadline) task.deadline = deadline;
    if (priority) task.priority = priority;
    if (estimatedMinutes !== undefined) task.estimatedMinutes = estimatedMinutes;
    if (isCompleted !== undefined) {
      task.isCompleted = isCompleted;
      task.completedAt = isCompleted ? new Date() : null;
    }

    await task.save();

    res.status(200).json({
      success: true,
      message: 'Task updated successfully!',
      task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle task completed status
// @route   PATCH /api/tasks/:id/toggle
// @access  Private
exports.toggleTaskStatus = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    task.isCompleted = !task.isCompleted;
    task.completedAt = task.isCompleted ? new Date() : null;
    await task.save();

    res.status(200).json({
      success: true,
      message: `Task marked as ${task.isCompleted ? 'completed' : 'pending'}!`,
      task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task removed successfully.',
    });
  } catch (error) {
    next(error);
  }
};
