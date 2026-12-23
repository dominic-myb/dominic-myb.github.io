import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils/cn';

export interface HeroMagnifierCursorProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  surfaceClassName: string;
  children: React.ReactNode;
}

const LENS_RING_IMG_SIZE = 32;
const LENS_CLIP_RADIUS = 13;
const LENS_ZOOM = 2.2;
const POINTER_DOT_IMG_SIZE = 32;
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, [data-cursor="pointer"]';

const POSITION_SPRING = {
  stiffness: 800,
  damping: 52,
  mass: 0.2,
} as const;

const LENS_SPRING = {
  stiffness: 380,
  damping: 34,
  mass: 0.55,
} as const;

const DOT_TRANSITION = {
  type: 'spring',
  stiffness: 520,
  damping: 32,
  mass: 0.4,
} as const;

const REDUCED_MOTION_TRANSITION = {
  duration: 0,
} as const;

function HeroMagnifierCursor({
  sectionRef,
  surfaceClassName,
  children,
}: HeroMagnifierCursorProps): React.JSX.Element {
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const wasVisibleRef = useRef(false);
  const lastClientPosRef = useRef<{ x: number; y: number } | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const cursorX = useMotionValue(-200);
  const cursorY = useMotionValue(-200);
  const smoothX = useSpring(cursorX, POSITION_SPRING);
  const smoothY = useSpring(cursorY, POSITION_SPRING);

  const lensProgress = useSpring(0, LENS_SPRING);

  const clipRadius = useTransform(
    lensProgress,
    [0, 1],
    [0, LENS_CLIP_RADIUS],
    { clamp: true },
  );
  const zoomScale = useTransform(
    lensProgress,
    [0, 1],
    [1, LENS_ZOOM],
    { clamp: true },
  );
  const ringScale = useTransform(lensProgress, [0, 1], [0, 1], {
    clamp: true,
  });
  const ringOpacity = useTransform(lensProgress, [0, 0.12, 1], [0, 1, 1], {
    clamp: true,
  });

  const cloneX = useTransform(
    [smoothX, zoomScale],
    ([x, zoom]: number[]) => x * (1 - zoom),
  );
  const cloneY = useTransform(
    [smoothY, zoomScale],
    ([y, zoom]: number[]) => y * (1 - zoom),
  );

  const clipPath = useMotionTemplate`circle(${clipRadius}px at ${smoothX}px ${smoothY}px)`;
  const cloneTransform = useMotionTemplate`translate3d(${cloneX}px, ${cloneY}px, 0) scale(${zoomScale})`;
  const cursorTransform = useMotionTemplate`translate3d(${smoothX}px, ${smoothY}px, 0)`;

  useEffect(() => {
    const target = isVisible && !isPointer ? 1 : 0;
    if (prefersReducedMotion) {
      lensProgress.jump(target);
    } else {
      lensProgress.set(target);
    }
  }, [isVisible, isPointer, prefersReducedMotion, lensProgress]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    const updateFromPointer = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        return;
      }

      const rect = section.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      lastClientPosRef.current = { x: event.clientX, y: event.clientY };

      if (!wasVisibleRef.current || prefersReducedMotion) {
        cursorX.jump(x);
        cursorY.jump(y);
        smoothX.jump(x);
        smoothY.jump(y);
      } else {
        cursorX.set(x);
        cursorY.set(y);
      }

      wasVisibleRef.current = true;
      setIsVisible(true);
      setIsPointer(
        event.target instanceof Element &&
          Boolean(event.target.closest(INTERACTIVE_SELECTOR)),
      );
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        return;
      }
      setIsPressed(true);
    };

    const handlePointerUp = () => {
      setIsPressed(false);
    };

    const handlePointerLeave = () => {
      wasVisibleRef.current = false;
      lastClientPosRef.current = null;
      setIsVisible(false);
      setIsPointer(false);
      setIsPressed(false);
    };

    section.addEventListener('pointerenter', updateFromPointer);
    section.addEventListener('pointermove', updateFromPointer);
    section.addEventListener('pointerleave', handlePointerLeave);
    section.addEventListener('pointerdown', handlePointerDown);
    section.addEventListener('pointerup', handlePointerUp);
    section.addEventListener('pointercancel', handlePointerUp);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      section.removeEventListener('pointerenter', updateFromPointer);
      section.removeEventListener('pointermove', updateFromPointer);
      section.removeEventListener('pointerleave', handlePointerLeave);
      section.removeEventListener('pointerdown', handlePointerDown);
      section.removeEventListener('pointerup', handlePointerUp);
      section.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, [sectionRef, prefersReducedMotion, cursorX, cursorY, smoothX, smoothY]);

  useEffect(() => {
    if (!isVisible) {
      return;
    }

    const handleScroll = () => {
      const section = sectionRef.current;
      const pos = lastClientPosRef.current;
      if (!section || !pos) {
        return;
      }

      const topElement = document.elementFromPoint(pos.x, pos.y);
      if (!topElement || !section.contains(topElement)) {
        wasVisibleRef.current = false;
        lastClientPosRef.current = null;
        setIsVisible(false);
        setIsPointer(false);
        setIsPressed(false);
        return;
      }

      const rect = section.getBoundingClientRect();
      const x = pos.x - rect.left;
      const y = pos.y - rect.top;

      if (prefersReducedMotion) {
        cursorX.jump(x);
        cursorY.jump(y);
        smoothX.jump(x);
        smoothY.jump(y);
      } else {
        cursorX.set(x);
        cursorY.set(y);
      }

      setIsPointer(Boolean(topElement.closest(INTERACTIVE_SELECTOR)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [
    isVisible,
    sectionRef,
    prefersReducedMotion,
    cursorX,
    cursorY,
    smoothX,
    smoothY,
  ]);

  const dotTransition = prefersReducedMotion
    ? REDUCED_MOTION_TRANSITION
    : DOT_TRANSITION;

  return (
    <>
      <motion.div
        aria-hidden="true"
        inert
        className="pointer-events-none select-none absolute inset-0 z-10 overflow-hidden"
        style={{ clipPath }}
      >
        <motion.div
          className={cn(
            'absolute inset-0 origin-top-left will-change-transform',
            surfaceClassName,
          )}
          style={{ transform: cloneTransform }}
        >
          {children}
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-0 left-0 z-20 mix-blend-difference will-change-transform"
        style={{ transform: cursorTransform }}
      >
        <motion.img
          src="/cursor-pointer.png"
          alt=""
          draggable={false}
          width={LENS_RING_IMG_SIZE}
          height={LENS_RING_IMG_SIZE}
          className="absolute max-w-none"
          style={{
            left: -LENS_RING_IMG_SIZE / 2,
            top: -LENS_RING_IMG_SIZE / 2,
            width: LENS_RING_IMG_SIZE,
            height: LENS_RING_IMG_SIZE,
            scale: ringScale,
            opacity: ringOpacity,
          }}
        />
        <motion.img
          src="/cursor-base.png"
          alt=""
          draggable={false}
          width={POINTER_DOT_IMG_SIZE}
          height={POINTER_DOT_IMG_SIZE}
          className="absolute max-w-none"
          style={{
            left: -POINTER_DOT_IMG_SIZE / 2,
            top: -POINTER_DOT_IMG_SIZE / 2,
            width: POINTER_DOT_IMG_SIZE,
            height: POINTER_DOT_IMG_SIZE,
          }}
          initial={false}
          animate={
            isVisible && isPointer
              ? { opacity: 1, scale: isPressed ? 0.8 : 1 }
              : { opacity: 0, scale: 0.35 }
          }
          transition={dotTransition}
        />
      </motion.div>
    </>
  );
}

export { HeroMagnifierCursor };
