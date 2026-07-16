import client from './client';

// Simple check to determine if we fall back to mock data
const useMockFallback = true; 

// Initial mock data conforming to DTO structure
const INITIAL_MOCK_BLOGS = [
  {
    commonFields: {
      id: "b1d03541-11a5-48b4-934c-83b65287baaa",
      createdAt: "2026-07-15T09:00:00Z",
      updatedAt: "2026-07-15T09:00:00Z"
    },
    title: "Building Modern Web Applications with React & Spring Boot",
    slug: "building-modern-web-apps-react-spring",
    content: "Modern web development is rapidly evolving, demanding scalable architecture, responsive design, and robust security. In this article, we'll look at combining React + Vite on the frontend with Spring Boot 3+ on the backend to create a powerful blogging platform named BlogForge. Spring Boot offers rapid API development with JPA/Hibernate, Spring Security, and PostgreSQL database integration. React provides a fast, dynamic component model that can render details quickly. Combining them with REST APIs enables clean separation of concerns and high development velocity.",
    authorUsername: "aashish",
    categories: ["Development"],
    tags: ["React", "Spring Boot", "Fullstack", "Java"],
    publishedOn: "2026-07-15T09:00:00Z",
    likeCount: 18,
    dislikeCount: 0,
    commentsEnabled: true,
    commentCount: 1,
    comments: [
      {
        commonFields: {
          id: "c1d03541-11a5-48b4-934c-83b65287bccc",
          createdAt: "2026-07-15T11:20:00Z",
          updatedAt: "2026-07-15T11:20:00Z"
        },
        owner: "alice",
        profilePicLink: "https://api.dicebear.com/7.x/adventurer/svg?seed=alice",
        comment: "This is a great starting point for full stack developers. Very detailed!",
        blogSlug: "building-modern-web-apps-react-spring"
      }
    ]
  },
  {
    commonFields: {
      id: "b2d03541-11a5-48b4-934c-83b65287bbbb",
      createdAt: "2026-07-14T14:30:00Z",
      updatedAt: "2026-07-14T14:30:00Z"
    },
    title: "A Complete Guide to Spring Security & JWT Authentication",
    slug: "guide-spring-security-jwt-auth",
    content: "Securing REST APIs is critical when handling user credentials and private information. JSON Web Tokens (JWT) have become the de-facto standard for stateless authentication in modern applications. We will explore how to set up Spring Security with JWT token generation, filter chain configuration, authentication managers, and password hashing using BCrypt. We will also inspect how to validate the token on subsequent requests, handle auth exceptions cleanly in a GlobalExceptionHandler, and implement role-based access control (RBAC).",
    authorUsername: "john_doe",
    categories: ["Security"],
    tags: ["Spring Boot", "Security", "JWT", "Java"],
    publishedOn: "2026-07-14T14:30:00Z",
    likeCount: 42,
    dislikeCount: 1,
    commentsEnabled: true,
    commentCount: 0,
    comments: []
  },
  {
    commonFields: {
      id: "b3d03541-11a5-48b4-934c-83b65287bccc",
      createdAt: "2026-07-13T10:15:00Z",
      updatedAt: "2026-07-13T10:15:00Z"
    },
    title: "Mastering Clean Code Practices in Frontend Development",
    slug: "mastering-clean-code-frontend",
    content: "Clean code is not just code that works; it is code that is readable, maintainable, and easily extendable by other developers. In frontend development, this means structuring components logically, keeping them focused on a single responsibility, avoiding monolithic component files, utilizing React Hooks effectively, and optimizing rendering performance to avoid unnecessary re-renders. We will analyze folders, API abstraction layers, design systems, and theme controllers.",
    authorUsername: "sara_k",
    categories: ["Design"],
    tags: ["React", "CSS", "Frontend", "Clean Code"],
    publishedOn: "2026-07-13T10:15:00Z",
    likeCount: 25,
    dislikeCount: 0,
    commentsEnabled: true,
    commentCount: 0,
    comments: []
  }
];

const INITIAL_MOCK_CATEGORIES = [
  {
    commonFields: { id: "cat1", createdAt: "2026-07-10T00:00:00Z", updatedAt: "2026-07-10T00:00:00Z" },
    name: "Development",
    blogCount: 12
  },
  {
    commonFields: { id: "cat2", createdAt: "2026-07-10T00:00:00Z", updatedAt: "2026-07-10T00:00:00Z" },
    name: "Security",
    blogCount: 5
  },
  {
    commonFields: { id: "cat3", createdAt: "2026-07-10T00:00:00Z", updatedAt: "2026-07-10T00:00:00Z" },
    name: "Design",
    blogCount: 8
  },
  {
    commonFields: { id: "cat4", createdAt: "2026-07-10T00:00:00Z", updatedAt: "2026-07-10T00:00:00Z" },
    name: "DevOps",
    blogCount: 3
  }
];

