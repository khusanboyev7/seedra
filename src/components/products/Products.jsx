import ProductCard from "./ProductCard";
import { products } from "./product.data";

const categories = [
  "ALL",
  "BUNDLES",
  "HERBS",
  "VEGETABLES",
  "FRUITS",
  "SUPPLIES",
  "FLOWERS",
];

const Products = () => {
  return (
    <section className="container mx-auto px-4 mt-14">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-[32px] font-extrabold text-[#1f2937]">
          Our products.
        </h2>

        <button className="text-sm text-[#2dbf64] border border-[#e5e7eb] px-4 py-2 rounded-full hover:bg-[#f9fafb]">
          View all (12)
        </button>
      </div>

      <div className="flex gap-3 flex-wrap mb-10">
        {categories.map((item) => (
          <button
            key={item}
            className="h-[42px] px-5 rounded-xl border border-[#e5e7eb] text-sm font-medium text-[#374151] hover:border-[#2dbf64]"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default Products;
