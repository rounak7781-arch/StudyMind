import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';

import Dashboard from './pages/Dashboard';
import Assistant from './pages/Assistant';
import Summarizer from './pages/Summarizer';
import QuizGenerator from './pages/QuizGenerator';
import QuestionGenerator from './pages/QuestionGenerator';
import Planner from './pages/Planner';
import Notes from './pages/Notes';
import Analytics from './pages/Analytics';
import Profile from './pages/Profile';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <ToastProvider>
          <BrowserRouter>
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950">

              <Routes>

                {/* PUBLIC ROUTES */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* PROTECTED ROUTES */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <div className="min-h-screen flex">
                        <Sidebar />
                        <div className="flex-1 flex flex-col">
                          <Header />
                          <main className="flex-1 overflow-auto">
                            <Dashboard />
                          </main>
                        </div>
                      </div>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/assistant"
                  element={
                    <ProtectedRoute>
                      <div className="min-h-screen flex">
                        <Sidebar />
                        <div className="flex-1 flex flex-col">
                          <Header />
                          <main className="flex-1 overflow-auto">
                            <Assistant />
                          </main>
                        </div>
                      </div>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/summarizer"
                  element={
                    <ProtectedRoute>
                      <div className="min-h-screen flex">
                        <Sidebar />
                        <div className="flex-1 flex flex-col">
                          <Header />
                          <main className="flex-1 overflow-auto">
                            <Summarizer />
                          </main>
                        </div>
                      </div>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/quiz"
                  element={
                    <ProtectedRoute>
                      <div className="min-h-screen flex">
                        <Sidebar />
                        <div className="flex-1 flex flex-col">
                          <Header />
                          <main className="flex-1 overflow-auto">
                            <QuizGenerator />
                          </main>
                        </div>
                      </div>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/questions"
                  element={
                    <ProtectedRoute>
                      <div className="min-h-screen flex">
                        <Sidebar />
                        <div className="flex-1 flex flex-col">
                          <Header />
                          <main className="flex-1 overflow-auto">
                            <QuestionGenerator />
                          </main>
                        </div>
                      </div>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/planner"
                  element={
                    <ProtectedRoute>
                      <div className="min-h-screen flex">
                        <Sidebar />
                        <div className="flex-1 flex flex-col">
                          <Header />
                          <main className="flex-1 overflow-auto">
                            <Planner />
                          </main>
                        </div>
                      </div>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/notes"
                  element={
                    <ProtectedRoute>
                      <div className="min-h-screen flex">
                        <Sidebar />
                        <div className="flex-1 flex flex-col">
                          <Header />
                          <main className="flex-1 overflow-auto">
                            <Notes />
                          </main>
                        </div>
                      </div>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/analytics"
                  element={
                    <ProtectedRoute>
                      <div className="min-h-screen flex">
                        <Sidebar />
                        <div className="flex-1 flex flex-col">
                          <Header />
                          <main className="flex-1 overflow-auto">
                            <Analytics />
                          </main>
                        </div>
                      </div>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <div className="min-h-screen flex">
                        <Sidebar />
                        <div className="flex-1 flex flex-col">
                          <Header />
                          <main className="flex-1 overflow-auto">
                            <Profile />
                          </main>
                        </div>
                      </div>
                    </ProtectedRoute>
                  }
                />

                {/* FALLBACK */}
                <Route path="*" element={<Navigate to="/login" replace />} />

              </Routes>

            </div>
          </BrowserRouter>
        </ToastProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;