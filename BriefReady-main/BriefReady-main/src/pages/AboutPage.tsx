import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export function AboutPage() {
  const principles = [
    {
      title: 'Evidence over assumptions',
      desc: 'A requirement is only confirmed when the client’s own words support it.',
    },
    {
      title: 'Human-led decision making',
      desc: 'BriefReady assists with structure and clarity, while people review, edit, and approve every brief.',
    },
    {
      title: 'Transparent limitations',
      desc: 'This frontend runs in Demo Mode using deterministic browser logic—never pretending to perform live AI inference.',
    },
    {
      title: 'Built for future integration',
      desc: 'Clean separation between UI components, state, and the analysis engine allows backend services to plug in later.',
    },
  ];

  return (
    <div className="min-h-screen bg-transparent text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
          About BriefReady
        </span>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-navy-900">
          Built to stop guesswork at the start of every project.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-slate-600">
          BriefReady is a quote-locked project briefing platform designed for freelancers,
          agencies, and product teams who receive short, ambiguous client requests and need a
          reliable way to confirm scope before committing time or budget.
        </p>

        <section className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-semibold text-navy-900">Our Vision</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              A world where every project starts with shared, verifiable clarity—eliminating scope
              creep and unpaid rework caused by unspoken assumptions.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-sm font-semibold text-navy-900">Our Mission</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Make structured, quote-locked scoping fast and approachable enough for anyone to use
              in seconds, without needing complex project management software.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight text-navy-900">
            Technology & Trust Principles
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-sm font-semibold text-navy-900">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12">
          <Link
            to="/workspace"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Open the Workspace <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
