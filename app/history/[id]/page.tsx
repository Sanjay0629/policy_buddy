import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, FileText, Quote } from "lucide-react";
import ResultCard from "@/components/ResultCard";

export default async function HistoryDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const entry = await prisma.documentSimplification.findUnique({
        where: { id },
    });

    if (!entry) {
        notFound();
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-20">
            <div className="pt-6">
                <Link
                    href="/history"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to History
                </Link>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Sidebar / Metadata */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 sticky top-24">
                        <div>
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Document Type</h3>
                            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold">
                                <FileText className="h-5 w-5" />
                                {entry.doc_type}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Analysis Date</h3>
                            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
                                <Calendar className="h-5 w-5" />
                                {new Date(entry.created_at).toLocaleDateString(undefined, {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Original Text Snippet</h3>
                            <div className="relative">
                                <Quote className="absolute -top-2 -left-2 h-6 w-6 text-slate-200 dark:text-slate-800 -z-10" />
                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">
                                    {entry.raw_text.substring(0, 300)}
                                    {entry.raw_text.length > 300 && "..."}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Analysis Result</h1>
                        <p className="text-slate-500">Detailed breakdown of the document.</p>
                    </div>

                    <div className="space-y-6">
                        <ResultCard title="Simple Summary" content={entry.summary} color="blue" />
                        <ResultCard title="Key Points" content={entry.key_points} color="indigo" />
                        <ResultCard title="Who Is Affected / Eligible" content={entry.eligibility} color="purple" />
                        <ResultCard title="Action Steps" content={entry.actions} color="green" />
                    </div>
                </div>
            </div>
        </div>
    );
}
