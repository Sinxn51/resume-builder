import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";

function ResumeDetailPage() {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [error, setError] = useState("");
  const [loadingCompanies, setLoadingCompanies] = useState(false);

  useEffect(() => {
    api.get(`/api/resume/${id}`)
      .then(res => setResume(res.data))
      .catch(err => setError(err?.response?.data?.error || "Failed to load resume"));
  }, [id]);

  const fetchCompanies = async () => {
    setLoadingCompanies(true);
    try {
      const res = await api.get(`/api/resume/${id}/companies`);
      setCompanies(res.data.companies);
    } catch (err) {
      console.error('Failed to fetch companies:', err);
    } finally {
      setLoadingCompanies(false);
    }
  };

  if (error) {
    return <div className="card">{error}</div>;
  }

  if (!resume) {
    return <div className="card">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">{resume.name}</h2>
          <div className="space-x-3">
            <Link to={`/resumes/${id}/edit`} className="btn-secondary">Edit</Link>
            <Link to="/resumes" className="link">← Back to Resumes</Link>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
            <p className="font-medium">{resume.email}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Phone</label>
            <p className="font-medium">{resume.phone || 'Not provided'}</p>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">Education</label>
            <p className="font-medium whitespace-pre-wrap">{resume.education || 'Not provided'}</p>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">Skills</label>
            <div className="flex flex-wrap gap-2">
              {(resume.skills || []).map((skill, index) => (
                <span key={index} className="badge">{skill}</span>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">Work Experience</label>
            <p className="font-medium whitespace-pre-wrap">{resume.experience || 'Not provided'}</p>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">Projects</label>
            <p className="font-medium whitespace-pre-wrap">{resume.projects || 'Not provided'}</p>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">Professional Summary</label>
            <p className="font-medium whitespace-pre-wrap">{resume.aboutYourself || 'Not provided'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">ATS Score</label>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-blue-600">{resume.atsScore}</span>
              <span className="text-sm text-gray-500">/ 100</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">Company Suggestions</h3>
          <button 
            onClick={fetchCompanies} 
            disabled={loadingCompanies}
            className="btn"
          >
            {loadingCompanies ? 'Loading...' : 'Get Suggestions'}
          </button>
        </div>
        
        {companies.length > 0 ? (
          <div>
            <p className="text-gray-600 mb-4">Based on your skills, consider applying to these companies:</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {companies.map((company, index) => (
                <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
                  <span className="font-medium text-blue-800">{company}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-gray-500">Click "Get Suggestions" to see companies that match your skills.</p>
        )}
      </div>
    </div>
  );
}

export default ResumeDetailPage;
