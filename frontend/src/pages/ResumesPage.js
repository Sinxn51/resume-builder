import React, { useEffect, useState } from "react";
import api from "../api";
import { Link, useNavigate } from "react-router-dom";

function ResumesPage() {
  const [resumes, setResumes] = useState([]);
  const navigate = useNavigate();

  const fetchResumes = () => {
    api.get("/api/resume").then((res) => setResumes(res.data));
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  const onDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      await api.delete(`/api/resume/${id}`);
      fetchResumes();
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="mb-4">My Resumes</h1>
        <p className="text-gray-600 text-lg">Manage and view your created resumes</p>
      </div>
      
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Saved Resumes ({resumes.length})</h2>
          <button className="btn" onClick={() => navigate('/builder')}>+ Create New Resume</button>
        </div>
        
        {resumes.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📄</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No resumes yet</h3>
            <p className="text-gray-500 mb-6">Create your first professional resume to get started</p>
            <button className="btn" onClick={() => navigate('/builder')}>Create Your First Resume</button>
          </div>
        ) : (
          <div className="grid gap-4">
            {resumes.map((resume) => (
              <div key={resume.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{resume.name}</h3>
                    <p className="text-gray-600 mb-2">{resume.email}</p>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">ATS Score:</span>
                        <span className="font-semibold text-blue-600">{resume.atsScore}/100</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">Skills:</span>
                        <span className="text-sm">{resume.skills?.length || 0} listed</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Link to={`/resumes/${resume.id}`} className="btn-secondary">View</Link>
                    <Link to={`/resumes/${resume.id}/edit`} className="btn-secondary">Edit</Link>
                    <button 
                      className="text-red-600 hover:text-red-800 font-medium transition-colors" 
                      onClick={() => onDelete(resume.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumesPage;
