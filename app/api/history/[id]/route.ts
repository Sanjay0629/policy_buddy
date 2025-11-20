import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const entry = await prisma.documentSimplification.findUnique({
            where: { id },
        });

        if (!entry) {
            return NextResponse.json(
                { error: "Entry not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(entry);
    } catch (error) {
        console.error("Error fetching history entry:", error);
        return NextResponse.json(
            { error: "Failed to fetch entry" },
            { status: 500 }
        );
    }
}
