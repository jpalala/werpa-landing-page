import { Github } from "lucide-react";

/**
 * Design Philosophy: Dark Minimalist Tech Aesthetic
 * - Deep navy background (#0a0e27) with bright cyan accents (#00d9ff)
 * - Asymmetric, left-aligned layout inspired by itph.dev
 * - Numbered sections for visual rhythm
 * - High contrast, developer-focused typography
 * - Minimal animations and interactions
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header Navigation */}
      <header className="border-b border-border">
        <div className="container py-6 flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold font-mono text-primary">
              WERPA.DEV
            </h1>
            <p className="text-sm text-muted-foreground font-mono">
              TRIBES FOR FILIPINO DEVS
            </p>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-mono">
            <a
              href="#about"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              01 About
            </a>
            <a
              href="#community"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              02 Community
            </a>
            <a
              href="https://github.com/werpadev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
            >
              GitHub ↗
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-border">
        <div className="container py-20 md:py-32">
          <div className="max-w-3xl">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 mb-8 px-3 py-1 bg-card border border-border rounded">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span className="text-xs font-mono text-muted-foreground">
                COMING SOON
              </span>
            </div>

            {/* Main Headline */}
            <h2 className="text-5xl md:text-7xl font-bold font-mono leading-tight mb-6">
              <span className="text-foreground">Werpa.dev:</span>
              <br />
              <span className="text-primary">Tribes for Filipino Devs</span>
            </h2>

            {/* Description */}
            <p className="text-lg text-muted-foreground max-w-2xl mb-8 leading-relaxed">
              A community hub where Filipino developers, designers, and tech
              leaders connect, share knowledge, and build together. From DevOps
              to product launches — we grow and innovate as one.
            </p>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://github.com/werpadev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-mono font-bold rounded hover:bg-opacity-90 transition-all hover:shadow-lg hover:shadow-primary/50"
              >
                <Github size={20} />
                Join on GitHub
              </a>
              <button
                disabled
                className="inline-flex items-center justify-center px-6 py-3 border border-border text-muted-foreground font-mono font-bold rounded cursor-not-allowed opacity-60"
              >
                Get Notified
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-border">
        <div className="container py-20">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-sm font-mono text-primary mb-4">
                01 — OUR MISSION
              </h3>
              <h4 className="text-3xl md:text-4xl font-bold font-mono mb-6">
                Built by Filipino developers, for Filipino developers.
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Werpa.dev is a space where Filipino tech professionals come
                together to share battle-tested insights, level up their skills,
                and ship software that matters. We believe the next generation
                of Filipino tech deserves more than tutorials — it deserves a
                real community that builds in public.
              </p>
            </div>
            <div className="space-y-8">
              <div className="border-l-2 border-primary pl-6">
                <h5 className="font-mono font-bold text-primary mb-2">
                  Knowledge Sharing
                </h5>
                <p className="text-sm text-muted-foreground">
                  Real insights from real projects. DevOps, architecture,
                  product launches, and everything in between.
                </p>
              </div>
              <div className="border-l-2 border-primary pl-6">
                <h5 className="font-mono font-bold text-primary mb-2">
                  Community First
                </h5>
                <p className="text-sm text-muted-foreground">
                  Connect with thousands of Filipino developers, designers, and
                  founders building the future.
                </p>
              </div>
              <div className="border-l-2 border-primary pl-6">
                <h5 className="font-mono font-bold text-primary mb-2">
                  Opportunity
                </h5>
                <p className="text-sm text-muted-foreground">
                  Hiring channels, sponsorships, and collaboration opportunities
                  for the community.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="community" className="border-b border-border">
        <div className="container py-20">
          <h3 className="text-sm font-mono text-primary mb-4">
            02 — COMMUNITY
          </h3>
          <h4 className="text-3xl md:text-4xl font-bold font-mono mb-12">
            Join thousands of Filipino builders.
          </h4>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card border border-border p-6 rounded">
              <div className="text-3xl font-bold text-primary font-mono mb-2">
                19K+
              </div>
              <p className="text-sm text-muted-foreground">
                Developers in the network
              </p>
            </div>
            <div className="bg-card border border-border p-6 rounded">
              <div className="text-3xl font-bold text-primary font-mono mb-2">
                120+
              </div>
              <p className="text-sm text-muted-foreground">
                Resources & tutorials
              </p>
            </div>
            <div className="bg-card border border-border p-6 rounded">
              <div className="text-3xl font-bold text-primary font-mono mb-2">
                24/7
              </div>
              <p className="text-sm text-muted-foreground">
                Always open, always growing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="container py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-sm text-muted-foreground font-mono">
                Werpa.dev — Tribes for Filipino Devs
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Coming soon. Built with ❤️ by Filipino developers.
              </p>
            </div>
            <div className="flex gap-6">
              <a
                href="https://github.com/werpadev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 font-mono text-sm"
              >
                <Github size={18} />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
