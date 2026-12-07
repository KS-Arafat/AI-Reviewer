import {
  Feedbacks,
  type InsertFeedbacks,
  Product,
  type SelectProduct,
} from "@/drizzle/schema";
import { db } from "@/lib/db";
import type { productType } from "@/lib/types";
import { eq } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";

const GET = async (req: NextRequest) => {
  try {
    const itemID = Number(req.headers.get("itemID"));
    if (!Number.isInteger(itemID) || itemID <= 0) {
      return NextResponse.json({ error: "Invalid item ID" }, { status: 400 });
    }
    const darray: SelectProduct[] = await db
      .select()
      .from(Product)
      .where(eq(Product.ProductID, itemID));
    if (!darray || darray.length === 0) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }
    const d = darray[0];

    return NextResponse.json({
      id: Number.parseInt(`${d.ProductID}`),
      name: d.ProductName,
      date: `${d.Date}`,
      feedbacks: 1,
      price: Number.parseFloat(d.Price),
      description: d.ProductDesc,
      image: `/products/product_0${d.ProductID ? (d.ProductID % 5) + 1 : 1}.webp`,
    } as productType);
  } catch (error) {
    return NextResponse.json({ error: "Unable to load item" }, { status: 500 });
  }
};

const POST = async (req: NextRequest) => {
  try {
    const body = (await req.json()) as Partial<InsertFeedbacks>;
    const name = body.name?.trim();
    const feedback = body.feedback?.trim();
    const productID = body.ProductID;

    if (
      !name ||
      name.length > 100 ||
      !feedback ||
      feedback.length > 5000 ||
      productID === null ||
      productID === undefined ||
      !Number.isInteger(productID) ||
      productID <= 0
    ) {
      return NextResponse.json({ error: "Invalid feedback" }, { status: 400 });
    }

    const product = await db
      .select({ id: Product.id })
      .from(Product)
      .where(eq(Product.ProductID, productID));

    if (product.length === 0) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    await db.insert(Feedbacks).values({
      Date: body.Date?.trim() || new Date().toISOString(),
      feedback,
      name,
      ProductID: productID,
    });

    return NextResponse.json({ status: 200, msg: "Comment Added" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Unable to add comment" }, { status: 500 });
  }
};

export { GET, POST };
