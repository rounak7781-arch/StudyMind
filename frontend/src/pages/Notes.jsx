import React, { useState, useEffect } from 'react';
import { notesService } from '../services/notesService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

import {
  NotebookPen,
  Loader2,
  Trash2,
  Edit3,
  FileText,
  Search,
  Plus,
  Pin,
  Copy,
} from 'lucide-react';

const Notes = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('All');
  const [showPinnedOnly, setShowPinnedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('date-desc');

  const [editingNoteId, setEditingNoteId] = useState(null);

  const [noteFormState, setNoteFormState] = useState({
    title: '',
    subject: 'General',
    content: '',
    tags: '',
    isPinned: false,
  });

  const subjects = [
    'DBMS',
    'Operating Systems',
    'Computer Networks',
    'Data Structures',
    'Web Development',
    'Software Engineering',
    'Artificial Intelligence',
    'General',
  ];

  // ================================
  // RESET FORM
  // ================================

  const resetForm = () => {
    setNoteFormState({
      title: '',
      subject: 'General',
      content: '',
      tags: '',
      isPinned: false,
    });

    setEditingNoteId(null);
  };

  // ================================
  // FETCH NOTES
  // ================================

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setLoading(true);

        const response = await notesService.getNotes({
          subject:
            filterSubject !== 'All'
              ? filterSubject
              : undefined,

          search:
            searchTerm.trim()
              ? searchTerm.trim()
              : undefined,

          isPinned:
            showPinnedOnly
              ? true
              : undefined,
        });

        console.log('NOTES API RESPONSE:', response);

        const notesData =
          response?.notes ||
          response?.data?.notes ||
          response?.data ||
          [];

        let sortedNotes = Array.isArray(notesData)
          ? [...notesData]
          : [];

        // Sorting
        if (sortBy === 'date-desc') {
          sortedNotes.sort(
            (a, b) =>
              new Date(b.updatedAt || b.createdAt || 0) -
              new Date(a.updatedAt || a.createdAt || 0)
          );
        }

        if (sortBy === 'date-asc') {
          sortedNotes.sort(
            (a, b) =>
              new Date(a.updatedAt || a.createdAt || 0) -
              new Date(b.updatedAt || b.createdAt || 0)
          );
        }

        if (sortBy === 'title') {
          sortedNotes.sort((a, b) =>
            (a.title || '').localeCompare(b.title || '')
          );
        }

        setNotes(sortedNotes);
      } catch (error) {
        console.error('Error fetching notes:', error);

        setNotes([]);

        showToast(
          'Failed to load notes. Please try again.',
          'error'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, [
    searchTerm,
    filterSubject,
    showPinnedOnly,
    sortBy,
    user?.id,
  ]);

  // ================================
  // CREATE NOTE
  // ================================

  const handleCreateNote = async (e) => {
    e.preventDefault();

    if (
      !noteFormState.title.trim() ||
      !noteFormState.content.trim()
    ) {
      showToast(
        'Please enter a title and content.',
        'error'
      );
      return;
    }

    try {
      setLoading(true);

      const tagsArray = noteFormState.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean);

      const noteData = {
        title: noteFormState.title.trim(),
        subject: noteFormState.subject,
        content: noteFormState.content.trim(),
        tags: tagsArray,
        isPinned: noteFormState.isPinned,
      };

      const response =
        await notesService.createNote(noteData);

      console.log('CREATE NOTE RESPONSE:', response);

      const newNote =
        response?.note ||
        response?.data?.note ||
        response?.data;

      if (newNote) {
        setNotes((prev) => [newNote, ...prev]);
      }

      resetForm();

      showToast(
        'Note created successfully!',
        'success'
      );
    } catch (error) {
      console.error('Error creating note:', error);

      showToast(
        'Failed to create note. Please try again.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  // ================================
  // UPDATE NOTE
  // ================================

  const handleUpdateNote = async (id) => {
    try {
      setLoading(true);

      const tagsArray = noteFormState.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean);

      const noteData = {
        title: noteFormState.title.trim(),
        subject: noteFormState.subject,
        content: noteFormState.content.trim(),
        tags: tagsArray,
        isPinned: noteFormState.isPinned,
      };

      const response =
        await notesService.updateNote(
          id,
          noteData
        );

      console.log('UPDATE NOTE RESPONSE:', response);

      const updatedNote =
        response?.note ||
        response?.data?.note ||
        response?.data;

      if (updatedNote) {
        setNotes((prev) =>
          prev.map((note) =>
            note._id === id
              ? updatedNote
              : note
          )
        );
      } else {
        setNotes((prev) =>
          prev.map((note) =>
            note._id === id
              ? { ...note, ...noteData }
              : note
          )
        );
      }

      resetForm();

      showToast(
        'Note updated successfully!',
        'success'
      );
    } catch (error) {
      console.error('Error updating note:', error);

      showToast(
        'Failed to update note. Please try again.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  // ================================
  // DELETE NOTE
  // ================================

  const handleDeleteNote = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this note?'
    );

    if (!confirmed) return;

    try {
      setLoading(true);

      await notesService.deleteNote(id);

      setNotes((prev) =>
        prev.filter((note) => note._id !== id)
      );

      showToast(
        'Note deleted successfully!',
        'success'
      );
    } catch (error) {
      console.error('Error deleting note:', error);

      showToast(
        'Failed to delete note.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  // ================================
  // TOGGLE PIN
  // ================================

  const handleTogglePin = async (id) => {
    try {
      const note = notes.find(
        (item) => item._id === id
      );

      if (!note) return;

      const newPinnedStatus = !note.isPinned;

      await notesService.updateNote(id, {
        isPinned: newPinnedStatus,
      });

      setNotes((prev) =>
        prev.map((item) =>
          item._id === id
            ? {
                ...item,
                isPinned: newPinnedStatus,
              }
            : item
        )
      );

      showToast(
        newPinnedStatus
          ? 'Note pinned'
          : 'Note unpinned',
        'success'
      );
    } catch (error) {
      console.error(
        'Error toggling pin:',
        error
      );

      showToast(
        'Failed to update pin status.',
        'error'
      );
    }
  };

  // ================================
  // START EDITING
  // ================================

  const handleStartEditing = (id) => {
    const note = notes.find(
      (item) => item._id === id
    );

    if (!note) return;

    setEditingNoteId(id);

    setNoteFormState({
      title: note.title || '',
      subject: note.subject || 'General',
      content: note.content || '',
      tags: Array.isArray(note.tags)
        ? note.tags.join(', ')
        : '',
      isPinned: Boolean(note.isPinned),
    });
  };

  // ================================
  // CANCEL EDIT
  // ================================

  const handleCancelEdit = () => {
    resetForm();
  };

  // ================================
  // SUMMARIZE NOTE
  // ================================

  const handleSummarizeNote = async (id) => {
    try {
      setLoading(true);

      const response =
        await notesService.summarizeNote(id);

      console.log(
        'SUMMARY RESPONSE:',
        response
      );

      const updatedNote =
        response?.note ||
        response?.data?.note ||
        response?.data;

      if (updatedNote) {
        setNotes((prev) =>
          prev.map((note) =>
            note._id === id
              ? {
                  ...note,
                  ...updatedNote,
                }
              : note
          )
        );
      }

      showToast(
        'Note summarized successfully!',
        'success'
      );
    } catch (error) {
      console.error(
        'Error summarizing note:',
        error
      );

      showToast(
        'Failed to summarize note.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  // ================================
  // INPUT HANDLERS
  // ================================

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSubjectChange = (e) => {
    setFilterSubject(e.target.value);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const handleTogglePinned = () => {
    setShowPinnedOnly((prev) => !prev);
  };

  // ================================
  // COPY NOTE
  // ================================

  const handleCopyNote = async (content) => {
    try {
      await navigator.clipboard.writeText(
        content || ''
      );

      showToast(
        'Note copied to clipboard!',
        'success'
      );
    } catch (error) {
      console.error(
        'Clipboard error:',
        error
      );

      showToast(
        'Could not copy note.',
        'error'
      );
    }
  };

  // ================================
  // RENDER
  // ================================

  return (
    <div className="flex-1 flex flex-col overflow-hidden">

      {/* HEADER */}
      <div className="flex items-center justify-between gap-3 px-4 py-4 border-b border-slate-200 dark:border-slate-800">

        <div className="flex items-center gap-3">
          <NotebookPen className="h-8 w-8 text-brand-500" />

          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              My Notes
            </h2>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Organize and summarize your study materials
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={handleTogglePinned}
            className={`p-2 rounded-lg hover:bg-brand-50 dark:hover:bg-brand-950 transition-colors ${
              showPinnedOnly
                ? 'bg-brand-50 dark:bg-brand-950'
                : ''
            }`}
            title="Show pinned notes"
          >
            <Pin
              className={`h-5 w-5 ${
                showPinnedOnly
                  ? 'text-brand-500'
                  : 'text-slate-400'
              }`}
            />
          </button>

          <button
            onClick={resetForm}
            className="flex items-center gap-2 ml-2 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium hover:bg-brand-50 dark:hover:bg-brand-950 transition-colors"
          >
            <Plus className="h-4 w-4" />
            New Note
          </button>

        </div>
      </div>

      {/* CREATE / EDIT FORM */}
      {(editingNoteId === null &&
        (noteFormState.title ||
          noteFormState.content)) && (
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">

          <form
            onSubmit={
              editingNoteId
                ? (e) => {
                    e.preventDefault();
                    handleUpdateNote(editingNoteId);
                  }
                : handleCreateNote
            }
            className="space-y-4"
          >

            <input
              type="text"
              placeholder="Note title"
              value={noteFormState.title}
              onChange={(e) =>
                setNoteFormState({
                  ...noteFormState,
                  title: e.target.value,
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              required
            />

            <select
              value={noteFormState.subject}
              onChange={(e) =>
                setNoteFormState({
                  ...noteFormState,
                  subject: e.target.value,
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            >
              {subjects.map((subject) => (
                <option
                  key={subject}
                  value={subject}
                >
                  {subject}
                </option>
              ))}
            </select>

            <textarea
              placeholder="Write your note..."
              value={noteFormState.content}
              onChange={(e) =>
                setNoteFormState({
                  ...noteFormState,
                  content: e.target.value,
                })
              }
              rows={5}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              required
            />

            <input
              type="text"
              placeholder="Tags (comma-separated)"
              value={noteFormState.tags}
              onChange={(e) =>
                setNoteFormState({
                  ...noteFormState,
                  tags: e.target.value,
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            />

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={noteFormState.isPinned}
                onChange={(e) =>
                  setNoteFormState({
                    ...noteFormState,
                    isPinned: e.target.checked,
                  })
                }
              />
              Pin this note
            </label>

            <div className="flex gap-3">

              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 rounded-xl bg-brand-500 text-white font-medium text-sm hover:bg-brand-600 disabled:opacity-50"
              >
                {loading
                  ? 'Saving...'
                  : 'Create Note'}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-sm"
              >
                Cancel
              </button>

            </div>

          </form>
        </div>
      )}

      {/* SEARCH / FILTERS */}

      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">

        <div className="flex flex-col sm:flex-row gap-3">

          <div className="flex-1">
            <label className="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              Search notes
            </label>

            <div className="relative">

              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />

              <input
                type="text"
                value={searchTerm}
                onChange={handleSearchChange}
                placeholder="Search by title, content, or tags..."
                className="w-full px-4 py-2 rounded-lg pl-10 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
              />

            </div>
          </div>

          <div className="sm:w-48">

            <label className="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              Subject
            </label>

            <select
              value={filterSubject}
              onChange={handleSubjectChange}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            >
              <option value="All">
                All Subjects
              </option>

              {subjects.map((subject) => (
                <option
                  key={subject}
                  value={subject}
                >
                  {subject}
                </option>
              ))}
            </select>

          </div>

          <div className="sm:w-48">

            <label className="block mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">
              Sort By
            </label>

            <select
              value={sortBy}
              onChange={handleSortChange}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
            >
              <option value="date-desc">
                Newest First
              </option>

              <option value="date-asc">
                Oldest First
              </option>

              <option value="title">
                Title A-Z
              </option>
            </select>

          </div>

        </div>

      </div>

      {/* NOTES */}

      {loading ? (

        <div className="flex-1 flex items-center justify-center">

          <div className="text-center space-y-4">

            <Loader2 className="h-8 w-8 animate-spin text-brand-500 mx-auto" />

            <p className="text-slate-500 dark:text-slate-400">
              Loading your notes...
            </p>

          </div>

        </div>

      ) : notes.length === 0 ? (

        <div className="flex-1 flex items-center justify-center">

          <div className="text-center space-y-4">

            <NotebookPen className="h-12 w-12 text-slate-400 mx-auto" />

            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              No notes found
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Start by creating your first note.
            </p>

            <button
              onClick={() =>
                setNoteFormState({
                  title: '',
                  subject: 'General',
                  content: ' ',
                  tags: '',
                  isPinned: false,
                })
              }
              className="px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium"
            >
              <Plus className="h-4 w-4 inline mr-2" />
              Create First Note
            </button>

          </div>

        </div>

      ) : (

        <div className="flex-1 p-4 overflow-y-auto">

          <div className="space-y-4">

            {notes.map((note) => {

              const tags = Array.isArray(note.tags)
                ? note.tags
                : [];

              return (

                <div
                  key={note._id}
                  className="glass-card border border-slate-200 dark:border-slate-800 rounded-xl"
                >

                  {/* NOTE HEADER */}

                  <div className="flex items-start gap-3 p-4">

                    <button
                      onClick={() =>
                        handleTogglePin(note._id)
                      }
                      className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
                    >
                      <Pin
                        className={`h-4 w-4 ${
                          note.isPinned
                            ? 'text-brand-500'
                            : 'text-slate-400'
                        }`}
                      />
                    </button>

                    <div className="flex-1 min-w-0">

                      <div className="flex items-center gap-2 flex-wrap">

                        <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">
                          {note.title || 'Untitled Note'}
                        </h3>

                        <span className="px-2 py-0.5 text-xs rounded-full bg-brand-500/20 text-brand-500">
                          {note.subject || 'General'}
                        </span>

                      </div>

                      <p className="text-xs text-slate-500 mt-1">
                        {note.updatedAt
                          ? new Date(
                              note.updatedAt
                            ).toLocaleDateString()
                          : 'No date'}
                      </p>

                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">

                          {tags.map((tag, index) => (
                            <span
                              key={`${tag}-${index}`}
                              className="px-2 py-0.5 text-xs rounded-full bg-slate-100 dark:bg-slate-700"
                            >
                              {tag}
                            </span>
                          ))}

                        </div>
                      )}

                    </div>

                    {/* CONTROLS */}

                    <div className="flex items-center gap-2">

                      <button
                        onClick={() =>
                          handleStartEditing(
                            note._id
                          )
                        }
                        className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
                        title="Edit"
                      >
                        <Edit3 className="h-4 w-4 text-slate-500" />
                      </button>

                      <button
                        onClick={() =>
                          handleDeleteNote(
                            note._id
                          )
                        }
                        className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </button>

                    </div>

                  </div>

                  {/* EDIT FORM */}

                  {editingNoteId === note._id ? (

                    <div className="px-4 pb-5 border-t border-slate-200 dark:border-slate-800 pt-4">

                      <div className="space-y-4">

                        <input
                          value={noteFormState.title}
                          onChange={(e) =>
                            setNoteFormState({
                              ...noteFormState,
                              title: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                          placeholder="Title"
                        />

                        <select
                          value={noteFormState.subject}
                          onChange={(e) =>
                            setNoteFormState({
                              ...noteFormState,
                              subject:
                                e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                        >
                          {subjects.map(
                            (subject) => (
                              <option
                                key={subject}
                                value={subject}
                              >
                                {subject}
                              </option>
                            )
                          )}
                        </select>

                        <textarea
                          value={noteFormState.content}
                          onChange={(e) =>
                            setNoteFormState({
                              ...noteFormState,
                              content:
                                e.target.value,
                            })
                          }
                          rows={5}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                          placeholder="Content"
                        />

                        <input
                          value={noteFormState.tags}
                          onChange={(e) =>
                            setNoteFormState({
                              ...noteFormState,
                              tags: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                          placeholder="Tags"
                        />

                        <label className="flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={
                              noteFormState.isPinned
                            }
                            onChange={(e) =>
                              setNoteFormState({
                                ...noteFormState,
                                isPinned:
                                  e.target.checked,
                              })
                            }
                          />
                          Pin this note
                        </label>

                        <div className="flex gap-2">

                          <button
                            onClick={() =>
                              handleUpdateNote(
                                note._id
                              )
                            }
                            className="px-4 py-2 rounded-lg bg-brand-500 text-white"
                          >
                            Save
                          </button>

                          <button
                            onClick={handleCancelEdit}
                            className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700"
                          >
                            Cancel
                          </button>

                        </div>

                      </div>

                    </div>

                  ) : (

                    <>
                      {/* CONTENT */}

                      <div className="px-4 pb-4">

                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                          {note.content ||
                            'No content'}
                        </p>

                      </div>

                      {/* ACTIONS */}

                      <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 flex gap-2">

                        <button
                          onClick={() =>
                            handleSummarizeNote(
                              note._id
                            )
                          }
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-brand-500/20 text-brand-500 text-sm font-medium"
                        >
                          <FileText className="h-3 w-3" />
                          Summarize
                        </button>

                        <button
                          onClick={() =>
                            handleCopyNote(
                              note.content
                            )
                          }
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium"
                        >
                          <Copy className="h-3 w-3" />
                          Copy
                        </button>

                      </div>

                    </>

                  )}

                </div>

              );
            })}

          </div>

        </div>

      )}

    </div>
  );
};

export default Notes;