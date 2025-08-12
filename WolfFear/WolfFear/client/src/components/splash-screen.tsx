import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface SplashScreenProps {
  isVisible: boolean;
}

export default function SplashScreen({ isVisible }: SplashScreenProps) {
  if (!isVisible) return null;

  return (
    <motion.section 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 2 }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black via-stone-900 to-red-900 opacity-90"></div>
      <div className="relative z-10 text-center px-4">
        <motion.h2 
          className="text-4xl md:text-6xl lg:text-8xl font-dramatic text-white glow-text mb-8 tracking-wider"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
        >
          I LOVE THE SMELL OF FEAR
        </motion.h2>
        <div className="flex justify-center items-center space-x-2 text-white/70">
          {[0, 0.2, 0.4].map((delay, index) => (
            <motion.div
              key={index}
              className="w-2 h-2 bg-red-600 rounded-full"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: delay,
              }}
            />
          ))}
        </div>
      </div>
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={32} />
      </motion.div>
    </motion.section>
  );
}
