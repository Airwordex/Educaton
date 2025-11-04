import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCourses } from '../state/CoursesContext.jsx';
import CourseCard from '../components/CourseCard.jsx';
import FilterSidebar from '../components/FilterSidebar.jsx';
import Pagination from '../components/Pagination.jsx';

export default function Courses() {
  const { courses } = useCourses();
  const [searchParams] = useSearchParams();
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    level: '',
    sort: '',
  });
  const query = (searchParams.get('q') || '').toLowerCase();

  const categories = useMemo(() => Array.from(new Set(courses.map((c) => c.category))), [courses]);
  const levels = useMemo(() => Array.from(new Set(courses.map((c) => c.level))), [courses]);

  const filtered = useMemo(() => {
    let list = courses;
    if (query) {
      list = list.filter((c) =>
        c.title.toLowerCase().includes(query) ||
        c.shortDescription.toLowerCase().includes(query) ||
        c.instructor.toLowerCase().includes(query)
      );
    }
    if (filters.category) list = list.filter((c) => c.category === filters.category);
    if (filters.level) list = list.filter((c) => c.level === filters.level);
    if (filters.sort === 'price_asc') list = [...list].sort((a, b) => a.price - b.price);
    if (filters.sort === 'price_desc') list = [...list].sort((a, b) => b.price - a.price);
    if (filters.sort === 'rating_desc') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [courses, filters, query]);

  const pageSize = 6;
  const start = (page - 1) * pageSize;
  const pageItems = filtered.slice(start, start + pageSize);

  return (
    <div className="row g-3">
      <div className="col-12 col-lg-3">
        <FilterSidebar categories={categories} levels={levels} selected={filters} onChange={(f) => { setFilters(f); setPage(1); }} />
      </div>
      <div className="col-12 col-lg-9">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="mb-0">Kurslar</h5>
          <span className="text-muted small">{filtered.length} sonuç</span>
        </div>
        <div className="row g-3">
          {pageItems.map((c) => (
            <div key={c.id} className="col-12 col-md-6 col-xl-4">
              <CourseCard course={c} />
            </div>
          ))}
        </div>
        <div className="mt-3">
          <Pagination page={page} total={filtered.length} pageSize={pageSize} onChange={setPage} />
        </div>
      </div>
    </div>
  );
}


