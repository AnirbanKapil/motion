

import React from "react";
import { AnimatePresence, motion, px } from "motion/react";

export default function Card() {
  
  const [open, setOpen] = React.useState(true);

  return (
    <>
    <AnimatePresence>
    {open && (<motion.div 
    exit={{opacity: 0, scale: 0.98, filter: "blur(10px)"}}
    transition={{
      duration: 0.5,
      ease: "easeInOut"
    }}
    className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-80 rounded-3xl bg-white shadow-xl overflow-hidden cursor-pointer">
        {/* Image Area */}
        <button onClick={() => setOpen(false)} className="w-full m-4">  
          ❌
        </button>
        <motion.div
          className="h-52 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center"
          initial={{ scale: 1, opacity: 0.8, filter: "blur(10px)" }}
          whileHover={{ scale: 1.05, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
            alt="React Logo"
            className="w-28 h-28"
          />
        </motion.div>

        {/* Content */}
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Framer Motion Practice
          </h2>

          <p className="mt-3 text-gray-600 text-sm leading-relaxed">
            Try hover animations, drag effects, scaling, rotation, and shared
            layout transitions on this card.
          </p>

          <button className="mt-5 px-5 py-2 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition">
            Explore
          </button>
        </div>
      </div>
    </motion.div>)}
    </AnimatePresence>
    </>
  );
}