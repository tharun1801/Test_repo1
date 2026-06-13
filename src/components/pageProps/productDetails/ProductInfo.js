import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../redux/orebiSlice";
import { FiHeart, FiShare2, FiStar, FiPlus, FiMinus } from "react-icons/fi";

const ProductInfo = ({ productInfo }) => {
  const dispatch = useDispatch();
  const [qty, setQty] = useState(1);

  const handleQtyChange = (type) => {
    if (type === "inc") {
      setQty((prev) => prev + 1);
    } else if (type === "dec" && qty > 1) {
      setQty((prev) => prev - 1);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Title & Reviews */}
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight leading-tight">
          {productInfo.productName}
        </h2>
        <div className="flex items-center gap-3">
          <div className="flex items-center text-amber-500 gap-0.5">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} className="fill-current w-4.5 h-4.5" />
            ))}
          </div>
          <span className="text-xs font-semibold text-neutral-400">
            5.0 rating (24 reviews)
          </span>
        </div>
      </div>

      {/* Price */}
      <div className="text-2xl font-bold text-neutral-950">
        ${productInfo.price}
      </div>

      {/* Description */}
      <p className="text-neutral-500 leading-relaxed text-sm md:text-base">
        {productInfo.des || "Indulge in high-quality items designed with a meticulous focus on detail, durability, and visual elegance. Perfect for making an aesthetic statement."}
      </p>

      {/* Attributes & Variant details */}
      <div className="flex flex-col gap-4 py-4 border-y border-neutral-100">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-neutral-400 w-16">Colors:</span>
          <span className="text-sm font-bold text-neutral-800 bg-neutral-50 px-3 py-1 rounded-full border border-neutral-150">
            {productInfo.color}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-neutral-400 w-16">Available:</span>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
            In Stock
          </span>
        </div>
      </div>

      {/* Quantity Selector, Wishlist & Share buttons */}
      <div className="flex items-center gap-4 flex-wrap mt-2">
        <div className="flex items-center bg-neutral-50 border border-neutral-200 rounded-full p-1.5 gap-3">
          <button
            onClick={() => handleQtyChange("dec")}
            className="w-8 h-8 rounded-full bg-white hover:bg-neutral-100 text-neutral-800 flex items-center justify-center transition-colors shadow-sm active:scale-90"
          >
            <FiMinus className="w-3.5 h-3.5" />
          </button>
          <span className="w-6 text-center font-bold text-sm text-neutral-800">{qty}</span>
          <button
            onClick={() => handleQtyChange("inc")}
            className="w-8 h-8 rounded-full bg-white hover:bg-neutral-100 text-neutral-800 flex items-center justify-center transition-colors shadow-sm active:scale-90"
          >
            <FiPlus className="w-3.5 h-3.5" />
          </button>
        </div>

        <button className="p-3 rounded-full border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-600 hover:text-black transition-all active:scale-95" title="Add to Wishlist">
          <FiHeart className="w-5 h-5" />
        </button>

        <button className="p-3 rounded-full border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-600 hover:text-black transition-all active:scale-95" title="Share Product">
          <FiShare2 className="w-5 h-5" />
        </button>
      </div>

      {/* Add To Cart Call To Action */}
      <button
        onClick={() =>
          dispatch(
            addToCart({
              _id: productInfo.id || productInfo._id,
              name: productInfo.productName,
              quantity: qty,
              image: productInfo.img,
              badge: productInfo.badge,
              price: productInfo.price,
              colors: productInfo.color,
            })
          )
        }
        className="w-full py-4 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white font-semibold text-base transition-all duration-300 ease-out active:scale-[0.98] shadow-lg shadow-neutral-900/10 mt-2"
      >
        Add to Cart
      </button>

      {/* Badge Pills */}
      <div className="flex items-center gap-2 flex-wrap mt-4 text-xs font-semibold text-neutral-400">
        <span className="text-neutral-300 font-medium">Categories:</span>
        <span className="px-3 py-1 bg-neutral-50 rounded-full border border-neutral-100 text-neutral-600 hover:border-neutral-300 cursor-pointer transition-colors">Spring</span>
        <span className="px-3 py-1 bg-neutral-50 rounded-full border border-neutral-100 text-neutral-600 hover:border-neutral-300 cursor-pointer transition-colors">Streetwear</span>
        <span className="px-3 py-1 bg-neutral-50 rounded-full border border-neutral-100 text-neutral-600 hover:border-neutral-300 cursor-pointer transition-colors">Women</span>
      </div>
    </div>
  );
};

export default ProductInfo;
