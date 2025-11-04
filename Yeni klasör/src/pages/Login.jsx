import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../state/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('student@example.com');
  const [role, setRole] = useState('student');

  const onSubmit = (e) => {
    e.preventDefault();
    login(email, role);
    navigate(role === 'instructor' ? '/instructor' : '/student');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-6 col-lg-4">
        <div className="p-4 bg-white rounded-3 shadow-sm">
          <h4 className="mb-3">Giriş Yap</h4>
          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label">E-posta</label>
              <input className="form-control" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Rol</label>
              <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="student">Öğrenci</option>
                <option value="instructor">Eğitmen</option>
              </select>
            </div>
            <button className="btn btn-primary w-100">Giriş</button>
          </form>
        </div>
      </div>
    </div>
  );
}


