"use client";

import { FileText, Download, CheckCircle } from "lucide-react";

const REPORT_FILE = "/sample-report.pdf";
const REPORT_DOWNLOAD_NAME = "SkillKwiz-Sample-Assessment-Report.pdf";

const REPORT_ITEMS = [
  {
    title: "Technical Skills Assessment Report",
    category: "Software Engineering",
    filename: "SkillKwiz-Technical-Assessment-Sample.pdf",
  },
  {
    title: "Full-Stack Developer Benchmark Report",
    category: "Web & Cloud",
    filename: "SkillKwiz-FullStack-Benchmark-Sample.pdf",
  },
  {
    title: "Biometric Identity & Integrity Summary",
    category: "Security Verification",
    filename: "SkillKwiz-Security-Verification-Sample.pdf",
  },
  {
    title: "Candidate Percentile Comparison Sheet",
    category: "HR Analytics",
    filename: "SkillKwiz-Percentile-Comparison-Sample.pdf",
  },
];

export default function SampleReportsSection() {
  return (
    <section
      id="reports"
      className="py-10 md:py-12 bg-white border-y border-gray-100"
      aria-label="Sample assessment reports"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-1.5">
              Verified Sample Reports
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl">
              Explore what employers receive after every authenticated SkillKwiz
              assessment. Click any report link below or use the View Report
              button to download a sample PDF immediately.
            </p>
          </div>
          <a
            href={REPORT_FILE}
            download={REPORT_DOWNLOAD_NAME}
            className="inline-flex items-center justify-center gap-2 shrink-0 bg-[#00418d] text-white px-6 py-2.5 rounded-full font-semibold text-sm sm:text-base hover:bg-[#042578] transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            View Report
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {REPORT_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-blue-100 bg-[#f8fbff] p-4 flex flex-col justify-between hover:border-[#2a8bea] hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#00418d] uppercase tracking-wide mb-2">
                  <FileText className="w-4 h-4 text-[#2a8bea]" />
                  <span>{item.category}</span>
                </div>
                <a
                  href={REPORT_FILE}
                  download={item.filename}
                  className="block text-sm sm:text-base font-semibold text-[#0066cc] hover:text-[#00418d] underline underline-offset-2 mb-3 leading-snug"
                >
                  {item.title}
                </a>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-blue-100/80 text-xs">
                <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                  <CheckCircle className="w-3.5 h-3.5" />
                  PDF Ready
                </span>
                <a
                  href={REPORT_FILE}
                  download={item.filename}
                  className="inline-flex items-center gap-1 text-[#0066cc] hover:text-[#00418d] font-semibold hover:underline"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
