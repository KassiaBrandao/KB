import React, { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';
import { CursorDot } from './CustomCursor.styles';

const hasInteractiveAncestor = (el: HTMLElement | null): boolean => {
  if (!el || !(el instanceof HTMLElement)) return false;
  if (
    el.tagName === 'A' ||
    el.tagName === 'BUTTON' ||
    el.getAttribute('role') === 'button' ||
    el.hasAttribute('data-magnetic')
  )
    return true;
  return hasInteractiveAncestor(el.parentElement);
};

const CustomCursorMagnetic = () => {
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const hoveringRef = useRef(false);
  const targetRef = useRef<HTMLElement | null>(null);

  const baseX = useMotionValue(0);
  const baseY = useMotionValue(0);

  const x = useSpring(baseX, { stiffness: 1500, damping: 40, mass: 0.4 });
  const y = useSpring(baseY, { stiffness: 1500, damping: 40, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    baseX.set(window.innerWidth / 2);
    baseY.set(window.innerHeight / 2);

    const prevCursor = document.body.style.cursor;
    document.body.style.cursor = 'none';

    const styleEl = document.createElement('style');
    styleEl.setAttribute('data-hide-native-cursor', 'true');
    styleEl.textContent = `
      html, body, #root, #root * { cursor: none !important; }
      a, button, [role="button"], input, textarea, select, label, svg { cursor: none !important; }
      *:hover, a:hover, button:hover, [role="button"]:hover { cursor: none !important; }
    `;
    document.head.appendChild(styleEl);

    const handlePointerMove = (e: PointerEvent) => {
      const target = e.target instanceof HTMLElement ? e.target : null;
      const hovering = !!(target && hasInteractiveAncestor(target));

      if (hovering !== hoveringRef.current) {
        hoveringRef.current = hovering;
        setIsHoveringInteractive(hovering);
        targetRef.current = hovering ? target : null;
      }

      if (targetRef.current && targetRef.current.hasAttribute('data-magnetic')) {
        const rect = targetRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distX = e.clientX - centerX;
        const distY = e.clientY - centerY;
        const distance = Math.sqrt(distX * distX + distY * distY);

        const radius = 80;
        if (distance < radius) {
          const strength = 0.3;
          baseX.set(centerX + distX * (1 - strength));
          baseY.set(centerY + distY * (1 - strength));
          return;
        }
      }

      baseX.set(e.clientX);
      baseY.set(e.clientY);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.body.style.cursor = prevCursor;
      if (styleEl && styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
    };
  }, [baseX, baseY]);

  return (
    <CursorDot
      aria-hidden="true"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
        width: isHoveringInteractive ? 36 : 20,
        height: isHoveringInteractive ? 36 : 20,
      } as any}
      animate={{ opacity: 1, scale: isHoveringInteractive ? 1.2 : 1 }}
      initial={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    />
  );
};

export default CustomCursorMagnetic; 