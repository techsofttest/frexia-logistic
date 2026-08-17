"use client";

import { JobPosting } from "@/lib/careersData";

interface JobApplicationModalProps {
  selectedJob: JobPosting | null;
  isSubmitted: boolean;
  formData: {
    fullName: string;
    email: string;
    phone: string;
    coverNote: string;
    resumeFile: File | null;
  };
  setFormData: React.Dispatch<
    React.SetStateAction<{
      fullName: string;
      email: string;
      phone: string;
      coverNote: string;
      resumeFile: File | null;
    }>
  >;
  handleCloseModal: () => void;
  handleSubmit: (e: React.FormEvent) => void;
}

export default function JobApplicationModal({
  selectedJob,
  isSubmitted,
  formData,
  setFormData,
  handleCloseModal,
  handleSubmit,
}: JobApplicationModalProps) {
  if (!selectedJob) return null;

  return (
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
  );
}
