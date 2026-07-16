import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apis } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import BlogCard from '../components/BlogCard';
import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';
import { Calendar, Plus, Check } from 'lucide-react';

const UserProfile = () => {
  const { username } = useParams();
  const { user: currentUser } = useAuth();
  
  const [profile, setProfile] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followingLoading, setFollowingLoading] = useState(false);

  useEffect(() => {
    const fetchProfileData = async () => {
      setLoading(true);
      try {
        const profileData = await apis.users.getProfile(username);
        setProfile(profileData);
        
        const blogsData = await apis.blogs.getAll({}, { author: username });
        setBlogs(blogsData.content || []);
        
        // Mock follow state check
        setIsFollowing(localStorage.getItem(`following_${username}`) === 'true');
      } catch (err) {
        toast.error("Failed to load user profile");
      } finally {
        setLoading(false);
      }
    };
    
    fetchProfileData();
  }, [username]);

  const handleFollowToggle = async () => {
    if (!currentUser) {
      toast.error("Please login to follow this writer");
      return;
    }
    
    setFollowingLoading(true);
    try {
      if (isFollowing) {
        await apis.authors.unfollow(username);
        localStorage.setItem(`following_${username}`, 'false');
        setIsFollowing(false);
        toast.success(`Unfollowed ${username}`);
      } else {
        await apis.authors.follow(username);
        localStorage.setItem(`following_${username}`, 'true');
        setIsFollowing(true);
        toast.success(`Following ${username}`);
      }
    } catch (err) {
      toast.error("Failed to toggle follow status");
    } finally {
      setFollowingLoading(false);
    }
  };

  if (loading) return <div className="container" style={{ paddingTop: '3rem' }}><SkeletonLoader count={1} type="paragraph" /><SkeletonLoader count={2} /></div>;
  if (!profile) return <EmptyState title="User Not Found" message="The user profile you are trying to view does not exist." />;

  const isOwnProfile = currentUser && currentUser.username === username;
  const displayName = profile.firstName 
    ? `${profile.firstName} ${profile.lastName || ''}`.trim() 
    : profile.username;

  const joinedDateStr = profile.commonFields?.createdAt || new Date().toISOString();
  const formattedJoinedDate = new Date(joinedDateStr).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="container" style={{ paddingTop: '3rem' }}>
      
      {/* Profile Header Card */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '2.5rem',
        backgroundColor: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '2.5rem',
        marginBottom: '3rem'
      }}>
        <img 
          src={profile.profilePicLink || `https://api.dicebear.com/7.x/adventurer/svg?seed=${username}`} 
          alt={displayName} 
          style={{ width: '6.5rem', height: '6.5rem', borderRadius: '50%', border: '4px solid var(--border-color)' }}
        />
        <div style={{ flexGrow: 1 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem', marginBottom: '0.75rem' }}>
            <h1 style={{ fontSize: '2.25rem', margin: 0 }}>{displayName}</h1>
            <span style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>@{profile.username}</span>
            
            {/* Follow/Edit Action */}
            {!isOwnProfile ? (
              <button 
                onClick={handleFollowToggle} 
                disabled={followingLoading}
                className="btn" 
                style={{ 
                  backgroundColor: isFollowing ? 'var(--bg-tertiary)' : 'var(--accent)', 
                  color: isFollowing ? 'var(--text-primary)' : 'var(--accent-text)',
                  borderRadius: '20px',
                  padding: '0.4rem 1.25rem',
                  fontSize: '0.85rem'
                }}
              >
                {isFollowing ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Check size={14} /> Following</span>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Plus size={14} /> Follow</span>
                )}
              </button>
            ) : (
              <Link to="/settings" className="btn btn-outline" style={{ borderRadius: '20px', padding: '0.4rem 1.25rem', fontSize: '0.85rem' }}>
                Edit Profile
              </Link>
            )}
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: '650px', marginBottom: '1.25rem' }}>
            {profile.bio || "This writer hasn't added a bio yet."}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Calendar size={15} /> Joined {formattedJoinedDate}</span>
          </div>
        </div>
      </div>

      {/* Published Blogs Section */}
      <section>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
          Published Articles ({blogs.length})
        </h2>
        {blogs.length === 0 ? (
          <EmptyState 
            title="No Published Articles" 
            message={isOwnProfile ? "You haven't written any articles yet. Create your first post now!" : `${profile.name || username} hasn't published any articles yet.`}
            action={isOwnProfile && <Link to="/editor" className="btn btn-primary">Write an Article</Link>}
          />
        ) : (
          <div className="blog-grid" style={{ marginTop: 0 }}>
            {blogs.map(post => (
              <BlogCard key={post.commonFields?.id || post.id} post={post} />
            ))}
          </div>
        )}
      </section>
      
    </div>
  );
};

export default UserProfile;
