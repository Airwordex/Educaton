import { useMemo, useState } from 'react';
import { useAuth } from '../state/AuthContext.jsx';
import { useCourses } from '../state/CoursesContext.jsx';
import CourseForm from '../components/CourseForm.jsx';

export default function InstructorDashboard() {
  const { user } = useAuth();
  const { courses, setCourses } = useCourses();
  const myCourses = useMemo(() => courses.filter((c) => c.instructor === 'Ayşe Yılmaz' || c.instructor === user?.email), [courses, user]);
  const [creating, setCreating] = useState(false);

  const handleCreate = (data) => {
    const newCourse = {
      id: `c${Date.now()}`,
      title: data.title,
      instructor: user?.email || 'Eğitmen',
      rating: 0,
      reviews: 0,
      price: Number(data.price) || 0,
      category: data.category || 'General',
      level: data.level || 'All Levels',
      thumbnail: data.thumbnail || 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=800',
      shortDescription: data.shortDescription,
      description: data.description,
      content: data.content || [],
    };
    setCourses([newCourse, ...courses]);
    setCreating(false);
  };

  return (
    <div className="row g-3">
      <div className="col-12">
        <h4 className="mb-3">Eğitmen Paneli</h4>
      </div>
      <div className="col-12 col-lg-5">
        <div className="p-3 bg-white rounded-3 shadow-sm">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="mb-0">Yeni Kurs Ekle</h6>
            {!creating && <button className="btn btn-sm btn-outline-primary" onClick={() => setCreating(true)}>Oluştur</button>}
          </div>
          {creating ? (
            <CourseForm onSubmit={handleCreate} />
          ) : (
            <div className="text-muted">Kurs oluşturmak için "Oluştur" butonuna tıklayın.</div>
          )}
        </div>
      </div>
      <div className="col-12 col-lg-7">
        <div className="p-3 bg-white rounded-3 shadow-sm">
          <h6 className="mb-3">Kurslarım</h6>
          {myCourses.length === 0 && <div className="text-muted">Henüz kurs yok.</div>}
          <ul className="list-group">
            {myCourses.map((c) => (
              <li key={c.id} className="list-group-item d-flex justify-content-between align-items-center">
                <span>{c.title}</span>
                <span className="small text-muted">₺{c.price} • {c.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}


