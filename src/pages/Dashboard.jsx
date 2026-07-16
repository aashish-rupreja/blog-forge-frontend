import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { apis } from '../api/endpoints';
import { Link, useNavigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';
import toast from 'react-hot-toast';
import { BookOpen, Heart, Eye, FileText, Plus, Trash2, Edit3, Award, ExternalLink } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [myBlogs, setMyBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [motivation, setMotivation] = useState('');
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const data = await apis.blogs.getAll({}, { author: user.username });
        setMyBlogs(data.content || []);
      } catch (err) {
        console.error("Dashboard data fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, [user]);

  const handleDelete = async (slug) => {
    if (!window.confirm("Are you sure you want to delete this article?")) return;
    try {
      await apis.blogs.delete(slug);
      setMyBlogs(prev => prev.filter(b => b.slug !== slug));
      toast.success("Blog deleted successfully!");
    } catch (err) {
      toast.error("Failed to delete blog.");
    }
  };

  const handleApplyToBecomeAuthor = async (e) => {
    e.preventDefault();
    if (!motivation.trim()) return;
    setApplying(true);
    try {
      await apis.authorApplications.submit({ motivation });
      toast.success("Application submitted successfully!");
      setShowApplyModal(false);
      setMotivation('');
    } catch (err) {
      toast.error("Failed to submit application.");
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <LoadingSpinner fullPage={true} message="Loading your dashboard..." />;

  // Calculate statistics
  const totalBlogs = myBlogs.length;
  const totalLikes = myBlogs.reduce((sum, b) => sum + (b.likesCount || 0), 0);
  const totalViews = myBlogs.reduce((sum, b) => sum + (b.viewsCount || 0), 0);
  const totalComments = myBlogs.reduce((sum, b) => sum + ((b.comments || []).length), 0);

  return (
    <div className="container" style={{ paddingTop: '2.5rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem' }}>Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome back, <strong style={{ color: 'var(--text-primary)' }}>{user?.name}</strong>. Here's your blog overview.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => setShowApplyModal(true)} className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={16} /> Become Author
          </button>
          <Link to="/editor" className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plus size={16} /> Write Post
          </Link>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="dashboard-grid">
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon"><BookOpen size={24} /></div>
          <div className="dashboard-stat-info">
            <h4>Total Posts</h4>
            <p>{totalBlogs}</p>
          </div>
        </div>
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon"><Heart size={24} /></div>
          <div className="dashboard-stat-info">
            <h4>Likes Received</h4>
            <p>{totalLikes}</p>
          </div>
        </div>
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon"><Eye size={24} /></div>
          <div className="dashboard-stat-info">
            <h4>Article Views</h4>
            <p>{totalViews}</p>
          </div>
        </div>
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon"><FileText size={24} /></div>
          <div className="dashboard-stat-info">
            <h4>Comments</h4>
            <p>{totalComments}</p>
          </div>
        </div>
      </div>

      {/* Posts Table */}
      <section style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)' }}>My Published Articles</h2>
        
        {myBlogs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>You haven't written any articles yet.</p>
            <Link to="/editor" className="btn btn-primary">Create Your First Post</Link>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                  <th style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>TITLE</th>
                  <th style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>CATEGORY</th>
                  <th style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>DATE</th>
                  <th style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600' }}>STATS</th>
                  <th style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600', textAlign: 'right' }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {myBlogs.map(blog => (
                  <tr key={blog.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1rem' }}>
                      <Link to={`/blog/${blog.slug}`} style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        {blog.title} <ExternalLink size={12} className="text-muted" />
                      </Link>
                    </td>
                    <td style={{ padding: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      <span style={{ backgroundColor: 'var(--bg-tertiary)', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.8rem' }}>
                        {blog.category}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      <span style={{ marginRight: '0.75rem' }}>❤️ {blog.likesCount || 0}</span>
                      <span>👁️ {blog.viewsCount || 0}</span>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                        <Link to={`/editor?edit=${blog.slug}`} className="btn btn-outline" style={{ padding: '0.35rem', borderRadius: '4px' }}>
                          <Edit3 size={15} />
                        </Link>
                        <button onClick={() => handleDelete(blog.slug)} className="btn btn-danger" style={{ padding: '0.35rem', borderRadius: '4px' }}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Become Author Modal */}
      <Modal isOpen={showApplyModal} onClose={() => setShowApplyModal(false)} title="Become an Author">
        <form onSubmit={handleApplyToBecomeAuthor}>
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label">Why do you want to become a writer on BlogForge?</label>
            <textarea
              value={motivation}
              onChange={(e) => setMotivation(e.target.value)}
              className="form-input"
              rows="5"
              placeholder="Tell us about your technical writing experience or topics you want to write about..."
              required
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <button type="button" onClick={() => setShowApplyModal(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={applying}>
              {applying ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

export default Dashboard;
