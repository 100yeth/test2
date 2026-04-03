import ReportCard from "./ReportCard";
import { reports } from "@/lib/data";

export default function ReportsSection() {
  return (
    <section id="reports" className="py-20 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-violet-400 uppercase mb-2">
              In-Depth
            </p>
            <h2 className="font-sora text-3xl sm:text-4xl font-bold text-white">
              REPORTS
            </h2>
          </div>
          <a
            href="#"
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            View All →
          </a>
        </div>

        {/* 2-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reports.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      </div>
    </section>
  );
}
