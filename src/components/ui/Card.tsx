import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export const Card: React.FC<CardProps> = ({ children, className = '', delay = 0 }) => {
  return (
    <div
      className={`ud-card group ${className}`}
      style={{
        position: 'relative',
        overflow: 'hidden',
        ...(delay ? { transitionDelay: `${delay}s` } : null),
      }}
    >
      {/* Metallic Sheen Overlay */}
      <div className="ud-card__sheen" aria-hidden="true" />

      {/* Inner Highlight Border */}
      <div className="ud-card__frame" aria-hidden="true" />

      {/* Inline padding reserves geometry before async .ud-card__body CSS arrives (CLS). */}
      <div className="ud-card__body" style={{ position: 'relative', zIndex: 10, padding: '2rem', height: '100%' }}>
        {children}
      </div>
    </div>
  );
};
