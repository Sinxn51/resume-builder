import React, { useState } from "react";
import api from "../api";

function ResumeForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    skills: "",
    experience: "",
    projects: "",
    aboutYourself: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/api/resume", {
        ...formData,
        skills: formData.skills.split(",").map(s => s.trim()).filter(Boolean)
      });
      alert("Resume Created with ATS Score: " + response.data.atsScore);
    } catch (err) {
      const msg = err?.response?.data?.error || err?.message || "Unknown error";
      alert("Failed to create resume: " + msg);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
          <input type="text" name="name" placeholder="John Doe" className="input" onChange={handleChange} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
          <input type="email" name="email" placeholder="john@example.com" className="input" onChange={handleChange} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
          <input type="text" name="phone" placeholder="+1 (555) 123-4567" className="input" onChange={handleChange} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Education</label>
          <input type="text" name="education" placeholder="Bachelor's in Computer Science" className="input" onChange={handleChange} />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Skills *</label>
          <input type="text" name="skills" placeholder="JavaScript, React, Node.js, Python, SQL" className="input" onChange={handleChange} required />
          <p className="text-sm text-gray-500 mt-1">Separate skills with commas</p>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Projects</label>
          <input type="text" name="projects" placeholder="E-commerce website, Mobile app, Data analysis tool" className="input" onChange={handleChange} />
        </div>
      </div>
      
      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Work Experience</label>
        <textarea name="experience" placeholder="Software Engineer at Tech Corp (2020-2023)&#10;- Developed web applications using React and Node.js&#10;- Led a team of 3 developers&#10;- Improved system performance by 40%" className="textarea" rows="4" onChange={handleChange}></textarea>
      </div>
      
      
      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Professional Summary *</label>
        <textarea name="aboutYourself" placeholder="Experienced software engineer with 5+ years of experience in full-stack development..." className="textarea" rows="3" onChange={handleChange} required></textarea>
      </div>
      
      <div className="mt-8 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          <p>💡 <strong>ATS Score:</strong> Based on your skills and experience completeness</p>
        </div>
        <button type="submit" className="btn">Create Resume</button>
      </div>
    </form>
  );
}

export default ResumeForm;
