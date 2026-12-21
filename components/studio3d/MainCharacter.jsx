'use client';

import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const GREETINGS = [
  'Mari Masuk! 🌸',
  'Mau rangkai buket?',
  'Cek etalase kami ya!',
];

const SPRITE_SHEET = '/asset/karyawan-walk.png';
const FALLBACK_SINGLE = '/asset/kasir.png';

const FRAME_POSITIONS = ['0%', '33.3333%', '66.6667%', '100%'];

const CHAR_SCALE = 1;
const CHAR_HEIGHT = 305;
const CHAR_WIDTH = 295;
const BOTTOM_OFFSET = '-18px';

export default function MainCharacter({ onInteract }) {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [facingRight, setFacingRight] = useState(true);
  const [frameIndex, setFrameIndex] = useState(0);
  const [useFallbackImg, setUseFallbackImg] = useState(false);
  const [charWidth, setCharWidth] = useState(CHAR_WIDTH);

  const mouseX = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 24, mass: 1 });
  const lastXRef = useRef(0);
  const lastFrameTimeRef = useRef(0);
  const walkTimerRef = useRef(null);
  const jumpTimerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const vw = window.innerWidth || 1280;
      const center = vw / 2;
      const maxOffset = Math.min(180, vw * 0.16);
      const offset = Math.max(-maxOffset, Math.min(maxOffset, e.clientX - center));

      mouseX.set(offset);
      const delta = offset - lastXRef.current;
      if (Math.abs(delta) > 3) {
        if (Math.abs(delta) > 6) {
          setFacingRight(delta >= 0);
        }
        lastXRef.current = offset;

        const now = performance.now();
        if (now - lastFrameTimeRef.current >= 100) {
          setFrameIndex((prev) => (prev + 1) % FRAME_POSITIONS.length);
          lastFrameTimeRef.current = now;
        }
        clearTimeout(walkTimerRef.current);
        walkTimerRef.current = setTimeout(() => setFrameIndex(0), 220);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(walkTimerRef.current);
    };
  }, [mouseX]);

  useEffect(() => {
    const img = new Image();
    img.src = SPRITE_SHEET;
    img.onload = () => {
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        setCharWidth((CHAR_HEIGHT * (img.naturalWidth / 4)) / img.naturalHeight);
      }
    };
    img.onerror = () => {
      console.warn('[MainCharacter] Failed to load sprite sheet:', SPRITE_SHEET);
      setUseFallbackImg(true);
    };
  }, []);

  useEffect(() => {
    return () => {
      clearTimeout(jumpTimerRef.current);
    };
  }, []);

  const handleClick = (e) => {
    e.stopPropagation();
    setIsJumping(true);
    setGreetingIndex((prev) => (prev + 1) % GREETINGS.length);
    onInteract?.();
    clearTimeout(jumpTimerRef.current);
    jumpTimerRef.current = setTimeout(() => setIsJumping(false), 450);
  };

  const showBubble = isHovered || isJumping;

  return (
    <motion.div
      style={{
        x: smoothX,
        bottom: BOTTOM_OFFSET,
        width: `${charWidth}px`,
        marginLeft: `-${charWidth / 2}px`,
      }}
      className="pointer-events-auto absolute left-1/2 z-[60] overflow-visible select-none will-change-transform"
    >
      <div className="relative flex flex-col items-center justify-end">
        <AnimatePresence mode="wait">
          {showBubble && (
            <motion.div
              key={greetingIndex}
              initial={{ opacity: 0, y: 6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.9 }}
              transition={{ type: 'tween', duration: 0.2, ease: 'easeOut' }}
              className="pointer-events-none absolute -top-9 z-[70] whitespace-nowrap rounded-full border-2 border-[#244A91] bg-[#FFFDF8] px-3 py-1 text-[11px] font-bold text-[#1C3152] shadow-md"
            >
              {GREETINGS[greetingIndex]}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          initial={{ scale: CHAR_SCALE, y: 0 }}
          whileHover={{ scale: CHAR_SCALE + 0.06 }}
          whileTap={{ scale: CHAR_SCALE - 0.04 }}
          animate={
            isJumping
              ? { y: [0, -20, 0], scaleY: [1, 1.06, 0.95, 1] }
              : { y: 0, scaleY: 1 }
          }
          transition={
            isJumping
              ? { type: 'tween', duration: 0.4, ease: 'easeOut' }
              : { type: 'tween', duration: 0.15, ease: 'easeOut' }
          }
          className="cursor-pointer origin-bottom focus:outline-none"
          aria-label="Karakter Utama Avelora"
        >
          {useFallbackImg ? (
            <img
              src={FALLBACK_SINGLE}
              alt="Karyawan Avelora"
              onLoad={(event) => {
                const { naturalWidth, naturalHeight } = event.currentTarget;
                if (naturalWidth > 0 && naturalHeight > 0) {
                  setCharWidth((CHAR_HEIGHT * naturalWidth) / naturalHeight);
                }
              }}
              style={{
                height: `${CHAR_HEIGHT}px`,
                width: 'auto',
                transform: facingRight ? 'scaleX(1)' : 'scaleX(-1)',
              }}
              className="pointer-events-none block select-none object-contain origin-bottom mix-blend-multiply drop-shadow-md transition-transform duration-150"
            />
          ) : (
            <div
              role="img"
              aria-label="Karyawan Avelora"
              style={{
                width: `${charWidth}px`,
                height: `${CHAR_HEIGHT}px`,
                backgroundImage: `url(${SPRITE_SHEET})`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: '400% 100%',
                backgroundPosition: `${FRAME_POSITIONS[frameIndex]} 50%`,
                transform: facingRight ? 'scaleX(1)' : 'scaleX(-1)',
              }}
              className="pointer-events-none select-none origin-bottom mix-blend-multiply drop-shadow-md transition-transform duration-150"
            />
          )}
        </motion.button>

        <div
          style={{ width: `${Math.round(charWidth * 0.55)}px` }}
          className="pointer-events-none mx-auto -mt-3 h-3.5 rounded-full bg-slate-900/25 blur-[4px]"
        />
      </div>
    </motion.div>
  );
}