import React, { useState } from "react";
import { BsSuitHeartFill } from "react-icons/bs";
import { GiReturnArrow } from "react-icons/gi";
import { FaShoppingCart, FaEye } from "react-icons/fa";
import { MdOutlineLabelImportant } from "react-icons/md";
import Image from "../../designLayouts/Image";
import Badge from "./Badge";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../redux/orebiSlice";
import QuickViewModal from "./QuickViewModal";
import { motion } from "framer-motion";

const Product = (props) => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const _id = props.productName;
  const idString = (_id) => {
    return String(_id).toLowerCase().split(" ").join("");
  };
  const rootId = idString(_id);

  const navigate = useNavigate();
  const productItem = props;
  const handleProductDetails = () => {
    navigate(`/product/${rootId}`, {
      state: {
        item: productItem,
      },
    });
  };

  return (
    <div className="w-full bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group flex flex-col h-full">
      {/* Product Image Container */}
      <div className="relative overflow-hidden bg-neutral-50 flex-1 min-h-[260px] max-h-[300px] flex items-center justify-center p-4">
        <div onClick={handleProductDetails} className="w-full h-full cursor-pointer flex items-center justify-center">
          <img
            className="max-h-[220px] object-contain group-hover:scale-105 transition-transform duration-500"
            src={props.img}
            alt={props.productName}
          />
        </div>
        
        {/* Top Badges */}
        <div className="absolute top-4 left-4 z-10">
          {props.badge && <Badge text="New" />}
        </div>

        {/* Hover Quick Actions Sidebar/Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          {/* Quick View Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-10 h-10 rounded-full bg-white text-neutral-800 hover:bg-neutral-900 hover:text-white shadow-md flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
            title="Quick View"
          >
            <FaEye className="w-4 h-4" />
          </button>

          {/* Add to Cart Button */}
          <button
            onClick={() =>
              dispatch(
                addToCart({
                  _id: props._id,
                  name: props.productName,
                  quantity: 1,
                  image: props.img,
                  badge: props.badge,
                  price: props.price,
                  colors: props.color,
                })
              )
            }
            className="w-10 h-10 rounded-full bg-white text-neutral-800 hover:bg-neutral-900 hover:text-white shadow-md flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
            title="Add to Cart"
          >
            <FaShoppingCart className="w-4 h-4" />
          </button>

          {/* Wishlist Button */}
          <button
            className="w-10 h-10 rounded-full bg-white text-neutral-800 hover:bg-red-500 hover:text-white shadow-md flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
            title="Add to Wishlist"
          >
            <BsSuitHeartFill className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Info Container */}
      <div className="p-5 flex flex-col gap-2 border-t border-neutral-100 bg-white">
        <div className="flex items-start justify-between gap-2">
          <h2
            onClick={handleProductDetails}
            className="text-base font-bold text-neutral-800 hover:text-black cursor-pointer truncate transition-colors flex-1"
          >
            {props.productName}
          </h2>
          <p className="text-sm font-bold text-neutral-900">${props.price}</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-xs text-neutral-400 font-medium">{props.color}</p>
          <span
            onClick={handleProductDetails}
            className="text-xs font-semibold text-neutral-500 hover:text-black hover:underline cursor-pointer flex items-center gap-1 transition-colors"
          >
            Details
            <MdOutlineLabelImportant className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Quick View Modal */}
      <QuickViewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={props}
      />
    </div>
  );
};

export default Product;
