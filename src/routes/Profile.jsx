import React, { useState } from 'react';
import PageContainer from '../components/PageContainer';
import Button from '../components/Button';
import Input from '../components/Input';
import BadgePill from '../components/BadgePill';
import ProgressBar from '../components/ProgressBar';
import { getUser, updateUser, getCourses, getBadges, resetAllData } from '../state/storage';
import { courseProgressPercentage, getCompletedCoursesCount, getTotalQuizzesCompleted } from '../state/selectors';
import { getLevelFromXP, getXPForNextLevel } from '../state/gamification';

const Profile = () => {
  const user = getUser();
  const courses = getCourses();
  const allBadges = getBadges();
  
  const [isEditingName, setIsEditingName] = useState(false);
  const [newName, setNewName] = useState(user.name);

  const handleNameSave = () => {
    if (newName.trim() && newName !== user.name) {
      const updatedUser = { ...user, name: newName.trim() };
      updateUser(updatedUser);
      setIsEditingName(false);
    } else {
      setNewName(user.name);
      setIsEditingName(false);
    }
  };

  const level = getLevelFromXP(user.xp);
  const xpForNext = getXPForNextLevel(user.xp);
  const completedCourses = getCompletedCoursesCount();
  const totalQuizzes = getTotalQuizzesCompleted();
  
  // Calculate level progress
  const currentLevelXP = (level - 1) * 100;
  const nextLevelXP = level * 100;
  const levelProgress = ((user.xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;

  return (
    <PageContainer
      title="Your Profile"
      subtitle="Track your progress and achievements"
    >
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg p-8">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            {/* Avatar */}
            <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-4xl">
              👤
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left">
              {/* Name */}
              <div className="mb-2">
                {isEditingName ? (
                  <div className="flex items-center space-x-2">
                    <Input
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      className="bg-white text-gray-900"
                      placeholder="Enter your name"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleNameSave();
                        }
                      }}
                    />
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={handleNameSave}
                    >
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setNewName(user.name);
                        setIsEditingName(false);
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center justify-center md:justify-start space-x-2">
                    <h1 className="text-3xl font-bold">{user.name}</h1>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setIsEditingName(true)}
                      className="text-white border-white hover:bg-white hover:text-primary-600"
                    >
                      Edit
                    </Button>
                  </div>
                )}
              </div>

              {/* Level and XP */}
              <div className="text-primary-100 mb-4">
                <div className="text-lg">
                  Level {level} • {user.xp} XP
                </div>
                {xpForNext > 0 && (
                  <div className="text-sm opacity-80">
                    {xpForNext} XP to next level
                  </div>
                )}
              </div>

              {/* Level Progress Bar */}
              <div className="max-w-md mx-auto md:mx-0">
                <ProgressBar 
                  progress={levelProgress} 
                  className="bg-white bg-opacity-20"
                />
              </div>
            </div>

            {/* Streak */}
            <div className="text-center">
              <div className="text-3xl font-bold">{user.currentStreak}</div>
              <div className="text-primary-100 text-sm">
                Day Streak 🔥
              </div>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-primary-600 mb-1">{user.xp}</div>
            <div className="text-sm text-gray-600">Total XP</div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-success-600 mb-1">{completedCourses}</div>
            <div className="text-sm text-gray-600">Courses Done</div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-accent-600 mb-1">{totalQuizzes}</div>
            <div className="text-sm text-gray-600">Quizzes Taken</div>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-warning-600 mb-1">{user.badges.length}</div>
            <div className="text-sm text-gray-600">Badges Earned</div>
          </div>
        </div>

        {/* Badges Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Badges & Achievements</h2>
          
          {user.badges.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">🏆</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No badges yet!</h3>
              <p className="text-gray-600 mb-4">
                Complete lessons, take quizzes, and maintain streaks to earn your first badges.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {user.badges.map(badgeId => (
                <div key={badgeId} className="text-center">
                  <BadgePill badgeId={badgeId} size="lg" showName={false} />
                  <div className="mt-2">
                    <div className="font-medium text-sm text-gray-900">
                      {allBadges.find(b => b.id === badgeId)?.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {allBadges.find(b => b.id === badgeId)?.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Available Badges */}
          {user.badges.length < allBadges.length && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Badges</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {allBadges
                  .filter(badge => !user.badges.includes(badge.id))
                  .map(badge => (
                    <div key={badge.id} className="text-center opacity-60">
                      <div className="inline-flex items-center bg-gray-100 text-gray-400 rounded-full px-3 py-2 text-sm font-medium">
                        <span className="mr-2">{badge.icon}</span>
                        <span>Locked</span>
                      </div>
                      <div className="mt-2">
                        <div className="font-medium text-sm text-gray-700">
                          {badge.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {badge.description}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* Course Progress */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Course Progress</h2>
          
          {courses.map(course => {
            const progress = courseProgressPercentage(course.id);
            const userCourseProgress = user.progress[course.id];
            
            if (progress === 0) return null;
            
            return (
              <div key={course.id} className="mb-6 last:mb-0">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium text-gray-900">{course.title}</h3>
                  <span className="text-sm text-gray-600">{Math.round(progress)}%</span>
                </div>
                
                <ProgressBar progress={progress} showPercentage={false} />
                
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>
                    {userCourseProgress?.completedLessons || 0} / {course.lessons.length} lessons
                  </span>
                  <span>
                    {userCourseProgress?.quizzesCompleted > 0 ? 'Quiz completed ✓' : 'Quiz pending'}
                  </span>
                </div>
              </div>
            );
          })}
          
          {Object.keys(user.progress).length === 0 && (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No progress yet!</h3>
              <p className="text-gray-600 mb-4">
                Start a course to see your learning progress here.
              </p>
              <Button onClick={() => window.location.href = '/courses'}>
                Browse Courses
              </Button>
            </div>
          )}
        </div>

        {/* Account Actions */}
        <div className="bg-gray-50 rounded-lg p-6 text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Actions</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <p>All your progress is automatically saved locally in your browser.</p>
            <p>Data persists between sessions but won't sync across different devices.</p>
          </div>
          
          <div className="mt-4 space-x-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                const data = {
                  user,
                  timestamp: new Date().toISOString()
                };
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'learnhub-profile.json';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
              }}
            >
              Export Profile Data
            </Button>
            
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                if (window.confirm('Are you sure you want to reset ALL progress? This will delete all your XP, badges, course progress, and cannot be undone!')) {
                  resetAllData();
                }
              }}
            >
              🔄 Reset All Progress
            </Button>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};

export default Profile;
