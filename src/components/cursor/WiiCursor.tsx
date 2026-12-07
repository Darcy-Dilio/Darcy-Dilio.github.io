"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], [role="tab"], [role="link"], [data-cursor="grow"]';

function WiiHand() {
  return (
    <svg
      viewBox="0 0 44 58"
      width="41"
      height="54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[54px] w-[41px] drop-shadow-[0_4px_4px_rgba(22,44,56,.24)]"
    >
      <defs>
        <filter
          id="wii-hand-outline"
          x="-40%"
          y="-30%"
          width="180%"
          height="170%"
        >
          <feMorphology
            in="SourceAlpha"
            operator="dilate"
            radius="1.5"
            result="spread"
          />
          <feFlood floodColor="#41505a" floodOpacity="0.94" result="colour" />
          <feComposite in="colour" in2="spread" operator="in" result="outline" />
          <feMerge>
            <feMergeNode in="outline" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="wii-hand-fill" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.58" stopColor="#f9fcfd" />
          <stop offset="1" stopColor="#d9e6ec" />
        </linearGradient>
      </defs>

      <g filter="url(#wii-hand-outline)">
        <rect
          x="15.5"
          y="1.5"
          width="10"
          height="31"
          rx="5"
          fill="url(#wii-hand-fill)"
        />
        <rect
          x="24"
          y="21"
          width="11.5"
          height="24"
          rx="5.75"
          fill="url(#wii-hand-fill)"
        />
        <rect
          x="9"
          y="27"
          width="30"
          height="27"
          rx="11"
          fill="url(#wii-hand-fill)"
        />
        <rect
          x="4.5"
          y="28"
          width="9.5"
          height="17"
          rx="4.75"
          transform="rotate(-26 9.25 36.5)"
          fill="url(#wii-hand-fill)"
        />
        <rect
          x="16"
          y="43"
          width="18"
          height="12"
          rx="6"
          fill="url(#wii-hand-fill)"
        />
      </g>

      <g
        stroke="#aebfc8"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.9"
      >
        <path d="M18 29.5c2.5 1.4 4 1.4 6 .2" />
        <path d="M28.5 32.5v17" />
        <path d="M33.5 34v16" />
        <path d="M14.5 39c1.3 2 1.3 4.6 0 6.8" />
      </g>

      <path
        d="M16 47c7 3.4 14.5 2.6 19-1.8v4.2c0 4.6-3.6 8.2-8.2 8.2H21c-2.8 0-5-2.2-5-5z"
        fill="#c9d9e1"
        opacity="0.38"
      />
    </svg>
  );
}

function CursorTrail({
  sourceX,
  sourceY,
  stiffness,
  damping,
  size,
  opacity,
}: {
  sourceX: MotionValue<number>;
  sourceY: MotionValue<number>;
  stiffness: number;
  damping: number;
  size: number;
  opacity: number;
}) {
  const x = useSpring(sourceX, { stiffness, damping, mass: 0.55 });
  const y = useSpring(sourceY, { stiffness, damping, mass: 0.55 });

  return (
    <motion.div
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[9998]"
      aria-hidden
    >
      <span
        className="absolute rounded-full"
        style={{
          left: -size / 2,
          top: -size / 2,
          width: size,
          height: size,
          opacity,
          background:
            "radial-gradient(circle, rgba(126,220,250,.9) 0%, rgba(126,220,250,.32) 45%, rgba(126,220,250,0) 72%)",
          filter: "blur(1px)",
        }}
      />
    </motion.div>
  );
}

