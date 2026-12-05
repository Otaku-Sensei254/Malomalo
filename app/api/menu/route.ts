import { NextResponse } from "next/server";
import { db } from "@/db";
import { menuItems } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  const items = await db
    .select()
    .from(menuItems)
    .orderBy(menuItems.sortOrder, menuItems.name);
  return NextResponse.json(items);
}
