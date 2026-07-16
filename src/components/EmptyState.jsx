import React from 'react';
import { HelpCircle } from 'lucide-react';

const EmptyState = ({ title = "No Results Found", message = "We couldn't find anything matching your request. Try adjusting your filters.", action }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '4rem 2rem',
      backgroundColor: 'var(--bg-secondary)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border-color)',
      margin: '2rem 0'
    }}>
      <div style={{
        backgroundColor: 'var(--bg-tertiary)',
        padding: '1rem',
        borderRadius: '50%',
        color: 'var(--text-muted)',
        marginBottom: '1.5rem',
        display: 'inline-flex'
      }}>
        <HelpCircle size={40} />
      </div>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>{title}</h3>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '400px', fontSize: '0.95rem', marginBottom: '1.5rem' }}>{message}</p>
      {action && action}
    </div>
  );
};

export default EmptyState;
