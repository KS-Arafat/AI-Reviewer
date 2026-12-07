"use server";
import { Product } from "@/drizzle/schema";
import authOpts from "@/lib/authOptions";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";
import { randomInt } from "node:crypto";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const generateProductID = (): number => {
  const min = 100000000;
  const max = 999999999;

  return randomInt(min, max + 1);
};

const UploadProduct = async (data: FormData) => {
  const cookieStore = cookies();
  const session = await getServerSession(authOpts);
  const uemail = session?.user?.email;
  if (!uemail) {
    for (const cookie of cookieStore.getAll()) {
      cookieStore.delete(cookie.name);
    }
    redirect("/");
  }
  const productName = data.get("productName");
  const productDescription = data.get("productDescription");
  const productPrice = data.get("productPrice");
  if (!productName || !productDescription || !productPrice) {
    throw new Error("Product name, description, and price are required");
  }

  const name = productName.toString().trim();
  const description = productDescription.toString().trim();
  const price = Number(productPrice.toString());

  if (!name || name.length > 200 || !description || description.length > 5000) {
    throw new Error("Invalid product text");
  }
  if (!Number.isFinite(price) || price <= 0 || price > 100000000) {
    throw new Error("Invalid product price");
  }

  await db.insert(Product).values({
    ProductID: generateProductID(),
    ProductName: name,
    ProductDesc: description,
    Price: price.toFixed(2),
    Seller: uemail,
  });
  revalidateTag("productlist");
  redirect("/");
};

export default UploadProduct;
