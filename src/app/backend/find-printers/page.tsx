"use client";

import { useState, useEffect } from "react";
import { getPrinters } from "../../../utils/qz";

export default function FindPrintersPage() {
    const [printers, setPrinters] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchPrinters = async () => {
        setLoading(true);
        setError(null);
        try {
            const printerList = await getPrinters();
            setPrinters(printerList);
        } catch (err: any) {
            console.error("Failed to find printers:", err);
            setError(err.message || "Failed to fetch printers. Ensure QZ Tray is running.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPrinters();
    }, []);

    return (
        <div className="min-h-screen bg-white dark:bg-[#020617] flex flex-col items-center justify-center p-6">
            <div className="w-full max-w-2xl glass rounded-[2.5rem] p-10 border-white/10 shadow-3xl">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h1 className="text-3xl font-display font-black text-foreground mb-2">
                            Available Printers
                        </h1>
                        <p className="text-foreground/60 text-sm">
                            Discover all printers connected to your QZ Tray instance.
                        </p>
                    </div>
                    <button
                        onClick={fetchPrinters}
                        disabled={loading}
                        className="p-3 rounded-2xl bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all transform active:scale-95 disabled:opacity-50"
                        title="Refresh List"
                    >
                        <svg
                            className={`w-6 h-6 ${loading ? 'animate-spin' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                    </button>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-2xl mb-8 text-sm font-medium">
                        ⚠️ {error}
                    </div>
                )}

                {loading ? (
                    <div className="flex flex-col items-center py-20 gap-4">
                        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                        <span className="text-foreground/40 font-medium animate-pulse">Searching for printers...</span>
                    </div>
                ) : printers.length > 0 ? (
                    <div className="grid gap-3">
                        {printers.map((printer, index) => (
                            <div
                                key={index}
                                className="group flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 hover:bg-primary/5 transition-all text-foreground animate-fade-in"
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-foreground/5 flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                                        </svg>
                                    </div>
                                    <span className="font-semibold">{printer}</span>
                                </div>
                                <div className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[10px] font-black uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
                                    Ready
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 text-foreground/40 border-2 border-dashed border-white/5 rounded-3xl">
                        <p>No printers found. Make sure your printers are turned on and connected.</p>
                    </div>
                )}

                <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-between">
                    <a
                        href="/backend"
                        className="text-sm font-medium text-foreground/40 hover:text-primary transition-colors flex items-center gap-2"
                    >
                        ← Back to Testing
                    </a>
                    <div className="flex items-center gap-2 text-xs text-foreground/20 font-bold uppercase tracking-widest">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        QZ Tray V2.2.4
                    </div>
                </div>
            </div>
        </div>
    );
}
