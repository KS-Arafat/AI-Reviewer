import { Product } from "@/drizzle/schema";
import { db } from "@/lib/db";
import { eq } from "drizzle-orm";

type productType = {
  id: number;
  name: string;
  feedbacks: number;
  date: string;
};

const ProductList = async ({ email }: { email: string }) => {
  const rows = await db
    .select()
    .from(Product)
    .where(eq(Product.Seller, email));
  const productList: productType[] = rows.map((row) => ({
    id: Number(row.ProductID),
    name: row.ProductName,
    feedbacks: 0,
    date: row.Date ?? "",
  }));

  return (
    <tbody>
      {productList.map((e) => (
        <tr
          key={e.id}
          className="border-b text-center hover:bg-gray-50"
        >
          <td className="px-6 py-3">{e.name}</td>
          <td className="px-6 py-3">{e.feedbacks}</td>
          <td className="px-6 py-3">{e.date}</td>
        </tr>
      ))}
    </tbody>
  );
};

export default ProductList;
