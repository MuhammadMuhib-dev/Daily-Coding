import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const handleLogin = () => {
    login();
    navigate(from, { replace: true });
  };

  return (
    <div>
      <h2>Login</h2>
      {location.state?.from && (
        <p className="error">You must log in to view {location.state.from.pathname}.</p>
      )}
      <button onClick={handleLogin}>Login (demo)</button>
    </div>
  );
}
