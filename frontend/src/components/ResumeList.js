import React, { useEffect, useState } from "react";
import axios from "axios";

function ResumeList() {
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    axios.get("/api/resume").then((res) => setResumes(res.data));
  }, []);

  return (
    <div className="card">
      <h2 className="mb-4">Saved Resumes</h2>
      {resumes.length === 0 && <p className="text-gray-500">No resumes yet.</p>}
      {resumes.map((resume) => (
        <div key={resume.id} className="border-b py-2">
          <p><strong>{resume.name}</strong> ({resume.email})</p>
          <p>ATS Score: <span className="font-semibold">{resume.atsScore}</span></p>
        </div>
      ))}
    </div>
  );
}

export default ResumeList;
