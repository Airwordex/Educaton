import { useEffect, useMemo, useRef, useState } from 'react';
import { fileToDataUrl, getVideoDurationFromSrc } from '../utils/file.js';

// Reusable course form with video upload (file or URL)
export default function CourseForm({ initial = {}, onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    price: 0,
    category: '',
    level: 'All Levels',
    thumbnail: '',
    shortDescription: '',
    description: '',
  });
  const [content, setContent] = useState([]); // {type:'video', title, length, url(dataURL)}
  const [resources, setResources] = useState([]); // {name, size, mime, url(dataURL)}
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const resourceInputRef = useRef(null);

  useEffect(() => {
    setForm((prev) => ({ ...prev, ...initial }));
    if (initial?.content) setContent(initial.content);
    if (initial?.resources) setResources(initial.resources);
  }, [initial]);

  const isValid = useMemo(() => {
    const e = {};
    if (!form.title?.trim()) e.title = 'Başlık zorunlu';
    if (Number(form.price) < 0) e.price = 'Fiyat 0 veya daha büyük olmalı';
    if (!form.shortDescription?.trim()) e.shortDescription = 'Kısa açıklama zorunlu';
    if (!form.description?.trim()) e.description = 'Açıklama zorunlu';
    setErrors(e);
    return Object.keys(e).length === 0;
  }, [form]);

  const addVideoFromUrl = (title, url) => {
    if (!url) return;
    setContent((prev) => [
      ...prev,
      { type: 'video', title: title || 'Video', length: '—', url },
    ]);
  };

  const addVideoFromFiles = async (files) => {
    if (!files || !files.length) return;
    const items = [];
    for (const f of files) {
      const dataUrl = await fileToDataUrl(f);
      const length = await getVideoDurationFromSrc(dataUrl);
      items.push({ type: 'video', title: f.name.replace(/\.[^/.]+$/, ''), length, url: dataUrl });
    }
    setContent((prev) => [...prev, ...items]);
  };

  const removeContentAt = (idx) => {
    setContent((prev) => prev.filter((_, i) => i !== idx));
  };

  const moveContent = (idx, dir) => {
    setContent((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return next;
    });
  };

  const submit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    onSubmit?.({ ...form, content, resources });
  };

  return (
    <form className="row g-3" onSubmit={submit}>
      <div className="col-12">
        <label className="form-label">Başlık</label>
        <input className={`form-control ${errors.title ? 'is-invalid' : ''}`} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        {errors.title && <div className="invalid-feedback">{errors.title}</div>}
      </div>
      <div className="col-6 col-md-3">
        <label className="form-label">Fiyat (₺)</label>
        <input type="number" className={`form-control ${errors.price ? 'is-invalid' : ''}`} value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        {errors.price && <div className="invalid-feedback">{errors.price}</div>}
      </div>
      <div className="col-6 col-md-3">
        <label className="form-label">Seviye</label>
        <select className="form-select" value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })}>
          <option>All Levels</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>
      <div className="col-12 col-md-6">
        <label className="form-label">Kategori</label>
        <input className="form-control" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
      </div>
      <div className="col-12">
        <label className="form-label">Kısa Açıklama</label>
        <input className={`form-control ${errors.shortDescription ? 'is-invalid' : ''}`} value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} />
        {errors.shortDescription && <div className="invalid-feedback">{errors.shortDescription}</div>}
      </div>
      <div className="col-12">
        <label className="form-label">Detaylı Açıklama</label>
        <textarea rows="3" className={`form-control ${errors.description ? 'is-invalid' : ''}`} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}></textarea>
        {errors.description && <div className="invalid-feedback">{errors.description}</div>}
      </div>
      <div className="col-12">
        <label className="form-label">Kapak Görseli (URL)</label>
        <input className="form-control" placeholder="https://..." value={form.thumbnail} onChange={(e) => setForm({ ...form, thumbnail: e.target.value })} />
        <div className="d-flex gap-2 mt-2">
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => imageInputRef.current?.click()}>Dosyadan Seç</button>
          {form.thumbnail && <img src={form.thumbnail} alt="thumb" style={{height:40}} className="rounded" />}
        </div>
        <input ref={imageInputRef} type="file" accept="image/*" className="d-none" onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const dataUrl = await fileToDataUrl(file);
          setForm({ ...form, thumbnail: dataUrl });
        }} />
      </div>

      <div className="col-12">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <h6 className="mb-0">İçerik (Videolar)</h6>
          <div className="d-flex gap-2">
            <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => fileInputRef.current?.click()}>Videoları Ekle</button>
            <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => {
              const url = prompt('Video URL girin (mp4/streaming)');
              const title = prompt('Video başlığı');
              if (url) addVideoFromUrl(title, url);
            }}>URL ile Ekle</button>
          </div>
        </div>
        <input ref={fileInputRef} type="file" accept="video/*" multiple className="d-none" onChange={(e) => addVideoFromFiles(e.target.files)} />
        {content.length === 0 && <div className="alert alert-light border">Henüz içerik eklenmedi.</div>}
        <ul className="list-group">
          {content.map((v, idx) => (
            <li key={idx} className="list-group-item d-flex align-items-center justify-content-between">
              <div>
                <div className="fw-semibold">{v.title}</div>
                <div className="text-muted small">{v.length} • {v.url?.slice(0, 64)}</div>
              </div>
              <div className="btn-group btn-group-sm">
                <button type="button" className="btn btn-outline-secondary" onClick={() => moveContent(idx, -1)}>Yukarı</button>
                <button type="button" className="btn btn-outline-secondary" onClick={() => moveContent(idx, 1)}>Aşağı</button>
                <button type="button" className="btn btn-outline-danger" onClick={() => removeContentAt(idx)}>Sil</button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="col-12">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <h6 className="mb-0">Kaynak Dosyaları</h6>
          <div className="d-flex gap-2">
            <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => resourceInputRef.current?.click()}>Dosya Ekle</button>
          </div>
        </div>
        <input ref={resourceInputRef} type="file" className="d-none" multiple onChange={async (e) => {
          const files = Array.from(e.target.files || []);
          if (!files.length) return;
          const list = [];
          for (const f of files) {
            const dataUrl = await fileToDataUrl(f);
            list.push({ name: f.name, size: f.size, mime: f.type, url: dataUrl });
          }
          setResources((prev) => [...prev, ...list]);
        }} />
        {resources.length === 0 && <div className="alert alert-light border">Kaynak dosyası eklenmedi.</div>}
        <ul className="list-group">
          {resources.map((r, idx) => (
            <li key={idx} className="list-group-item d-flex justify-content-between align-items-center">
              <span className="small">{r.name} — {(r.size/1024).toFixed(1)} KB</span>
              <div className="btn-group btn-group-sm">
                <a className="btn btn-outline-primary" href={r.url} download={r.name}>İndir</a>
                <button type="button" className="btn btn-outline-danger" onClick={() => setResources((prev) => prev.filter((_, i) => i !== idx))}>Sil</button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="col-12">
        <button className="btn btn-primary w-100" disabled={!isValid}>Kaydet</button>
      </div>
    </form>
  );
}


