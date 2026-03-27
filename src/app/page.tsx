import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white dark:bg-[#020617] flex items-center justify-center">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/hero.png"
          alt="Abstract Gradient Background"
          fill
          className="object-cover opacity-60 dark:opacity-40 animate-pulse-slow"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white dark:via-black/20 dark:to-[#020617]" />
      </div>

      <div className="relative z-10 w-full max-w-5xl px-4 py-12 flex flex-col items-center">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-display font-black tracking-tight text-foreground leading-[1.1] mb-6 animate-float">
            Select Printing <span className="text-gradient">Mode</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto leading-relaxed">
            Choose between direct integration via QZ Tray or using the standard browser print dialog.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mx-auto">
          {/* QZ Tray Option */}
          <Link href="/backend" className="glass p-10 rounded-3xl border-white/10 group hover:border-primary/50 transition-all cursor-pointer flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform relative z-10">
              <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
            </div>
            <h3 className="text-3xl font-display font-bold mb-4 relative z-10">QZ Tray Printing</h3>
            <p className="text-foreground/60 leading-relaxed text-lg relative z-10">
              Directly communicate with thermal printers, silently. Requires QZ Tray running.
            </p>
          </Link>

          {/* Normal Print Option */}
          <Link href="/normal-print" className="glass p-10 rounded-3xl border-white/10 group hover:border-secondary/50 transition-all cursor-pointer flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-20 h-20 rounded-2xl bg-secondary/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform relative z-10">
              <svg className="w-10 h-10 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-3xl font-display font-bold mb-4 relative z-10">Normal Printing</h3>
            <p className="text-foreground/60 leading-relaxed text-lg relative z-10">
              Pass print commands via the browser's standard interface. No software required.
            </p>
          </Link>
        </div>
      </div>

      {/* Footer Decoration */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200%] h-32 bg-primary/20 blur-[120px] rounded-[100%] z-0 pointer-events-none" />
    </div>
  );
}
