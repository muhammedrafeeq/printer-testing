import NormalPrintTesting from "./NormalPrintTesting";

export default function NormalPrintPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#020617] flex flex-col items-center justify-start py-20 px-4 print:p-0 print:bg-white print:min-h-0">
            <NormalPrintTesting />
            <a
                href="/"
                className="mt-12 text-sm font-medium text-foreground/40 hover:text-primary transition-colors underline underline-offset-4 print:hidden"
            >
                Back to Dashboard
            </a>
        </div>
    );
}
