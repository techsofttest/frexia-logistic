"use client";

import { useState } from "react";
import InnerPageBanner from "@/components/global/InnerPageBanner";
import GetInTouch from "@/components/home/GetInTouch";
import JobOpeningsList from "@/components/careers/JobOpeningsList";
import JobApplicationModal from "@/components/careers/JobApplicationModal";
import { JobPosting } from "@/lib/careersData";

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    coverNote: "",
    resumeFile: null as File | null,
  });

  const handleApplyClick = (job: JobPosting) => {
    setSelectedJob(job);
    setIsSubmitted(false);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      coverNote: "",
      resumeFile: null,
    });
  };

  const handleCloseModal = () => {
    setSelectedJob(null);
    setIsSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <main className="flex flex-col min-h-screen w-full bg-white font-sans">
      <InnerPageBanner
        title={"Build Your Career at"}
        titleHighlight={"Frexia Logistic LLC"}
        description={
          "Join a dynamic team of global logistics professionals powering international trade across Air, Sea, Land, and Supply Chain technology."
        }
        bgImage="/banner/b1.jpg"
      />

      <JobOpeningsList onApplyClick={handleApplyClick} />

      <JobApplicationModal
        selectedJob={selectedJob}
        isSubmitted={isSubmitted}
        formData={formData}
        setFormData={setFormData}
        handleCloseModal={handleCloseModal}
        handleSubmit={handleSubmit}
      />

      <GetInTouch />
    </main>
  );
}
