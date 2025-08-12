import { motion, AnimatePresence } from "framer-motion";
import { Hourglass } from "lucide-react";
import wolfImage1 from "@assets/nolva-novaes-lobo-morte_1754487077307.jpg";
import wolfImage2 from "@assets/sddefault_1754487082769.jpg";

interface ImageSequenceProps {
  isVisible: boolean;
  currentImage: number;
  countdown: number;
}

export default function ImageSequence({ isVisible, currentImage, countdown }: ImageSequenceProps) {
  if (!isVisible) return null;

  const images = [
    {
      src: wolfImage1,
      alt: "Death wolf demon with glowing red eyes",
      title: "THE WOLF OF DEATH AWAKENS"
    },
    {
      src: wolfImage2,
      alt: "Death wolf silhouette with cosmic background",
      title: "FEAR HAS A NEW FACE"
    }
  ];

  const currentImageData = images[currentImage];

  return (
    <motion.section 
      className="min-h-screen relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="absolute inset-0 bg-black"></div>
      
      <AnimatePresence mode="wait">
        <motion.div 
          key={currentImage}
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1 }}
        >
          <div className="relative max-w-4xl mx-auto px-4">
            <motion.img
              src={currentImageData.src}
              alt={currentImageData.alt}
              className="w-full h-auto rounded-xl shadow-2xl pulse-red border-2 border-red-600"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            <motion.div 
              className="text-center mt-6"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
            >
              <h3 className="text-3xl md:text-5xl font-dramatic text-red-600 glow-text">
                {currentImageData.title}
              </h3>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="flex items-center space-x-2">
          <span className="text-lg font-mono">{countdown}</span>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            <Hourglass size={20} />
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
