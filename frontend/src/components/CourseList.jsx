import React, { useState, useEffect } from 'react';
import { getAllCourses } from '../services/api';
import './CourseList.css';

/**
 * CourseList Component
 * 
 * Displays all available courses
 * Accessible by: STUDENT and ADMIN
 */
const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState({ category: 'all', level: 'all' });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const data = await getAllCourses();
      setCourses(data);
      setError(null);
    } catch (err) {
      setError('Failed to load courses. Please try again.');
      console.error('Error fetching courses:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredCourses = courses.filter((course) => {
    const categoryMatch = filter.category === 'all' || course.category === filter.category;
    const levelMatch = filter.level === 'all' || course.level === filter.level;
    return categoryMatch && levelMatch;
  });

  const categories = ['all', ...new Set(courses.map((c) => c.category))];
  const levels = ['all', 'BEGINNER', 'INTERMEDIATE', 'ADVANCED'];

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading courses...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={fetchCourses} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="course-list-container">
      <div className="course-list-header">
        <h2>📚 Available Courses</h2>
        <p>Browse and explore our course catalog</p>
      </div>

      <div className="filters">
        <div className="filter-group">
          <label>Category:</label>
          <select
            value={filter.category}
            onChange={(e) => setFilter({ ...filter, category: e.target.value })}
            className="filter-select"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Level:</label>
          <select
            value={filter.level}
            onChange={(e) => setFilter({ ...filter, level: e.target.value })}
            className="filter-select"
          >
            {levels.map((level) => (
              <option key={level} value={level}>
                {level === 'all' ? 'All Levels' : level}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="courses-grid">
        {filteredCourses.length === 0 ? (
          <div className="no-courses">
            <p>No courses found matching your filters.</p>
          </div>
        ) : (
          filteredCourses.map((course) => (
            <div key={course.id} className="course-card">
              <div className="course-header">
                <h3>{course.title}</h3>
                <span className={`level-badge ${course.level.toLowerCase()}`}>
                  {course.level}
                </span>
              </div>
              <p className="course-description">{course.description}</p>
              <div className="course-meta">
                <span className="course-instructor">👨‍🏫 {course.instructor}</span>
                <span className="course-duration">⏱️ {course.duration}h</span>
              </div>
              <div className="course-category">
                <span className="category-badge">{course.category}</span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="course-count">
        Showing {filteredCourses.length} of {courses.length} courses
      </div>
    </div>
  );
};

export default CourseList;
