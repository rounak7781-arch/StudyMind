const Note = require('../models/Note');
const AIService = require('../services/aiService');

// @desc    Get all notes for current user
// @route   GET /api/notes
// @access  Private
exports.getNotes = async (req, res, next) => {
  try {
    const { subject, search, tag, isPinned } = req.query;
    const query = { user: req.user.id };

    if (subject && subject !== 'All') {
      query.subject = subject;
    }

    if (isPinned !== undefined) {
      query.isPinned = isPinned === 'true';
    }

    if (tag) {
      query.tags = { $in: [tag] };
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } },
      ];
    }

    const notes = await Note.find(query).sort({ isPinned: -1, updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: notes.length,
      notes,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single note by ID
// @route   GET /api/notes/:id
// @access  Private
exports.getNoteById = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user.id });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found.',
      });
    }

    res.status(200).json({
      success: true,
      note,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new note
// @route   POST /api/notes
// @access  Private
exports.createNote = async (req, res, next) => {
  try {
    const { title, subject, content, tags, isPinned, autoSummarize } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both title and content for the note.',
      });
    }

    let summary = '';
    let keyPoints = [];
    let importantTerms = [];
    let isAiSummarized = false;

    if (autoSummarize && content.length > 30) {
      try {
        const aiSummary = await AIService.summarize(content, 3);
        summary = aiSummary.summary;
        keyPoints = aiSummary.key_points;
        importantTerms = aiSummary.important_terms;
        isAiSummarized = true;
      } catch (err) {
        console.warn('Auto summarization skipped on note creation:', err.message);
      }
    }

    const note = await Note.create({
      user: req.user.id,
      title,
      subject: subject || 'General',
      content,
      tags: tags || [],
      isPinned: isPinned || false,
      summary,
      keyPoints,
      importantTerms,
      isAiSummarized,
    });

    res.status(201).json({
      success: true,
      message: 'Note created successfully!',
      note,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a note
// @route   PUT /api/notes/:id
// @access  Private
exports.updateNote = async (req, res, next) => {
  try {
    let note = await Note.findOne({ _id: req.params.id, user: req.user.id });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found.',
      });
    }

    const { title, subject, content, tags, isPinned, summary, keyPoints, importantTerms } = req.body;

    if (title) note.title = title;
    if (subject) note.subject = subject;
    if (content) note.content = content;
    if (tags) note.tags = tags;
    if (isPinned !== undefined) note.isPinned = isPinned;
    if (summary !== undefined) note.summary = summary;
    if (keyPoints !== undefined) note.keyPoints = keyPoints;
    if (importantTerms !== undefined) note.importantTerms = importantTerms;

    await note.save();

    res.status(200).json({
      success: true,
      message: 'Note updated successfully!',
      note,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
// @access  Private
exports.deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.user.id });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Note deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Summarize an existing note using AI
// @route   POST /api/notes/:id/summarize
// @access  Private
exports.summarizeExistingNote = async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user.id });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found.',
      });
    }

    const aiRes = await AIService.summarize(note.content, 3);
    note.summary = aiRes.summary;
    note.keyPoints = aiRes.key_points;
    note.importantTerms = aiRes.important_terms;
    note.isAiSummarized = true;
    await note.save();

    res.status(200).json({
      success: true,
      message: 'Note summarized by AI successfully!',
      note,
      aiData: aiRes,
    });
  } catch (error) {
    next(error);
  }
};
