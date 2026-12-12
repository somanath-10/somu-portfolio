import { useId } from "react";

const ink = "currentColor";
const paper = "var(--stock)";

function Iris() {
  // A twisted wire torus, projected onto the badge as a single ink drawing.
  return (
    <g transform="translate(160 84) rotate(-10) scale(1 .69)" strokeWidth="1.45">
      <ellipse rx="144" ry="94" strokeDasharray="2 6" opacity=".65" />
      {Array.from({ length: 84 }, (_, i) => {
        const angle = i * Math.PI / 42;
        const radius = 86 + 7 * Math.sin(3 * angle);
        const twist = 40 * Math.cos(2 * angle) + 38;
        return <ellipse key={i} rx={41 + 7 * Math.sin(2 * angle)} ry="19"
          transform={`rotate(${i * 360 / 84}) translate(${radius} 0) rotate(${twist})`} />;
      })}
      <g transform="scale(1 1.45) rotate(10)">
        <circle r="24" strokeDasharray="1 3" />
        <circle r="18" strokeWidth="2" />
        <g className="iris-pupil">
          <circle r="12" fill={ink} />
          <circle cx="4" cy="-4" r="3.5" fill={paper} stroke="none" />
        </g>
      </g>
    </g>
  );
}

function MobileLayers() {
  return (
    <g transform="translate(0 16) scale(1 .87)" strokeLinejoin="round" strokeWidth="1.6">
      <g transform="matrix(1 .34 -.85 .62 193 49)">
        <rect x="-60" width="120" height="156" rx="19" strokeDasharray="3 4" />
      </g>
      {Array.from({ length: 3 }, (_, i) => (
        <g key={i} transform={`matrix(1 .34 -.85 .62 ${200 + 15 * i} ${44 - 19 * i})`}>
          <rect x="-60" y={i === 0 ? 10 : 4} width="120" height="156" rx="18" fill={ink} />
          <rect x="-60" width="120" height="156" rx="18" fill={paper} strokeWidth="2.6" />
          {i < 2 ? (
            <g>
              {Array.from({ length: 12 }, (_, j) => (
                <path key={j} d={`M-49 ${18 + j * 11}h98`} />
              ))}
            </g>
          ) : (
            <>
              <rect x="-53" y="7" width="106" height="142" rx="12" />
              <rect x="-14" y="12" width="28" height="5" rx="2.5" fill={ink} />
              <path d="M-22 138h44" strokeWidth="3" strokeLinecap="round" />
              <circle cy="73" r="37" strokeDasharray="3 4" />
              <g className="phone-confirm">
                <circle cy="73" r="29" fill={ink} />
                <path d="M-14 77 2 83 0 56" stroke={paper} strokeWidth="6" />
              </g>
              <path d="M-26 117h52M-16 123h32" />
            </>
          )}
        </g>
      ))}
      <path d="M38 92v-39m-5 5 5-5 5 5M282 59v48m-5-5 5 5 5-5" />
    </g>
  );
}

const windows = Array.from({ length: 10 }, (_, j) => `M${j * 12 + 3} 5h8v7h-8Z`).join("");

function Campus() {
  return (
    <g strokeLinejoin="round" strokeWidth="1.3">
      <path d="M9 121 122 81 309 121 171 164Z" strokeDasharray="2 4" />
      <path d="M18 118 151 74 299 117 167 157Z" fill={ink} />
      {[0,1].map(side => (
        <g key={side} transform={side ? "matrix(-1 .32 0 1 284 52)" : "matrix(1 .32 0 1 36 52)"}>
          <path d="M0 0h124v64H0Z" fill={paper} />
          {[0,1,2,3].map(i => (
            <g key={i} transform={`translate(0 ${i * 15 + 2})`}>
              <path d="M0 0h124v3H0Z" fill={ink} />
              <path d={windows} fill={side ? ink : paper} />
              <path className="campus-windows" d={windows} fill={side ? paper : ink} opacity="0" stroke="none"
                style={{ animationDelay: ((3 - i) * 80 + side * 60) + "ms" }} />
            </g>
          ))}
        </g>
      ))}
      <path d="m36 52 121-38 127 38-124 40Z" fill={paper} />
      <path d="m55 52 102-32 107 32-104 33Z" fill={ink} />
      <path d="m81 50 77-24 78 24-78 25Z" fill={paper} />
      <path d="M102 30 163 9 221 30 159 52Z" fill={paper} />
      <path d="m102 30 57 22v57l-57-20Z" fill={paper} />
      <path d="m221 30-62 22v57l62-20Z" fill={ink} />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} transform={`translate(0 ${i * 5.8})`}>
          <path d="m104 34 55 21" strokeWidth="2.4" />
          <path d="m159 55 60-21" stroke={paper} />
        </g>
      ))}
      <path d="m130 99 50-18 40 14-50 18Z" fill={paper} />
      <path d="m130 99 40 14v36l-40-14Z" fill={paper} />
      <path d="m170 113 50-18v36l-50 18Z" fill={ink} />
      <path d="M139 138v-26l22 8v26Z" fill={ink} />
      <path d="m129 135 41 14-23 9-42-14Z" fill={paper} />
      {[0,1,2].map(i => <path key={i} d={`m${112 + i * 6} ${142 - i * 2.3} 41 14`} />)}
    </g>
  );
}

