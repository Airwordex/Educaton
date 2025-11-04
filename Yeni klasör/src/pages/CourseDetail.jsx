import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCourses } from '../state/CoursesContext.jsx';
import { useAuth } from '../state/AuthContext.jsx';
import GenericModal from '../components/GenericModal.jsx';

export default function CourseDetail() {
  const { id } = useParams();
  const { courses, enrolledCourseIds, enroll, unenroll } = useCourses();
  const { user } = useAuth();

  const course = useMemo(() => courses.find((c) => c.id === id), [courses, id]);
  const [previewUrl, setPreviewUrl] = useState('');
  if (!course) return <div>Kurs bulunamadı.</div>;

  const isEnrolled = enrolledCourseIds.includes(course.id);

  return (
    <>
    <div className="row g-4">
      <div className="col-12 col-lg-8">
        {course.thumbnail && (
          <img src={course.thumbnail} className="img-fluid rounded shadow-sm mb-3" alt={course.title} />
        )}
        <h2 className="mb-1">{course.title}</h2>
        <div className="text-muted mb-3">{course.instructor} • {course.level} • {course.category}</div>
        <p className="lead">{course.description}</p>

        <h5 className="mt-4 mb-2">İçerik</h5>
        <ul className="list-group">
          {course.content.map((item, idx) => (
            <li key={idx} className="list-group-item d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-3">
                <span>{item.title}</span>
                <span className="badge bg-secondary">{item.length}</span>
              </div>
              {item.url && (
                <button className="btn btn-sm btn-outline-primary" data-bs-toggle="modal" data-bs-target="#previewModal" onClick={() => setPreviewUrl(item.url)}>Önizle</button>
              )}
            </li>
          ))}
        </ul>

        {course.resources && course.resources.length > 0 && (
          <>
            <h5 className="mt-4 mb-2">Kaynak Dosyaları</h5>
            <ul className="list-group">
              {course.resources.map((r, i) => (
                <li key={i} className="list-group-item d-flex justify-content-between align-items-center">
                  <span className="small">{r.name}</span>
                  <a className="btn btn-sm btn-outline-secondary" href={r.url} download={r.name}>İndir</a>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      <div className="col-12 col-lg-4">
        <div className="p-3 bg-white rounded-3 shadow-sm">
          <div className="d-flex align-items-center gap-2 mb-2">
            <span className="badge bg-warning text-dark">{course.rating.toFixed(1)}</span>
            <span className="small text-muted">({course.reviews} değerlendirme)</span>
          </div>
          <div className="display-6 fw-bold mb-3">₺{course.price}</div>
          {!user && <div className="alert alert-info py-2">Kayıt için giriş yapın.</div>}
          {!isEnrolled ? (
            <button className="btn btn-primary w-100 mb-2" disabled={!user} onClick={() => enroll(course.id)}>Kursa Kaydol</button>
          ) : (
            <button className="btn btn-outline-danger w-100 mb-2" onClick={() => unenroll(course.id)}>Kayıtlı — Kaydı Kaldır</button>
          )}
          <button className="btn btn-outline-secondary w-100">Listeye Ekle</button>
        </div>

        <div className="mt-3 p-3 bg-white rounded-3 shadow-sm">
          <h6>Eğitmen</h6>
          <p className="mb-0 text-muted">{course.instructor} — Tecrübeli eğitmen</p>
        </div>
      </div>
    </div>
    <GenericModal id="previewModal" title="Video Önizleme" footer={null}>
      {previewUrl ? (
        <video src={previewUrl} className="w-100" controls></video>
      ) : (
        <div className="text-muted">Önizleme için bir video seçin.</div>
      )}
    </GenericModal>
    </>
  );
}


