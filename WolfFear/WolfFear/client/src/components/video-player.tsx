import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";

interface VideoPlayerProps {
  isVisible: boolean;
  onRestart: () => void;
}

export default function VideoPlayer({ isVisible, onRestart }: VideoPlayerProps) {
  if (!isVisible) return null;

  return (
    <motion.section 
      className="min-h-screen flex items-center justify-center relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black to-stone-900"></div>
      <div className="relative z-10 max-w-6xl mx-auto px-4 w-full">
        <motion.div 
          className="text-center mb-8"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="text-4xl md:text-6xl font-dramatic text-red-600 glow-text mb-4">
            WITNESS THE ENCOUNTER
          </h2>
          <p className="text-white/70 text-lg md:text-xl">
            When Death comes calling, even legends fear
          </p>
        </motion.div>
        
        <motion.div 
          className="relative w-full h-0 pb-[56.25%] rounded-xl overflow-hidden shadow-2xl pulse-red border-2 border-red-600"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <iframe 
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/d2BTVMyCBP0?autoplay=1&mute=0&rel=0&showinfo=0&controls=1" 
            frameBorder="0" 
            allowFullScreen
            allow="autoplay; encrypted-media"
            title="Puss Meets Death - Puss in Boots: The Last Wish"
          />
        </motion.div>

        <motion.div 
          className="text-center mt-8"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <motion.button 
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 pulse-red flex items-center gap-2 mx-auto"
            onClick={onRestart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RotateCcw size={20} />
            EXPERIENCE AGAIN
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