export function BadgePrint({ area }: { area: string }) {
  return (
    <svg aria-hidden="true" className="badge-print" viewBox="0 0 320 168" fill="none" stroke={ink}>
      <path d="M10 16h12m-6-6v12m282-6h12m-6-6v12M10 152h12m-6-6v12m282-6h12m-6-6v12" />
      {area === "ai" ? <Iris /> : area === "mobile" ? <MobileLayers /> : <Campus />}
    </svg>
  );
}

export function BadgeBarcode() {
  return (
    <svg aria-hidden="true" viewBox="0 0 126 24" fill="currentColor" className="badge-code">
      {Array.from({ length: 42 }, (_, i) => (
        <rect key={i} x={3 * i} width={1 + (i * 11 % 7) * .28} height={i % 7 ? 21 : 24} />
      ))}
    </svg>
  );
}

// The fold, weave and metal hardware share a single anchor at the top of the rail.
export function Lanyard() {
  const id = useId().replace(/:/g, "");
  const steel = "url(#" + id + "steel)";
  return (
    <svg aria-hidden="true" viewBox="0 0 72 144" className="lanyard">
      <defs>
        <linearGradient id={id + "steel"} x2="1" y2=".1">
          <stop stopColor="#5f6163" /><stop offset=".12" stopColor="#e8e9ec" />
          <stop offset=".21" stopColor="#828487" /><stop offset=".31" stopColor="#222326" />
          <stop offset=".54" stopColor="#e9e9ec" /><stop offset=".68" stopColor="#9f9fa0" />
          <stop offset=".87" stopColor="#3f4043" /><stop offset="1" stopColor="#c9cacc" />
        </linearGradient>
        <pattern id={id + "weave"} width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 1h2m0 2h2" stroke="white" opacity=".15" />
          <path d="M2 1h2M0 3h2" stroke="black" opacity=".55" />
        </pattern>
      </defs>
      <rect x="5" y="125" width="62" height="13" rx="6.5" fill="#000" stroke="#fff" strokeOpacity=".6" />
      <path d="M36 130c13 1 18-11 14-21L42 93" stroke="#111" strokeWidth="8" fill="none" />
      <path d="M36 130c13 1 18-11 14-21L42 93" stroke={steel} strokeWidth="5" fill="none" />
      <rect x="10" y="47" width="52" height="33" rx="10" fill="none" stroke="#111" strokeWidth="9" />
      <rect x="10" y="47" width="52" height="33" rx="10" fill="none" stroke={steel} strokeWidth="6" />
      <rect x="10" y="47" width="52" height="33" rx="10" fill="none" stroke="#fff" strokeOpacity=".6" />
      <rect x="13" y="1" width="46" height="69" rx="7" fill="#29292d" stroke="#515154" />
      <rect x="13" y="1" width="46" height="69" rx="7" fill={"url(#" + id + "weave)"} />
      <path d="M16 9V63m40 0V9" stroke="var(--stock)" strokeWidth="1.5" strokeDasharray="3 2" />
      <path d="M14 8h44M14 61h44" stroke="black" strokeWidth="3" opacity=".65" />
      <path d="M14 10h44M14 63h44" stroke="white" opacity=".3" />
      <path d="M44 14H24l-9 9v8h20v8l-9 9H14M39 14l10 10v8l-8 7 9 9"
        transform="translate(15 14) scale(.64)" stroke="var(--stock)" strokeWidth="4" fill="none" />
      <path d="M29 76q7-4 14 0v12l-4 5H33l-4-5Z" fill={steel} stroke="#222" />
      <rect x="26" y="88" width="20" height="6" rx="2" fill={steel} stroke="#111" />
      <path d="M31 94h10l-3 9-10 16q-4 10 12 9v7q-24 1-19-17Z" fill={steel} stroke="#161616" />
      <path d="m31 97-8 21q-3 11 8 14" fill="none" stroke="#fff" />
      <circle cx="34" cy="102" r="4" fill="#4b4b4d" stroke="#aaa" />
      <circle cx="34" cy="101.5" r="2" fill="#d9d9da" />
    </svg>
  );
}
