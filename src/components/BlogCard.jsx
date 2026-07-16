import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MessageSquare, Calendar, Clock } from 'lucide-react';

const BlogCard = ({ post }) => {
  const dateStr = post.commonFields?.createdAt || post.publishedOn || new Date().toISOString();
  const formattedDate = new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const categoryName = (post.categories && post.categories.length > 0) 
    ? post.categories[0] 
    : 'General';

  return (
    <article className="blog-card">
      <Link to={`/blog/${post.slug}`}>
        <img 
          src={post.coverImage || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800"} 
          alt={post.title} 
          className="blog-card-img" 
          loading="lazy"
        />
      </Link>
      
      <div className="blog-card-content">
        <div className="blog-card-meta">
          <span style={{ 
            backgroundColor: 'var(--accent-light)', 
            color: 'var(--accent)', 
            padding: '0.15rem 0.6rem', 
            borderRadius: '20px',
            fontSize: '0.7rem',
            fontWeight: '700',
            textTransform: 'uppercase'
          }}>
            {categoryName}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Calendar size={12} /> {formattedDate}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Clock size={12} /> {post.readingTime || '5 min read'}
          </span>
        </div>

        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: '700' }}>
          <Link to={`/blog/${post.slug}`} className="blog-card-title">
            {post.title}
          </Link>
        </h3>

        <p className="blog-card-excerpt">
          {post.excerpt || post.content?.substring(0, 120) + '...'}
        </p>

        {/* Tag chips */}
        {post.tags && post.tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem' }}>
            {post.tags.slice(0, 3).map(tag => (
              <Link 
                key={tag} 
                to={`/tags?tag=${tag}`} 
                style={{ 
                  fontSize: '0.75rem', 
                  color: 'var(--text-muted)', 
                  backgroundColor: 'var(--bg-tertiary)',
                  padding: '0.15rem 0.5rem',
                  borderRadius: '4px',
                  textDecoration: 'none'
                }}
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}

        <div className="blog-card-footer">
          <Link to={`/profile/${post.authorUsername}`} className="author-chip" style={{ textDecoration: 'none' }}>
            <img 
              src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${post.authorUsername || 'anonymous'}`} 
              alt={post.authorUsername} 
              className="author-avatar"
            />
            <span className="author-name">@{post.authorUsername || 'anonymous'}</span>
          </Link>

          <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Heart size={14} style={{ fill: post.likeCount > 0 ? 'currentColor' : 'none' }} /> {post.likeCount || 0}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <MessageSquare size={14} /> {post.commentCount || 0}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
