import React, { useState, useEffect } from 'react';
import { apis } from '../api/endpoints';
import BlogCard from '../components/BlogCard';
import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import { Tag } from 'lucide-react';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loadingCats, setLoadingCats] = useState(true);
  const [loadingBlogs, setLoadingBlogs] = useState(false);

  useEffect(() => {
    const fetchCats = async () => {
      setLoadingCats(true);
      try {
        const data = await apis.categories.getAll();
        const content = data.content || [];
        setCategories(content);
        if (content.length > 0) {
          setSelectedCategory(content[0].name);
        }
      } catch (err) {
        console.error("Categories fetch error:", err);
      } finally {
        setLoadingCats(false);
      }
    };
    fetchCats();
  }, []);

  useEffect(() => {
    if (!selectedCategory) return;
    const fetchBlogsByCategory = async () => {
      setLoadingBlogs(true);
      try {
        const data = await apis.blogs.getAll({}, { category: selectedCategory });
        setBlogs(data.content || []);
      } catch (err) {
        console.error("Blogs by category fetch error:", err);
      } finally {
        setLoadingBlogs(false);
      }
    };
    fetchBlogsByCategory();
  }, [selectedCategory]);

  return (
    <div className="container" style={{ paddingTop: '2.5rem' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '0.5rem' }}>Categories</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Explore articles across different topics and technical disciplines</p>
      </header>

      {loadingCats ? (
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} style={{ height: '50px', width: '120px', backgroundColor: 'var(--border-color)', borderRadius: 'var(--radius-sm)' }} />
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
          {categories.map(cat => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className="btn"
              style={{
                backgroundColor: selectedCategory === cat.name ? 'var(--accent)' : 'var(--bg-secondary)',
                color: selectedCategory === cat.name ? 'var(--accent-text)' : 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '24px',
                padding: '0.5rem 1.25rem',
                fontSize: '0.95rem'
              }}
            >
              {cat.name} ({cat.blogCount || 0})
            </button>
          ))}
        </div>
      )}

      {loadingBlogs ? (
        <SkeletonLoader count={3} />
      ) : blogs.length === 0 ? (
        <EmptyState 
          title="No Articles in this Category" 
          message={`No articles have been tagged with ${selectedCategory} yet.`} 
        />
      ) : (
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)' }}>
            Articles in {selectedCategory}
          </h2>
          <div className="blog-grid" style={{ marginTop: 0 }}>
            {blogs.map(post => (
              <BlogCard key={post.commonFields?.id || post.id} post={post} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
