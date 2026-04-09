import { ExternalLink } from "lucide-react"
import { mockArticles } from "../lib/mock-articles"

export function NewsFeedWidget() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-medium tracking-[0.1em] text-text-secondary uppercase">
          Reading List
        </h3>
        <span className="text-[10px] font-mono text-text-tertiary uppercase">
          {mockArticles.length} articles
        </span>
      </div>

      <div className="space-y-3">
        {mockArticles.map((article) => (
          <a
            key={article.id}
            href={article.url}
            className="block group"
          >
            <div className="flex items-start justify-between gap-2 py-2 px-3 rounded-sm border border-transparent hover:border-app-border hover:bg-bg-secondary transition-colors">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-primary group-hover:text-app-accent transition-colors line-clamp-2">
                  {article.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] font-mono text-text-tertiary uppercase">
                    {article.source}
                  </span>
                  <span className="text-[10px] text-text-tertiary">·</span>
                  <span className="text-[10px] font-mono text-text-tertiary">
                    {article.publishedAt}
                  </span>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-text-tertiary flex-shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
