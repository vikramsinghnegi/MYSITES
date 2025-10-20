



import { motion } from "framer-motion";
import { useRef } from "react";

export default function HeroSection() {
  const constraintsRef = useRef(null);

  return (
    <section
      ref={constraintsRef}
      className="relative flex  flex-col justify-center items-center h-[100vh]
      bg-[#0E0E0C] text-white overflow-hidden select-none"
    >
      {/* MAIN TITLE */}
   <motion.h1
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="  absolute  font-[gilroy]  bottom-[10%] font-medium text-[16vw] text-center sm:text-[12vw] md:text-[13vw] leading-[0.7] tracking-tight w-full"
>
        Vikram Singh*
        
      </motion.h1>
      


      {/* CREATIVE DIRECTOR TAG */}
      <motion.div
        className="absolute text-[0.9rem] sm:text-sm font-mono border border-gray-500 rounded-full px-4 py-1 text-gray-200 rotate-[-10deg]"
        style={{ top: "30%", left: "45%" }}
        drag
        animate={{
          y: [0, -6, 0],
          transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
        }}
      >
      DESIGN ●
      </motion.div>

       <motion.div
 className="absolute text-[0.9rem] sm:text-sm font-mono border border-gray-500 rounded-full px-4 py-1 text-gray-200 rotate-[-10deg]"
        style={{ top: "45%", left: "20%" }}
        drag
        animate={{
          y: [0, -6, 5],
          transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        frontend <div className=" items-center w-3 h-3 inline-block bg-red-600 rounded-full"></div>

        
        
        
      </motion.div>




      {/* LOCATION TEXT */}
      <p className="absolute top-[10%] text-xs text-gray-500 font-mono">
        india ●
      </p>

      {/* DRAGGABLE ICONS */}
      {/* → Left */}
      <motion.div
        className="absolute left-[12%] top-[55%] w-20 h-20 bg-white text-black rounded-full flex items-center justify-center text-5xl cursor-grab active:cursor-grabbing"
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.25}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          y: [0, 8, 0],
          transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
      >
         →
      </motion.div>

     

      {/* * Right */}
      <motion.div
        className="absolute right-[10%] bg-white text-black w-20 h-20 rounded-full  flex justify-center   items-center  text-[100px] cursor-grab active:cursor-grabbing"
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.25}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          y: [0, -10, 0],
          transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
      >
      *
      </motion.div>

      {/* KIX */}
      <motion.div
        className="absolute z-100 right-[22%] top-[39%] px-6 py-3 rounded-xl border border-gray-500  text-gray-100 font-mono text-xl cursor-grab active:cursor-grabbing"
         style={{ top: "50%", right: "22%" }}
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.25}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
       Debug ●
      </motion.div>

      {/* AKIO */}
      <motion.div
        className="absolute right-[10%] top-[39%] px-6 py-3 rounded-xl border border-gray-500  text-gray-100 font-mono text-xl cursor-grab active:cursor-grabbing"
          style={{ top: "60%", right: "35%" }}
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.25}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        Optimize ↓
      </motion.div>


      

   
    </section>
  );
}
