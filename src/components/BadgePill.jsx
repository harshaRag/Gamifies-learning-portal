import React from 'react';
import { getBadges } from '../state/storage';

const BadgePill = ({ badgeId, size = 'md', showName = true }) => {
  const badges = getBadges();
  const badge = badges.find(b => b.id === badgeId);

  if (!badge) return null;

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-3 text-base'
  };

  return (
    <div 
      className={`inline-flex items-center bg-gradient-to-r from-accent-500 to-accent-600 text-white rounded-full font-medium shadow-sm ${sizeClasses[size]}`}
      title={badge.description}
    >
      <span className="mr-2">{badge.icon}</span>
      {showName && <span>{badge.name}</span>}
    </div>
  );
};

export default BadgePill;
