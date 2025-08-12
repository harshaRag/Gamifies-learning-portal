import React from 'react';
import { Link } from 'react-router-dom';
import PageContainer from '../components/PageContainer';

const About = () => {
  return (
    <PageContainer
      title="About LearnHub"
      subtitle="Your gamified learning companion"
    >
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Introduction */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🎓</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Welcome to LearnHub!</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              LearnHub is a modern, gamified learning management system that makes education 
              engaging and fun. Earn XP, unlock badges, maintain learning streaks, and compete 
              with other learners as you master new skills.
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Key Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">📚</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Comprehensive Courses</h3>
                <p className="text-gray-600 text-sm">
                  Structured learning paths with lessons covering JavaScript, React, CSS, Python, and web design fundamentals.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-accent-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🧠</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Interactive Quizzes</h3>
                <p className="text-gray-600 text-sm">
                  Test your knowledge with multiple-choice quizzes that provide immediate feedback and learning reinforcement.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-success-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">⚡</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Experience Points (XP)</h3>
                <p className="text-gray-600 text-sm">
                  Earn XP for every lesson completed and quiz passed. Level up and track your learning progress over time.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-warning-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🏆</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Achievement System</h3>
                <p className="text-gray-600 text-sm">
                  Unlock special badges by reaching milestones like completing courses, maintaining streaks, and quiz mastery.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🔥</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Learning Streaks</h3>
                <p className="text-gray-600 text-sm">
                  Build daily learning habits and earn bonus XP for consecutive days of learning activity.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">📊</span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Leaderboards</h3>
                <p className="text-gray-600 text-sm">
                  See how you rank against other learners and get motivated to climb the global leaderboard.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* How Gamification Works */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">How Gamification Works</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-primary-500 pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">📖 Complete Lessons (+10 XP)</h3>
              <p className="text-gray-600 text-sm">
                Each lesson you complete earns you 10 XP. Lessons are designed to be bite-sized 
                and easy to digest, making learning manageable and rewarding.
              </p>
            </div>

            <div className="border-l-4 border-success-500 pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">🧠 Pass Quizzes (+50 XP)</h3>
              <p className="text-gray-600 text-sm">
                Successfully complete a course quiz to earn 50 XP. Get a perfect score for an 
                additional 25 XP bonus! Quizzes help reinforce your learning.
              </p>
            </div>

            <div className="border-l-4 border-warning-500 pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">🔥 Daily Streaks (+15 XP)</h3>
              <p className="text-gray-600 text-sm">
                Learn something every day to build your streak. Each consecutive day of learning 
                activity earns you 15 bonus XP, encouraging consistent progress.
              </p>
            </div>

            <div className="border-l-4 border-accent-500 pl-4">
              <h3 className="font-semibold text-gray-900 mb-2">🏆 Unlock Badges</h3>
              <p className="text-gray-600 text-sm">
                Special achievements unlock unique badges: First Steps, Quiz Whiz, Streak Starter, 
                and Course Crusher. Collect them all to showcase your dedication!
              </p>
            </div>
          </div>
        </div>

        {/* Available Badges */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Badge Collection</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">🎯</div>
              <h3 className="font-semibold text-gray-900 mb-1">First Steps</h3>
              <p className="text-xs text-gray-600">Earn your first XP</p>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">🧠</div>
              <h3 className="font-semibold text-gray-900 mb-1">Quiz Whiz</h3>
              <p className="text-xs text-gray-600">Complete 3 quizzes</p>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">🔥</div>
              <h3 className="font-semibold text-gray-900 mb-1">Streak Starter</h3>
              <p className="text-xs text-gray-600">3-day learning streak</p>
            </div>
            
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-3xl mb-2">🏆</div>
              <h3 className="font-semibold text-gray-900 mb-1">Course Crusher</h3>
              <p className="text-xs text-gray-600">Complete 1 full course</p>
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Technical Stack</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">⚛️</div>
              <h3 className="font-semibold text-blue-900">React 18</h3>
              <p className="text-xs text-blue-700">Modern UI library</p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-semibold text-purple-900">Vite</h3>
              <p className="text-xs text-purple-700">Fast build tool</p>
            </div>
            
            <div className="p-4 bg-cyan-50 rounded-lg">
              <div className="text-2xl mb-2">🎨</div>
              <h3 className="font-semibold text-cyan-900">Tailwind CSS</h3>
              <p className="text-xs text-cyan-700">Utility-first styling</p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">🗂️</div>
              <h3 className="font-semibold text-green-900">Local Storage</h3>
              <p className="text-xs text-green-700">Data persistence</p>
            </div>
            
            <div className="p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl mb-2">🧭</div>
              <h3 className="font-semibold text-yellow-900">React Router</h3>
              <p className="text-xs text-yellow-700">Client-side routing</p>
            </div>
            
            <div className="p-4 bg-pink-50 rounded-lg">
              <div className="text-2xl mb-2">📱</div>
              <h3 className="font-semibold text-pink-900">Responsive</h3>
              <p className="text-xs text-pink-700">Mobile-friendly</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-lg mb-6 opacity-90">
            Join the gamified learning revolution and level up your skills today!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/courses" 
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 shadow-lg"
            >
              🚀 Browse Courses
            </Link>
            <Link 
              to="/profile" 
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              👤 View Profile
            </Link>
          </div>
        </div>

        {/* Footer Info */}
        <div className="text-center text-sm text-gray-500 bg-gray-50 p-6 rounded-lg">
          <p className="mb-2">
            LearnHub is a demo application showcasing modern web development practices.
          </p>
          <p>
            Built with React, Vite, and Tailwind CSS • No backend required • 
            Data stored locally in your browser
          </p>
        </div>
      </div>
    </PageContainer>
  );
};

export default About;
