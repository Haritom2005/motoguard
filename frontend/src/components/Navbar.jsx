import { useState } from "react";

export default function Navbar({ onSignOut }) {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Dashboard", href: "#dashboard" },
    { label: "Features", href: "#features" },
    { label: "Tracking", href: "#tracking" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav id="navbar" className="glass sticky top-0 z-50 animate-slide-down">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* ── Logo ── */}
        <a href="#" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-sky-600 sm:text-2xl">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-cyan-400 text-white shadow-glow">
            🛡️
          </span>
          MotoGuard
        </a>

        {/* ── Desktop Links ── */}
        <ul className="hidden gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-sky-50 hover:text-sky-600"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* ── Sign Out Button (Desktop) ── */}
        <button
          onClick={onSignOut}
          id="sign-out-desktop"
          className="hidden rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 px-5 py-2 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:shadow-glow hover:brightness-110 md:inline-flex"
        >
          Sign Out
        </button>

        {/* ── Mobile Toggle ── */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition hover:bg-sky-50 hover:text-sky-600 md:hidden"
          aria-label="Toggle menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* ── Mobile Menu ── */}
      {open && (
        <div id="mobile-menu" className="animate-slide-down border-t border-sky-100 px-4 pb-4 md:hidden">
          <ul className="flex flex-col gap-1 pt-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 transition-all hover:bg-sky-50 hover:text-sky-600"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={() => { setOpen(false); onSignOut?.(); }}
            id="sign-out-mobile"
            className="mt-2 block w-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 px-5 py-2.5 text-center text-sm font-semibold text-white shadow-soft transition-all hover:shadow-glow hover:brightness-110"
          >
            Sign Out
          </button>
        </div>
      )}
    </nav>
  );
}
