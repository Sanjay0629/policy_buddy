import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const history = await prisma.documentSimplification.findMany({
            orderBy: {
                created_at: "desc",
            },
        });
        return NextResponse.json(history);
    } catch (error) {
        console.error("Error fetching history:", error);
        return NextResponse.json(
            { error: "Failed to fetch history" },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { raw_text, doc_type, summary, key_points, eligibility, actions } = body;

        if (!raw_text || !doc_type || !summary) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const newEntry = await prisma.documentSimplification.create({
            data: {
                raw_text,
                doc_type,
                summary,
                key_points,
                eligibility,
                actions,
            },
        });

        return NextResponse.json(newEntry);
    } catch (error) {
        console.error("Error saving history:", error);
        return NextResponse.json(
            { error: "Failed to save history" },
            { status: 500 }
        );
    }
}
