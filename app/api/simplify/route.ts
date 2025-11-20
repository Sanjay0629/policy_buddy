import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { text, doc_type } = await request.json();

    if (!text) {
      return NextResponse.json(
        { error: "Text is required" },
        { status: 400 }
      );
    }

    // Simulate AI delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock response based on doc_type
    const mockResponse = {
      summary: "This document outlines the new guidelines for the selected scheme. It aims to provide financial assistance to eligible citizens.",
      key_points: "- Financial aid of $500 per month.\n- Application deadline is December 31st.\n- Requires proof of residence.",
      eligibility: "- Must be a resident of the state.\n- Annual income below $30,000.\n- Age above 18 years.",
      actions: "- Gather necessary documents (ID, Income Proof).\n- Visit the official portal to apply.\n- Submit application before the deadline.",
    };

    return NextResponse.json(mockResponse);
  } catch (error) {
    console.error("Error in simplify API:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
