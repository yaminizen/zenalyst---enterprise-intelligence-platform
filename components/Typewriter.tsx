
import React, { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  delay?: number;
  className?: string;
  cursorClassName?: string;
  onComplete?: () => void;
  startDelay?: number;
  as?: React.ElementType;
  showCursor?: boolean;
  hideCursorOnComplete?: boolean;
}

const Typewriter: React.FC<TypewriterProps> = ({ 
  text, 
  delay = 120, // Slower default speed
  className = "", 
  cursorClassName = "text-[#386641]",
  onComplete,
  startDelay = 0,
  as: Component = 'span',
  showCursor = false,
  hideCursorOnComplete = false
}) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsStarted(true), startDelay);
    return () => clearTimeout(timer);
  }, [startDelay]);

  useEffect(() => {
    if (!isStarted) return;
    
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prevText => prevText + text[currentIndex]);
        setCurrentIndex(prevIndex => prevIndex + 1);
      }, delay);
  
      return () => clearTimeout(timeout);
    } else {
      if (!isComplete) {
        setIsComplete(true);
        if (onComplete) onComplete();
      }
    }
  }, [currentIndex, delay, text, isStarted, onComplete, isComplete]);

  // Cursor logic: Show if showCursor is true AND (typing is ongoing OR (typing is done AND we shouldn't hide it))
  const shouldShowCursor = showCursor && (!isComplete || !hideCursorOnComplete);

  return (
    <Component className={className}>
      {currentText}
      {shouldShowCursor && (
        <span className={`animate-pulse inline-block ml-1 font-normal ${cursorClassName}`}>_</span>
      )}
    </Component>
  );
};

export default Typewriter;
