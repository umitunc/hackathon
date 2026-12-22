import { useEffect, useRef, type ReactNode } from 'react';

interface SwipeMarqueeProps {
  children: ReactNode;
  speedPxPerSec?: number;
  className?: string;
  ariaLabel?: string;
}

export function SwipeMarquee({
  children,
  speedPxPerSec = 36,
  className = '',
  ariaLabel,
}: SwipeMarqueeProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollRef = useRef(0);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && !draggingRef.current) {
        el.scrollLeft += speedPxPerSec * dt;
        const half = el.scrollWidth / 2;
        if (half > 0 && el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [speedPxPerSec]);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') {
      pausedRef.current = true;
      return;
    }
    const el = viewportRef.current;
    if (!el) return;
    draggingRef.current = true;
    startXRef.current = event.clientX;
    startScrollRef.current = el.scrollLeft;
    el.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const el = viewportRef.current;
    if (!el) return;
    el.scrollLeft = startScrollRef.current - (event.clientX - startXRef.current);
  };

  const endDrag = () => {
    draggingRef.current = false;
  };

  return (
    <div
      ref={viewportRef}
      className={`swipe-marquee ${className}`.trim()}
      aria-label={ariaLabel}
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
        draggingRef.current = false;
      }}
      onTouchStart={() => {
        pausedRef.current = true;
      }}
      onTouchEnd={() => {
        window.setTimeout(() => {
          pausedRef.current = false;
        }, 1200);
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <div className="swipe-marquee-track">
        {children}
        <div className="swipe-marquee-clone" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
