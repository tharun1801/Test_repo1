import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const Category = () => {
  const [isOpen, setIsOpen] = useState(true);
  const items = [
    { _id: 990, title: "New Arrivals", count: 18 },
    { _id: 991, title: "Gudgets", count: 12 },
    { _id: 992, title: "Accessories", count: 25 },
    { _id: 993, title: "Electronics", count: 15 },
    { _id: 994, title: "Others", count: 9 },
  ];

  return (
    <div className="w-full bg-white border border-neutral-100 rounded-2xl p-5 shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-neutral-800 hover:text-black font-semibold text-base"
      >
        <span>Shop by Category</span>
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
              {items.map((item) => (
                <li
                  key={item._id}
                  className="flex items-center justify-between py-1 hover:text-neutral-900 cursor-pointer group transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-md border border-neutral-200 group-hover:border-neutral-900 transition-colors flex items-center justify-center">
                      <div className="w-2 h-2 rounded-sm bg-neutral-900 scale-0 group-hover:scale-100 transition-transform" />
                    </div>
                    <span>{item.title}</span>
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

export default Category;
