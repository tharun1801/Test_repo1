import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const Color = () => {
  const [isOpen, setIsOpen] = useState(true);
  const colors = [
    { _id: 9001, title: "Green", base: "#22c55e", count: 9 },
    { _id: 9002, title: "Gray", base: "#a3a3a3", count: 14 },
    { _id: 9003, title: "Red", base: "#dc2626", count: 5 },
    { _id: 9004, title: "Yellow", base: "#f59e0b", count: 11 },
    { _id: 9005, title: "Blue", base: "#3b82f6", count: 18 },
  ];

  return (
    <div className="w-full bg-white border border-neutral-100 rounded-2xl p-5 shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-neutral-800 hover:text-black font-semibold text-base"
      >
        <span>Shop by Color</span>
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
              {colors.map((item) => (
                <li
                  key={item._id}
                  className="flex items-center justify-between py-1 hover:text-neutral-900 cursor-pointer group transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-md border border-neutral-200 group-hover:border-neutral-900 transition-colors flex items-center justify-center">
                      <div className="w-2 h-2 rounded-sm bg-neutral-900 scale-0 group-hover:scale-100 transition-transform" />
                    </div>
                    {/* Color Dot Swatch */}
                    <span
                      style={{ background: item.base }}
                      className="w-3.5 h-3.5 rounded-full border border-neutral-200"
                    />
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

export default Color;
