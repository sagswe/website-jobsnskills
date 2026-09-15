import { Link } from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'

const SAMPLE_POSTS = [
  {
    slug: 'transformer-block',
    title: 'Inside a Transformer Block',
    excerpt: 'A code-first, shape-by-shape tour of causal multi-head attention, feed-forward networks, residual paths, and pre-normalization.',
    date: '2026-09-15',
    tags: ['transformers', 'pytorch', 'ai'],
  },
  {
    slug: 'hello-world',
    title: 'Getting Started with Python: Your First Week',
    excerpt: 'A practical guide to kickstart your Python programming journey with hands-on exercises and real-world examples.',
    date: '2026-06-01',
    tags: ['python', 'beginners', 'programming'],
  },
  {
    slug: 'building-apis-fastapi',
    title: 'Building Your First REST API with FastAPI',
    excerpt: 'Learn how to build a production-ready REST API using FastAPI, from setup to deployment, with automatic OpenAPI documentation.',
    date: '2026-06-05',
    tags: ['python', 'fastapi', 'web-development'],
  },
  {
    slug: 'machine-learning-basics',
    title: 'Machine Learning Basics: Your First Classification Model',
    excerpt: 'Build your first ML classifier with scikit-learn and learn the fundamental concepts of supervised learning.',
    date: '2026-05-28',
    tags: ['machine-learning', 'python', 'ai'],
  },
  {
    slug: 'data-pipelines-etl',
    title: 'Data Pipelines 101: Building Robust ETL with Python',
    excerpt: 'Learn how to design and build production-ready data pipelines using Python, from extracting raw data to loading transformed insights.',
    date: '2026-05-20',
    tags: ['data-engineering', 'python', 'etl'],
  },
  {
    slug: 'python-decorators-guide',
    title: 'Python Decorators Demystified: From Basics to Advanced Patterns',
    excerpt: 'Master Python decorators with real-world examples — from simple function wrappers to class-based decorators.',
    date: '2026-05-12',
    tags: ['python', 'advanced', 'programming'],
  },
]

interface BlogListProps {
  theme: 'dark' | 'light'
  toggleTheme: () => void
  introComplete: boolean
}

export default function BlogList({ theme, toggleTheme, introComplete }: BlogListProps) {
  return (
    <>
      <Nav theme={theme} toggleTheme={toggleTheme} introComplete={introComplete} />
      <main className="blog-page">
        <div className="container">
          {/* Header */}
          <div className="blog-header">
            <span className="section-tag">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
                <path d="M8 7h8M8 11h6" />
              </svg>
              Blog
            </span>
            <h1 className="section-title">Welcome to Blog</h1>
            <p className="section-sub">
              Explore our collection of articles on Python, AI/ML, data engineering, and full-stack development.
              Whether you are a beginner or looking to level up, there is something here for you.
            </p>
          </div>

          {/* Welcome message */}
          <div className="blog-welcome">
            <div className="blog-welcome-card">
              <div className="blog-welcome-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <p>
                Welcome to the <strong>JobsNSkills blog</strong> — your go-to resource for practical tutorials,
                industry insights, and learning guides in <strong>Python</strong>, <strong>AI/ML</strong>,
                <strong> Data Engineering</strong>, and <strong>Full Stack Development</strong>.
                Browse our latest articles below and level up your skills!
              </p>
            </div>
          </div>

          {/* Sample blog links */}
          <div className="blog-links-section">
            <h2 className="blog-links-title">Latest Articles</h2>
            <div className="blog-links-list">
              {SAMPLE_POSTS.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="blog-link-card"
                >
                  <div className="blog-link-meta">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                  </div>
                  <h3 className="blog-link-title">{post.title}</h3>
                  <p className="blog-link-excerpt">{post.excerpt}</p>
                  <div className="blog-link-tags">
                    {post.tags.map((tag) => (
                      <span key={tag} className="badge">{tag}</span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
