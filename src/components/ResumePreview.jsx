import React, { useContext } from "react";
import { ResumeContext } from "../context/ResumeContext";

const ResumePreview = () => {
  const { resumeData } = useContext(ResumeContext);

  return (
    <div id="resume" className="p-6 bg-gray-50 rounded-2xl shadow-md w-full">
      <h1 className="text-2xl font-bold text-blue-700">{resumeData.name || "Your Name"}</h1>
      <p className="text-gray-700">{resumeData.email}</p>
      <p className="text-gray-700 mb-3">{resumeData.phone}</p>

      <h2 className="font-semibold text-lg text-gray-800 mt-4">Education</h2>
      <p>{resumeData.education}</p>

      <h2 className="font-semibold text-lg text-gray-800 mt-4">Experience</h2>
      <p>{resumeData.experience}</p>

      <h2 className="font-semibold text-lg text-gray-800 mt-4">Skills</h2>
      <p>{resumeData.skills}</p>
    </div>
  );
};

export default ResumePreview;
