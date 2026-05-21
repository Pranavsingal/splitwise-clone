import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    navigate('/');
  };

  return (
    <nav className="w-full border-b border-slate-200 bg-white px-5 py-4 shadow-md sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link to="/dashboard" className="text-2xl font-bold text-slate-900">
          SplitPro
        </Link>
        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition"
          >
            Dashboard
          </Link>
          <button
            type="button"
            onClick={logout}
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
