import { useId } from "react";

/**
 * חותמת של הקליניקה: טקסט סביב אליפסה כפולה, והקרן של 30° באמצע. דיו של חותמת גומי, קצוות שחוקים.
 * מבוסס על Stamp מהסקיל. דקורטיבי בלבד.
 */
export default function Stamp({ className, text = "LUMÉ · תל אביב הישנה · לקוחה אחת בכל פעם · " }: { className?: string; text?: string }) {
  const id = useId().replace(/[:«»]/g, "");
  return (
    <span aria-hidden="true" className={`stamp ${className ?? ""}`}>
      <svg viewBox="0 0 100 100">
        <defs>
          <path id={`p${id}`} d="M50,50 m-37.5,0 a37.5,37.5 0 1,1 75,0 a37.5,37.5 0 1,1 -75,0" />
          <filter id={`w${id}`} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="0.9" result="d" />
            <feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" seed="3" result="speck" />
            <feColorMatrix in="speck" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.9" result="holes" />
            <feComposite in="d" in2="holes" operator="in" />
          </filter>
        </defs>
        <g filter={`url(#w${id})`} fill="none" stroke="currentColor">
          <circle cx="50" cy="50" r="48" strokeWidth="2.4" />
          <circle cx="50" cy="50" r="33" strokeWidth="1.2" />
          <text direction="ltr" fill="currentColor" stroke="none" fontSize="9.2" fontWeight="500" letterSpacing="0.2">
            <textPath href={`#p${id}`} textLength="232" lengthAdjust="spacing">{text}</textPath>
          </text>
          <path d="M54 31 L63 31 L46 69 L37 69 Z" fill="currentColor" stroke="none" />
        </g>
      </svg>
    </span>
  );
}
