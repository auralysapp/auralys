import { useEffect, useRef, useState } from 'react';

/** Fades its children in the first time they scroll into view. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  // Browsers without IntersectionObserver simply show everything.
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window));

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <Tag
      ref={ref}
      className={`home-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Small uppercase label above a section title. */
export function Eyebrow({ children, tone = 'light', className = '' }) {
  const color = tone === 'dark' ? 'text-[#7B3FE4]' : 'text-white/60';
  return (
    <p className={`mb-4 text-xs font-bold uppercase tracking-[0.25em] ${color} ${className}`}>
      {children}
    </p>
  );
}

/** The Auralys balloon, drawn inline so it can take any colour. */
export function Balloon({ className = '', color = 'currentColor', style }) {
  return (
    <svg viewBox="0 0 200 270" className={className} style={style} aria-hidden="true">
      <defs>
        <mask id="home-balloon-mask">
          <ellipse cx="100" cy="90" rx="85" ry="90" fill="white" />
          <path d="M76 5 C62 35 58 65 58 90 C58 118 62 150 76 178" fill="none" stroke="black" strokeWidth="12" strokeLinecap="round" />
          <path d="M124 5 C138 35 142 65 142 90 C142 118 138 150 124 178" fill="none" stroke="black" strokeWidth="12" strokeLinecap="round" />
        </mask>
      </defs>
      <ellipse cx="100" cy="90" rx="85" ry="90" fill={color} mask="url(#home-balloon-mask)" />
      <rect x="66" y="192" width="68" height="46" rx="10" fill={color} />
    </svg>
  );
}

/** App screenshot (the PNGs already include the phone frame). */
export function PhoneShot({ src, alt, className = '', eager = false, style }) {
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
      className={`select-none drop-shadow-[0_30px_45px_rgba(30,8,70,0.35)] ${className}`}
      style={style}
    />
  );
}

/** Animated equaliser bars. */
export function Equalizer({ className = '', bars = 5 }) {
  return (
    <div className={`home-eq flex h-5 items-end gap-[3px] ${className}`} aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className="block h-full w-[3px] rounded-full bg-current"
          style={{ animationDelay: `${(i * 0.17) % 0.9}s`, animationDuration: `${0.9 + (i % 3) * 0.25}s` }}
        />
      ))}
    </div>
  );
}
