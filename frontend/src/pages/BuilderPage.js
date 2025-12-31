import React from "react";
import ResumeForm from "../components/ResumeForm";

function BuilderPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="mb-4">Create Your Professional Resume</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Build an ATS-optimized resume that gets you noticed by recruiters and hiring managers.
        </p>
      </div>
      <ResumeForm />
    </div>
  );
}

export default BuilderPage;
