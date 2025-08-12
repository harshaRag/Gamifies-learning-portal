import React from 'react';

const QuizQuestion = ({ 
  question, 
  currentQuestion, 
  totalQuestions, 
  selectedAnswer, 
  onAnswerSelect, 
  showResult = false, 
  isCorrect = false 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Question Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="text-sm text-gray-500 font-medium">
          Question {currentQuestion} of {totalQuestions}
        </div>
        <div className="w-full max-w-xs ml-4">
          <div className="bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentQuestion / totalQuestions) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question */}
      <h2 className="text-xl font-semibold text-gray-900 mb-6 leading-relaxed">
        {question.prompt}
      </h2>

      {/* Answer Choices */}
      <div className="space-y-3">
        {question.choices.map((choice, index) => {
          let buttonClass = "w-full p-4 text-left rounded-lg border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2";
          
          if (showResult) {
            if (index === question.correctIndex) {
              buttonClass += " bg-success-50 border-success-500 text-success-700";
            } else if (index === selectedAnswer && index !== question.correctIndex) {
              buttonClass += " bg-red-50 border-red-500 text-red-700";
            } else {
              buttonClass += " bg-gray-50 border-gray-200 text-gray-500";
            }
          } else {
            if (selectedAnswer === index) {
              buttonClass += " bg-primary-50 border-primary-500 text-primary-700";
            } else {
              buttonClass += " bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100 hover:border-gray-300";
            }
          }

          return (
            <button
              key={index}
              onClick={() => !showResult && onAnswerSelect(index)}
              disabled={showResult}
              className={buttonClass}
              aria-label={`Choice ${index + 1}: ${choice}`}
            >
              <div className="flex items-center">
                <span className="flex-shrink-0 w-6 h-6 rounded-full border-2 border-current flex items-center justify-center text-sm font-semibold mr-3">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-sm font-medium">{choice}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Result Feedback */}
      {showResult && (
        <div className="mt-6 p-4 rounded-lg" role="alert" aria-live="polite">
          {isCorrect ? (
            <div className="bg-success-50 border border-success-200 text-success-700">
              <div className="flex items-center">
                <span className="text-lg mr-2">✅</span>
                <span className="font-semibold">Correct!</span>
              </div>
              <p className="mt-1 text-sm">Great job! You got it right.</p>
            </div>
          ) : (
            <div className="bg-red-50 border border-red-200 text-red-700">
              <div className="flex items-center">
                <span className="text-lg mr-2">❌</span>
                <span className="font-semibold">Incorrect</span>
              </div>
              <p className="mt-1 text-sm">
                The correct answer is: <strong>{question.choices[question.correctIndex]}</strong>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QuizQuestion;
