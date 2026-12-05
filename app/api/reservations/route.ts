import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { reservations } from "@/db/schema";
import { sendReservationEmail } from "@/lib/email";

const reservationSchema = z.object({
  name: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email().optional().or(z.literal("")),
  date: z.string().min(1),
  time: z.string().min(1),
  partySize: z.number().int().positive().optional().default(2),
  specialRequests: z.string().optional().or(z.literal("")),
});

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = reservationSchema.parse(body);

    const [reservation] = await db
      .insert(reservations)
      .values({
        name: data.name,
        phone: data.phone,
        email: data.email || null,
        date: data.date,
        time: data.time,
        partySize: data.partySize,
        specialRequests: data.specialRequests || null,
        status: "pending",
      })
      .returning();

    // Send confirmation email (mock if Resend not configured)
    await sendReservationEmail({
      to: data.email || "",
      name: data.name,
      date: data.date,
      time: data.time,
      partySize: data.partySize,
      id: reservation.id,
    });

    return NextResponse.json(
      { success: true, reservation },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", issues: err.flatten().fieldErrors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create reservation" },
      { status: 500 }
    );
  }
}
