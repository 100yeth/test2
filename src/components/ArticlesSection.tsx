import ArticleCard from "./ArticleCard";
import { articles } from "@/lib/data";

export default function ArticlesSection() {
  const [featured, ...rest] = articles;

  return (
    <section id="articles" className="py-20 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-violet-400 uppercase mb-2">
              Latest
            </p>
            <h2 className="font-sora text-3xl sm:text-4xl font-bold text-white">
              ARTICLES
            </h2>
          </div>
          <a
            href="#"
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            View All →
          </a>
        </div>

        {/* Featured Article */}
        <div className="mb-8">
          <ArticleCard article={featured} featured />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.slice(0, 6).map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
