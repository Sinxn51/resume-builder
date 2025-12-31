import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import BuilderPage from "./pages/BuilderPage";
import ResumesPage from "./pages/ResumesPage";
import ResumeDetailPage from "./pages/ResumeDetailPage";
import ResumeEditPage from "./pages/ResumeEditPage";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <header className="bg-white shadow-lg border-b border-gray-200">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link to="/" className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AI Resume Builder
            </Link>
            <nav className="space-x-6">
              <Link to="/builder" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Create Resume</Link>
              <Link to="/resumes" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">My Resumes</Link>
            </nav>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-6 py-8">
          <Routes>
            <Route path="/" element={<Navigate to="/builder" replace />} />
            <Route path="/builder" element={<BuilderPage />} />
            <Route path="/resumes" element={<ResumesPage />} />
            <Route path="/resumes/:id" element={<ResumeDetailPage />} />
            <Route path="/resumes/:id/edit" element={<ResumeEditPage />} />
            <Route path="*" element={<Navigate to="/builder" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
