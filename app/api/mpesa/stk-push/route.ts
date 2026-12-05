import { NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";
import { db } from "@/db";
import { mpesaTransactions } from "@/db/schema";
import { cateringInquiries } from "@/db/schema";

const stkPushSchema = z.object({
  phone: z.string().min(1),
  amount: z.string().transform((val) => Number(val)).refine((n) => n > 0),
  purpose: z.enum(["catering_deposit", "reservation_deposit"]),
  relatedId: z.string().uuid().optional().nullable(),
});

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = stkPushSchema.parse(body);

    const reference = `MOCK${Date.now()}`;

    const [tx] = await db
      .insert(mpesaTransactions)
      .values({
        id: uuidv4(),
        reference,
        phone: data.phone,
        amount: String(data.amount),
        purpose: data.purpose,
        relatedId: data.relatedId ?? null,
        status: "pending",
      })
      .returning();

    // Mock simulation: mark success immediately (in production this comes via Daraja callback)
    await db
      .update(mpesaTransactions)
      .set({ status: "success", mpesaReceipt: `MOCK_RECEIPT_${Date.now()}`, updatedAt: new Date() })
      .where(eq(mpesaTransactions.id, tx.id));

    if (data.relatedId && data.purpose === "catering_deposit") {
      await db
        .update(cateringInquiries)
        .set({ depositPaid: true, status: "contacted" })
        .where(eq(cateringInquiries.id, data.relatedId));
    }

    return NextResponse.json(
      { success: true, transaction: tx, reference },
      { status: 200 }
    );
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", issues: err.flatten().fieldErrors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "STK push failed" },
      { status: 500 }
    );
  }
}