export function WiiCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(-120);
  const y = useMotionValue(-120);
  const springX = useSpring(x, { stiffness: 900, damping: 58, mass: 0.34 });
  const springY = useSpring(y, { stiffness: 900, damping: 58, mass: 0.34 });
  const velocityX = useVelocity(springX);
  const rotate = useTransform(velocityX, (latest) =>
    Math.max(-9, Math.min(9, -latest * 0.006)),
  );

  const rippleId = useRef(0);
  const rippleTimers = useRef<number[]>([]);
  const hasPosition = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");

    const apply = () => {
      if (media.matches) setEnabled(true);
    };

    apply();
    media.addEventListener("change", apply);

    return () => media.removeEventListener("change", apply);
  }, []);

  // Keep the native cursor until the Wii pointer is actually on screen.
  useEffect(() => {
    document.documentElement.classList.toggle(
      "wii-cursor-on",
      enabled && visible,
    );

    return () => document.documentElement.classList.remove("wii-cursor-on");
  }, [enabled, visible]);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      // A pen on a touch-first device must not bring the hand cursor back.
      if (!enabled && event.pointerType !== "mouse") return;

      if (!hasPosition.current) {
        hasPosition.current = true;
        springX.jump(event.clientX);
        springY.jump(event.clientY);
      }

      // Some embedded/desktop browsers report a coarse primary pointer even
      // with a mouse attached. A real mouse move is the safest signal.
      if (!enabled) setEnabled(true);

      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target;
      setHovering(
        target instanceof Element
          ? Boolean(target.closest(INTERACTIVE_SELECTOR))
          : false,
      );
    };

    const onDown = (event: PointerEvent) => {
      if (!enabled || event.pointerType === "touch") return;

      setPressed(true);

      if (event.pointerType === "mouse") {
        const id = (rippleId.current += 1);
        setRipples((current) => [
          ...current.slice(-4),
          { id, x: event.clientX, y: event.clientY },
        ]);
        const timer = window.setTimeout(() => {
          setRipples((current) => current.filter((ripple) => ripple.id !== id));
          rippleTimers.current = rippleTimers.current.filter(
            (entry) => entry !== timer,
          );
        }, 520);
        rippleTimers.current.push(timer);
      }
    };

    const onUp = () => setPressed(false);
    const onLeave = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        setVisible(false);
        setPressed(false);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("blur", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      rippleTimers.current.forEach((timer) => window.clearTimeout(timer));
      rippleTimers.current = [];
    };
  }, [enabled, springX, springY, x, y]);

  if (!enabled || typeof document === "undefined") return null;

  const handScale = pressed ? 0.86 : hovering ? 1.12 : 1;
  const ringScale = pressed ? 1.5 : hovering ? 1.14 : 1;

  return createPortal(
    <>
      {!reduceMotion ? (
        <>
          <CursorTrail
            sourceX={x}
            sourceY={y}
            stiffness={330}
            damping={42}
            size={18}
            opacity={0.24}
          />
          <CursorTrail
            sourceX={x}
            sourceY={y}
            stiffness={220}
            damping={40}
            size={27}
            opacity={0.14}
          />
          <CursorTrail
            sourceX={x}
            sourceY={y}
            stiffness={140}
            damping={38}
            size={38}
            opacity={0.08}
          />
        </>
      ) : null}

      <motion.div
        style={{ x: springX, y: springY }}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[9999] transition-opacity duration-150 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <motion.div
          animate={{ scale: ringScale, opacity: hovering ? 1 : 0.82 }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          className="absolute h-11 w-11 rounded-full border border-[#85dbf5]"
          style={{
            left: -22,
            top: -22,
            background:
              "radial-gradient(circle, rgba(147,229,252,.32) 0%, rgba(147,229,252,.08) 52%, rgba(147,229,252,0) 72%)",
            boxShadow:
              "0 0 14px 2px rgba(94,203,240,.55), inset 0 0 8px rgba(200,245,255,.8)",
          }}
        />
        <motion.div
          animate={{ scale: handScale }}
          transition={{ type: "spring", stiffness: 440, damping: 28 }}
          style={{
            transformOrigin: "0px 0px",
            rotate: reduceMotion ? 0 : rotate,
          }}
          className="absolute left-0 top-0"
        >
          <div className="absolute" style={{ left: -19, top: -2 }}>
            <WiiHand />
          </div>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ opacity: 0.85, scale: 0.3 }}
            animate={{ opacity: 0, scale: 1.7 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="pointer-events-none fixed z-[9997] rounded-full border-2 border-[#7ad8f4]"
            style={{
              left: ripple.x - 18,
              top: ripple.y - 18,
              width: 36,
              height: 36,
              boxShadow: "0 0 14px rgba(105,214,246,.6)",
            }}
            aria-hidden
          />
        ))}
      </AnimatePresence>
    </>,
    document.body,
  );
}
