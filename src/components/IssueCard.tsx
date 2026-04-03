import Image from "next/image";
import { Issue } from "@/lib/data";

interface IssueCardProps {
  issue: Issue;
}

export default function IssueCard({ issue }: IssueCardProps) {
  return (
    <article className="group flex-shrink-0 w-72 sm:w-80 flex flex-col bg-[#111111] rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={issue.thumbnail}
          alt={issue.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="320px"
        />
        <div className="absolute top-3 left-3">
          <span className="text-xs font-bold font-sora px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-sm text-violet-300 border border-violet-500/30">
            {issue.issueNumber}
          </span>
        </div>
      </div>
      <div className="flex flex-col flex-1 p-5">
        <p className="text-xs text-gray-500 mb-2">{issue.date}</p>
        <h3 className="font-sora text-sm font-semibold text-white leading-snug mb-3 group-hover:text-violet-200 transition-colors line-clamp-2">
          {issue.title}
        </h3>
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 flex-1 mb-4">
          {issue.summary}
        </p>
        <div className="flex items-center gap-2 pt-3 border-t border-white/5">
          <Image
            src={issue.author.avatar}
            alt={issue.author.name}
            width={24}
            height={24}
            className="rounded-full ring-1 ring-white/10"
          />
          <span className="text-xs text-gray-400">{issue.author.name}</span>
        </div>
      </div>
    </article>
  );
}
