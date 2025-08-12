import React from 'react';
import PageContainer from '../components/PageContainer';
import LeaderboardTable from '../components/LeaderboardTable';
import { getUserRank, computeTotalXP } from '../state/selectors';

const Leaderboard = () => {
  const userRank = getUserRank();
  const userXP = computeTotalXP();

  return (
    <PageContainer
      title="Leaderboard"
      subtitle="See how you stack up against other learners!"
    >
      {/* User's Current Position */}
      <div className="bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg p-6 mb-8 text-center">
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
          <div>
            <div className="text-3xl font-bold mb-1">#{userRank}</div>
            <div className="text-primary-100">Your Rank</div>
          </div>
          
          <div className="hidden sm:block w-px h-12 bg-primary-300"></div>
          
          <div>
            <div className="text-3xl font-bold mb-1">{userXP}</div>
            <div className="text-primary-100">Total XP</div>
          </div>
          
          <div className="hidden sm:block w-px h-12 bg-primary-300"></div>
          
          <div>
            <div className="text-3xl font-bold mb-1">Level {Math.floor(userXP / 100) + 1}</div>
            <div className="text-primary-100">Current Level</div>
          </div>
        </div>
      </div>

      {/* Leaderboard Table */}
      <LeaderboardTable />

      {/* Motivational Section */}
      <div className="mt-8 bg-gradient-to-r from-success-50 to-accent-50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
          🚀 Climb the Ranks!
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="text-2xl mb-2">📚</div>
            <h4 className="font-medium text-gray-900 mb-1">Complete Courses</h4>
            <p className="text-sm text-gray-600">
              Finish lessons and take quizzes to earn XP and climb higher!
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="text-2xl mb-2">🔥</div>
            <h4 className="font-medium text-gray-900 mb-1">Maintain Streaks</h4>
            <p className="text-sm text-gray-600">
              Daily learning streaks give you bonus XP and help you stay consistent!
            </p>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="text-2xl mb-2">🏆</div>
            <h4 className="font-medium text-gray-900 mb-1">Unlock Badges</h4>
            <p className="text-sm text-gray-600">
              Complete challenges and achieve milestones to earn special badges!
            </p>
          </div>
        </div>
      </div>

      {/* XP Breakdown */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
          How to Earn XP
        </h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <span className="text-lg mr-3">📖</span>
              <span className="font-medium text-gray-900">Complete a Lesson</span>
            </div>
            <span className="font-bold text-primary-600">+10 XP</span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <span className="text-lg mr-3">🧠</span>
              <span className="font-medium text-gray-900">Complete a Quiz</span>
            </div>
            <span className="font-bold text-success-600">+50 XP</span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <span className="text-lg mr-3">🎯</span>
              <span className="font-medium text-gray-900">Perfect Quiz Score</span>
            </div>
            <span className="font-bold text-accent-600">+25 XP Bonus</span>
          </div>
          
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <span className="text-lg mr-3">🔥</span>
              <span className="font-medium text-gray-900">Daily Streak Bonus</span>
            </div>
            <span className="font-bold text-warning-600">+15 XP</span>
          </div>
        </div>
      </div>

      {/* Ranking Explanation */}
      <div className="mt-6 text-center text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
        <p>
          🏆 Rankings are updated in real-time based on total XP earned. 
          Keep learning to maintain and improve your position!
        </p>
      </div>
    </PageContainer>
  );
};

export default Leaderboard;
