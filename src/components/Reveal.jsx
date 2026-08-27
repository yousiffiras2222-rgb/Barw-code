import { useEffect, useRef, useState } from 'react';

/**
 * Reveals its children once, when they first cross into view.
 *
 * Motion is opt-in per element rather than global so that reading surfaces —
 * an article's body, a table — are never animated while someone is reading.
 * Elements already on screen at mount are shown immediately, so nothing above
 * the fold waits for a scroll event.
 */
export default function Reveal({ children, delay = 0, as: Tag = 'div', className = '', ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 }
    );

    io.observe(node);

    // Content must never depend on the observer firing. If anything prevents
    // it — an unusual viewport, a restored scroll position, a print or
    // screenshot pass — the element reveals itself anyway.
    const failsafe = setTimeout(() => {
      setShown(true);
      io.disconnect();
    }, 1600);

    return () => {
      clearTimeout(failsafe);
      io.disconnect();
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal${shown ? ' is-in' : ' is-armed'}${className ? ` ${className}` : ''}`}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Staggers a list of children. The step is small and capped so that a long
 * list never leaves the reader waiting on the last row.
 */
export function RevealList({ children, step = 60, max = 6, as: Tag = 'div', className = '', ...rest }) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <Tag className={className} {...rest}>
      {items.map((child, i) => (
        <Reveal key={child?.key ?? i} delay={Math.min(i, max) * step} as="div">
          {child}
        </Reveal>
      ))}
    </Tag>
  );
}
