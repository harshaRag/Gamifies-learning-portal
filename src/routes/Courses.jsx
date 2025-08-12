import React, { useState, useMemo } from 'react';
import PageContainer from '../components/PageContainer';
import CourseCard from '../components/CourseCard';
import Select from '../components/Select';
import Button from '../components/Button';
import { getCourses } from '../state/storage';

const Courses = () => {
  const [filterDifficulty, setFilterDifficulty] = useState('');
  const [filterTag, setFilterTag] = useState('');
  const [sortBy, setSortBy] = useState('title');

  const courses = getCourses();

  // Extract unique tags and difficulties
  const allTags = useMemo(() => {
    const tags = new Set();
    courses.forEach(course => {
      course.tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [courses]);

  const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

  // Filter and sort courses
  const filteredAndSortedCourses = useMemo(() => {
    let filtered = courses.filter(course => {
      const matchesDifficulty = !filterDifficulty || course.difficulty === filterDifficulty;
      const matchesTag = !filterTag || course.tags.includes(filterTag);
      return matchesDifficulty && matchesTag;
    });

    // Sort courses
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'difficulty':
          const difficultyOrder = { 'Beginner': 1, 'Intermediate': 2, 'Advanced': 3 };
          return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
        case 'lessons':
          return b.lessons.length - a.lessons.length;
        default:
          return 0;
      }
    });

    return filtered;
  }, [courses, filterDifficulty, filterTag, sortBy]);

  const clearFilters = () => {
    setFilterDifficulty('');
    setFilterTag('');
    setSortBy('title');
  };

  return (
    <PageContainer
      title="Courses"
      subtitle="Discover and master new skills with our comprehensive course library"
    >
      {/* Filters and Controls */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4 items-end">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
            <Select
              label="Difficulty Level"
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              options={difficulties.map(diff => ({ value: diff, label: diff }))}
              placeholder="All Levels"
            />
            
            <Select
              label="Topic"
              value={filterTag}
              onChange={(e) => setFilterTag(e.target.value)}
              options={allTags.map(tag => ({ value: tag, label: tag.charAt(0).toUpperCase() + tag.slice(1) }))}
              placeholder="All Topics"
            />
            
            <Select
              label="Sort By"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              options={[
                { value: 'title', label: 'Title (A-Z)' },
                { value: 'difficulty', label: 'Difficulty' },
                { value: 'lessons', label: 'Lesson Count' }
              ]}
            />
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={clearFilters}
              className="whitespace-nowrap"
            >
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mt-4 flex justify-between items-center text-sm text-gray-600">
          <span>
            Showing {filteredAndSortedCourses.length} of {courses.length} courses
          </span>
          {(filterDifficulty || filterTag) && (
            <div className="flex flex-wrap gap-2">
              {filterDifficulty && (
                <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded text-xs">
                  {filterDifficulty}
                  <button 
                    onClick={() => setFilterDifficulty('')}
                    className="ml-1 text-primary-500 hover:text-primary-700"
                  >
                    ×
                  </button>
                </span>
              )}
              {filterTag && (
                <span className="bg-accent-100 text-accent-700 px-2 py-1 rounded text-xs">
                  {filterTag}
                  <button 
                    onClick={() => setFilterTag('')}
                    className="ml-1 text-accent-500 hover:text-accent-700"
                  >
                    ×
                  </button>
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Course Grid */}
      {filteredAndSortedCourses.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses found</h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your filters to see more courses.
          </p>
          <Button onClick={clearFilters}>
            Clear All Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}

      {/* Stats Footer */}
      <div className="mt-12 bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg p-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary-600">{courses.length}</div>
              <div className="text-sm text-gray-600">Total Courses</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent-600">
                {courses.reduce((sum, course) => sum + course.lessons.length, 0)}
              </div>
              <div className="text-sm text-gray-600">Total Lessons</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-success-600">{allTags.length}</div>
              <div className="text-sm text-gray-600">Topics Covered</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-warning-600">3</div>
              <div className="text-sm text-gray-600">Skill Levels</div>
            </div>
          </div>
        </div>
      </div>
    </PageContainer>
  );
};

export default Courses;
