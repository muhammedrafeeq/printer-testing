"use client";

import { useEffect, useState } from "react";
import { getPrinters } from "../../utils/qz";
import { printToTVS, printTextAndCut, cutPaper } from "../../utils/print";

export default function PrinterTesting() {
    const [printers, setPrinters] = useState<string[]>([]);
    const [selectedPrinter, setSelectedPrinter] = useState<string>("");
    const [textInput, setTextInput] = useState<string>("Hello, this is a test receipt!\n\nThank you for shopping.");

    useEffect(() => {
        async function fetchPrinters() {
            try {
                const fetchedPrinters = await getPrinters();
                setPrinters(fetchedPrinters);
                if (fetchedPrinters.length > 0) {
                    setSelectedPrinter(fetchedPrinters[0]);
                }
                console.log("Found Printers on load:", fetchedPrinters);
            } catch (err) {
                console.error("Auto-discovery failed:", err);
            }
        }

        fetchPrinters();
    }, []);

    const handlePrint = async () => {
        if (!selectedPrinter) {
            alert("Please select a printer first.");
            return;
        }
        try {
            await printToTVS(selectedPrinter);
            alert("TSPL Print command sent successfully!");
        } catch (error: any) {
            console.error("TSPL Printing failed:", error);
            alert("Printing failed: " + error.message);
        }
    };

    const handleTextPrintAndCut = async () => {
        if (!selectedPrinter) {
            alert("Please select a printer first.");
            return;
        }
        try {
            await printTextAndCut(selectedPrinter, textInput);
            alert("Text print & cut command sent successfully!");
        } catch (error: any) {
            console.error("Text Printing failed:", error);
            alert("Printing failed: " + error.message);
        }
    };

    const handleCutOnly = async () => {
        if (!selectedPrinter) {
            alert("Please select a printer first.");
            return;
        }
        try {
            await cutPaper(selectedPrinter);
            alert("Cut command sent successfully!");
        } catch (error: any) {
            console.error("Cutting failed:", error);
            alert("Cutting failed: " + error.message);
        }
    };

    return (
        <div className="p-8 glass rounded-3xl max-w-md mx-auto mt-20 border-white/10 shadow-2xl">
            <h2 className="text-2xl font-display font-bold mb-6 text-foreground">
                Thermal Printer Testing 
            </h2>

            <p className="text-foreground/60 mb-6 leading-relaxed">
                Ensure QZ Tray is running on your machine and select your desired printer below.
            </p>

            <div className="mb-6">
                <label className="block text-sm font-medium text-foreground/80 mb-2">
                    Select Printer
                </label>
                <div className="relative">
                    <select
                        value={selectedPrinter}
                        onChange={(e) => setSelectedPrinter(e.target.value)}
                        className="w-full bg-background/50 border border-white/10 rounded-xl pl-4 pr-10 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none"
                    >
                        {printers.length === 0 ? (
                            <option value="" disabled>Loading printers...</option>
                        ) : (
                            printers.map((printer) => (
                                <option key={printer} value={printer}>
                                    {printer}
                                </option>
                            ))
                        )}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-foreground/60">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
            </div>

            <div className="mb-6">
                <label className="block text-sm font-medium text-foreground/80 mb-2">
                    Text to Print (ESC/POS)
                </label>
                <textarea
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    rows={3}
                    className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                />
            </div>

            <div className="flex flex-col gap-3">
                <button
                    onClick={handleTextPrintAndCut}
                    className="w-full py-4 rounded-2xl bg-secondary text-white font-bold text-lg hover:bg-secondary/90 transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-secondary/25"
                >
                    Print Text & Cut Paper
                </button>
                
                <div className="flex gap-3">
                    <button
                        onClick={handlePrint}
                        className="flex-1 py-3 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-dark transition-all transform hover:scale-[1.02] active:scale-95 shadow-md shadow-primary/20"
                    >
                        Print TSPL Label
                    </button>
                    <button
                        onClick={handleCutOnly}
                        className="flex-1 py-3 rounded-xl bg-red-500 text-white font-bold text-sm hover:bg-red-600 transition-all transform hover:scale-[1.02] active:scale-95 shadow-md shadow-red-500/20"
                    >
                        Cut Only
                    </button>
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
                <a
                    href="/backend/find-printers"
                    className="flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors group"
                >
                    <span>Find Available Printers</span>
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                </a>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-foreground/40 font-medium uppercase tracking-widest">
                <span className="flex h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                QZ Tray Connection Active
            </div>
        </div>
    );
}
