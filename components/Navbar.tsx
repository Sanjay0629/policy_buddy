import Link from "next/link";
import { FileText, History } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/70 backdrop-blur-xl dark:bg-slate-950/70 dark:border-slate-800/50">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2.5 group">
                    <div className="bg-blue-600 p-1.5 rounded-lg text-white shadow-lg shadow-blue-600/20 transition-transform group-hover:scale-105">
                        <FileText className="h-5 w-5" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300">
                        PolicyBuddy
                    </span>
                </Link>
                <div className="flex items-center gap-1">
                    <NavLink href="/" label="Simplify" />
                    <NavLink href="/history" label="History" icon={<History className="h-4 w-4" />} />
                </div>
            </div>
        </nav>
    );
}

function NavLink({ href, label, icon }: { href: string; label: string; icon?: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 hover:bg-blue-50/50 rounded-full transition-all dark:text-slate-400 dark:hover:text-blue-400 dark:hover:bg-blue-900/20"
        >
            {icon}
            {label}
        </Link>
    );
}
