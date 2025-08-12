import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import PageContainer from '../components/PageContainer';
import ProgressBar from '../components/ProgressBar';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { getCourse, getUser } from '../state/storage';
import { courseProgressPercentage } from '../state/selectors';
import { completeLesson } from '../state/gamification';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showLessonModal, setShowLessonModal] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState(null);

  const course = getCourse(id);
  const user = getUser();
  
  if (!course) {
    return (
      <PageContainer>
        <div className="text-center py-12">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Course Not Found</h2>
          <p className="text-gray-600 mb-6">
            The course you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/courses" className="btn-primary">
            Browse All Courses
          </Link>
        </div>
      </PageContainer>
    );
  }

  const progress = courseProgressPercentage(course.id);
  const userProgress = user.progress[course.id] || { completedLessons: 0, totalLessons: course.lessons.length, quizzesCompleted: 0 };
  const hasCompletedQuiz = userProgress.quizzesCompleted > 0;
  const canTakeQuiz = userProgress.completedLessons >= course.lessons.length;

  const handleLessonComplete = () => {
    const result = completeLesson(course.id);
    setShowLessonModal(false);
    
    // Show success message or handle new badges
    if (result.newBadges.length > 0) {
      // Could show a toast or modal for new badges
      console.log('New badges earned:', result.newBadges);
    }
    
    // Refresh the page data
    window.location.reload();
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner':
        return 'bg-success-100 text-success-700';
      case 'intermediate':
        return 'bg-warning-100 text-warning-700';
      case 'advanced':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <PageContainer>
      <div className="max-w-4xl mx-auto">
        {/* Course Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex justify-between items-start mb-6">
            <h1 className="text-3xl font-bold text-gray-900">{course.title}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(course.difficulty)}`}>
              {course.difficulty}
            </span>
          </div>

          <p className="text-lg text-gray-700 mb-6">{course.description}</p>

          {/* Course Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-primary-600">{course.lessons.length}</div>
              <div className="text-sm text-gray-600">Lessons</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-accent-600">{course.estimatedTime}</div>
              <div className="text-sm text-gray-600">Duration</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-success-600">{Math.round(progress)}%</div>
              <div className="text-sm text-gray-600">Progress</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-warning-600">
                {hasCompletedQuiz ? '✅' : '⏳'}
              </div>
              <div className="text-sm text-gray-600">Quiz</div>
            </div>
          </div>

          {/* Progress Bar */}
          {progress > 0 && (
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Overall Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <ProgressBar progress={progress} />
            </div>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {course.tags.map(tag => (
              <span
                key={tag}
                className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            {canTakeQuiz ? (
              <Link
                to={`/challenge/${course.id}`}
                className={`btn-success flex-1 text-center ${hasCompletedQuiz ? 'btn-secondary' : ''}`}
              >
                {hasCompletedQuiz ? '🔄 Retake Quiz' : '🧠 Start Challenge'}
              </Link>
            ) : (
              <Button
                disabled
                className="flex-1 bg-gray-300 text-gray-500 cursor-not-allowed"
              >
                Complete all lessons to unlock quiz
              </Button>
            )}
            
            <Link to="/courses" className="btn-secondary flex-1 text-center">
              ← Back to Courses
            </Link>
          </div>
        </div>

        {/* Lessons List */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Course Lessons</h2>
          
          <div className="space-y-4">
            {course.lessons.map((lesson, index) => {
              const isCompleted = userProgress.completedLessons > index;
              const isNext = userProgress.completedLessons === index;
              const isLocked = userProgress.completedLessons < index;

              return (
                <div
                  key={lesson.id}
                  className={`
                    p-4 rounded-lg border transition-all duration-200
                    ${isCompleted ? 'bg-success-50 border-success-200' : ''}
                    ${isNext ? 'bg-primary-50 border-primary-200' : ''}
                    ${isLocked ? 'bg-gray-50 border-gray-200' : ''}
                    ${!isLocked ? 'hover:shadow-md' : ''}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`
                        w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                        ${isCompleted ? 'bg-success-500 text-white' : ''}
                        ${isNext ? 'bg-primary-500 text-white' : ''}
                        ${isLocked ? 'bg-gray-300 text-gray-500' : ''}
                      `}>
                        {isCompleted ? '✓' : index + 1}
                      </div>
                      
                      <div>
                        <h3 className={`font-medium ${isLocked ? 'text-gray-500' : 'text-gray-900'}`}>
                          {lesson.title}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Lesson {index + 1} of {course.lessons.length}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      {isCompleted && (
                        <span className="text-success-600 font-medium text-sm">
                          Completed
                        </span>
                      )}
                      
                      {isNext && (
                        <Button
                          size="sm"
                          onClick={() => {
                            setSelectedLesson(lesson);
                            setShowLessonModal(true);
                          }}
                        >
                          Start Lesson
                        </Button>
                      )}
                      
                      {isLocked && (
                        <span className="text-gray-400 text-sm">
                          🔒 Locked
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quiz Section */}
          <div className={`
            mt-8 p-4 rounded-lg border-2 border-dashed transition-all duration-200
            ${canTakeQuiz ? 'border-success-300 bg-success-50' : 'border-gray-300 bg-gray-50'}
          `}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                  ${hasCompletedQuiz ? 'bg-success-500 text-white' : ''}
                  ${canTakeQuiz && !hasCompletedQuiz ? 'bg-primary-500 text-white' : ''}
                  ${!canTakeQuiz ? 'bg-gray-300 text-gray-500' : ''}
                `}>
                  {hasCompletedQuiz ? '✓' : '🧠'}
                </div>
                
                <div>
                  <h3 className={`font-medium ${!canTakeQuiz ? 'text-gray-500' : 'text-gray-900'}`}>
                    Final Challenge
                  </h3>
                  <p className="text-sm text-gray-500">
                    {course.quiz.questions.length} questions • 50 XP reward
                  </p>
                </div>
              </div>

              {canTakeQuiz ? (
                <Link
                  to={`/challenge/${course.id}`}
                  className={`btn-success ${hasCompletedQuiz ? 'btn-secondary' : ''}`}
                >
                  {hasCompletedQuiz ? 'Retake Quiz' : 'Start Challenge'}
                </Link>
              ) : (
                <span className="text-gray-400 text-sm">
                  Complete all lessons first
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lesson Modal */}
      <Modal
        isOpen={showLessonModal}
        onClose={() => setShowLessonModal(false)}
        title={selectedLesson ? selectedLesson.title : ''}
        size="lg"
      >
        {selectedLesson && (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">📖</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Ready to learn about {selectedLesson.title}?
            </h3>
            <p className="text-gray-600 mb-6">
              This is a simulated lesson. In a real app, this would contain the actual lesson content, 
              videos, interactive elements, or reading materials.
            </p>
            
            <div className="bg-primary-50 p-4 rounded-lg mb-6">
              <p className="text-primary-700 text-sm">
                💡 <strong>Tip:</strong> Completing this lesson will earn you 10 XP and help maintain your learning streak!
              </p>
            </div>
            
            <div className="flex gap-4 justify-center">
              <Button
                variant="secondary"
                onClick={() => setShowLessonModal(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleLessonComplete}
              >
                Complete Lesson (+10 XP)
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  );
};

export default CourseDetail;
