export default function FilterSidebar({ categories, levels, selected, onChange }) {
  const handleChange = (key, value) => onChange({ ...selected, [key]: value });

  return (
    <div className="p-3 bg-white rounded-3 shadow-sm">
      <h6 className="mb-3">Filtreler</h6>
      <div className="mb-3">
        <label className="form-label small">Kategori</label>
        <select className="form-select form-select-sm" value={selected.category || ''} onChange={(e) => handleChange('category', e.target.value)}>
          <option value="">Tümü</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label small">Seviye</label>
        <select className="form-select form-select-sm" value={selected.level || ''} onChange={(e) => handleChange('level', e.target.value)}>
          <option value="">Tümü</option>
          {levels.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>
      <div className="mb-2">
        <label className="form-label small">Sırala</label>
        <select className="form-select form-select-sm" value={selected.sort || ''} onChange={(e) => handleChange('sort', e.target.value)}>
          <option value="">Varsayılan</option>
          <option value="price_asc">Fiyat (Artan)</option>
          <option value="price_desc">Fiyat (Azalan)</option>
          <option value="rating_desc">Puan (Yüksekten)</option>
        </select>
      </div>
    </div>
  );
}


