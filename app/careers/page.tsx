"use client";

import { useState } from "react";
import InnerPageBanner from "@/components/global/InnerPageBanner";
import GetInTouch from "@/components/home/GetInTouch";

interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  requirements: string[];
}

const jobOpenings: JobPosting[] = [
  {
    id: "job-1",
    title: "Senior Air Freight Operations Executive",
    department: "Air Cargo Division",
    location: "Dubai, UAE",
    type: "Full-Time",
    experience: "4-6 Years",
    description:
      "We are seeking an experienced Air Freight Operations Specialist to manage priority booking, airline carrier negotiations, charter freight clearance, and time-critical AOG shipments.",
    requirements: [
      "4+ years experience in air freight cargo forwarding and airport customs procedures.",
      "In-depth knowledge of IATA regulations and dangerous goods handling.",
      "Proven track record managing airline booking and rate negotiation.",
    ],
  },
  {
    id: "job-2",
    title: "Ocean Freight Pricing & Procurement Manager",
    department: "Sea Logistics Division",
    location: "Dubai, UAE",
    type: "Full-Time",
    experience: "5+ Years",
    description:
      "Drive strategic ocean carrier relationships, FCL/LCL rate procurement, and container shipment optimization across global trade routes.",
    requirements: [
      "Extensive background in ocean carrier procurement & contract management.",
      "Strong understanding of FCL/LCL container shipping dynamics.",
      "Excellent analytical skills and client relationship management.",
    ],
  },
  {
    id: "job-3",
    title: "Customs Clearance & Documentation Specialist",
    department: "Compliance & Brokerage",
    location: "Dubai Ports & Airports",
    type: "Full-Time",
    experience: "3-5 Years",
    description:
      "Responsible for preparing import/export clearance documentation, HS code classification, and liaison with customs border authorities for rapid cargo release.",
    requirements: [
      "Certified UAE customs clearance card / experience with Mirsal 2 / port portals.",
      "Expert knowledge of HS code classifications and duty structure.",
      "Ability to handle time-sensitive customs clearance under tight deadlines.",
    ],
  },
  {
    id: "job-4",
    title: "Key Account Manager - Supply Chain Logistics",
    department: "Business Development",
    location: "Dubai, UAE",
    type: "Full-Time",
    experience: "3+ Years",
    description:
      "Expand our strategic enterprise client base in Aerospace, Energy, and Pharma sectors while delivering custom 3PL/4PL supply chain proposals.",
    requirements: [
      "Proven B2B sales track record in freight forwarding or logistics.",
      "Strong communication skills and consultative selling approach.",
      "Bachelor's degree in Logistics, Business Admin, or related field.",
    ],
  },
];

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
      {/* 1. Inner Page Banner */}
      <InnerPageBanner
        title={"Build Your Career at"}
        titleHighlight={"Frexia Logistic LLC"}
        description={
          "Join a dynamic team of global logistics professionals powering international trade across Air, Sea, Land, and Supply Chain technology."
        }
        bgImage="/banner/b1.jpg"
      />

      {/* 2. Open Positions Listing */}
      <section className="w-full bg-gray-50 text-frexia-dark py-20 px-16 md:px-24">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-frexia-blue text-xs font-bold tracking-widest uppercase mb-3 block">
              Join Our Team
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-800">
              Current Career <span className="text-frexia-blue">Opportunities</span>
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mt-4">
              Explore our current job openings below and take the next step in your logistics career.
            </p>
          </div>

          {/* Job List Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {jobOpenings.map((job) => (
              <div
                key={job.id}
                className="bg-white border border-gray-100 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col"
              >
                <div className="flex-grow flex flex-col gap-5">
                  {/* Department & Metadata Tags */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3.5 py-1 bg-frexia-blue-light text-frexia-blue text-xs font-bold rounded-full whitespace-nowrap">
                      {job.department}
                    </span>
                    <span className="text-slate-500 text-xs font-semibold flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-frexia-blue shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4.418 0-8-7.582-8-12a8 8 0 1 1 16 0c0 4.418-3.582 12-8 12z" />
                        <circle cx="12" cy="9" r="2.5" />
                      </svg>
                      {job.location}
                    </span>
                    <span className="text-slate-500 text-xs font-semibold flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-frexia-blue shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {job.type}
                    </span>
                    <span className="text-slate-500 text-xs font-semibold flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-frexia-blue shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                      </svg>
                      {job.experience}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2.5">
                    <h3 className="font-heading font-bold text-2xl text-slate-800 leading-snug">{job.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{job.description}</p>
                  </div>

                  {/* Key Requirements */}
                  <div className="pt-2 space-y-2">
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                      Key Requirements:
                    </span>
                    <div className="space-y-1.5">
                      {job.requirements.map((req, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                          <span className="text-frexia-blue font-bold mt-0.5">•</span>
                          <span className="leading-normal">{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <button
                    onClick={() => handleApplyClick(job)}
                    className="w-full px-7 py-3.5 bg-frexia-blue text-white rounded-xl font-bold text-sm hover:bg-frexia-blue-hover active:scale-95 transition-all duration-300 shadow-md cursor-pointer flex items-center justify-center gap-2"
                  >
                    Apply Now
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white text-frexia-dark rounded-3xl max-w-2xl w-full p-8 md:p-10 shadow-2xl relative border border-gray-100 my-8">
            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              ✕
            </button>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <span className="text-frexia-blue text-xs font-bold uppercase tracking-widest block mb-1">
                    Job Application
                  </span>
                  <h3 className="font-heading font-bold text-2xl md:text-3xl text-slate-800">
                    {selectedJob.title}
                  </h3>
                  <p className="text-gray-500 text-xs mt-1">
                    {selectedJob.department} • {selectedJob.location}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-frexia-blue text-sm text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-frexia-blue text-sm text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+971 50 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-frexia-blue text-sm text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Upload Resume (PDF/DOC) *
                    </label>
                    <input
                      type="file"
                      required
                      accept=".pdf,.doc,.docx"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          resumeFile: e.target.files ? e.target.files[0] : null,
                        })
                      }
                      className="w-full text-xs text-gray-500 file:mr-3 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-frexia-blue-light file:text-frexia-blue hover:file:bg-frexia-blue hover:file:text-white file:transition-colors file:cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Cover Note / Brief Pitch (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly introduce yourself and why you're a great fit for this role..."
                    value={formData.coverNote}
                    onChange={(e) => setFormData({ ...formData, coverNote: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-frexia-blue text-sm text-slate-800"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-6 py-3 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-frexia-blue text-white rounded-xl font-bold text-sm hover:bg-frexia-blue-hover active:scale-95 transition-all shadow-md cursor-pointer"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            ) : (
              /* Success Confirmation */
              <div className="flex flex-col items-center text-center gap-4 py-8">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-2xl">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-heading font-bold text-3xl text-slate-800">
                  Application Submitted!
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-md">
                  Thank you, <span className="font-bold text-slate-800">{formData.fullName}</span>. We have received your application for{" "}
                  <span className="font-bold text-frexia-blue">{selectedJob.title}</span>. Our recruitment team will review your resume and be in touch soon.
                </p>
                <button
                  onClick={handleCloseModal}
                  className="mt-4 px-8 py-3 bg-frexia-blue text-white rounded-xl font-bold text-sm hover:bg-frexia-blue-hover transition-colors shadow-md cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. Get In Touch */}
      <GetInTouch />
    </main>
  );
}
