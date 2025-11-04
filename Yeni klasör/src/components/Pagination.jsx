export default function Pagination({ page, total, pageSize, onChange }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const canPrev = page > 1;
  const canNext = page < totalPages;

  return (
    <nav aria-label="Sayfalama" className="d-flex justify-content-center">
      <ul className="pagination pagination-sm">
        <li className={`page-item ${!canPrev ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onChange(page - 1)} disabled={!canPrev}>Önceki</button>
        </li>
        <li className="page-item disabled">
          <span className="page-link">{page} / {totalPages}</span>
        </li>
        <li className={`page-item ${!canNext ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onChange(page + 1)} disabled={!canNext}>Sonraki</button>
        </li>
      </ul>
    </nav>
  );
}


