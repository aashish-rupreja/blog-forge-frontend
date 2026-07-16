import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { apis } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';
import { Heart, MessageSquare, Calendar, Clock, ArrowLeft, Share2, Trash2 } from 'lucide-react';

const BlogDetails = () => {
  const { slug } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    const fetchBlogDetails = async () => {
      setLoading(true);
      try {
        const blogData = await apis.blogs.getBySlug(slug);
        setBlog(blogData);
        
        const commentData = await apis.comments.getByBlogSlug(slug);
        setComments(commentData.content || []);
      } catch (err) {
        toast.error("Failed to load article detail.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchBlogDetails();
  }, [slug]);

  const handleLike = async () => {
    if (!user) {
      toast.error("Please login to react to this article.");
      return;
    }
    
    try {
      await apis.blogs.like(slug, user);
      // reload details
      const blogData = await apis.blogs.getBySlug(slug);
      setBlog(blogData);
      toast.success("Reaction updated!");
    } catch (err) {
      toast.error("Failed to update reaction.");
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please login to post a comment.");
      return;
    }
    if (!newComment.trim()) return;

    setSubmittingComment(true);
    try {
      const added = await apis.comments.add(slug, newComment, user);
      setComments(prev => [...prev, added]);
      setNewComment('');
      toast.success("Comment added!");
    } catch (err) {
      toast.error("Failed to post comment.");
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await apis.comments.delete(commentId);
      setComments(prev => prev.filter(c => c.commonFields?.id !== commentId));
      toast.success("Comment deleted");
    } catch (err) {
      toast.error("Failed to delete comment");
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  if (loading) return <LoadingSpinner fullPage={true} message="Loading reading view..." />;
  if (!blog) return <EmptyState title="Article Not Found" message="The article you are looking for does not exist or has been removed." />;

  const dateStr = blog.commonFields?.createdAt || blog.publishedOn || new Date().toISOString();
  const formattedDate = new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const categoryName = (blog.categories && blog.categories.length > 0)
    ? blog.categories[0]
    : 'General';

  return (
    <div className="reading-layout">
      {/* Back button */}
      <button onClick={() => navigate(-1)} className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', border: 'none', background: 'none', color: 'var(--text-secondary)' }}>
        <ArrowLeft size={16} /> Back
      </button>

      {/* Header */}
      <header className="blog-detail-header">
        <span style={{ 
          backgroundColor: 'var(--accent-light)', 
          color: 'var(--accent)', 
          padding: '0.25rem 0.75rem', 
          borderRadius: '20px',
          fontSize: '0.8rem',
          fontWeight: '700',
          textTransform: 'uppercase',
          display: 'inline-block',
          marginBottom: '1rem'
        }}>
          {categoryName}
        </span>
        <h1 className="blog-detail-title">{blog.title}</h1>
        
        {/* Author Metadata Info */}
        <div style={{ display: 'flex', alignItems: 'center', justifycontent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginTop: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <img 
              src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${blog.authorUsername}`} 
              alt={blog.authorUsername} 
              style={{ width: '3rem', height: '3rem', borderRadius: '50%' }}
            />
            <div>
              <Link to={`/profile/${blog.authorUsername}`} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600', fontSize: '1rem' }}>
                @{blog.authorUsername}
              </Link>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Author on BlogForge</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Calendar size={14} /> {formattedDate}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={14} /> {blog.readingTime || '5 min read'}</span>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      <img src={blog.coverImage || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800"} alt={blog.title} className="blog-detail-cover" />

      {/* Body Content */}
      <article className="blog-body-content" style={{ marginBottom: '3rem' }}>
        {blog.content?.split('\n\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </article>

      {/* Tags */}
      {blog.tags && blog.tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
          {blog.tags.map(tag => (
            <Link 
              key={tag} 
              to={`/tags?tag=${tag}`} 
              style={{ 
                fontSize: '0.85rem', 
                color: 'var(--text-secondary)', 
                backgroundColor: 'var(--bg-tertiary)',
                padding: '0.35rem 0.75rem',
                borderRadius: '20px',
                textDecoration: 'none',
                fontWeight: '500'
              }}
            >
              #{tag}
            </Link>
          ))}
        </div>
      )}

      {/* Action Buttons: Like / Share */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
        <button onClick={handleLike} className="btn btn-outline" style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <Heart size={18} style={{ fill: (blog.reactions && blog.reactions.includes(user?.username)) ? '#ef4444' : 'none', color: (blog.reactions && blog.reactions.includes(user?.username)) ? '#ef4444' : 'inherit' }} />
          <span>Like ({blog.likeCount || 0})</span>
        </button>
        <button onClick={handleShare} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Share2 size={18} /> Share
        </button>
      </div>

      {/* Comments Section */}
      <section style={{ borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MessageSquare size={22} /> Discussion ({comments.length})
        </h3>

        {/* Comment Form */}
        <form onSubmit={handleCommentSubmit} style={{ marginBottom: '2rem' }}>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="form-input"
            rows="4"
            placeholder="Add to the conversation..."
            style={{ resize: 'vertical', marginBottom: '1rem', width: '100%', fontFamily: 'inherit' }}
            required
          />
          <button type="submit" className="btn btn-primary" disabled={submittingComment}>
            {submittingComment ? 'Submitting...' : 'Post Comment'}
          </button>
        </form>

        {/* Comments List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {comments.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', textAlign: 'center', padding: '1rem' }}>No comments yet. Share your thoughts!</p>
          ) : (
            comments.map(comment => (
              <div key={comment.commonFields?.id || comment.id} style={{ display: 'flex', gap: '1rem', backgroundColor: 'var(--bg-secondary)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <img 
                  src={comment.profilePicLink || `https://api.dicebear.com/7.x/adventurer/svg?seed=${comment.owner}`} 
                  alt={comment.owner} 
                  style={{ width: '2.25rem', height: '2.25rem', borderRadius: '50%' }}
                />
                <div style={{ flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <div>
                      <span style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-primary)' }}>@{comment.owner}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '0.5rem' }}>
                        {new Date(comment.commonFields?.createdAt || comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    {user && (user.username === comment.owner || user.role === 'ROLE_ADMIN') && (
                      <button 
                        onClick={() => handleDeleteComment(comment.commonFields?.id || comment.id)} 
                        style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer', padding: '0.25rem' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{comment.comment}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default BlogDetails;
