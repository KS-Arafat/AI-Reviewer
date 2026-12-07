import { Feedbacks } from "@/drizzle/schema";
import { db } from "@/lib/db";
import { eq } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";

const GET = async (req: NextRequest) => {
  try {
    const itemID = Number(req.headers.get("itemID"));
    if (!Number.isInteger(itemID) || itemID <= 0) {
      return NextResponse.json({ error: "Invalid item ID" }, { status: 400 });
    }
    const darray = await db
      .select()
      .from(Feedbacks)
      .where(eq(Feedbacks.ProductID, itemID));

    return NextResponse.json(darray);
  } catch (error) {
    return NextResponse.json({ error: "Unable to load comments" }, { status: 500 });
  }
};

export { GET };
