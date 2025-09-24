import { courses, leaderboardUsers, badges } from '../data/seed';

export const getLocal = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return null;
  }
};

export const setLocal = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
  }
};

export const seedData = () => {
  // Seed courses if they don't exist
  if (!getLocal('courses')) {
    setLocal('courses', courses);
  }

  // Seed leaderboard users if they don't exist
  if (!getLocal('leaderboardUsers')) {
    setLocal('leaderboardUsers', leaderboardUsers);
  }

  // Seed badges if they don't exist
  if (!getLocal('badges')) {
    setLocal('badges', badges);
  }

  // Initialize user if they don't exist
  if (!getLocal('user')) {
    const initialUser = {
      id: "me",
      name: "You",
      xp: 0,
      badges: [],
      currentStreak: 0,
      lastActiveDate: null,
      progress: {}
    };
    setLocal('user', initialUser);
  }
};

export const getCourses = () => {
  return getLocal('courses') || courses;
};

export const getCourse = (id) => {
  const allCourses = getCourses();
  return allCourses.find(course => course.id === id);
};

export const getUser = () => {
  return getLocal('user') || {
    id: "me",
    name: "You",
    xp: 0,
    badges: [],
    currentStreak: 0,
    lastActiveDate: null,
    progress: {}
  };
};

export const updateUser = (userData) => {
  setLocal('user', userData);
};

export const getLeaderboardUsers = () => {
  return getLocal('leaderboardUsers') || leaderboardUsers;
};

export const getBadges = () => {
  return getLocal('badges') || badges;
};

// Reset all data to fresh state
export const resetAllData = () => {
  localStorage.removeItem('user');
  localStorage.removeItem('courses');
  localStorage.removeItem('leaderboardUsers');
  localStorage.removeItem('badges');
  console.log('All data has been reset to fresh state!');
  // Reload the page to reflect changes
  window.location.reload();
};

// Function to reset data via console (for debugging)
window.resetLearningPortalData = resetAllData;
