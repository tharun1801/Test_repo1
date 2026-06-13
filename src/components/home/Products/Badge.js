import React from "react";
import { motion } from "framer-motion";

const Badge = ({ text }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-neutral-900/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-semibold tracking-wider shadow-sm border border-white/10 uppercase select-none"
    >
      {text}
    </motion.div>
  );
};

export default Badge;

