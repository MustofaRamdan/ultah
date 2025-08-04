import { useState, useEffect } from 'react';

function TypingEffect({ text, typingSpeed = 55, onComplete }) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText(''); // Clear previous text
    if (!text) {
      if (onComplete) onComplete();
      return;
    }

    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(prev => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(timer);
        if (onComplete) {
          onComplete();
        }
      }
    }, typingSpeed);

    return () => clearInterval(timer); // Cleanup on unmount or text change
  }, [text, typingSpeed, onComplete]);

  return <p className="story-text">{displayedText}</p>;
}

export default TypingEffect;
