import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const Price = () => {
  const [isOpen, setIsOpen] = useState(true);
  const priceList = [
    { _id: 950, priceOne: 0.0, priceTwo: 49.99, count: 15 },
    { _id: 951, priceOne: 50.0, priceTwo: 99.99, count: 22 },
    { _id: 952, priceOne: 100.0, priceTwo: 199.99, count: 18 },
    { _id: 953, priceOne: 200.0, priceTwo: 399.99, count: 9 },
    { _id: 954, priceOne: 400.0, priceTwo: 599.99, count: 4 },
    { _id: 955, priceOne: 600.0, priceTwo: 1000.0, count: 3 },
  ];

  return (
    <div className="w-full bg-white border border-neutral-100 rounded-2xl p-5 shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-neutral-800 hover:text-black font-semibold text-base"
      >
        <span>Shop by Price</span>
        <FiChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <ul className="flex flex-col gap-3 text-sm text-neutral-500 pt-4">
              {priceList.map((item) => (
                <li
                  key={item._id}
                  className="flex items-center justify-between py-1 hover:text-neutral-900 cursor-pointer group transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-md border border-neutral-200 group-hover:border-neutral-900 transition-colors flex items-center justify-center">
                      <div className="w-2 h-2 rounded-sm bg-neutral-900 scale-0 group-hover:scale-100 transition-transform" />
                    </div>
                    <span>
                      ${item.priceOne.toFixed(2)} - ${item.priceTwo.toFixed(2)}
                    </span>
                  </div>
                  <span className="text-xs bg-neutral-50 text-neutral-400 px-2.5 py-0.5 rounded-full font-medium">
                    {item.count}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Price;
