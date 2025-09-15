import React, { useState, useEffect } from 'react';

const TypewriterText = ({ 
  lines = [], // مصفوفة من الأسطر
  speed = 80, 
  delay = 800, 
  className = "",
  onComplete = null,
  showCursor = true,
  lineDelay = 200 // تأخير بين السطور
}) => {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [displayLines, setDisplayLines] = useState([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  useEffect(() => {
    if (!lines || lines.length === 0) return;

    const startTimer = setTimeout(() => {
      setIsStarted(true);
      setCurrentLineIndex(0);
      setCurrentCharIndex(0);
      setDisplayLines(lines.map(() => ''));
      setIsCompleted(false);

      let lineIndex = 0;
      let charIndex = 0;

      const typeNextChar = () => {
        if (lineIndex < lines.length) {
          const currentLine = lines[lineIndex];
          
          if (charIndex < currentLine.length) {
            // كتابة الحرف التالي في السطر الحالي
            setDisplayLines(prev => {
              const newLines = [...prev];
              newLines[lineIndex] = currentLine.substring(0, charIndex + 1);
              return newLines;
            });
            setCurrentCharIndex(charIndex + 1);
            charIndex++;
            
            setTimeout(typeNextChar, speed);
          } else {
            // انتهى السطر الحالي، انتقل للسطر التالي
            lineIndex++;
            charIndex = 0;
            setCurrentLineIndex(lineIndex);
            setCurrentCharIndex(0);
            
            if (lineIndex < lines.length) {
              setTimeout(typeNextChar, lineDelay);
            } else {
              // انتهت جميع الأسطر
              setIsCompleted(true);
              if (onComplete) {
                onComplete();
              }
            }
          }
        }
      };

      typeNextChar();
    }, delay);

    return () => clearTimeout(startTimer);
  }, [lines, speed, delay, onComplete, lineDelay]);

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
          }
          .typewriter-cursor {
            animation: blink 1s infinite;
          }
        `
      }} />
      <div className={className} style={{ 
        direction: 'rtl', 
        textAlign: 'center',
        width: '100%',
        position: 'relative'
      }}>
        {lines.map((line, lineIndex) => (
          <div 
            key={lineIndex} 
            style={{
              textAlign: 'center',
              width: '100%',
              position: 'relative',
              minHeight: '1.2em',
              opacity: lineIndex <= currentLineIndex ? 1 : 0.3
            }}
          >
            {displayLines[lineIndex]}
            {/* عرض المؤشر في السطر النشط فقط */}
            {lineIndex === currentLineIndex && 
             showCursor && 
             !isCompleted && 
             isStarted && (
              <span 
                className="inline-block w-1 bg-yellow-600 typewriter-cursor" 
                style={{ 
                  height: '0.9em',
                  verticalAlign: 'baseline',
                  marginLeft: '2px'
                }}>
              </span>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default TypewriterText;