// Original line drawings for the three areas of work.
const layers = [3, 6, 5, 3].map((count, column) =>
  Array.from({ length: count }, (_, i) => ({
    x: 58 + column * 88, y: 144 + (i - (count - 1) / 2) * 39,
  }))
);

function Network() {
  return (
    <>
      {layers.slice(0, -1).map((layer, i) => layer.map((a, j) => layers[i + 1].map((b, k) =>
        <path key={i + "/" + j + "/" + k} d={`M${a.x} ${a.y} L${b.x} ${b.y}`} opacity=".22" />
      )))}
      <path d="M58 144L146 85.5 234 183 322 144" strokeWidth="2" />
      {layers.map((layer, i) => (
        <g key={i} className="blueprint-stage" style={{ animationDelay: i * 90 + "ms" }}>
          {layer.map(({ x, y }, j) => (
            <g key={j}>
              <circle cx={x} cy={y} r="8" fill="var(--base)" />
              <circle cx={x} cy={y} r="3" fill="currentColor" stroke="none" />
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

function Mobile() {
  return (
    <g transform="translate(112 25) skewY(9) skewX(-15)">
      <g opacity=".45">
        <rect x="70" y="10" width="126" height="210" rx="18" />
        <rect x="35" y="5" width="126" height="210" rx="18" />
        <path d="M0 24L70 34M0 186L70 196M126 24L196 34M126 186L196 196" strokeDasharray="3 4" />
      </g>
      <rect x="0" y="0" width="126" height="210" rx="18" fill="var(--base)" strokeWidth="2" />
      <path d="M47 10H79M47 199H79M19 28H73M19 38H43M19 136H106M19 146H84" />
      <g className="blueprint-stage">
        <circle cx="63" cy="87" r="29" />
        <path d="M49 88L58 97 78 77" strokeWidth="4" />
        <rect x="19" y="162" width="88" height="20" rx="5" fill="currentColor" />
      </g>
    </g>
  );
}

function Web() {
  return (
    <g transform="translate(48 60) skewY(-6)">
      <rect x="32" y="32" width="248" height="164" rx="8" opacity=".4" />
      <rect x="16" y="16" width="248" height="164" rx="8" fill="black" opacity=".65" />
      <rect width="248" height="164" rx="8" fill="var(--base)" strokeWidth="2" />
      <path d="M0 24H248M54 24V164M13 40H41M13 52H32M13 64H35" />
      {[12, 22, 32].map(x => <circle key={x} cx={x} cy="12" r="2" fill="currentColor" />)}
      {[0, 1, 2].map(i => (
        <g key={i} className="blueprint-stage" transform={`translate(70 ${40 + i * 38})`} style={{ animationDelay: i * 120 + "ms" }}>
          <rect width="162" height="28" rx="4" opacity=".5" />
          <circle cx="14" cy="14" r="6" />
          <path d="M30 11H85M30 17H64M137 14l4 4 9-9" strokeWidth="2" />
        </g>
      ))}
    </g>
  );
}

export default function ProfileArt({ area }: { area: string }) {
  return (
    <svg className="profile-art" viewBox="0 0 380 288" stroke="currentColor" fill="none" aria-hidden="true">
      <g opacity=".3">
        {Array.from({ length: 17 }, (_, i) => <path key={i} d={`M${30 + i * 20} 14v260`} strokeDasharray="1 9" />)}
        <path d="M10 22h24M22 10v24M346 22h24M358 10v24M10 266h24M22 254v24M346 266h24M358 254v24" />
      </g>
      {area === "ai" ? <Network /> : area === "mobile" ? <Mobile /> : <Web />}
    </svg>
  );
}
