import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { apis } from '../api/endpoints';
import BlogCard from '../components/BlogCard';
import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import { Hash } from 'lucide-react';

const Tags = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTag = searchParams.get('tag') || '';
  const [tags, setTags] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loadingTags, setLoadingTags] = useState(true);
  const [loadingBlogs, setLoadingBlogs] = useState(false);

  useEffect(() => {
    const fetchTags = async () => {
      setLoadingTags(true);
      try {
        const data = await apis.tags.getAll();
        setTags(data.content || []);
      } catch (err) {
        console.error("Tags fetch error:", err);
      } finally {
        setLoadingTags(false);
      }
    };
    fetchTags();
  }, []);

  useEffect(() => {
    if (!activeTag) return;
    const fetchBlogsByTag = async () => {
      setLoadingBlogs(true);
      try {
        const data = await apis.blogs.getAll({}, { tag: activeTag });
        setBlogs(data.content || []);
      } catch (err) {
        console.error("Blogs by tag fetch error:", err);
      } finally {
        setLoadingBlogs(false);
      }
    };
    fetchBlogsByTag();
  }, [activeTag]);

  return (
    <div className="container" style={{ paddingTop: '2.5rem' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '0.5rem' }}>Tags</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Explore articles through atomic keywords and topics</p>
      </header>

      {/* Tags Cloud */}
      {loadingTags ? (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} style={{ height: '32px', width: '80px', backgroundColor: 'var(--border-color)', borderRadius: '20px' }} />
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
          {tags.map(t => (
            <button
              key={t.name}
              onClick={() => setSearchParams({ tag: t.name })}
              className="btn"
              style={{
                backgroundColor: activeTag === t.name ? 'var(--accent-light)' : 'var(--bg-secondary)',
                color: activeTag === t.name ? 'var(--accent)' : 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
                borderColor: activeTag === t.name ? 'var(--accent)' : 'var(--border-color)',
                borderRadius: '20px',
                padding: '0.35rem 0.85rem',
                fontSize: '0.875rem'
              }}
            >
              #{t.name} ({t.blogCount || 0})
            </button>
          ))}
        </div>
      )}

      {/* Blogs Listing */}
      {activeTag ? (
        loadingBlogs ? (
          <SkeletonLoader count={2} />
        ) : blogs.length === 0 ? (
          <EmptyState 
            title="No Articles with this Tag" 
            message={`No articles are labeled with #${activeTag} yet.`} 
          />
        ) : (
          <div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Hash size={18} /> Articles tagged with {activeTag}
            </h2>
            <div className="blog-grid" style={{ marginTop: 0 }}>
              {blogs.map(post => (
                <BlogCard key={post.commonFields?.id || post.id} post={post} />
              ))}
            </div>
          </div>
        )
      ) : (
        <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Select a tag above to explore matching articles.</p>
        </div>
      )}
    </div>
  );
};

export default Tags;
