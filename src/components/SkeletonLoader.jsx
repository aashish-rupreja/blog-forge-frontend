import React from 'react';

const SkeletonCard = () => {
  return (
    <div style={{
      backgroundColor: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      borderRadius: 'var(--radius-md)',
      padding: '1.5rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      height: '350px',
      overflow: 'hidden'
    }}>
      <div style={{
        width: '100%',
        height: '150px',
        backgroundColor: 'var(--border-color)',
        borderRadius: 'var(--radius-sm)',
        animation: 'pulse 1.5s infinite ease-in-out'
      }} />
      <div style={{
        width: '40%',
        height: '16px',
        backgroundColor: 'var(--border-color)',
        borderRadius: '4px',
        animation: 'pulse 1.5s infinite ease-in-out'
      }} />
      <div style={{
        width: '90%',
        height: '24px',
        backgroundColor: 'var(--border-color)',
        borderRadius: '4px',
        animation: 'pulse 1.5s infinite ease-in-out'
      }} />
      <div style={{
        width: '100%',
        height: '40px',
        backgroundColor: 'var(--border-color)',
        borderRadius: '4px',
        animation: 'pulse 1.5s infinite ease-in-out'
      }} />
      
      <style>{`
        @keyframes pulse {
          0% { opacity: 0.6; }
          50% { opacity: 1; }
          100% { opacity: 0.6; }
        }
      `}</style>
    </div>
  );
};

const SkeletonLoader = ({ count = 3, type = "card" }) => {
  if (type === "card") {
    return (
      <div className="blog-grid" style={{ marginTop: '2rem' }}>
        {Array.from({ length: count }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  // default to general paragraph skeletons
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '1rem 0' }}>
      <div style={{ height: '32px', width: '60%', backgroundColor: 'var(--border-color)', borderRadius: '4px' }} />
      <div style={{ height: '16px', width: '100%', backgroundColor: 'var(--border-color)', borderRadius: '4px' }} />
      <div style={{ height: '16px', width: '100%', backgroundColor: 'var(--border-color)', borderRadius: '4px' }} />
      <div style={{ height: '16px', width: '80%', backgroundColor: 'var(--border-color)', borderRadius: '4px' }} />
    </div>
  );
};

export default SkeletonLoader;
