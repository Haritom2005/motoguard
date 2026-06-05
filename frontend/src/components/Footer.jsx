export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="border-t border-sky-100 bg-white/60 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* ── Brand ── */}
          <div className="space-y-4">
            <span className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-sky-600">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-cyan-400 text-white">
                🛡️
              </span>
              MotoGuard
            </span>
            <p className="text-sm leading-relaxed text-slate-500">
              Smart motorcycle security & monitoring — stay connected to your ride, wherever you are.
            </p>
          </div>

          {/* ── Product ── */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-800">Product</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="#features" className="transition hover:text-sky-500">Features</a></li>
              <li><a href="#tracking" className="transition hover:text-sky-500">Live Tracking</a></li>
              <li><a href="#" className="transition hover:text-sky-500">Pricing</a></li>
              <li><a href="#" className="transition hover:text-sky-500">Download App</a></li>
            </ul>
          </div>

          {/* ── Company ── */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-800">Company</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="#" className="transition hover:text-sky-500">About Us</a></li>
              <li><a href="#" className="transition hover:text-sky-500">Blog</a></li>
              <li><a href="#" className="transition hover:text-sky-500">Careers</a></li>
              <li><a href="#contact" className="transition hover:text-sky-500">Contact</a></li>
            </ul>
          </div>

          {/* ── Social ── */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-800">Connect</h3>
            <div className="flex gap-3">
              {["Twitter", "GitHub", "LinkedIn"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 text-sky-500 transition hover:bg-sky-100 hover:text-sky-600"
                >
                  <span className="text-xs font-bold">{s[0]}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-sky-100 pt-6 sm:flex-row">
          <p className="text-xs text-slate-400">&copy; {year} MotoGuard. All rights reserved.</p>
          <div className="flex gap-4 text-xs text-slate-400">
            <a href="#" className="transition hover:text-sky-500">Privacy</a>
            <a href="#" className="transition hover:text-sky-500">Terms</a>
            <a href="#" className="transition hover:text-sky-500">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
