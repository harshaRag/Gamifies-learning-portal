import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import ProgressBar from './ProgressBar';
import { courseProgressPercentage } from '../state/selectors';

const CourseCard = ({ course }) => {
  if (!course) return null;
  
  const progress = useMemo(() => courseProgressPercentage(course.id), [course.id]);
  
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
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-semibold text-gray-900 line-clamp-2">
          {course.title}
        </h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(course.difficulty)}`}>
          {course.difficulty}
        </span>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {course.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {course.tags?.map(tag => (
          <span
            key={tag}
            className="bg-primary-50 text-primary-700 px-2 py-1 rounded text-xs font-medium"
          >
            {tag}
          </span>
        )) || null}
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
        <div className="flex items-center space-x-4">
          <span className="flex items-center">
            <span className="mr-1">📚</span>
            {course.lessons?.length || 0} lessons
          </span>
          <span className="flex items-center">
            <span className="mr-1">⏱️</span>
            {course.estimatedTime}
          </span>
        </div>
      </div>

      {/* Progress */}
      {progress > 0 && (
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <ProgressBar progress={progress} />
        </div>
      )}

      {/* Action Button */}
      <Link
        to={`/courses/${course.id}`}
        className="w-full btn-primary text-center inline-block"
        aria-label={`View details for ${course.title}`}
      >
        {progress > 0 ? 'Continue Learning' : 'Start Course'}
      </Link>
    </div>
  );
};

export default CourseCard;
