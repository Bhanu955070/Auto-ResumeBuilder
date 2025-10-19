import React, { useContext } from "react";
import { ResumeContext } from "../context/ResumeContext";

const FormSection = () => {
  const { resumeData, setResumeData } = useContext(ResumeContext);

  const handleChange = (e) => {
    setResumeData({ ...resumeData, [e.target.name]: e.target.value });
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md space-y-4">
      <h2 className="text-xl font-bold text-gray-800 mb-2">Enter Your Details</h2>

      <input name="name" value={resumeData.name} onChange={handleChange}
        className="border rounded p-2 w-full" placeholder="Full Name" />

      <input name="email" value={resumeData.email} onChange={handleChange}
        className="border rounded p-2 w-full" placeholder="Email" />

      <input name="phone" value={resumeData.phone} onChange={handleChange}
        className="border rounded p-2 w-full" placeholder="Phone" />

      <textarea name="education" value={resumeData.education} onChange={handleChange}
        className="border rounded p-2 w-full" placeholder="Education" rows="3" />

      <textarea name="experience" value={resumeData.experience} onChange={handleChange}
        className="border rounded p-2 w-full" placeholder="Experience" rows="3" />

      <textarea name="skills" value={resumeData.skills} onChange={handleChange}
        className="border rounded p-2 w-full" placeholder="Skills (comma separated)" rows="2" />
    </div>
  );
};

export default FormSection;
