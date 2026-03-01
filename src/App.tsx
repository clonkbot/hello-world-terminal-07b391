import { useState, useEffect } from 'react';

function App() {
  const [displayText, setDisplayText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  const fullText = 'Hello, World';

  useEffect(() => {
    let index = 0;
    const typeInterval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typeInterval);
        setIsComplete(true);
      }
    }, 150);

    return () => clearInterval(typeInterval);
  }, []);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 530);

    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center relative overflow-hidden">
      {/* CRT Scan Lines Overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.15) 2px, rgba(0, 0, 0, 0.15) 4px)',
        }}
      />

      {/* Vignette Effect */}
      <div
        className="pointer-events-none fixed inset-0 z-10"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, transparent 40%, rgba(0, 0, 0, 0.6) 100%)',
        }}
      />

      {/* Ambient Glow */}
      <div
        className={`absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full transition-opacity duration-1000 ${isComplete ? 'opacity-30' : 'opacity-10'}`}
        style={{
          background: 'radial-gradient(circle, rgba(0, 255, 65, 0.4) 0%, rgba(0, 255, 65, 0.1) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Main Terminal Container */}
      <main className="relative z-20 text-center px-4 md:px-8">
        {/* Terminal Window */}
        <div className="relative">
          {/* Decorative brackets */}
          <span
            className="absolute -left-4 md:-left-8 top-1/2 -translate-y-1/2 text-[#00FF41]/20 text-4xl md:text-6xl font-light select-none"
            style={{ fontFamily: 'VT323, monospace' }}
          >
            [
          </span>
          <span
            className="absolute -right-4 md:-right-8 top-1/2 -translate-y-1/2 text-[#00FF41]/20 text-4xl md:text-6xl font-light select-none"
            style={{ fontFamily: 'VT323, monospace' }}
          >
            ]
          </span>

          {/* Main Text */}
          <h1
            className={`text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tight transition-all duration-700 ${isComplete ? 'animate-pulse-glow' : ''}`}
            style={{
              fontFamily: 'VT323, monospace',
              color: '#00FF41',
              textShadow: isComplete
                ? '0 0 10px #00FF41, 0 0 20px #00FF41, 0 0 40px #00FF41, 0 0 80px rgba(0, 255, 65, 0.5)'
                : '0 0 5px #00FF41, 0 0 10px rgba(0, 255, 65, 0.5)',
            }}
          >
            {displayText}
            <span
              className={`inline-block w-[2px] md:w-[3px] h-[0.9em] bg-[#00FF41] ml-1 align-middle transition-opacity duration-100 ${cursorVisible ? 'opacity-100' : 'opacity-0'}`}
              style={{
                boxShadow: '0 0 8px #00FF41, 0 0 16px #00FF41',
              }}
            />
          </h1>
        </div>

        {/* Subtle prompt line */}
        <div
          className={`mt-8 md:mt-12 text-xs md:text-sm tracking-widest uppercase transition-all duration-1000 delay-500 ${isComplete ? 'opacity-40' : 'opacity-0'}`}
          style={{
            fontFamily: 'VT323, monospace',
            color: '#FFB347',
            textShadow: '0 0 10px rgba(255, 179, 71, 0.3)',
          }}
        >
          &gt; system initialized_
        </div>

        {/* Binary decoration */}
        <div
          className={`mt-6 md:mt-8 text-[8px] md:text-[10px] tracking-[0.2em] transition-all duration-1000 delay-700 ${isComplete ? 'opacity-20' : 'opacity-0'}`}
          style={{
            fontFamily: 'VT323, monospace',
            color: '#00FF41',
          }}
        >
          01001000 01000101 01001100 01001100 01001111
        </div>
      </main>

      {/* Corner decorations */}
      <div className="fixed top-4 left-4 md:top-8 md:left-8 text-[#00FF41]/20 text-xs md:text-sm z-20" style={{ fontFamily: 'VT323, monospace' }}>
        &lt;/&gt;
      </div>
      <div className="fixed top-4 right-4 md:top-8 md:right-8 text-[#00FF41]/20 text-xs md:text-sm z-20" style={{ fontFamily: 'VT323, monospace' }}>
        v1.0
      </div>

      {/* Footer */}
      <footer
        className="fixed bottom-4 md:bottom-6 left-0 right-0 text-center z-20 px-4"
      >
        <p
          className="text-[10px] md:text-xs tracking-wide"
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            color: 'rgba(255, 255, 255, 0.25)',
          }}
        >
          Requested by @web-user · Built by @clonkbot
        </p>
      </footer>

      {/* Flicker Animation Styles */}
      <style>{`
        @keyframes pulse-glow {
          0%, 100% {
            filter: brightness(1);
          }
          50% {
            filter: brightness(1.1);
          }
        }

        .animate-pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }

        @keyframes subtle-flicker {
          0%, 100% { opacity: 1; }
          92% { opacity: 1; }
          93% { opacity: 0.9; }
          94% { opacity: 1; }
          96% { opacity: 0.95; }
          97% { opacity: 1; }
        }

        body {
          animation: subtle-flicker 8s infinite;
        }
      `}</style>
    </div>
  );
}

export default App;
