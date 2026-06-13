import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoMdClose } from "react-icons/io";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../redux/orebiSlice";

const QuickViewModal = ({ isOpen, onClose, product }) => {
  const dispatch = useDispatch();
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl z-10 grid grid-cols-1 md:grid-cols-2"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 hover:text-black transition-colors z-20"
            >
              <IoMdClose className="w-5 h-5" />
            </button>

            {/* Left Column: Image */}
            <div className="relative bg-neutral-50 h-[300px] md:h-[500px] flex items-center justify-center p-8 border-r border-neutral-100">
              <img
                src={product.img}
                alt={product.productName}
                className="max-w-full max-h-full object-contain rounded-xl hover:scale-105 transition-transform duration-500"
              />
              {product.badge && (
                <span className="absolute top-6 left-6 px-3 py-1 bg-neutral-900 text-white text-xs font-semibold rounded-full tracking-wide">
                  New Arrival
                </span>
              )}
            </div>

            {/* Right Column: Details */}
            <div className="p-8 md:p-12 flex flex-col justify-between h-full">
              <div className="flex flex-col gap-4">
                <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
                  {product.color}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 leading-tight">
                  {product.productName}
                </h2>
                <div className="text-xl md:text-2xl font-bold text-neutral-950">
                  ${product.price}
                </div>
                <p className="text-neutral-500 text-sm md:text-base leading-relaxed mt-2">
                  {product.des || "Experience premium quality and sophisticated design with our signature collection item, crafted to fit seamlessly into your modern lifestyle."}
                </p>
                <div className="flex items-center gap-2 mt-4 text-xs text-neutral-400">
                  <span className="px-2.5 py-1 bg-neutral-100 rounded-full font-medium text-neutral-600">Free Shipping</span>
                  <span className="px-2.5 py-1 bg-neutral-100 rounded-full font-medium text-neutral-600">Secure Checkout</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <button
                  onClick={() => {
                    dispatch(
                      addToCart({
                        _id: product._id,
                        name: product.productName,
                        quantity: 1,
                        image: product.img,
                        badge: product.badge,
                        price: product.price,
                        colors: product.color,
                      })
                    );
                    onClose();
                  }}
                  className="flex-1 py-4 px-6 bg-neutral-950 hover:bg-neutral-800 text-white rounded-full font-medium text-sm transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-black/5"
                >
                  <FaShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
                <button
                  onClick={onClose}
                  className="py-4 px-6 border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-700 hover:text-black rounded-full font-medium text-sm transition-all duration-200 active:scale-95 flex items-center justify-center gap-2"
                >
                  <FaHeart className="w-4 h-4" />
                  <span>Wishlist</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default QuickViewModal;
