import { NextRequest, NextResponse } from "next/server";
import type { Lead, LeadApiResponse } from "@/types";
import { validateLeadSubmission } from "@/lib/validations/lead";

// NOTE: In-memory mock data store for demo purposes.
// Swap this out for a database (e.g. Postgres via Prisma, Supabase) or CRM webhook for production.
const leadsStore: Lead[] = [];

export async function POST(request: NextRequest): Promise<NextResponse<LeadApiResponse>> {
  try {
    const body = await request.json().catch(() => null);
    const validation = validateLeadSubmission(body);

    if (!validation.isValid || !validation.sanitizedData) {
      return NextResponse.json(
        { success: false, error: validation.error ?? "Invalid payload." },
        { status: 400 }
      );
    }

    const { name, email, company, message } = validation.sanitizedData;

    const newLead: Lead = {
      id: crypto.randomUUID(),
      name,
      email,
      company,
      message,
      createdAt: new Date().toISOString(),
    };

    leadsStore.push(newLead);

    return NextResponse.json(
      { success: true, lead: newLead },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error processing lead submission:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}

export async function GET(): Promise<NextResponse<{ count: number; leads: Lead[] }>> {
  return NextResponse.json({ count: leadsStore.length, leads: leadsStore });
}
