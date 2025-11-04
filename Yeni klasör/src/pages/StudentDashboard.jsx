import { useMemo } from 'react';
import { useCourses } from '../state/CoursesContext.jsx';
import CourseCard from '../components/CourseCard.jsx';

export default function StudentDashboard() {
  const { courses, enrolledCourseIds } = useCourses();
  const enrolled = useMemo(() => courses.filter((c) => enrolledCourseIds.includes(c.id)), [courses, enrolledCourseIds]);

  return (
    <div>
      <h4 className="mb-3">Kayıtlı Kurslarım</h4>
      {enrolled.length === 0 && <div className="alert alert-info">Henüz kursa kayıt olmadınız.</div>}
      <div className="row g-3">
        {enrolled.map((c) => (
          <div key={c.id} className="col-12 col-md-6 col-lg-4">
            <CourseCard course={c} />
          </div>
        ))}
      </div>
    </div>
  );
}


