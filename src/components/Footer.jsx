import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      padding: '3rem 0',
      marginTop: 'auto',
      color: 'var(--text-secondary)'
    }}>
      <div className="container" style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '2rem'
      }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>BlogForge</h3>
          <p style={{ fontSize: '0.875rem' }}>Empowering developers and writers to share ideas globally.</p>
        </div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.875rem' }}>Home</Link>
          <Link to="/categories" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.875rem' }}>Categories</Link>
          <Link to="/tags" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.875rem' }}>Tags</Link>
          <Link to="/about" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.875rem' }}>About</Link>
        </div>
        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          &copy; {new Date().getFullYear()} BlogForge. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
