import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { apis } from '../api/endpoints';
import BlogCard from '../components/BlogCard';
import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import toast from 'react-hot-toast';
import { Search as SearchIcon, Filter, ArrowUpDown, ChevronLeft, ChevronRight, User, BookOpen } from 'lucide-react';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Categories & Tags metadata lists (for filter options)
  const [allCategories, setAllCategories] = useState([]);
  const [allTags, setAllTags] = useState([]);

  // Extract current parameters from searchParams (source of truth)
  const activeTab = searchParams.get('tab') || 'blogs';

  // Blogs Parameters
  const blogTitle = searchParams.get('title') || '';
  const blogAuthorName = searchParams.get('authorName') || '';
  const selectedCategories = new Set(searchParams.getAll('categories'));
  const selectedTags = new Set(searchParams.getAll('tags'));
  const blogSortBy = searchParams.get('blogSortBy') || 'uuid';
  const blogSortDir = searchParams.get('blogSortDir') || 'DESC';
  const blogPageNo = Number(searchParams.get('blogPage') || '1');
  const blogPageSize = Number(searchParams.get('blogSize') || '5');

  // Authors Parameters
  const authorQuery = searchParams.get('username') || '';
  const authorSortBy = searchParams.get('authorSortBy') || 'username';
  const authorSortDir = searchParams.get('authorSortDir') || 'ASC';
  const authorPageNo = Number(searchParams.get('authorPage') || '1');
  const authorPageSize = Number(searchParams.get('authorSize') || '5');

  // Results State
  const [blogsResult, setBlogsResult] = useState({ content: [], totalElements: 0, totalPages: 1 });
  const [loadingBlogs, setLoadingBlogs] = useState(false);
  
  const [authorsResult, setAuthorsResult] = useState({ content: [], totalElements: 0, totalPages: 1 });
  const [loadingAuthors, setLoadingAuthors] = useState(false);

  // Helper to update specific search parameters in the URL
  const updateParams = (paramsToUpdate) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      Object.entries(paramsToUpdate).forEach(([key, value]) => {
        if (value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0)) {
          next.delete(key);
        } else if (Array.isArray(value)) {
          next.delete(key);
          value.forEach(v => next.append(key, v));
        } else {
          next.set(key, value);
        }
      });
      return next;
    }, { replace: true });
  };

  // Switch tabs
  const handleTabChange = (tabName) => {
    setSearchParams({ tab: tabName }, { replace: true });
  };

  // Load Categories & Tags metadata once on page mount
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const catRes = await apis.categories.getAll();
        setAllCategories(catRes.content || []);
        
        const tagRes = await apis.tags.getAll();
        setAllTags(tagRes.content || []);
      } catch (err) {
        console.error("Error loading filter metadata:", err);
      }
    };
    fetchMetadata();
  }, []);

  // Fetch Blogs whenever filters, sorting, or pagination parameters in the URL change
  useEffect(() => {
    if (activeTab !== 'blogs') return;

    const fetchBlogs = async () => {
      setLoadingBlogs(true);
      try {
        const reqParams = {
          pageNo: blogPageNo,
          pageSize: blogPageSize,
          sortBy: blogSortBy,
          sortDirection: blogSortDir
        };
        const specParams = {
          title: blogTitle.trim() || undefined,
          authorName: blogAuthorName.trim() || undefined,
          categories: selectedCategories.size > 0 ? Array.from(selectedCategories) : undefined,
          tags: selectedTags.size > 0 ? Array.from(selectedTags) : undefined
        };

        const res = await apis.blogs.getAll(reqParams, specParams);
        setBlogsResult(res);
      } catch (err) {
        toast.error("Failed to load blog search results.");
      } finally {
        setLoadingBlogs(false);
      }
    };

    fetchBlogs();
  }, [activeTab, blogTitle, blogAuthorName, searchParams]);

  // Fetch Authors whenever author filters, sorting, or pagination parameters in the URL change
  useEffect(() => {
    if (activeTab !== 'authors') return;

    const fetchAuthors = async () => {
      setLoadingAuthors(true);
      try {
        const reqParams = {
          pageNo: authorPageNo,
          pageSize: authorPageSize,
          sortBy: authorSortBy,
          sortDirection: authorSortDir
        };
        const specParams = {
          username: authorQuery.trim() || undefined
        };

        const res = await apis.authors.getAll(reqParams, specParams);
        setAuthorsResult(res);
      } catch (err) {
        toast.error("Failed to load author search results.");
      } finally {
        setLoadingAuthors(false);
      }
    };

    fetchAuthors();
  }, [activeTab, authorQuery, authorSortBy, authorSortDir, authorPageNo, authorPageSize]);

  // Category checkbox handler
  const handleCategoryCheckboxChange = (catName) => {
    const nextCategories = new Set(selectedCategories);
    if (nextCategories.has(catName)) {
      nextCategories.delete(catName);
    } else {
      nextCategories.add(catName);
    }
    updateParams({ 
      categories: Array.from(nextCategories),
      blogPage: '1' // reset page to 1
    });
  };

  // Tag checkbox handler
  const handleTagCheckboxChange = (tagName) => {
    const nextTags = new Set(selectedTags);
    if (nextTags.has(tagName)) {
      nextTags.delete(tagName);
    } else {
      nextTags.add(tagName);
    }
    updateParams({
      tags: Array.from(nextTags),
      blogPage: '1' // reset page to 1
    });
  };

  return (
    <div className="container" style={{ paddingTop: '2.5rem' }}>
      
      {/* Page Header */}
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <SearchIcon size={28} className="text-muted" /> Search Hub
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Explore articles and find technical writers on the platform.</p>
      </header>

      {/* Tabs Switcher */}
      <div className="tabs-container" style={{ marginBottom: '2.5rem' }}>
        <button 
          onClick={() => handleTabChange('blogs')} 
          className={`tab-btn ${activeTab === 'blogs' ? 'active' : ''}`}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <BookOpen size={16} /> Blogs ({blogsResult.totalElements})
        </button>
        <button 
          onClick={() => handleTabChange('authors')} 
          className={`tab-btn ${activeTab === 'authors' ? 'active' : ''}`}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <User size={16} /> Authors ({authorsResult.totalElements})
        </button>
      </div>

      {/* Tab Contents: Blogs Search */}
      {activeTab === 'blogs' && (
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          
          {/* Left panel: Filters & Sorting (as per Specification design) */}
          <aside style={{ flex: '1 1 280px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.5rem', alignSelf: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <Filter size={16} className="text-muted" />
              <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Search Filters</h3>
            </div>

            {/* Title Filter */}
            <div className="form-group">
              <label className="form-label" htmlFor="blogTitle">Title Contains</label>
              <input
                type="text"
                id="blogTitle"
                value={blogTitle}
                onChange={(e) => updateParams({ title: e.target.value, blogPage: '1' })}
                className="form-input"
                placeholder="Search by title..."
              />
            </div>

            {/* Author Filter */}
            <div className="form-group">
              <label className="form-label" htmlFor="blogAuthor">Author Name</label>
              <input
                type="text"
                id="blogAuthor"
                value={blogAuthorName}
                onChange={(e) => updateParams({ authorName: e.target.value, blogPage: '1' })}
                className="form-input"
                placeholder="Author username..."
              />
            </div>

            {/* Category selection */}
            <div className="form-group">
              <label className="form-label">Categories</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxHeight: '150px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                {allCategories.map(cat => (
                  <label key={cat.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={selectedCategories.has(cat.name)}
                      onChange={() => handleCategoryCheckboxChange(cat.name)}
                      style={{ cursor: 'pointer' }}
                    />
                    <span>{cat.name} ({cat.blogCount})</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Tags Selection */}
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label">Tags</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxHeight: '150px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                {allTags.map(tag => (
                  <label key={tag.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={selectedTags.has(tag.name)}
                      onChange={() => handleTagCheckboxChange(tag.name)}
                      style={{ cursor: 'pointer' }}
                    />
                    <span>#{tag.name} ({tag.blogCount})</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Sorting Controls */}
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                <ArrowUpDown size={16} className="text-muted" />
                <h3 style={{ fontSize: '0.95rem', fontWeight: '600' }}>Sort Settings</h3>
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Sort By</label>
                <select
                  value={blogSortBy}
                  onChange={(e) => updateParams({ blogSortBy: e.target.value, blogPage: '1' })}
                  className="form-input"
                >
                  <option value="uuid">Default</option>
                  <option value="title">Title</option>
                  <option value="publishedOn">Published Date</option>
                  <option value="likeCount">Likes Count</option>
                  <option value="commentCount">Comments Count</option>
                </select>
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Sort Direction</label>
                <select
                  value={blogSortDir}
                  onChange={(e) => updateParams({ blogSortDir: e.target.value, blogPage: '1' })}
                  className="form-input"
                >
                  <option value="DESC">Descending</option>
                  <option value="ASC">Ascending</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Right panel: Results List */}
          <div style={{ flex: '3 1 500px' }}>
            {loadingBlogs ? (
              <SkeletonLoader count={2} />
            ) : blogsResult.content.length === 0 ? (
              <EmptyState 
                title="No Matching Blogs" 
                message="We couldn't find any blogs matching your specifications. Try clearing some filters." 
              />
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Showing {blogsResult.content.length} of {blogsResult.totalElements} blogs</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Page Size:</span>
                    <select 
                      value={blogPageSize} 
                      onChange={(e) => updateParams({ blogSize: e.target.value, blogPage: '1' })} 
                      className="form-input" 
                      style={{ padding: '0.2rem 0.5rem', width: '70px', height: 'auto' }}
                    >
                      <option value="5">5</option>
                      <option value="10">10</option>
                      <option value="20">20</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {blogsResult.content.map(post => (
                    <BlogCard key={post.commonFields?.id || post.id} post={post} />
                  ))}
                </div>

                {/* Pagination Controls */}
                {blogsResult.totalPages > 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '3rem' }}>
                    <button 
                      onClick={() => updateParams({ blogPage: String(Math.max(1, blogPageNo - 1)) })}
                      disabled={blogPageNo === 1}
                      className="btn btn-secondary" 
                      style={{ padding: '0.4rem 0.8rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      <ChevronLeft size={16} /> Prev
                    </button>
                    <span style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                      Page <strong>{blogPageNo}</strong> of {blogsResult.totalPages}
                    </span>
                    <button 
                      onClick={() => updateParams({ blogPage: String(Math.min(blogsResult.totalPages, blogPageNo + 1)) })}
                      disabled={blogPageNo === blogsResult.totalPages}
                      className="btn btn-secondary" 
                      style={{ padding: '0.4rem 0.8rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      Next <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab Contents: Authors Search */}
      {activeTab === 'authors' && (
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          
          {/* Left panel: Filters & Sorting */}
          <aside style={{ flex: '1 1 280px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.5rem', alignSelf: 'flex-start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              <Filter size={16} className="text-muted" />
              <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Search Filters</h3>
            </div>

            {/* Username Search Query */}
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label className="form-label" htmlFor="authorQuery">Author Username</label>
              <input
                type="text"
                id="authorQuery"
                value={authorQuery}
                onChange={(e) => updateParams({ username: e.target.value, authorPage: '1' })}
                className="form-input"
                placeholder="Search username..."
              />
            </div>

            {/* Sorting Controls */}
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                <ArrowUpDown size={16} className="text-muted" />
                <h3 style={{ fontSize: '0.95rem', fontWeight: '600' }}>Sort Settings</h3>
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Sort By</label>
                <select
                  value={authorSortBy}
                  onChange={(e) => updateParams({ authorSortBy: e.target.value, authorPage: '1' })}
                  className="form-input"
                >
                  <option value="username">Username</option>
                  <option value="blogCount">Blog Count</option>
                  <option value="commentCount">Comment Count</option>
                  <option value="reactionCount">Reactions Count</option>
                </select>
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Sort Direction</label>
                <select
                  value={authorSortDir}
                  onChange={(e) => updateParams({ authorSortDir: e.target.value, authorPage: '1' })}
                  className="form-input"
                >
                  <option value="ASC">Ascending</option>
                  <option value="DESC">Descending</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Right panel: Results List */}
          <div style={{ flex: '3 1 500px' }}>
            {loadingAuthors ? (
              <SkeletonLoader count={2} />
            ) : authorsResult.content.length === 0 ? (
              <EmptyState 
                title="No Matching Authors" 
                message="We couldn't find any authors matching your specifications." 
              />
            ) : (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Showing {authorsResult.content.length} of {authorsResult.totalElements} authors</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Page Size:</span>
                    <select 
                      value={authorPageSize} 
                      onChange={(e) => updateParams({ authorSize: e.target.value, authorPage: '1' })} 
                      className="form-input" 
                      style={{ padding: '0.2rem 0.5rem', width: '70px', height: 'auto' }}
                    >
                      <option value="5">5</option>
                      <option value="10">10</option>
                      <option value="20">20</option>
                    </select>
                  </div>
                </div>

                {/* Authors Cards Listing */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {authorsResult.content.map(author => (
                    <div key={author.commonFields?.id || author.id} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.5rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
                      <img 
                        src={author.profilePicLink || `https://api.dicebear.com/7.x/adventurer/svg?seed=${author.username}`} 
                        alt={author.username} 
                        style={{ width: '3.5rem', height: '3.5rem', borderRadius: '50%' }}
                      />
                      <div style={{ flexGrow: 1 }}>
                        <h3 style={{ fontSize: '1.15rem', margin: 0 }}>
                          <Link to={`/profile/${author.username}`} style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>
                            {author.firstName} {author.lastName || ''}
                          </Link>
                        </h3>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>@{author.username}</span>
                        <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                          <span>📝 {author.blogCount || 0} blogs</span>
                          <span>💬 {author.commentCount || 0} comments</span>
                          <span>❤️ {author.reactionCount || 0} reactions</span>
                        </div>
                      </div>
                      <Link to={`/profile/${author.username}`} className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.4rem 1rem' }}>
                        View Profile
                      </Link>
                    </div>
                  ))}
                </div>

                {/* Pagination Controls */}
                {authorsResult.totalPages > 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '3rem' }}>
                    <button 
                      onClick={() => updateParams({ authorPage: String(Math.max(1, authorPageNo - 1)) })}
                      disabled={authorPageNo === 1}
                      className="btn btn-secondary" 
                      style={{ padding: '0.4rem 0.8rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      <ChevronLeft size={16} /> Prev
                    </button>
                    <span style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
                      Page <strong>{authorPageNo}</strong> of {authorsResult.totalPages}
                    </span>
                    <button 
                      onClick={() => updateParams({ authorPage: String(Math.min(authorsResult.totalPages, authorPageNo + 1)) })}
                      disabled={authorPageNo === authorsResult.totalPages}
                      className="btn btn-secondary" 
                      style={{ padding: '0.4rem 0.8rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      Next <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default Search;
