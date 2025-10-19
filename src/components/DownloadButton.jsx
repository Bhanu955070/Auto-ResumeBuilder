import React from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const DownloadButton = () => {
  const downloadPDF = async () => {
    const resume = document.getElementById("resume");
    if (!resume) return;

    const canvas = await html2canvas(resume, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = 210;
    const margin = 10;
    const imgProps = pdf.getImageProperties(imgData);
    const imgWidth = pageWidth - margin * 2;
    const imgHeight = (imgProps.height * imgWidth) / imgProps.width;
    pdf.addImage(imgData, "PNG", margin, margin, imgWidth, imgHeight);
    pdf.save("My_Resume.pdf");
  };

  return (
    <button onClick={downloadPDF} className="bg-blue-600 text-white px-6 py-2 rounded-lg">
      Download as PDF
    </button>
  );
};

export default DownloadButton;
