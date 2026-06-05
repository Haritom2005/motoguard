import FeatureCard from "../components/FeatureCard";
import StatsCard from "../components/StatsCard";

const features = [
  {
    icon: "📍",
    title: "Real-Time GPS Tracking",
    description:
      "Track your motorcycle's exact location in real time with pinpoint accuracy on an interactive map.",
  },
  {
    icon: "🔔",
    title: "Instant Theft Alerts",
    description:
      "Receive immediate push notifications the moment unauthorized movement is detected.",
  },
  {
    icon: "🔒",
    title: "Remote Engine Lock",
    description:
      "Disable your motorcycle's engine remotely from anywhere with a single tap in the app.",
  },
  {
    icon: "📊",
    title: "Ride Analytics",
    description:
      "Get detailed insights on your riding patterns, speed, distance, and fuel efficiency.",
  },
  {
    icon: "🛡️",
    title: "Geo-Fence Zones",
    description:
      "Set virtual boundaries and get alerted when your bike enters or exits designated zones.",
  },
  {
    icon: "🌐",
    title: "Cloud Dashboard",
    description:
      "Access your complete ride history and security logs from any device, anytime.",
  },
];

const stats = [
  { value: "50K+", label: "Active Riders", icon: "🏍️" },
  { value: "99.9%", label: "Uptime", icon: "⚡" },
  { value: "120+", label: "Cities Covered", icon: "🌍" },
  { value: "24/7", label: "Live Support", icon: "💬" },
];

export default function Home() {
  return (
    <main>
      {/* ═══════════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════════ */}
      <section
        id="dashboard"
        className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8"
      >
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan-200/30 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center animate-fade-in">
          {/* Badge */}
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-sky-600 shadow-soft backdrop-blur">
            🚀 Now with AI-Powered Theft Detection
          </span>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Protect Your Ride with{" "}
            <span className="bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text text-transparent">
              MotoGuard
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-500 sm:text-lg">
            The smartest motorcycle security platform — real-time tracking,
            instant alerts, and complete control of your bike from anywhere in
            the world.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#features"
              id="hero-cta-primary"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 px-8 py-3.5 text-sm font-semibold text-white shadow-glow transition-all duration-200 hover:brightness-110 sm:w-auto"
            >
              Explore Features
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#tracking"
              id="hero-cta-secondary"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sky-200 bg-white/80 px-8 py-3.5 text-sm font-semibold text-sky-600 shadow-soft backdrop-blur transition-all duration-200 hover:border-sky-300 hover:bg-sky-50 sm:w-auto"
            >
              Live Demo
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          STATS SECTION
          ═══════════════════════════════════════════════ */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <StatsCard key={s.label} {...s} />
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FEATURES SECTION
          ═══════════════════════════════════════════════ */}
      <section id="features" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Section header */}
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-sky-500">
              Features
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Everything You Need to Stay Secure
            </h2>
            <p className="mt-4 text-base text-slate-500 sm:text-lg">
              From GPS tracking to remote engine control — MotoGuard has every
              tool to keep your motorcycle safe.
            </p>
          </div>

          {/* Feature grid */}
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          TRACKING / CTA SECTION
          ═══════════════════════════════════════════════ */}
      <section id="tracking" className="px-4 pb-20 sm:px-6 sm:pb-28 lg:px-8">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 to-cyan-500 p-8 shadow-glow sm:p-14">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-16">
            {/* Text */}
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Live Tracking Demo
              </h2>
              <p className="mt-4 text-base leading-relaxed text-sky-100 sm:text-lg">
                See MotoGuard in action — watch as your bike's position updates
                in real time on our interactive map with sub-meter accuracy.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-sky-600 shadow-soft transition-all duration-200 hover:bg-sky-50 hover:shadow-glow"
              >
                Try It Free
                <span aria-hidden="true">→</span>
              </a>
            </div>

            {/* Map placeholder */}
            <div className="w-full flex-1 lg:max-w-sm">
              <div className="aspect-square rounded-2xl border-2 border-white/20 bg-white/10 p-4 backdrop-blur-sm">
                <div className="flex h-full flex-col items-center justify-center rounded-xl bg-white/10 text-center">
                  <span className="text-5xl">🗺️</span>
                  <p className="mt-3 text-sm font-medium text-white/80">
                    Interactive map will render here
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
