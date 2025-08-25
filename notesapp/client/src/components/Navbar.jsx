import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../app/store";

export default function Navbar() {
  const { user, logout, token } = useAuthStore();
  const navigate = useNavigate();

  return (
    <header className="bg-white border-b">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold">NotesX</Link>
        <nav className="flex items-center gap-3">
          {token ? (
            <>
              <Link to="/notes/new" className="px-3 py-1 rounded bg-black text-white">+ New</Link>
              <Link to="/profile" className="flex items-center gap-2">
                {user?.avatarUrl && <img src={user.avatarUrl} className="w-7 h-7 rounded-full object-cover" />}
                <span>{user?.name || "Profile"}</span>
              </Link>
              <button onClick={() => { logout(); navigate("/login"); }} className="px-3 py-1 rounded border">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="px-3 py-1 rounded bg-black text-white">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
