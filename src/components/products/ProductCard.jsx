import { HeartIcon, CartIcon } from "../icons/index";
import { StarFullIcon, StarHalfIcon } from "../icons/index";

const ProductCard = ({ product }) => {
  const { title, price, image, sale } = product;

  return (
    <div className="bg-white border border-[#e5e7eb] rounded-2xl p-5 relative hover:shadow-md transition">
      <button className="absolute top-4 right-4">
        <HeartIcon />
      </button>

      <div className="flex justify-center">
        <img src={image} alt={title} className="h-[220px] object-contain" />
      </div>

      <div className="flex items-center gap-2 mt-4">
        <div className="flex text-yellow-400 text-sm gap-[2px]">
          <StarFullIcon />
          <StarFullIcon />
          <StarFullIcon />
          <StarFullIcon />
          <StarHalfIcon />
        </div>
        <span className="text-xs text-[#6b7280]">(123)</span>
      </div>

      <p className="mt-2 text-sm font-medium text-[#1f2937] leading-5">
        {title}
      </p>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2">
          {sale && <span className="text-red-500 text-lg">🔥</span>}
          <span className="text-[20px] font-extrabold text-[#1f2937]">
            ${price}
          </span>
        </div>

        <button className="w-10 h-10 rounded-full border border-[#2dbf64] flex items-center justify-center hover:bg-[#2dbf64] hover:text-white transition">
          <CartIcon />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
