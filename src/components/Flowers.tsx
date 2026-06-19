import { motion } from "framer-motion";

export default function Flowers() {
  return (
    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-end justify-center gap-[-10px]">
      <motion.img
        src="/flowers.svg"
        className="w-64"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src="/flowers.svg"
        className="w-64 -ml-20"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src="/flowers.svg"
        className="w-64 -ml-20"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  )
}