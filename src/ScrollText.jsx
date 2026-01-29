import { useState, useEffect, useRef } from 'react';
import './ScrollText.css';

function ScrollText() {
  const [visibleLetters, setVisibleLetters] = useState(0);
  const containerRef = useRef(null);
  const text = "TEAM BES GAMES";
  const letters = text.split('');

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Calculate scroll progress (0 to 1)
      const scrollableHeight = documentHeight - windowHeight;
      const scrollProgress = scrollableHeight > 0 ? scrollPosition / scrollableHeight : 0;

      // Calculate how many letters should be visible based on scroll progress
      const totalLetters = letters.length;
      const lettersToShow = Math.floor(scrollProgress * (totalLetters + 5));

      setVisibleLetters(Math.min(lettersToShow, totalLetters));
    };

    // Initial check
    handleScroll();

    // Add scroll listener
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, [letters.length]);

  return (
    <div className="scroll-container" ref={containerRef}>
      <div className="text-wrapper">
        <div className="animated-text">
          {letters.map((letter, index) => (
            <span
              key={index}
              className={`letter ${index < visibleLetters ? 'visible' : ''}`}
              style={{
                transitionDelay: `${index * 0.05}s`
              }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </span>
          ))}
        </div>
      </div>

      {/* Spacer to enable scrolling */}
      <div className="spacer"></div>

      {/* Instructions */}
      <div className="instructions">
        Scroll down to reveal the text
      </div>
    </div>
  );
}

export default ScrollText;
