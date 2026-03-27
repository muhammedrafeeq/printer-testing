"use client";

export default function NormalPrintTesting() {
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="p-8 glass print:shadow-none print:glass-none print:border-none print:bg-transparent rounded-3xl w-full max-w-md mx-auto print:max-w-none border-white/10 shadow-2xl print:p-0 print:m-0">
            {/* UI overlay before printing */}
            <div className="print:hidden">
                <h2 className="text-2xl font-display font-bold mb-6 text-foreground">
                    Normal Printer Testing 
                </h2>
                <p className="text-foreground/60 mb-6 leading-relaxed">
                    This uses standard browser printing. Click the button below to open the print dialog. Ensure you configure the printer properly in the browser dialog.
                </p>
                <button
                    onClick={handlePrint}
                    className="w-full py-4 rounded-2xl bg-secondary text-white font-bold text-lg hover:bg-secondary/90 transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-secondary/25 mb-8"
                >
                    Print Document
                </button>
            </div>

            {/* This area scales differently during print vs on-screen */}
            <div className="print:block">
                <p className="text-xs font-semibold text-foreground/40 mb-2 uppercase tracking-wide print:hidden">Print Preview:</p>
                
                {/* The actual label or document to print */}
                <div 
                    className="border border-foreground/10 rounded-xl p-6 bg-white text-black print:border-none print:p-0 print:w-full print:m-0 flex flex-col items-center shadow-inner"
                    style={{ width: "100%", maxWidth: "100mm", margin: "0 auto" }}
                >
                    <div className="text-center font-bold text-2xl mb-2 font-display">PRODUCT NAME</div>
                    
                    <div className="flex justify-center my-4 opacity-80">
                        {/* Fake barcode for presentation, you would use a real barcode library in production */}
                        <div className="bg-black w-48 h-12 flex space-x-[2px] px-2 py-1 items-stretch justify-center">
                            {[2, 3, 1, 4, 2, 2, 3, 5, 1, 2, 4, 1, 3, 2, 2, 1, 3, 2, 4, 2].map((width, i) => (
                                <div key={i} className="bg-white h-full" style={{ width: `${width}px` }}></div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="text-center text-sm mb-4 font-mono">ABC123456</div>
                    <div className="text-center font-bold text-xl mt-4 border-t border-dashed border-black/20 pt-4 w-full">
                        Rs. 299
                    </div>
                </div>
            </div>
        </div>
    );
}
