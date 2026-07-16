import React, { useState, useEffect } from 'react';
import { apis } from '../api/endpoints';
import BlogCard from '../components/BlogCard';
import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Sparkles, TrendingUp } from 'lucide-react';

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const blogsData = await apis.blogs.getAll({}, selectedCategory ? { category: selectedCategory } : {});
        setBlogs(blogsData.content || []);
        
        const catData = await apis.categories.getAll();
        setCategories(catData.content || []);
        
        const tagData = await apis.tags.getAll();
        setTags(tagData.content || []);
      } catch (err) {
        console.error("Home page data load error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedCategory]);

  return (
    <div className="container" style={{ paddingTop: '2.5rem' }}>
      
      {/* Hero Section */}
      <section style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        textAlign: 'center', 
        padding: '4rem 1rem', 
        backgroundColor: 'var(--bg-secondary)', 
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        marginBottom: '3rem'
      }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--accent-light)', color: 'var(--accent)', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '700', marginBottom: '1.5rem' }}>
          <Sparkles size={14} /> SHARE YOUR TECH JOURNEY
        </div>
        <h1 style={{ fontSize: '3rem', maxWidth: '800px', lineHeight: '1.15', marginBottom: '1rem' }}>
          Where developers and writers forge beautiful stories
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', maxWidth: '600px', marginBottom: '2rem' }}>
          Publish your findings, share your technical ideas, and connect with thousands of engineers around the world.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/editor" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Start Writing <ArrowRight size={16} />
          </Link>
          <a href="#posts" className="btn btn-secondary">Explore Articles</a>
        </div>
      </section>

      {/* Main Grid: Content & Sidebar */}
      <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }} id="posts">
        
        {/* Left side: Articles */}
        <div style={{ flex: '3 1 600px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontFamily: 'var(--font-serif)' }}>
              <BookOpen size={20} className="text-muted" /> 
              {selectedCategory ? `${selectedCategory} Articles` : 'Featured Articles'}
            </h2>
            {selectedCategory && (
              <button 
                onClick={() => setSelectedCategory(null)} 
                className="btn btn-secondary" 
                style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
              >
                Clear filter
              </button>
            )}
          </div>

          {loading ? (
            <SkeletonLoader count={3} />
          ) : blogs.length === 0 ? (
            <EmptyState 
              title="No Articles Found" 
              message={selectedCategory ? `There are no articles published under ${selectedCategory} yet.` : "No articles found in the platform."}
            />
          ) : (
            <div className="blog-grid" style={{ marginTop: 0 }}>
              {blogs.map(post => (
                <BlogCard key={post.commonFields?.id || post.id} post={post} />
              ))}
            </div>
          )}
        </div>

        {/* Right side: Sidebar (Categories & Tags) */}
        <div style={{ flex: '1 1 280px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Categories Card */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <TrendingUp size={16} /> Categories
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {categories.map(cat => (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.5rem 0.75rem',
                    backgroundColor: selectedCategory === cat.name ? 'var(--accent-light)' : 'transparent',
                    color: selectedCategory === cat.name ? 'var(--accent)' : 'var(--text-secondary)',
                    border: 'none',
                    borderRadius: 'var(--radius-sm)',
                    cursor: 'pointer',
                    fontWeight: '500',
                    textAlign: 'left',
                    width: '100%',
                    transition: 'var(--transition)'
                  }}
                >
                  <span>{cat.name}</span>
                  <span style={{ fontSize: '0.8rem', backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-muted)', padding: '0.1rem 0.4rem', borderRadius: '10px' }}>
                    {cat.blogCount || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Tags Cloud Card */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Trending Tags</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {tags.map(tag => (
                <Link
                  key={tag.name}
                  to={`/tags?tag=${tag.name}`}
                  style={{
                    backgroundColor: 'var(--bg-tertiary)',
                    color: 'var(--text-secondary)',
                    padding: '0.35rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    textDecoration: 'none',
                    fontWeight: '500',
                    transition: 'var(--transition)'
                  }}
                  onMouseEnter={(e) => { e.target.style.backgroundColor = 'var(--accent-light)'; e.target.style.color = 'var(--accent)'; }}
                  onMouseLeave={(e) => { e.target.style.backgroundColor = 'var(--bg-tertiary)'; e.target.style.color = 'var(--text-secondary)'; }}
                >
                  #{tag.name}
                </Link>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Home;
