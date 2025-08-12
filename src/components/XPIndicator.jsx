import React from 'react';
import { computeTotalXP } from '../state/selectors';
import { getLevelFromXP, getXPForNextLevel } from '../state/gamification';

const XPIndicator = ({ showLevel = true }) => {
  const totalXP = computeTotalXP();
  const level = getLevelFromXP(totalXP);
  const xpForNext = getXPForNextLevel(totalXP);

  return (
    <div className="flex items-center space-x-2 bg-primary-50 text-primary-700 px-3 py-2 rounded-lg">
      <span className="text-lg font-semibold" aria-label="Experience points">⚡</span>
      <div className="text-sm">
        <div className="font-semibold">
          {totalXP} XP
          {showLevel && <span className="ml-1 text-primary-600">(Lvl {level})</span>}
        </div>
        {xpForNext > 0 && (
          <div className="text-xs text-primary-600">
            {xpForNext} to next level
          </div>
        )}
      </div>
    </div>
  );
};

export default XPIndicator;
