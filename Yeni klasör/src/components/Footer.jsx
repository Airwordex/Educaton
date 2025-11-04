export default function Footer() {
  return (
    <footer className="mt-auto py-4 bg-dark text-light">
      <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between">
        <div className="small">© {new Date().getFullYear()} EduPro. Tüm hakları saklıdır.</div>
        <div className="small opacity-75">Enes Abdullah Kocak</div>
      </div>
    </footer>
  );
}


