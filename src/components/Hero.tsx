import { motion } from "framer-motion";
import Flowers from "./Flowers";

export default function Hero(){
  return(
    <section className="min-h-screen flex items-center justify-center text-center px-6 relative">
      <motion.div
        initial={{opacity:0, y:40}}
        animate={{opacity:1, y:0}}
        transition={{duration:1}}
      >
        <h1 className="text-5xl md:text-7xl font-cozy-sans font-bold text-(--title-color) mb-6">
          Feliz cumpleaños mi Daya
        </h1>

        <p className="text-lg font-cozy-serif max-w-xl mx-auto mb-10">
          Hoy celebro al amor de mi vida, la personita que hace
          mis días mucho más bonitos
        </p>

        <img
          src="/main.jpg"
          className="w-72 h-72 object-cover rounded-full mx-auto shadow-2xl border-8 border-white"
        />
      </motion.div>
      <Flowers />
    </section>
  )
}