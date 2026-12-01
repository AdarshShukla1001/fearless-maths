/** Flat Gappu for use inside SVG toys. Drawn around 0,0, about 44 wide. */
export function GappuFace({ happy, x = 0, y = 0, scale = 1 }: { happy: boolean; x?: number; y?: number; scale?: number }) {
  const spikes = Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2, r = i % 2 ? 19 : 24; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; }).join(" ");
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} aria-hidden="true">
      <polygon points={spikes} fill={happy ? "#2CC6A0" : "#EF5B4C"} strokeLinejoin="round" stroke={happy ? "#2CC6A0" : "#EF5B4C"} strokeWidth="5" />
      <circle cx="-8" cy="-6" r="7" fill="#fff" /><circle cx="8" cy="-6" r="7" fill="#fff" />
      <circle cx="-7" cy="-5" r="3.4" fill="#16203c" /><circle cx="9" cy="-5" r="3.4" fill="#16203c" />
      {happy ? <path d="M-9 5 Q0 8 9 5 Q7 17 0 17 Q-7 17 -9 5Z" fill="#5a1830" /> : <path d="M-8 13 Q0 5 8 13" fill="none" stroke="#16203c" strokeWidth="3" strokeLinecap="round" />}
      {!happy && <path d="M-16 -17 L-4 -12 M16 -17 L4 -12" stroke="#16203c" strokeWidth="3.4" strokeLinecap="round" />}
    </g>
  );
}
