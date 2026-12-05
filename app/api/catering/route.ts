import { NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { cateringInquiries } from "@/db/schema";

const cateringSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email().optional().or(z.literal("")),
  eventType: z.enum(["wedding", "corporate", "birthday", "other"]),
  eventDate: z.string().min(1),
  guestCount: z.string().transform((val) => (val ? Number(val) : null)).optional().nullable(),
  budget: z.string().optional().or(z.literal("")),
  details: z.string().optional().or(z.literal("")),
});

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = cateringSchema.parse(body);

    const [inquiry] = await db
      .insert(cateringInquiries)
      .values({
        name: data.name,
        phone: data.phone,
        email: data.email || null,
        eventType: data.eventType,
        eventDate: data.eventDate,
        guestCount: data.guestCount ?? null,
        budget: data.budget || null,
        details: data.details || null,
        depositPaid: false,
        status: "new",
      })
      .returning();

    return NextResponse.json({ success: true, inquiry }, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", issues: err.flatten().fieldErrors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create catering inquiry" },
      { status: 500 }
    );
  }
}
