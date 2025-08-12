import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import AppHeader from "@/components/app-header";
import SplashScreen from "@/components/splash-screen";
import ImageSequence from "@/components/image-sequence";
import VideoPlayer from "@/components/video-player";

type SequenceState = 'splash' | 'images' | 'video';

export default function Home() {
  const [currentSequence, setCurrentSequence] = useState<SequenceState>('splash');
  const [currentImage, setCurrentImage] = useState(0);
  const [countdown, setCountdown] = useState(3);

  const startSequence = () => {
    setCurrentSequence('splash');
    setCurrentImage(0);
    setCountdown(3);

    // Show splash screen for 4 seconds
    setTimeout(() => {
      setCurrentSequence('images');
      startImageSequence();
    }, 4000);
  };

  const startImageSequence = () => {
    setCurrentImage(0);
    setCountdown(3);

    // Show first image with countdown
    const firstImageTimer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(firstImageTimer);
          // Switch to second image
          setCurrentImage(1);
          setCountdown(3);
          
          // Start countdown for second image
          const secondImageTimer = setInterval(() => {
            setCountdown((prev) => {
              if (prev <= 1) {
                clearInterval(secondImageTimer);
                setCurrentSequence('video');
                return 0;
              }
              return prev - 1;
            });
          }, 1000);
          
          return 3;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    // Auto-start sequence when component mounts
    const timer = setTimeout(() => {
      startSequence();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="blood-gradient min-h-screen overflow-x-hidden">
      <AppHeader />
      
      <AnimatePresence mode="wait">
        <SplashScreen 
          key="splash"
          isVisible={currentSequence === 'splash'} 
        />
        
        <ImageSequence 
          key="images"
          isVisible={currentSequence === 'images'}
          currentImage={currentImage}
          countdown={countdown}
        />
        
        <VideoPlayer 
          key="video"
          isVisible={currentSequence === 'video'}
          onRestart={startSequence}
        />
      </AnimatePresence>
    </div>
  );
}
