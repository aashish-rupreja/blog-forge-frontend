import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { apis } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { ArrowLeft, Save, Sparkles } from 'lucide-react';

const BlogEditor = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editSlug = searchParams.get('edit');

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Development');
  const [tagsInput, setTagsInput] = useState('');
  const [coverImage, setCoverImage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (editSlug) {
      const fetchBlogForEdit = async () => {
        setFetching(true);
        try {
          const blog = await apis.blogs.getBySlug(editSlug);
          if (blog.author.username !== user.username) {
            toast.error("You are not authorized to edit this article.");
            navigate('/dashboard');
            return;
          }
          setTitle(blog.title);
          setContent(blog.content);
          setCategory(blog.category);
          setTagsInput((blog.tags || []).join(', '));
          setCoverImage(blog.coverImage || '');
        } catch (err) {
          toast.error("Failed to load article details for editing.");
        } finally {
          setFetching(false);
        }
      };
      fetchBlogForEdit();
    }
  }, [editSlug, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      toast.error("Title and Content are required!");
      return;
    }

    // Process tags
    const tags = tagsInput
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag !== '');

    const blogData = {
      title,
      content,
      category,
      tags,
      coverImage: coverImage.trim() || undefined
    };

    setLoading(true);
    try {
      if (editSlug) {
        await apis.blogs.update(editSlug, blogData);
        toast.success("Article updated successfully!");
      } else {
        await apis.blogs.create(blogData, user);
        toast.success("Article published successfully!");
      }
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.message || "Failed to save article.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <LoadingSpinner fullPage={true} message="Loading article editor..." />;

  return (
    <div className="container" style={{ paddingTop: '2.5rem', maxWidth: '800px' }}>
      
      {/* Back button */}
      <button onClick={() => navigate('/dashboard')} className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', border: 'none', background: 'none', color: 'var(--text-secondary)' }}>
        <ArrowLeft size={16} /> Back to Dashboard
      </button>

      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Sparkles size={28} className="text-muted" /> 
          {editSlug ? 'Edit Article' : 'Write a New Article'}
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Draft and publish your technical thoughts and insights.</p>
      </header>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'var(--bg-secondary)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', marginBottom: '3rem' }}>
        
        {/* Title */}
        <div className="form-group">
          <label className="form-label" htmlFor="title">Article Title</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-input"
            placeholder="e.g. A Deep Dive into Spring Boot Actuator"
            style={{ fontSize: '1.2rem', fontWeight: '600' }}
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {/* Category */}
          <div className="form-group">
            <label className="form-label" htmlFor="category">Category</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="form-input"
              style={{ height: '2.6rem' }}
            >
              <option value="Development">Development</option>
              <option value="Security">Security</option>
              <option value="Design">Design</option>
              <option value="DevOps">DevOps</option>
            </select>
          </div>

          {/* Tags */}
          <div className="form-group">
            <label className="form-label" htmlFor="tags">Tags (Comma-separated)</label>
            <input
              type="text"
              id="tags"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="form-input"
              placeholder="React, Java, Webdev"
            />
          </div>
        </div>

        {/* Cover Image URL */}
        <div className="form-group">
          <label className="form-label" htmlFor="coverImage">Cover Image URL (Optional)</label>
          <input
            type="url"
            id="coverImage"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            className="form-input"
            placeholder="https://images.unsplash.com/photo-..."
          />
        </div>

        {/* Content Body */}
        <div className="form-group">
          <label className="form-label" htmlFor="content">Article Content (Markdown support)</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="form-input"
            rows="15"
            placeholder="Write your article body here... Use double carriage return for paragraphs."
            style={{ resize: 'vertical', fontFamily: 'var(--font-mono)', fontSize: '0.95rem', lineHeight: '1.6' }}
            required
          />
        </div>

        {/* Action button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginTop: '1rem' }}>
          <button type="button" onClick={() => navigate('/dashboard')} className="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} disabled={loading}>
            <Save size={16} /> {loading ? 'Saving...' : (editSlug ? 'Save Changes' : 'Publish Article')}
          </button>
        </div>

      </form>
    </div>
  );
};

export default BlogEditor;
