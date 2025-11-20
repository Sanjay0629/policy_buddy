import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { FileText, Calendar, ArrowRight, Clock } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HistoryPage() {
    const history = await prisma.documentSimplification.findMany({
        orderBy: {
            created_at: "desc",
        },
    });

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            <div className="space-y-4 pt-8">
                <h1 className="text-4xl font-bold text-slate-900 dark:text-white">Simplification History</h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                    Access your past document analyses and insights.
                </p>
            </div>

            <div className="grid gap-4">
                {history.length === 0 ? (
                    <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 mb-4">
                            <Clock className="h-8 w-8 text-slate-400" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900 dark:text-white">No history yet</h3>
                        <p className="text-slate-500 mt-1">Start by simplifying your first document.</p>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 mt-6 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
                        >
                            Go to Home
                        </Link>
                    </div>
                ) : (
                    history.map((item) => (
                        <Link
                            key={item.id}
                            href={`/history/${item.id}`}
                            className="group block bg-white/80 dark:bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-lg hover:shadow-blue-900/5 transition-all duration-300"
                        >
                            <div className="flex items-start justify-between gap-6">
                                <div className="space-y-3 flex-1">
                                    <div className="flex items-center gap-3">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-xs font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-wide">
                                            <FileText className="h-3.5 w-3.5" />
                                            {item.doc_type}
                                        </span>
                                        <span className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                                            <Calendar className="h-3.5 w-3.5" />
                                            {new Date(item.created_at).toLocaleDateString(undefined, {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric'
                                            })}
                                        </span>
                                    </div>
                                    <p className="text-slate-700 dark:text-slate-300 font-medium line-clamp-2 leading-relaxed group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                                        {item.raw_text.substring(0, 180)}...
                                    </p>
                                </div>
                                <div className="flex items-center self-center text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all">
                                    <ArrowRight className="h-6 w-6" />
                                </div>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}
