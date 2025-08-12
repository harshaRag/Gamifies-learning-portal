import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageContainer from '../components/PageContainer';
import QuizQuestion from '../components/QuizQuestion';
import Button from '../components/Button';
import Modal from '../components/Modal';
import BadgePill from '../components/BadgePill';
import { getCourse } from '../state/storage';
import { completeQuiz } from '../state/gamification';

const Challenge = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showFinalModal, setShowFinalModal] = useState(false);
  const [finalResults, setFinalResults] = useState(null);

  const course = getCourse(courseId);

  useEffect(() => {
    if (!course) {
      navigate('/courses');
    }
  }, [course, navigate]);

  if (!course) {
    return null;
  }

  const questions = course.quiz.questions;
  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleAnswerSelect = (answerIndex) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === currentQuestion.correctIndex;
    const newAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect
    };

    setUserAnswers(prev => [...prev, newAnswer]);
    setShowResult(true);

    // Auto-advance after showing result
    setTimeout(() => {
      if (isLastQuestion) {
        handleQuizComplete([...userAnswers, newAnswer]);
      } else {
        handleNextQuestion();
      }
    }, 2000);
  };

  const handleNextQuestion = () => {
    setCurrentQuestionIndex(prev => prev + 1);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const handleQuizComplete = (allAnswers) => {
    const correctAnswers = allAnswers.filter(answer => answer.isCorrect).length;
    const score = Math.round((correctAnswers / questions.length) * 100);
    
    // Award XP and check for badges
    const result = completeQuiz(courseId, score);
    
    setFinalResults({
      score,
      correctAnswers,
      totalQuestions: questions.length,
      newBadges: result.newBadges
    });
    
    setShowFinalModal(true);
  };

  const handleRetakeQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setUserAnswers([]);
    setShowFinalModal(false);
    setFinalResults(null);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success-600';
    if (score >= 60) return 'text-warning-600';
    return 'text-red-600';
  };

  const getScoreMessage = (score) => {
    if (score === 100) return 'Perfect Score! Outstanding! 🌟';
    if (score >= 80) return 'Excellent work! 🎉';
    if (score >= 60) return 'Good job! Keep practicing! 👍';
    return 'Keep learning and try again! 💪';
  };

  return (
    <PageContainer>
      <div className="max-w-3xl mx-auto">
        {/* Quiz Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {course.title} Challenge
          </h1>
          <p className="text-gray-600">
            Test your knowledge and earn XP! 🧠⚡
          </p>
        </div>

        {/* Quiz Question */}
        <QuizQuestion
          question={currentQuestion}
          currentQuestion={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          selectedAnswer={selectedAnswer}
          onAnswerSelect={handleAnswerSelect}
          showResult={showResult}
          isCorrect={selectedAnswer === currentQuestion.correctIndex}
        />

        {/* Action Buttons */}
        <div className="mt-8 flex justify-between items-center">
          <Button
            variant="secondary"
            onClick={() => navigate(`/courses/${courseId}`)}
            disabled={showResult}
          >
            ← Exit Challenge
          </Button>

          <div className="flex gap-4">
            {!showResult && (
              <Button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
              >
                {isLastQuestion ? 'Finish Quiz' : 'Submit Answer'}
              </Button>
            )}
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mt-6 text-center text-sm text-gray-500">
          Question {currentQuestionIndex + 1} of {questions.length}
        </div>
      </div>

      {/* Final Results Modal */}
      <Modal
        isOpen={showFinalModal}
        onClose={() => {}}
        title="Quiz Complete!"
        size="lg"
        showCloseButton={false}
      >
        {finalResults && (
          <div className="text-center py-6">
            {/* Score Display */}
            <div className="mb-6">
              <div className={`text-6xl font-bold mb-2 ${getScoreColor(finalResults.score)}`}>
                {finalResults.score}%
              </div>
              <p className="text-xl text-gray-700 mb-2">
                {getScoreMessage(finalResults.score)}
              </p>
              <p className="text-gray-600">
                {finalResults.correctAnswers} out of {finalResults.totalQuestions} questions correct
              </p>
            </div>

            {/* XP Reward */}
            <div className="bg-primary-50 p-4 rounded-lg mb-6">
              <div className="text-lg font-semibold text-primary-700 mb-2">
                🎉 Rewards Earned!
              </div>
              <div className="space-y-1">
                <p className="text-primary-600">
                  +50 XP for completing the quiz
                </p>
                {finalResults.score === 100 && (
                  <p className="text-primary-600">
                    +25 XP bonus for perfect score!
                  </p>
                )}
              </div>
            </div>

            {/* New Badges */}
            {finalResults.newBadges.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  🏆 New Badges Unlocked!
                </h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {finalResults.newBadges.map(badge => (
                    <div key={badge.id} className="text-center">
                      <BadgePill badgeId={badge.id} size="lg" />
                      <p className="text-xs text-gray-600 mt-1 max-w-20">
                        {badge.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate(`/courses/${courseId}`)}
                variant="secondary"
              >
                Back to Course
              </Button>
              
              <Button onClick={handleRetakeQuiz}>
                Retake Quiz
              </Button>
              
              <Button
                onClick={() => navigate('/leaderboard')}
                variant="success"
              >
                View Leaderboard
              </Button>
            </div>

            {/* Fun Motivational Message */}
            <div className="mt-8 p-4 bg-gradient-to-r from-accent-50 to-primary-50 rounded-lg">
              <p className="text-sm text-gray-700">
                💡 <strong>Keep learning!</strong> Check out more courses to level up your skills and climb the leaderboard!
              </p>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  );
};

export default Challenge;
