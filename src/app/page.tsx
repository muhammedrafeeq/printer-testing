import Image from "next/image";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white dark:bg-[#020617]">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.png"
          alt="Abstract Gradient Background"
          fill
          className="object-cover opacity-60 dark:opacity-40 animate-pulse-slow"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white dark:via-black/20 dark:to-[#020617]" />
      </div>

      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <span className="text-2xl font-display font-bold text-foreground">Antigravity</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/70">
          <a href="#" className="hover:text-primary transition-colors">Features</a>
          <a href="/backend" className="hover:text-primary transition-colors">Printer Testing</a>
          <a href="/backend/find-printers" className="hover:text-primary transition-colors">Find Printers</a>
          <button className="px-6 py-2 rounded-full bg-primary text-white font-semibold hover:bg-primary-dark transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
            Get Started
          </button>
        </div>
      </nav>

      <main className="relative z-10 flex flex-col items-center justify-center px-4 pt-20 pb-32 max-w-7xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-white/20 mb-8 animate-fade-in">
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-wider text-foreground/80">
            New V4 Boilerplate Released
          </span>
        </div>

        {/* Hero Content */}
        <div className="text-center max-w-4xl mx-auto mb-16 px-4">
          <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight text-foreground leading-[1.1] mb-6 animate-float">
            Build Faster with <br />
            <span className="text-gradient">Premium Experience</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto leading-relaxed mb-10">
            A meticulously crafted Next.js template designed for performance,
            aesthetics, and developer experience. Experience the next level of
            web development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 rounded-2xl bg-foreground text-background font-bold text-lg hover:opacity-90 transition-all shadow-xl">
              Start Building Now
            </button>
            <button className="px-8 py-4 rounded-2xl glass font-bold text-lg hover:bg-white/10 transition-all border-white/20">
              View Components
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full px-4">
          <div className="glass p-8 rounded-3xl border-white/10 group hover:border-primary/50 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Extreme Speed</h3>
            <p className="text-foreground/60 leading-relaxed">
              Optimized for Core Web Vitals and lightning-fast page transitions using Next.js App Router.
            </p>
          </div>

          <div className="glass p-8 rounded-3xl border-white/10 group hover:border-secondary/50 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Modern UI</h3>
            <p className="text-foreground/60 leading-relaxed">
              Tailwind CSS 4.0 paired with glassmorphism and smooth, fluid animations.
            </p>
          </div>

          <div className="glass p-8 rounded-3xl border-white/10 group hover:border-accent/50 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Enterprise Ready</h3>
            <p className="text-foreground/60 leading-relaxed">
              TypeScript-first approach with robust linting and best-in-class security features.
            </p>
          </div>
        </div>
      </main>

      {/* Footer Decoration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200%] h-32 bg-primary/20 blur-[120px] rounded-[100%] z-0" />
    </div>
  );
}
