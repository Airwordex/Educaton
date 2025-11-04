import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../state/AuthContext.jsx';
import SearchBar from './SearchBar.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">EduPro</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><NavLink className="nav-link" to="/courses">Kurslar</NavLink></li>
            {user?.role === 'instructor' && (
              <li className="nav-item"><NavLink className="nav-link" to="/instructor">Eğitmen Paneli</NavLink></li>
            )}
            {user && (
              <li className="nav-item"><NavLink className="nav-link" to="/student">Öğrenci Paneli</NavLink></li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-3">
            <SearchBar />
            {!user ? (
              <>
                <Link className="btn btn-outline-light btn-sm" to="/login">Giriş</Link>
                <Link className="btn btn-primary btn-sm" to="/register">Kayıt Ol</Link>
              </>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <span className="text-light small">{user.email}</span>
                <button className="btn btn-danger btn-sm" onClick={handleLogout}>Çıkış</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}


