import { Link } from 'react-router-dom';
import { useCourses } from '../state/CoursesContext.jsx';
import CourseCard from '../components/CourseCard.jsx';

export default function Home() {
  const { courses } = useCourses();
  const popular = [...courses].sort((a, b) => b.rating - a.rating).slice(0, 6);
  const categories = Array.from(new Set(courses.map((c) => c.category)));

  return (
    <div>
      <div className="p-5 rounded-4 bg-gradient hero-gradient text-white mb-4 shadow-sm">
        <h1 className="display-5 fw-bold">Bilgini büyüt, yeni yetenekler kazan</h1>
        <p className="lead">Udemy benzeri modern ve responsive bir platform demosu</p>
        <Link to="/courses" className="btn btn-light btn-lg">Kurslara Göz At</Link>
      </div>

      <section className="mb-4">
        <h4 className="mb-3">Kategoriler</h4>
        <div className="d-flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Link key={cat} to={`/courses?category=${encodeURIComponent(cat)}`} className="btn btn-outline-secondary btn-sm">{cat}</Link>
          ))}
        </div>
      </section>

      <section>
        <h4 className="mb-3">Popüler Kurslar</h4>
        <div className="row g-3">
          {popular.map((c) => (
            <div key={c.id} className="col-12 col-sm-6 col-lg-4">
              <CourseCard course={c} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


