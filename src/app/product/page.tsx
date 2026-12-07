import Link from "next/link";
import { ArrowLeft, ArrowRight, PackageSearch, Sparkles } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import type { productType } from "@/lib/types";
import { db } from "@/lib/db";
import { Product } from "@/drizzle/schema";

const ProductGrid = async () => {
  let products: productType[] = [];
  try {
    const rows = await db.select().from(Product);
    products = rows.map((row) => ({
      id: Number(row.ProductID),
      name: row.ProductName,
      feedbacks: 0,
      date: row.Date ?? "",
      price: Number(row.Price),
      description: row.ProductDesc,
      image: `/products/product_0${row.ProductID ? (row.ProductID % 5) + 1 : 1}.webp`,
    }));
  } catch (error) {
    console.error("Unable to load products", error);
  }

  return (
    <main className="min-h-screen bg-[#f7f8f6] text-[#17211d]">
      <header className="border-b border-[#e7ebe6] bg-white/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5b6b62] transition hover:text-[#173b32]"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Back home
          </Link>
          <Link href="/" className="flex items-center gap-2.5" aria-label="AI Reviewer home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#173b32] text-white">
              <Sparkles size={17} aria-hidden="true" />
            </span>
            <span className="font-semibold tracking-tight">AI Reviewer</span>
          </Link>
          <div className="w-20 sm:w-24" aria-hidden="true" />
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
        <div className="flex flex-col justify-between gap-6 border-b border-[#e2e8e2] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.15em] text-[#648572]">
              <PackageSearch size={16} aria-hidden="true" />
              The collection
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Explore products
            </h1>
            <p className="mt-3 max-w-xl leading-7 text-[#69766f]">
              Find something you love, then see what the community has to say.
            </p>
          </div>
          <p className="text-sm font-medium text-[#7b8780]">
            {products.length} {products.length === 1 ? "product" : "products"}
          </p>
        </div>

        {products.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-[#d6dfd7] bg-white px-6 py-16 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#edf4ee] text-[#397456]">
              <PackageSearch size={25} aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-xl font-semibold">No products to show yet</h2>
            <p className="mt-2 text-sm text-[#69766f]">
              Check back soon to explore the collection.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#397456] transition hover:text-[#173b32]"
            >
              Return home
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>
    </main>
  );
};

export default ProductGrid;