const INITIAL_MOCK_TAGS = [
  {
    commonFields: { id: "tag1", createdAt: "2026-07-10T00:00:00Z", updatedAt: "2026-07-10T00:00:00Z" },
    name: "React",
    blogCount: 20
  },
  {
    commonFields: { id: "tag2", createdAt: "2026-07-10T00:00:00Z", updatedAt: "2026-07-10T00:00:00Z" },
    name: "Spring Boot",
    blogCount: 17
  },
  {
    commonFields: { id: "tag3", createdAt: "2026-07-10T00:00:00Z", updatedAt: "2026-07-10T00:00:00Z" },
    name: "Fullstack",
    blogCount: 12
  },
  {
    commonFields: { id: "tag4", createdAt: "2026-07-10T00:00:00Z", updatedAt: "2026-07-10T00:00:00Z" },
    name: "Java",
    blogCount: 15
  },
  {
    commonFields: { id: "tag5", createdAt: "2026-07-10T00:00:00Z", updatedAt: "2026-07-10T00:00:00Z" },
    name: "Security",
    blogCount: 6
  }
];

const INITIAL_MOCK_AUTHORS = [
  {
    commonFields: { id: "a1", createdAt: "2026-01-10T00:00:00Z", updatedAt: "2026-01-10T00:00:00Z" },
    firstName: "Aashish",
    lastName: "Rupreja",
    username: "aashish",
    email: "aashish@blogforge.com",
    profilePicLink: "https://api.dicebear.com/7.x/adventurer/svg?seed=aashish",
    blogCount: 12,
    commentCount: 5,
    reactionCount: 20,
    status: "ACTIVE",
    roles: ["ROLE_AUTHOR", "ROLE_USER"]
  },
  {
    commonFields: { id: "a2", createdAt: "2026-02-15T00:00:00Z", updatedAt: "2026-02-15T00:00:00Z" },
    firstName: "John",
    lastName: "Doe",
    username: "john_doe",
    email: "john@blogforge.com",
    profilePicLink: "https://api.dicebear.com/7.x/adventurer/svg?seed=john",
    blogCount: 8,
    commentCount: 2,
    reactionCount: 15,
    status: "ACTIVE",
    roles: ["ROLE_AUTHOR", "ROLE_USER"]
  },
  {
    commonFields: { id: "a3", createdAt: "2026-03-20T00:00:00Z", updatedAt: "2026-03-20T00:00:00Z" },
    firstName: "Sara",
    lastName: "King",
    username: "sara_k",
    email: "sara@blogforge.com",
    profilePicLink: "https://api.dicebear.com/7.x/adventurer/svg?seed=sara",
    blogCount: 15,
    commentCount: 9,
    reactionCount: 42,
    status: "ACTIVE",
    roles: ["ROLE_AUTHOR", "ROLE_USER"]
  }
];

// Initialize Mock database in LocalStorage if not present
const getMockData = (key, initial) => {
  const val = localStorage.getItem(key);
  if (!val) {
    localStorage.setItem(key, JSON.stringify(initial));
    return initial;
  }
  return JSON.parse(val);
};

const saveMockData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Helper to make mock latency
const delay = (ms = 400) => new Promise(resolve => setTimeout(resolve, ms));

// Helper for arrays query parameter serialization
const customParamsSerializer = (p) => {
  const parts = [];
  for (const key in p) {
    const val = p[key];
    if (val === undefined || val === null) continue;
    if (Array.isArray(val) || val instanceof Set) {
      const arr = Array.from(val);
      arr.forEach(item => {
        parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(item)}`);
      });
    } else {
      parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(val)}`);
    }
  }
  return parts.join('&');
};

