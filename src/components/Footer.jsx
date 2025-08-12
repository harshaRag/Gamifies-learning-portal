import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🎓</span>
              <span className="font-bold text-lg">LearnHub</span>
            </div>
            <p className="text-gray-300 text-sm">
              Gamified learning made fun and engaging. Master new skills, earn badges, and compete with friends.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/courses" className="hover:text-white transition-colors">Browse Courses</a></li>
              <li><a href="/leaderboard" className="hover:text-white transition-colors">Leaderboard</a></li>
              <li><a href="/profile" className="hover:text-white transition-colors">Your Profile</a></li>
              <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Stats */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Learning Stats</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center space-x-2">
                <span>📚</span>
                <span>5 Courses Available</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>🧠</span>
                <span>25+ Quiz Questions</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>🏆</span>
                <span>4 Achievement Badges</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>⚡</span>
                <span>Streak Challenges</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2025 LearnHub. Built with React & Tailwind CSS. Open source on GitHub.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
