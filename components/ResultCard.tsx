import { CheckCircle2, FileText, AlertCircle, List } from "lucide-react";

export default function ResultCard({ title, content, color }: { title: string; content: string; color: string }) {
    const styles = {
        blue: {
            bg: "bg-blue-50/50 dark:bg-blue-900/10",
            border: "border-blue-100 dark:border-blue-800/30",
            text: "text-blue-900 dark:text-blue-100",
            icon: <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />,
        },
        indigo: {
            bg: "bg-indigo-50/50 dark:bg-indigo-900/10",
            border: "border-indigo-100 dark:border-indigo-800/30",
            text: "text-indigo-900 dark:text-indigo-100",
            icon: <List className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />,
        },
        purple: {
            bg: "bg-purple-50/50 dark:bg-purple-900/10",
            border: "border-purple-100 dark:border-purple-800/30",
            text: "text-purple-900 dark:text-purple-100",
            icon: <AlertCircle className="h-5 w-5 text-purple-600 dark:text-purple-400" />,
        },
        green: {
            bg: "bg-emerald-50/50 dark:bg-emerald-900/10",
            border: "border-emerald-100 dark:border-emerald-800/30",
            text: "text-emerald-900 dark:text-emerald-100",
            icon: <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />,
        },
    };

    const style = styles[color as keyof typeof styles] || styles.blue;

    return (
        <div className={`p-6 rounded-2xl border backdrop-blur-sm transition-all hover:shadow-md ${style.bg} ${style.border}`}>
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white dark:bg-slate-900 rounded-lg shadow-sm">
                    {style.icon}
                </div>
                <h3 className={`font-bold text-lg ${style.text}`}>{title}</h3>
            </div>
            <div className="prose prose-sm max-w-none whitespace-pre-line text-slate-600 dark:text-slate-300 leading-relaxed">
                {content}
            </div>
        </div>
    );
}
