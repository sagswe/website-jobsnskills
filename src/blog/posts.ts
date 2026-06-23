import matter from 'gray-matter'

export interface BlogPostMeta {
  slug: string
  title: string
  date: string
  author: string
  excerpt: string
  tags: string[]
  featuredImage?: string
  readingTime: number
}

export interface BlogPost extends BlogPostMeta {
  content: string
}

/**
 * All blog post slugs. Each slug corresponds to a .md file in src/blog/posts/.
 * Add a new entry here when you create a new markdown post.
 */
const slugs: string[] = [
  'hello-world',
  'building-apis-fastapi',
  'machine-learning-basics',
  'data-pipelines-etl',
  'python-decorators-guide',
]

/** Cache for loaded posts */
let cachedPosts: BlogPost[] | null = null

// Pre-load all markdown files using Vite's ?raw import
const postFiles = import.meta.glob('./posts/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function parsePost(slug: string, raw: string): BlogPost {
  const { data, content } = matter(raw)

  return {
    slug,
    title: data.title || slug,
    date: data.date || new Date().toISOString().split('T')[0],
    author: data.author || 'Team JobsNSkills',
    excerpt: data.excerpt || '',
    tags: data.tags || [],
    featuredImage: data.featuredImage || undefined,
    readingTime: data.readingTime || Math.max(1, Math.ceil(content.split(/\s+/).length / 200)),
    content,
  }
}

function buildCache(): BlogPost[] {
  if (cachedPosts) return cachedPosts

  cachedPosts = slugs
    .map((slug) => {
      const key = `./posts/${slug}.md`
      const raw = postFiles[key]
      if (!raw) return null
      return parsePost(slug, raw)
    })
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return cachedPosts
}

export function getAllPosts(): BlogPost[] {
  return buildCache()
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const key = `./posts/${slug}.md`
  const raw = postFiles[key]
  if (!raw) return undefined
  return parsePost(slug, raw)
}

export function getAllTags(): string[] {
  const tags = new Set<string>()
  for (const post of buildCache()) {
    for (const tag of post.tags) {
      tags.add(tag)
    }
  }
  return Array.from(tags).sort()
}
