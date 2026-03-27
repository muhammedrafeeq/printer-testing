import PrinterTesting from "./PrinterTesting";

export default function BackendPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-[#020617] flex flex-col items-center justify-center p-4">
            <PrinterTesting />
            <a
                href="/"
                className="mt-8 text-sm font-medium text-foreground/40 hover:text-primary transition-colors underline underline-offset-4"
            >
                Back to Dashboard
            </a>
        </div>
    );
}
