"use client";

import { motion } from "framer-motion";

export default function Watermark() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.4 }}
      transition={{ delay: 1, duration: 1 }}
      className="fixed bottom-4 right-4 z-50 pointer-events-none select-none"
    >
      <div className="bg-black/60 backdrop-blur-sm px-4 py-2 rounded-lg border border-orange-500/30">
        <p className="text-xs text-gray-400">
          Author:{" "}
          <span className="text-orange-500 font-semibold">Shitanshu Sahu</span>
        </p>
      </div>
    </motion.div>
  );
}
