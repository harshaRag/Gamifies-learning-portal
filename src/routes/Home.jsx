import React from 'react';
import { Link } from 'react-router-dom';
import PageContainer from '../components/PageContainer';
import XPIndicator from '../components/XPIndicator';
import StreakIndicator from '../components/StreakIndicator';
import { getRecentActivity } from '../state/selectors';

const Home = () => {
  const recentActivity = getRecentActivity();

  return (
    <PageContainer>
      {/* Hero Section */}
      <div className="text-center py-16 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-2xl mb-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to LearnHub! 🎓
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
          Gamified learning made fun! Master new skills, earn XP, unlock badges, and compete with friends.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link 
            to="/courses" 
            className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 shadow-lg"
          >
            🚀 Browse Courses
          </Link>
          <Link 
            to="/leaderboard" 
            className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
          >
            🏆 View Leaderboard
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Progress</h2>
          <div className="flex justify-center space-x-8">
            <XPIndicator showLevel={true} />
            <StreakIndicator />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4 text-center">Quick Start</h2>
          <div className="space-y-3">
            <Link 
              to="/courses" 
              className="flex items-center justify-between p-3 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors group"
            >
              <div className="flex items-center">
                <span className="text-2xl mr-3">📚</span>
                <span className="font-medium text-primary-700">Explore Courses</span>
              </div>
              <span className="text-primary-400 group-hover:text-primary-600">→</span>
            </Link>
            
            <Link 
              to="/profile" 
              className="flex items-center justify-between p-3 bg-accent-50 hover:bg-accent-100 rounded-lg transition-colors group"
            >
              <div className="flex items-center">
                <span className="text-2xl mr-3">👤</span>
                <span className="font-medium text-accent-700">View Profile</span>
              </div>
              <span className="text-accent-400 group-hover:text-accent-600">→</span>
            </Link>
            
            <Link 
              to="/leaderboard" 
              className="flex items-center justify-between p-3 bg-success-50 hover:bg-success-100 rounded-lg transition-colors group"
            >
              <div className="flex items-center">
                <span className="text-2xl mr-3">🏆</span>
                <span className="font-medium text-success-700">Check Rankings</span>
              </div>
              <span className="text-success-400 group-hover:text-success-600">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      {recentActivity.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Recent Activity</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">
                      {activity.type === 'lesson' ? '📖' : '🧠'}
                    </span>
                    <div>
                      <div className="font-medium text-gray-900 text-sm">
                        {activity.type === 'lesson' ? 'Lessons' : 'Quiz'} Completed
                      </div>
                      <div className="text-xs text-gray-500">
                        {activity.courseTitle}
                      </div>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-primary-600">
                    {activity.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Features Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="text-center">
          <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🎯</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Interactive Challenges</h3>
          <p className="text-gray-600">
            Test your knowledge with engaging quizzes and earn XP for every correct answer.
          </p>
        </div>

        <div className="text-center">
          <div className="bg-accent-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🏅</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Achievement System</h3>
          <p className="text-gray-600">
            Unlock badges and maintain learning streaks to showcase your dedication and progress.
          </p>
        </div>

        <div className="text-center">
          <div className="bg-success-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🚀</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Progressive Learning</h3>
          <p className="text-gray-600">
            Level up your skills with structured courses designed for different experience levels.
          </p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl p-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Start Learning?</h2>
        <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
          Join thousands of learners who are already leveling up their skills. Start your journey today!
        </p>
        <Link 
          to="/courses" 
          className="bg-primary-500 hover:bg-primary-600 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-200 shadow-lg inline-flex items-center"
        >
          <span className="mr-2">🎓</span>
          Start Learning Now
        </Link>
      </div>
    </PageContainer>
  );
};

export default Home;
