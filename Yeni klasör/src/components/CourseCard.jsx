import { Link } from 'react-router-dom';

export default function CourseCard({ course }) {
  return (
    <div className="card h-100 shadow-sm course-card">
      <img src={course.thumbnail} className="card-img-top" alt={course.title} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{course.title}</h5>
        <p className="card-text text-muted mb-1">{course.instructor}</p>
        <div className="d-flex align-items-center gap-2 mb-2">
          <span className="badge bg-warning text-dark">{course.rating.toFixed(1)}</span>
          <span className="small text-muted">({course.reviews})</span>
        </div>
        <p className="text-secondary small flex-grow-1">{course.shortDescription}</p>
        <div className="d-flex align-items-center justify-content-between mt-2">
          <span className="fw-bold">₺{course.price}</span>
          <Link to={`/courses/${course.id}`} className="btn btn-outline-primary btn-sm">İncele</Link>
        </div>
      </div>
    </div>
  );
}


