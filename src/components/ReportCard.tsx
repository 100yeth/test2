import Image from "next/image";
import { Report } from "@/lib/data";

interface ReportCardProps {
  report: Report;
}

export default function ReportCard({ report }: ReportCardProps) {
  return (
    <article className="group flex flex-col bg-[#111111] rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={report.thumbnail}
          alt={report.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute top-4 left-4">
          <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-indigo-600/80 backdrop-blur-sm text-white border border-indigo-500/40">
            {report.tag}
          </span>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs text-gray-500 mb-3">{report.date}</p>
        <h3 className="font-sora text-lg font-bold text-white leading-snug mb-3 group-hover:text-violet-200 transition-colors">
          {report.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 flex-1 mb-5">
          {report.summary}
        </p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
          <div className="flex items-center">
            {report.authors.map((author, i) => (
              <Image
                key={author.name}
                src={author.avatar}
                alt={author.name}
                width={28}
                height={28}
                className="rounded-full ring-2 ring-[#111111]"
                style={{ marginLeft: i > 0 ? "-8px" : "0" }}
              />
            ))}
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">
              {report.authors.map((a) => a.name).join(", ")}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
