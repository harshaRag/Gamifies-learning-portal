import { getUser, getLeaderboardUsers, getCourses } from './storage';

export const computeTotalXP = () => {
  const user = getUser();
  return user.xp;
};

export const getUserRank = () => {
  const user = getUser();
  const leaderboardUsers = getLeaderboardUsers();
  const allUsers = [...leaderboardUsers, { id: user.id, name: user.name, xp: user.xp }];
  
  // Sort by XP in descending order
  allUsers.sort((a, b) => b.xp - a.xp);
  
  // Find user's rank (1-indexed)
  const rank = allUsers.findIndex(u => u.id === user.id) + 1;
  return rank;
};

export const courseProgressPercentage = (courseId) => {
  const user = getUser();
  const courses = getCourses();
  const course = courses.find(c => c.id === courseId);
  
  if (!course) return 0;
  
  const progress = user.progress[courseId];
  if (!progress) return 0;
  
  const totalLessons = course.lessons.length;
  const completedLessons = progress.completedLessons || 0;
  const hasCompletedQuiz = progress.quizzesCompleted > 0;
  
  // Progress is based on lessons + quiz completion
  const lessonProgress = (completedLessons / totalLessons) * 80; // 80% for lessons
  const quizProgress = hasCompletedQuiz ? 20 : 0; // 20% for quiz
  
  return Math.min(100, lessonProgress + quizProgress);
};

export const getCompletedCoursesCount = () => {
  const user = getUser();
  const courses = getCourses();
  
  return Object.entries(user.progress).filter(([courseId, progress]) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return false;
    
    const totalLessons = course.lessons.length;
    const completedAllLessons = progress.completedLessons >= totalLessons;
    const completedQuiz = progress.quizzesCompleted > 0;
    
    return completedAllLessons && completedQuiz;
  }).length;
};

export const getTotalQuizzesCompleted = () => {
  const user = getUser();
  return Object.values(user.progress).reduce((total, progress) => {
    return total + (progress.quizzesCompleted || 0);
  }, 0);
};

export const getRecentActivity = () => {
  const user = getUser();
  const courses = getCourses();
  const activities = [];
  
  Object.entries(user.progress).forEach(([courseId, progress]) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    if (progress.completedLessons > 0) {
      activities.push({
        type: 'lesson',
        courseTitle: course.title,
        count: progress.completedLessons
      });
    }
    
    if (progress.quizzesCompleted > 0) {
      activities.push({
        type: 'quiz',
        courseTitle: course.title,
        count: progress.quizzesCompleted
      });
    }
  });
  
  return activities.slice(0, 5); // Return last 5 activities
};
