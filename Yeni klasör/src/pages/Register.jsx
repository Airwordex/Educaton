import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../state/AuthContext.jsx';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('newuser@example.com');

  const onSubmit = (e) => {
    e.preventDefault();
    // Mock register = auto login as student
    login(email, 'student');
    navigate('/student');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-6 col-lg-4">
        <div className="p-4 bg-white rounded-3 shadow-sm">
          <h4 className="mb-3">Kayıt Ol</h4>
          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label">E-posta</label>
              <input className="form-control" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <button className="btn btn-success w-100">Hesap Oluştur</button>
          </form>
        </div>
      </div>
    </div>
  );
}


