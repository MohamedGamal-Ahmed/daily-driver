export type Article = {
  id: string
  title: string
  source: string
  url: string
  publishedAt: string
}

export const mockArticles: Article[] = [
  {
    id: "1",
    title: "The Future of Developer Productivity Tools",
    source: "Dev Weekly",
    url: "#",
    publishedAt: "2h ago",
  },
  {
    id: "2",
    title: "Building Habits That Stick: A Developer's Guide",
    source: "Productivity Pro",
    url: "#",
    publishedAt: "4h ago",
  },
  {
    id: "3",
    title: "Deep Work in the Age of AI",
    source: "Tech Insights",
    url: "#",
    publishedAt: "1d ago",
  },
]
