import { Link, useParams, useNavigate } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Nav from './Nav'
import Footer from './Footer'
import { getPostBySlug } from '../blog/posts'

interface BlogPostProps {
  theme: 'dark' | 'light'
  toggleTheme: () => void
  introComplete: boolean
}

export default function BlogPost({ theme, toggleTheme, introComplete }: BlogPostProps) {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const post = slug ? getPostBySlug(slug) : undefined

  if (!post) {
    return (
      <>
        <Nav theme={theme} toggleTheme={toggleTheme} introComplete={introComplete} />
        <main className="blog-page">
          <div className="container blog-not-found">
            <span className="section-tag">404</span>
            <h1 className="section-title">Post not found</h1>
            <p className="section-sub">The blog post you're looking for doesn't exist or has been removed.</p>
            <Link to="/blog" className="btn btn-primary" style={{ marginTop: 24 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              Back to Blog
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Nav theme={theme} toggleTheme={toggleTheme} introComplete={introComplete} />
      <main className="blog-page">
        <article className="container blog-article">
          {/* Back link */}
          <button
            className="blog-back-btn"
            onClick={() => navigate('/blog')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </button>

          {/* Article header */}
          <header className="blog-article-header">
            <div className="blog-card-meta">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              <span className="blog-card-read">{post.readingTime} min read</span>
              <span className="blog-card-author">By {post.author}</span>
            </div>
            <h1 className="blog-article-title">{post.title}</h1>
            <div className="blog-card-tags">
              {post.tags.map((tag) => (
                <span key={tag} className="badge">{tag}</span>
              ))}
            </div>
          </header>

          {/* Featured image */}
          {post.featuredImage && (
            <div className="blog-article-image">
              <img
                src={post.featuredImage}
                alt={post.title}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none'
                }}
              />
            </div>
          )}

          {/* Article content */}
          <div className="blog-article-content markdown-body">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                // Custom image rendering
                img: ({ src, alt, node: _node, children: _children, ...props }) => (
                  <span className="markdown-image-wrapper">
                    <img
                      src={src}
                      alt={alt || ''}
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none'
                      }}
                      {...props}
                    />
                    {alt && <span className="markdown-image-caption">{alt}</span>}
                  </span>
                ),
                // Custom link rendering (open in new tab for external)
                a: ({ href, children, node: _node, ...props }) => {
                  const isExternal = href?.startsWith('http')
                  return (
                    <a
                      href={href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      {...props}
                    >
                      {children}
                    </a>
                  )
                },
              }}
            />
          </div>

          {/* Footer */}
          <div className="blog-article-footer">
            <Link to="/blog" className="btn btn-ghost">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              All Articles
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
