import Image from "next/image";
import { Article } from "@/lib/data";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  if (featured) {
    return (
      <article className="group grid grid-cols-1 lg:grid-cols-2 gap-0 bg-[#111111] rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50">
        <div className="relative aspect-[16/10] lg:aspect-auto overflow-hidden">
          <Image
            src={article.thumbnail}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#111111]/20" />
        </div>
        <div className="flex flex-col justify-center p-8 lg:p-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-violet-500/15 text-violet-400 border border-violet-500/20">
              {article.category}
            </span>
            <span className="text-xs text-gray-500">{article.readTime}</span>
          </div>
          <h2 className="font-sora text-2xl lg:text-3xl font-bold text-white leading-tight mb-4 group-hover:text-violet-200 transition-colors">
            {article.title}
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3">
            {article.summary}
          </p>
          <div className="flex items-center gap-3 mt-auto">
            <Image
              src={article.author.avatar}
              alt={article.author.name}
              width={32}
              height={32}
              className="rounded-full ring-1 ring-white/10"
            />
            <div>
              <p className="text-sm font-medium text-white">{article.author.name}</p>
              <p className="text-xs text-gray-500">{article.date}</p>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col bg-[#111111] rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={article.thumbnail}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-400 border border-violet-500/20">
            {article.category}
          </span>
          <span className="text-xs text-gray-600">{article.readTime}</span>
        </div>
        <h3 className="font-sora text-base font-semibold text-white leading-snug mb-3 group-hover:text-violet-200 transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 flex-1 mb-4">
          {article.summary}
        </p>
        <div className="flex items-center gap-2 pt-3 border-t border-white/5">
          <Image
            src={article.author.avatar}
            alt={article.author.name}
            width={24}
            height={24}
            className="rounded-full ring-1 ring-white/10"
          />
          <span className="text-xs text-gray-400">{article.author.name}</span>
          <span className="text-gray-700 ml-auto text-xs">{article.date}</span>
        </div>
      </div>
    </article>
  );
}
