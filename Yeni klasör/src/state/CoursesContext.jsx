import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import coursesData from '../data/courses.json';

// Manages courses, enrollments, filters
const CoursesContext = createContext(null);

export function CoursesProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState([]);

  useEffect(() => {
    const savedCourses = localStorage.getItem('edu.courses');
    if (savedCourses) {
      try { setCourses(JSON.parse(savedCourses)); } catch { setCourses(coursesData); }
    } else {
      setCourses(coursesData);
    }
    const saved = localStorage.getItem('edu.enrollments');
    if (saved) setEnrolledCourseIds(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('edu.enrollments', JSON.stringify(enrolledCourseIds));
  }, [enrolledCourseIds]);

  const enroll = (courseId) => {
    setEnrolledCourseIds((prev) => (prev.includes(courseId) ? prev : [...prev, courseId]));
  };

  const unenroll = (courseId) => {
    setEnrolledCourseIds((prev) => prev.filter((id) => id !== courseId));
  };

  useEffect(() => {
    if (courses && courses.length) {
      localStorage.setItem('edu.courses', JSON.stringify(courses));
    }
  }, [courses]);

  const value = useMemo(() => (
    { courses, setCourses, enrolledCourseIds, enroll, unenroll }
  ), [courses, enrolledCourseIds]);

  return <CoursesContext.Provider value={value}>{children}</CoursesContext.Provider>;
}

export function useCourses() {
  return useContext(CoursesContext);
}


