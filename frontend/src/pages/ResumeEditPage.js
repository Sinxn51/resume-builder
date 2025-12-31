import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api";

function ResumeEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/api/resume/${id}`).then(res => {
      const r = res.data;
      setForm({
        name: r.name || "",
        email: r.email || "",
        phone: r.phone || "",
        education: r.education || "",
        skills: (r.skills || []).join(', '),
        experience: r.experience || "",
        projects: r.projects || "",
        aboutYourself: r.aboutYourself || "",
      });
    }).catch(err => setError(err?.response?.data?.error || "Failed to load"));
  }, [id]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        skills: form.skills.split(',').map(s => s.trim()).filter(Boolean)
      };
      await api.put(`/api/resume/${id}`, payload);
      navigate(`/resumes/${id}`);
    } catch (err) {
      setError(err?.response?.data?.error || "Failed to update");
    }
  };

  if (error) return <div className="card">{error}</div>;
  if (!form) return <div className="card">Loading...</div>;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2>Edit Resume</h2>
        <Link to={`/resumes/${id}`} className="link">Cancel</Link>
      </div>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="input" name="name" value={form.name} onChange={onChange} placeholder="Name" required />
        <input className="input" name="email" value={form.email} onChange={onChange} placeholder="Email" required />
        <input className="input" name="phone" value={form.phone} onChange={onChange} placeholder="Phone" />
        <input className="input" name="education" value={form.education} onChange={onChange} placeholder="Education" />
        <input className="input" name="skills" value={form.skills} onChange={onChange} placeholder="Skills (comma separated)" required />
        <textarea className="textarea" name="experience" value={form.experience} onChange={onChange} placeholder="Experience" />
        <textarea className="textarea" name="projects" value={form.projects} onChange={onChange} placeholder="Projects" />
        <textarea className="textarea" name="aboutYourself" value={form.aboutYourself} onChange={onChange} placeholder="About Yourself" />
        <button className="btn" type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default ResumeEditPage;
