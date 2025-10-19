import React from "react";
import { ResumeProvider } from "./context/ResumeContext";
import FormSection from "./components/FormSection";
import ResumePreview from "./components/ResumePreview";
import DownloadButton from "./components/DownloadButton";

const App = () => {
  return (
    <ResumeProvider>
      <div className="min-h-screen flex flex-col items-center p-6 bg-gray-100">
        <h1 className="text-4xl font-bold text-blue-800 mb-8">Resume Builder</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl">
          <FormSection />
          <div className="flex flex-col items-center space-y-6">
            <ResumePreview />
            <DownloadButton />
          </div>
        </div>
      </div>
    </ResumeProvider>
  );
};

export default App;
