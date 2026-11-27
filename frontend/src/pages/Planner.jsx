import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { tasksService } from '../services/tasksService';
import {
  CalendarCheck,
  Loader2,
  CheckCircle,
  AlertTriangle,
  Trash2,
  Edit3,
  Plus,
  Clock,
  MessageSquare
} from 'lucide-react';

const Planner = () => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTask, setNewTask] = useState({
    title: '',
    subject: '',
    deadline: '',
    priority: 'medium',
    estimatedMinutes: 0
  });
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editTask, setEditTask] = useState({
    title: '',
    subject: '',
    deadline: '',
    priority: 'medium',
    estimatedMinutes: 0
  });

  const subjects = [
    'DBMS',
    'Operating Systems',
    'Computer Networks',
    'Software Engineering',
    'Data Structures',
    'Algorithms',
    'Artificial Intelligence',
    'Machine Learning',
    'Web Development',
    'Mobile Development',
    'DevOps',
    'Cybersecurity'
  ];

  const priorityOptions = [
    { value: 'low', label: 'Low', color: 'bg-green-100 text-green-800' },
    { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-800' }
  ];

  const fetchTasks = async () => {
  if (!user) return;

  setLoading(true);

  try {
    const data = await tasksService.getTasks({ userId: user.id });

    console.log('TASKS API RESPONSE:', data);

    const tasksData =
      data?.tasks ||
      data?.data?.tasks ||
      data?.data ||
      [];

    setTasks(Array.isArray(tasksData) ? tasksData : []);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    setTasks([]);
    showToast('Error fetching tasks', 'error');
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchTasks();
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    let parsedValue = value;
    if (type === 'number') parsedValue = parseInt(value) || 0;
    setNewTask(prev => ({ ...prev, [name]: parsedValue }));
  };

  const handleEditChange = (e) => {
    const { name, value, type } = e.target;
    let parsedValue = value;
    if (type === 'number') parsedValue = parseInt(value) || 0;
    setEditTask(prev => ({ ...prev, [name]: parsedValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    try {
      const taskData = {
        ...newTask,
        userId: user.id,
        completed: false
      };
      console.log('TASK DATA BEING SENT:', taskData);
      await tasksService.createTask(taskData);
      setNewTask({
        title: '',
        subject: '',
        deadline: '',
        priority: 'medium',
        estimatedMinutes: 0
      });
      await fetchTasks();
      showToast('Task created successfully', 'success');
    } catch (error) {
      showToast('Error creating task', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (id) => {
    setLoading(true);
    try {
      await tasksService.toggleTask(id);
      await fetchTasks();
      showToast('Task updated', 'success');
    } catch (error) {
      showToast('Error updating task', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const taskData = {
        ...editTask,
        id: editingTaskId
      };
      await tasksService.updateTask(editingTaskId, editTask);
      setEditingTaskId(null);
      await fetchTasks();
      showToast('Task updated successfully', 'success');
    } catch (error) {
      showToast('Error updating task', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    setLoading(true);
    try {
      await tasksService.deleteTask(id);
      await fetchTasks();
      showToast('Task deleted', 'success');
    } catch (error) {
      showToast('Error deleting task', 'error');
    } finally {
      setLoading(false);
    }
  };

  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setEditTask({
      title: task.title,
      subject: task.subject,
      deadline: task.deadline,
      priority: task.priority,
      estimatedMinutes: task.estimatedMinutes
    });
  };

  const cancelEditing = () => {
    setEditingTaskId(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-100 mb-6">
            Study Planner
          </h1>
          <div className="flex justify-center">
            <Loader2 className="h-8 w-8 text-gray-500 dark:text-gray-400 animate-spin" />
          </div>
        </div>
      </div>
    );
  }

  const pendingTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-100 mb-2">
            Study Planner
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-300">
            Organize your study tasks and track your progress
          </p>
        </header>

        {/* Add Task Form */}
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4 flex items-center">
            <Plus className="mr-2 h-4 w-4" /> Add New Task
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={newTask.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Subject
                </label>
                <select
                  name="subject"
                  value={newTask.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                >
                  <option value="">Select Subject</option>
                  {subjects.map(subject => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Deadline
                </label>
                <input
                  type="date"
                  name="deadline"
                  value={newTask.deadline}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Priority
                </label>
                <select
                  name="priority"
                  value={newTask.priority}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                >
                  {priorityOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Estimated Time (minutes)
              </label>
              <input
                type="number"
                name="estimatedMinutes"
                value={newTask.estimatedMinutes}
                onChange={handleInputChange}
                min="1"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Adding...
                </>
              ) : (
                <>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Task
                </>
              )}
            </button>
          </form>
        </div>

        {/* Edit Task Form (if editing) */}
        {editingTaskId !== null && (
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4 flex items-center">
              <Edit3 className="mr-2 h-4 w-4" /> Edit Task
            </h2>
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={editTask.title}
                    onChange={handleEditChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={editTask.subject}
                    onChange={handleEditChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  >
                    <option value="">Select Subject</option>
                    {subjects.map(subject => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Deadline
                  </label>
                  <input
                    type="date"
                    name="deadline"
                    value={editTask.deadline}
                    onChange={handleEditChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Priority
                  </label>
                  <select
                    name="priority"
                    value={editTask.priority}
                    onChange={handleEditChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  >
                    {priorityOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Estimated Time (minutes)
                </label>
                <input
                  type="number"
                  name="estimatedMinutes"
                  value={editTask.estimatedMinutes}
                  onChange={handleEditChange}
                  min="1"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={cancelEditing}
                  className="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition disabled:opacity-50 flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tasks List */}
        <div className="space-y-6">
          {/* Pending Tasks */}
          {!editingTaskId && (
            <>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 flex items-center">
                <CalendarCheck className="mr-2 h-4 w-4" /> Pending Tasks ({pendingTasks.length})
              </h2>
              {pendingTasks.length === 0 ? (
                <div className="text-center py-8">
                  <MessageSquare className="mx-auto h-8 w-8 text-gray-400 mb-3" />
                  <p className="text-gray-600 dark:text-gray-300">
                    No pending tasks. Add a new task to get started!
                  </p>
                  <button
                    onClick={() => window.scrollTo(0, 0)}
                    className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition"
                  >
                    <Plus className="mr-2 h-4 w-4" /> Add First Task
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {pendingTasks.map(task => (
                    <div
                      key={task.id}
                      className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 p-5 flex items-start space-x-4"
                    >
                      <div className="flex-shrink-0 flex items-center">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => handleToggle(task.id)}
                          className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-baseline">
                          <span className="text-lg font-medium text-gray-900 dark:text-gray-100">
                            {task.title}
                          </span>
                          <span className="ml-2 px-2 py-0.5 text-xs font-medium rounded-full {task.priority === 'low' ? 'bg-green-100 text-green-800' : task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}">
                            {task.priority}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400">
                          <span>
                            <CalendarCheck className="mr-1 h-3 w-3" /> {task.subject}
                          </span>
                          <span>
                            <Clock className="mr-1 h-3 w-3" /> {task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No date'}
                          </span>
                          <span>
                            <MessageSquare className="mr-1 h-3 w-3" /> {task.estimatedMinutes} min
                          </span>
                        </div>
                      </div>
                      <div className="flex items-end space-x-2">
                        <button
                          onClick={() => startEditing(task)}
                          className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(task.id)}
                          className="text-gray-500 hover:text-red-600 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* Completed Tasks */}
          {!editingTaskId && (
            <>
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 flex items-center">
                <CheckCircle className="mr-2 h-4 w-4" /> Completed Tasks ({completedTasks.length})
              </h2>
              {completedTasks.length === 0 ? (
                <div className="text-center py-8">
                  <AlertTriangle className="mx-auto h-8 w-8 text-gray-400 mb-3" />
                  <p className="text-gray-600 dark:text-gray-300">
                    No completed tasks yet. Complete some tasks to see them here!
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {completedTasks.map(task => (
                    <div
                      key={task.id}
                      className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 p-5 flex items-start space-x-4 opacity-90"
                    >
                      <div className="flex-shrink-0 flex items-center">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => handleToggle(task.id)}
                          className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-baseline">
                          <span className="text-lg font-medium text-gray-500 line-through dark:text-gray-400">
                            {task.title}
                          </span>
                          <span className="ml-2 px-2 py-0.5 text-xs font-medium rounded-full {task.priority === 'low' ? 'bg-green-100 text-green-800' : task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}">
                            {task.priority}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400">
                          <span>
                            <CalendarCheck className="mr-1 h-3 w-3" /> {task.subject}
                          </span>
                          <span>
                            <Clock className="mr-1 h-3 w-3" /> {task.deadline ? new Date(task.deadline).toLocaleDateString() : 'No date'}
                          </span>
                          <span>
                            <MessageSquare className="mr-1 h-3 w-3" /> {task.estimatedMinutes} min
                          </span>
                        </div>
                      </div>
                      <div className="flex items-end space-x-2">
                        <button
                          onClick={() => startEditing(task)}
                          className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(task.id)}
                          className="text-gray-500 hover:text-red-600 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Planner;