export const apis = {
  auth: {
    login: async (username, password) => {
      try {
        const res = await client.get(`/api/v1/auth/login`, {
          data: { username, password }
        });
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          if (username && password.length >= 4) {
            return `mock.jwt.token`;
          }
          throw new Error("Invalid credentials (mock). Use any username and a password >= 4 chars.");
        }
        throw err;
      }
    },
    register: async (details) => {
      try {
        const payload = {
          firstName: details.name.split(' ')[0] || details.username,
          lastName: details.name.split(' ')[1] || '',
          username: details.username,
          email: details.email,
          password: details.password,
          profilePicLink: `https://api.dicebear.com/7.x/adventurer/svg?seed=${details.username}`,
          bio: "I'm a new writer on BlogForge!"
        };
        const res = await client.post('/api/v1/users', payload);
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          return { username: details.username, firstName: details.name, email: details.email };
        }
        throw err;
      }
    }
  },

  blogs: {
    getAll: async (reqParams = {}, specParams = {}) => {
      try {
        // Map parameter names to conform with backend spec params (categories, tags as sets/arrays)
        const params = { ...reqParams };
        if (specParams.title) params.title = specParams.title;
        if (specParams.authorName) params.authorName = specParams.authorName;
        
        if (specParams.category) params.categories = [specParams.category];
        else if (specParams.categories) params.categories = Array.from(specParams.categories);
        
        if (specParams.tag) params.tags = [specParams.tag];
        else if (specParams.tags) params.tags = Array.from(specParams.tags);

        if (specParams.author) params.authorName = specParams.author;

        const res = await client.get('/api/v1/blogs', {
          params,
          paramsSerializer: customParamsSerializer
        });
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          const blogs = getMockData('mock_blogs', INITIAL_MOCK_BLOGS);
          
          let filtered = [...blogs];
          
          // Apply JPA spec matching logic
          if (specParams.title) {
            const titleQuery = specParams.title.toLowerCase();
            filtered = filtered.filter(b => b.title.toLowerCase().includes(titleQuery));
          }

          if (specParams.authorName || specParams.author) {
            const authorQuery = (specParams.authorName || specParams.author).toLowerCase();
            filtered = filtered.filter(b => b.authorUsername.toLowerCase().includes(authorQuery));
          }

          if (specParams.category || specParams.categories) {
            const cats = specParams.categories ? Array.from(specParams.categories) : [specParams.category];
            filtered = filtered.filter(b => 
              b.categories.some(c => cats.some(targetCat => targetCat.toLowerCase() === c.toLowerCase()))
            );
          }

          if (specParams.tag || specParams.tags) {
            const tg = specParams.tags ? Array.from(specParams.tags) : [specParams.tag];
            filtered = filtered.filter(b => 
              b.tags.some(t => tg.some(targetTag => targetTag.toLowerCase() === t.toLowerCase()))
            );
          }

          // Apply Sorting
          const sortBy = reqParams.sortBy || 'commonFields.createdAt';
          const direction = reqParams.sortDirection || 'DESC';
          filtered.sort((a, b) => {
            let valA, valB;
            if (sortBy === 'title') {
              valA = a.title; valB = b.title;
            } else if (sortBy === 'likeCount') {
              valA = a.likeCount; valB = b.likeCount;
            } else if (sortBy === 'commentCount') {
              valA = a.commentCount; valB = b.commentCount;
            } else {
              valA = a.commonFields?.createdAt || a.publishedOn;
              valB = b.commonFields?.createdAt || b.publishedOn;
            }
            if (valA < valB) return direction === 'ASC' ? -1 : 1;
            if (valA > valB) return direction === 'ASC' ? 1 : -1;
            return 0;
          });

          // Apply Pagination
          const page = reqParams.pageNo !== undefined ? reqParams.pageNo - 1 : 0; // pageNo is 1-indexed on front
          const size = reqParams.pageSize || 5;
          const start = page * size;
          const paginatedContent = filtered.slice(start, start + size);

          return {
            content: paginatedContent,
            totalElements: filtered.length,
            totalPages: Math.ceil(filtered.length / size),
            size,
            number: page + 1
          };
        }
        throw err;
      }
    },

    getBySlug: async (slug) => {
      try {
        const res = await client.get(`/api/v1/blogs/${slug}`);
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          const blogs = getMockData('mock_blogs', INITIAL_MOCK_BLOGS);
          const found = blogs.find(b => b.slug === slug);
          if (!found) throw new Error("Blog post not found");
          return found;
        }
        throw err;
      }
    },

    create: async (blogData, currentUser) => {
      try {
        const payload = {
          title: blogData.title,
          content: blogData.content,
          enableComments: blogData.enableComments !== undefined ? blogData.enableComments : true,
          blogStatus: "PUBLISHED",
          categories: [blogData.category],
          tags: blogData.tags
        };
        const res = await client.post('/api/v1/blogs', payload);
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          const blogs = getMockData('mock_blogs', INITIAL_MOCK_BLOGS);
          const newBlog = {
            commonFields: {
              id: "b-" + Date.now(),
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            },
            title: blogData.title,
            slug: blogData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
            content: blogData.content,
            authorUsername: currentUser?.username || 'anonymous',
            categories: [blogData.category || "General"],
            tags: blogData.tags || ["General"],
            publishedOn: new Date().toISOString(),
            likeCount: 0,
            dislikeCount: 0,
            commentsEnabled: true,
            commentCount: 0,
            comments: []
          };
          blogs.unshift(newBlog);
          saveMockData('mock_blogs', blogs);
          return newBlog;
        }
        throw err;
      }
    },

    update: async (slug, blogData) => {
      try {
        const payload = {
          title: blogData.title,
          content: blogData.content,
          enableComments: blogData.enableComments,
          blogStatus: "PUBLISHED",
          categories: [blogData.category],
          tags: blogData.tags
        };
        const res = await client.patch(`/api/v1/blogs/${slug}`, payload);
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          const blogs = getMockData('mock_blogs', INITIAL_MOCK_BLOGS);
          const idx = blogs.findIndex(b => b.slug === slug);
          if (idx === -1) throw new Error("Blog post not found");
          
          const updated = {
            ...blogs[idx],
            title: blogData.title || blogs[idx].title,
            content: blogData.content || blogs[idx].content,
            categories: blogData.category ? [blogData.category] : blogs[idx].categories,
            tags: blogData.tags || blogs[idx].tags,
            commonFields: {
              ...blogs[idx].commonFields,
              updatedAt: new Date().toISOString()
            }
          };
          blogs[idx] = updated;
          saveMockData('mock_blogs', blogs);
          return updated;
        }
        throw err;
      }
    },

    delete: async (slug) => {
      try {
        const res = await client.delete(`/api/v1/blogs/${slug}`);
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          const blogs = getMockData('mock_blogs', INITIAL_MOCK_BLOGS);
          const filtered = blogs.filter(b => b.slug !== slug);
          saveMockData('mock_blogs', filtered);
          return { message: "Blog deleted successfully" };
        }
        throw err;
      }
    },

    like: async (slug, currentUser) => {
      try {
        const res = await client.post(`/api/v1/blogs/${slug}/like`, { reactionType: 'LIKE' });
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          const blogs = getMockData('mock_blogs', INITIAL_MOCK_BLOGS);
          const idx = blogs.findIndex(b => b.slug === slug);
          if (idx === -1) throw new Error("Blog not found");
          
          const blog = blogs[idx];
          if (!blog.reactions) blog.reactions = [];
          
          const uIdx = blog.reactions.indexOf(currentUser.username);
          if (uIdx === -1) {
            blog.reactions.push(currentUser.username);
            blog.likeCount += 1;
          } else {
            blog.reactions.splice(uIdx, 1);
            blog.likeCount = Math.max(0, blog.likeCount - 1);
          }
          
          blogs[idx] = blog;
          saveMockData('mock_blogs', blogs);
          return { message: "Reaction updated successfully" };
        }
        throw err;
      }
    }
  },

  comments: {
    getByBlogSlug: async (slug, reqParams = {}) => {
      try {
        const res = await client.get(`/api/v1/blogs/${slug}/comments`, { params: reqParams });
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          const blogs = getMockData('mock_blogs', INITIAL_MOCK_BLOGS);
          const blog = blogs.find(b => b.slug === slug);
          if (!blog) throw new Error("Blog post not found");
          
          return {
            content: blog.comments || [],
            totalElements: (blog.comments || []).length,
            totalPages: 1,
            size: reqParams.size || 10,
            number: reqParams.page || 0
          };
        }
        throw err;
      }
    },

    add: async (slug, content, currentUser) => {
      try {
        const res = await client.post(`/api/v1/blogs/${slug}/comments`, { comment: content });
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          const blogs = getMockData('mock_blogs', INITIAL_MOCK_BLOGS);
          const idx = blogs.findIndex(b => b.slug === slug);
          if (idx === -1) throw new Error("Blog not found");
          
          const newComment = {
            commonFields: {
              id: "c-" + Date.now(),
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            },
            owner: currentUser?.username || 'anonymous',
            profilePicLink: currentUser?.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${currentUser?.username || 'anonymous'}`,
            comment: content,
            blogSlug: slug
          };
          
          if (!blogs[idx].comments) blogs[idx].comments = [];
          blogs[idx].comments.push(newComment);
          blogs[idx].commentCount += 1;
          saveMockData('mock_blogs', blogs);
          return newComment;
        }
        throw err;
      }
    },

    delete: async (id) => {
      try {
        const res = await client.delete(`/api/v1/comments/${id}`);
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          const blogs = getMockData('mock_blogs', INITIAL_MOCK_BLOGS);
          blogs.forEach(b => {
            if (b.comments) {
              const prevLen = b.comments.length;
              b.comments = b.comments.filter(c => c.commonFields.id !== id);
              b.commentCount -= (prevLen - b.comments.length);
            }
          });
          saveMockData('mock_blogs', blogs);
          return { message: "Comment deleted successfully" };
        }
        throw err;
      }
    }
  },

  categories: {
    getAll: async () => {
      try {
        const res = await client.get('/api/v1/categories');
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          const content = getMockData('mock_categories', INITIAL_MOCK_CATEGORIES);
          return {
            content,
            totalElements: content.length,
            totalPages: 1
          };
        }
        throw err;
      }
    }
  },

  tags: {
    getAll: async () => {
      try {
        const res = await client.get('/api/v1/tags');
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          const content = getMockData('mock_tags', INITIAL_MOCK_TAGS);
          return {
            content,
            totalElements: content.length,
            totalPages: 1
          };
        }
        throw err;
      }
    }
  },

  users: {
    getProfile: async (username) => {
      try {
        const res = await client.get(`/api/v1/users/${username}`);
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          return {
            commonFields: {
              id: "usr-" + username,
              createdAt: "2026-01-10T12:00:00Z",
              updatedAt: "2026-01-10T12:00:00Z"
            },
            firstName: username.charAt(0).toUpperCase() + username.slice(1),
            lastName: 'User',
            username: username,
            bio: "Developer writing articles on technology & backend architectures.",
            profilePicLink: `https://api.dicebear.com/7.x/adventurer/svg?seed=${username}`
          };
        }
        throw err;
      }
    },
    updateProfile: async (data) => {
      try {
        const res = await client.patch(`/api/v1/users/me/profile`, data);
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          return data;
        }
        throw err;
      }
    },
    changePassword: async (data) => {
      try {
        const res = await client.patch(`/api/v1/users/me/password`, data);
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          return { message: "Password updated successfully" };
        }
        throw err;
      }
    }
  },

  authors: {
    getAll: async (reqParams = {}, specParams = {}) => {
      try {
        const params = { ...reqParams };
        if (specParams.username) params.username = specParams.username;
        const res = await client.get('/api/v1/authors', {
          params,
          paramsSerializer: customParamsSerializer
        });
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          const authors = getMockData('mock_authors', INITIAL_MOCK_AUTHORS);
          
          let filtered = [...authors];
          if (specParams.username) {
            const uQuery = specParams.username.toLowerCase();
            filtered = filtered.filter(a => a.username.toLowerCase().includes(uQuery));
          }

          // Apply Sorting
          const sortBy = reqParams.sortBy || 'username';
          const direction = reqParams.sortDirection || 'ASC';
          filtered.sort((a, b) => {
            let valA = a[sortBy];
            let valB = b[sortBy];
            if (valA < valB) return direction === 'ASC' ? -1 : 1;
            if (valA > valB) return direction === 'ASC' ? 1 : -1;
            return 0;
          });

          // Apply Pagination
          const page = reqParams.pageNo !== undefined ? reqParams.pageNo - 1 : 0;
          const size = reqParams.pageSize || 5;
          const start = page * size;
          const paginatedContent = filtered.slice(start, start + size);

          return {
            content: paginatedContent,
            totalElements: filtered.length,
            totalPages: Math.ceil(filtered.length / size),
            size,
            number: page + 1
          };
        }
        throw err;
      }
    },
    follow: async (username) => {
      try {
        const res = await client.post(`/api/v1/authors/${username}/follow`);
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          return { message: `Following ${username}` };
        }
        throw err;
      }
    },
    unfollow: async (username) => {
      try {
        const res = await client.delete(`/api/v1/authors/${username}/follow`);
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          return { message: `Unfollowed ${username}` };
        }
        throw err;
      }
    }
  },

  authorApplications: {
    submit: async (details) => {
      try {
        const res = await client.post(`/api/v1/author-applications`, details);
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          return {
            commonFields: { id: "app-" + Date.now(), createdAt: new Date().toISOString() },
            applicantUsername: "user",
            status: "PENDING"
          };
        }
        throw err;
      }
    },
    getAll: async () => {
      try {
        const res = await client.get('/api/v1/author-applications');
        return res.data;
      } catch (err) {
        if (useMockFallback) {
          await delay();
          return { content: [] };
        }
        throw err;
      }
    }
  }
};
