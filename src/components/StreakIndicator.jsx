import React from 'react';
import { getUser } from '../state/storage';

const StreakIndicator = () => {
  const user = getUser();
  const streak = user.currentStreak || 0;

  if (streak === 0) {
    return (
      <div className="flex items-center space-x-2 bg-gray-100 text-gray-600 px-3 py-2 rounded-lg">
        <span>🔥</span>
        <div className="text-sm">
          <div className="font-semibold">Start Your Streak!</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2 bg-orange-50 text-orange-700 px-3 py-2 rounded-lg">
      <span className="text-lg" aria-label="Streak indicator">🔥</span>
      <div className="text-sm">
        <div className="font-semibold">{streak} day streak</div>
        <div className="text-xs text-orange-600">Keep it going!</div>
      </div>
    </div>
  );
};

export default StreakIndicator;
