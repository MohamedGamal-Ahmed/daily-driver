import { ExternalLink, Rss } from "lucide-react"
import { mockArticles } from "@/features/news-feed/lib/mock-articles"

export function TechFeedSection() {
  return (
    <div className="w-full mt-10">
      <div className="flex items-center justify-between mb-4 px-1">
        <h3 className="dashboard-card-title border-none !p-0">
          <Rss className="w-3.5 h-3.5 inline-block mr-1.5 opacity-60" />
          Tech Feed
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockArticles.map((article) => (
          <a
            key={article.id}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-4 rounded-sm border border-transparent hover:border-app-border hover:bg-bg-secondary/40 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-primary font-medium group-hover:text-app-accent transition-colors line-clamp-2 leading-relaxed">
                  {article.title}
                </p>
                <div className="flex items-center gap-2 mt-2.5">
                  <span className="text-[10px] font-mono text-text-tertiary uppercase tracking-wider">
                    {article.source}
                  </span>
                  <span className="text-[10px] text-text-tertiary">·</span>
                  <span className="text-[10px] font-mono text-text-tertiary">
                    {article.publishedAt}
                  </span>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-text-tertiary flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}