import { NextResponse } from "next/server";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { mpesaTransactions } from "@/db/schema";
import { cateringInquiries } from "@/db/schema";

const callbackSchema = z.object({
  reference: z.string(),
  status: z.enum(["success", "failed"]),
  receipt: z.string().optional(),
});

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = callbackSchema.parse(body);

    const [tx] = await db
      .update(mpesaTransactions)
      .set({
        status: data.status,
        mpesaReceipt: data.receipt ?? null,
        updatedAt: new Date(),
      })
      .where(eq(mpesaTransactions.reference, data.reference))
      .returning();

    if (!tx) {
      return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
    }

    if (data.status === "success" && tx.relatedId && tx.purpose === "catering_deposit") {
      await db
        .update(cateringInquiries)
        .set({ depositPaid: true, status: "contacted" })
        .where(eq(cateringInquiries.id, tx.relatedId));
    }

    return NextResponse.json({ success: true, transaction: tx });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid callback", issues: err.flatten().fieldErrors },
        { status: 400 }
      );
    }
    return NextResponse.json({ error: "Callback failed" }, { status: 500 });
  }
}
