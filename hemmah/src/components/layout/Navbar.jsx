import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import useAuth from '../../hooks/useAuth.js';
import { navLinks } from '../../routes.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const linkClass = ({ isActive }) =>
    `rounded px-3 py-1.5 text-sm font-semibold transition-colors ${
      isActive ? 'bg-brand text-white' : 'text-white/80 hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-navy-900 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-extrabold">
        <img src="/images/logo.png"
         alt="شعار مركز همة" className="h-10 w-10 object-contain" />
          <span className="leading-tight">همة<small className="block text-[10px] font-normal text-white/60">HEMMAH FOOTBALL CENTRE</small></span>
        </Link>
        <nav className="hidden gap-1 md:flex">
          {navLinks.map((l) => <NavLink key={l.to} to={l.to} end className={linkClass}>{l.label}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <span className="text-sm text-white/80">أهلاً، {user.name}</span>
              <button className="btn-light !py-1" onClick={logout}>خروج</button>
            </>
          ) : (
            <Link to="/login" className="btn-primary !py-1">دخول</Link>
          )}
        </div>
        <button className="md:hidden" aria-label="القائمة" onClick={() => setOpen((o) => !o)}>☰</button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/10 px-4 pb-3 md:hidden">
          {navLinks.map((l) => <NavLink key={l.to} to={l.to} end className={linkClass} onClick={() => setOpen(false)}>{l.label}</NavLink>)}
          {user
            ? <button className="px-3 py-1.5 text-start text-sm font-semibold text-white/80" onClick={() => { logout(); setOpen(false); }}>خروج ({user.name})</button>
            : <NavLink to="/login" className={linkClass} onClick={() => setOpen(false)}>تسجيل الدخول</NavLink>}
        </nav>
      )}
    </header>
  );
}
