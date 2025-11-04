import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function SearchBar() {
  const [searchParams] = useSearchParams();
  const [q, setQ] = useState(searchParams.get('q') || '');
  const navigate = useNavigate();

  useEffect(() => {
    setQ(searchParams.get('q') || '');
  }, [searchParams]);

  const onSubmit = (e) => {
    e.preventDefault();
    navigate(`/courses?q=${encodeURIComponent(q)}`);
  };

  return (
    <form className="d-none d-md-flex" onSubmit={onSubmit} role="search">
      <input
        className="form-control form-control-sm me-2"
        type="search"
        placeholder="Kurs ara..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button className="btn btn-outline-light btn-sm" type="submit">Ara</button>
    </form>
  );
}


