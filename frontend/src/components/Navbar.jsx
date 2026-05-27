import { Link } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  return (
    <header className="border-b border-slate-800 bg-slate-950/90 px-6 py-4 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link to="/" className="text-xl font-semibold text-cyan-300">
          Ostale
        </Link>
        <div className="flex items-center gap-4 text-sm text-slate-300">
          {user ? (
            <>
              <span className="hidden sm:inline">Signed in as {user.name}</span>
              <button onClick={onLogout} className="rounded-2xl bg-slate-900 px-4 py-2 text-slate-100 transition hover:bg-slate-800">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="rounded-2xl bg-slate-900 px-4 py-2 text-slate-100 transition hover:bg-slate-800">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
