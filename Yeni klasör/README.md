# EduPro — Udemy Benzeri React + Bootstrap Demo

Modern, responsive, ve modüler bir online kurs platformu iskeleti. React, React Router, Bootstrap ve mock veri ile gelir.

## Kurulum

```bash
npm install
npm run dev
```

Windows PowerShell üzerinde proje klasöründe çalıştırın. Varsayılan URL: http://localhost:5173

## Özellikler
- Ana sayfa: popüler kurslar, kategoriler
- Kurslar: arama, filtreleme, sıralama, sayfalama
- Kurs detay: açıklama, içerik, puan, kayıt ol
- Giriş/Kayıt: mock authentication (localStorage)
- Eğitmen Paneli: yeni kurs ekleme (frontend only)
- Öğrenci Paneli: kayıtlı kurslar
- Bootstrap + özelleştirilmiş CSS, hover animasyonları, gradient

## Yapı
- `src/state`: `AuthContext.jsx`, `CoursesContext.jsx`
- `src/pages`: Home, Courses, CourseDetail, Login, Register, InstructorDashboard, StudentDashboard
- `src/components`: Navbar, Footer, CourseCard, FilterSidebar, Pagination, GenericModal, SearchBar
- `src/data/courses.json`: örnek veriler
- `src/styles/custom.css`: tema ve efektler


