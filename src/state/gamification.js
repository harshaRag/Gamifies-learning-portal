import { getUser, updateUser, getBadges } from './storage';
import { isNewDay } from './date';

export const awardXP = (amount, reason = '') => {
  const user = getUser();
  const updatedUser = {
    ...user,
    xp: user.xp + amount
  };
  
  updateUser(updatedUser);
  return updatedUser;
};

export const updateStreak = () => {
  const user = getUser();
  const today = new Date().toISOString();
  
  let newStreak = user.currentStreak;
  
  if (isNewDay(user.lastActiveDate)) {
    // Check if yesterday was the last active date
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const lastActive = new Date(user.lastActiveDate || 0);
    
    if (lastActive.toDateString() === yesterday.toDateString()) {
      // Continue streak
      newStreak += 1;
    } else if (user.lastActiveDate) {
      // Streak broken, start new
      newStreak = 1;
    } else {
      // First activity
      newStreak = 1;
    }
    
    const updatedUser = {
      ...user,
      currentStreak: newStreak,
      lastActiveDate: today
    };
    
    updateUser(updatedUser);
    
    // Award streak XP if applicable
    if (newStreak > 1) {
      awardXP(15, 'Daily streak bonus');
    }
    
    return updatedUser;
  }
  
  return user;
};

export const checkAndGrantBadges = () => {
  const user = getUser();
  const badges = getBadges();
  const newBadges = [];
  
  badges.forEach(badge => {
    // Skip if user already has this badge
    if (user.badges.includes(badge.id)) return;
    
    let shouldGrant = false;
    
    switch (badge.requirement) {
      case 'earn_xp':
        shouldGrant = user.xp > 0;
        break;
      case 'complete_3_quizzes':
        const totalQuizzes = Object.values(user.progress).reduce((sum, progress) => {
          return sum + (progress.quizzesCompleted || 0);
        }, 0);
        shouldGrant = totalQuizzes >= 3;
        break;
      case '3_day_streak':
        shouldGrant = user.currentStreak >= 3;
        break;
      case 'complete_1_course':
        const completedCourses = Object.values(user.progress).filter(progress => {
          return progress.completedLessons >= progress.totalLessons && progress.quizzesCompleted > 0;
        }).length;
        shouldGrant = completedCourses >= 1;
        break;
      default:
        break;
    }
    
    if (shouldGrant) {
      newBadges.push(badge);
    }
  });
  
  if (newBadges.length > 0) {
    const updatedUser = {
      ...user,
      badges: [...user.badges, ...newBadges.map(b => b.id)]
    };
    updateUser(updatedUser);
    return { user: updatedUser, newBadges };
  }
  
  return { user, newBadges: [] };
};

export const completeLesson = (courseId) => {
  let user = getUser();
  
  // Update streak first
  user = updateStreak();
  
  // Update course progress
  const progress = user.progress[courseId] || { completedLessons: 0, totalLessons: 0, quizzesCompleted: 0 };
  progress.completedLessons += 1;
  
  const updatedUser = {
    ...user,
    progress: {
      ...user.progress,
      [courseId]: progress
    }
  };
  
  updateUser(updatedUser);
  
  // Award XP
  awardXP(10, 'Lesson completed');
  
  // Check for new badges
  const badgeResult = checkAndGrantBadges();
  
  return badgeResult;
};

export const completeQuiz = (courseId, score) => {
  let user = getUser();
  
  // Update streak first
  user = updateStreak();
  
  // Update course progress
  const progress = user.progress[courseId] || { completedLessons: 0, totalLessons: 0, quizzesCompleted: 0 };
  progress.quizzesCompleted += 1;
  
  const updatedUser = {
    ...user,
    progress: {
      ...user.progress,
      [courseId]: progress
    }
  };
  
  updateUser(updatedUser);
  
  // Award XP
  awardXP(50, 'Quiz completed');
  
  // Bonus XP for perfect score
  if (score === 100) {
    awardXP(25, 'Perfect quiz score');
  }
  
  // Check for new badges
  const badgeResult = checkAndGrantBadges();
  
  return badgeResult;
};

export const getLevelFromXP = (xp) => {
  // Simple level calculation: every 100 XP = 1 level
  return Math.floor(xp / 100) + 1;
};

export const getXPForNextLevel = (xp) => {
  const currentLevel = getLevelFromXP(xp);
  const nextLevelXP = currentLevel * 100;
  return nextLevelXP - xp;
};
