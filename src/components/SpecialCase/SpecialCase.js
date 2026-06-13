import React from "react";
import { Link } from "react-router-dom";
import { RiShoppingCart2Fill } from "react-icons/ri";
import { MdSwitchAccount } from "react-icons/md";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

const SpecialCase = () => {
  const products = useSelector((state) => state.orebiReducer.products);
  
  return (
    <div className="fixed top-1/2 -translate-y-1/2 right-6 z-40 hidden md:flex flex-col gap-4">
      {/* Profile Button */}
      <Link to="/signin">
        <motion.div
          whileHover="hover"
          initial="rest"
          className="relative flex items-center justify-end cursor-pointer group"
        >
          {/* Label tooltip */}
          <motion.span
            variants={{
              rest: { opacity: 0, x: 20, scale: 0.8 },
              hover: { opacity: 1, x: -12, scale: 1 }
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="absolute right-12 bg-neutral-900 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg pointer-events-none whitespace-nowrap"
          >
            My Account
          </motion.span>
          
          {/* Main Circle */}
          <motion.div
            variants={{
              rest: { scale: 1 },
              hover: { scale: 1.1 }
            }}
            className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/60 shadow-lg flex items-center justify-center text-neutral-700 hover:text-black hover:border-neutral-300 transition-colors"
          >
            <MdSwitchAccount className="text-xl" />
          </motion.div>
        </motion.div>
      </Link>

      {/* Cart Button */}
      <Link to="/cart">
        <motion.div
          whileHover="hover"
          initial="rest"
          className="relative flex items-center justify-end cursor-pointer group"
        >
          {/* Label tooltip */}
          <motion.span
            variants={{
              rest: { opacity: 0, x: 20, scale: 0.8 },
              hover: { opacity: 1, x: -12, scale: 1 }
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="absolute right-12 bg-neutral-900 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg pointer-events-none whitespace-nowrap"
          >
            View Cart
          </motion.span>
          
          {/* Main Circle */}
          <motion.div
            variants={{
              rest: { scale: 1 },
              hover: { scale: 1.1 }
            }}
            className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/60 shadow-lg flex items-center justify-center text-neutral-700 hover:text-black hover:border-neutral-300 transition-colors relative"
          >
            <RiShoppingCart2Fill className="text-xl" />
            {products.length > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-neutral-900 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm"
              >
                {products.length}
              </motion.span>
            )}
          </motion.div>
        </motion.div>
      </Link>
    </div>
  );
};

export default SpecialCase;
