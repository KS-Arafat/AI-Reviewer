import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { productType } from "@/lib/types";

const ProductCard = ({ product }: { product: productType }) => (
  <Card className="group h-full overflow-hidden rounded-2xl border-[#e4e9e4] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#cbd9ce] hover:shadow-[0_20px_40px_-24px_rgba(23,59,50,0.28)]">
    <Link
      href={`/${product.id}/feedback`}
      className="flex h-full flex-col rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#477b64]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#eff2ef]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-xs font-medium text-[#52615b] shadow-sm backdrop-blur">
          Product
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="line-clamp-1 text-lg font-semibold tracking-tight text-[#23332a]">
            {product.name}
          </h2>
          <ArrowUpRight
            size={18}
            className="mt-0.5 shrink-0 text-[#849189] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#397456]"
            aria-hidden="true"
          />
        </div>
        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-[#77827b]">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-[#edf0ed] pt-4">
          <span className="text-lg font-semibold text-[#294a3a]">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-sm font-medium text-[#718078] transition group-hover:text-[#397456]">
            Read reviews
          </span>
        </div>
      </div>
    </Link>
  </Card>
);

export default ProductCard;
