import { useId, type ReactNode } from "react";
import type { ProjectId } from "../../data/portfolio";

const sequence = (n: number, draw: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => draw(i));

// Keep paint servers local. Each instrument also has a miniature in the project index.
function Finish({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id + "shell"} x2=".42" y2="1">
        <stop stopColor="#626568" /><stop offset=".21" stopColor="#292b2f" />
        <stop offset=".52" stopColor="#0f1012" /><stop offset=".85" stopColor="#25272a" />
        <stop offset="1" stopColor="#111214" />
      </linearGradient>
      <linearGradient id={id + "edge"} x2="1" y2=".16">
        <stop stopColor="#b0b3ba" /><stop offset=".06" stopColor="#33363a" />
        <stop offset=".26" stopColor="#717275" /><stop offset=".45" stopColor="#131416" />
        <stop offset=".8" stopColor="#35383b" /><stop offset=".97" stopColor="#17181b" />
        <stop offset="1" stopColor="#76787c" />
      </linearGradient>
      <linearGradient id={id + "foil"} x2=".38" y2="1">
        <stop stopColor="#fff" stopOpacity=".38" /><stop offset=".4" stopColor="#fff" stopOpacity="0" />
        <stop offset="1" stopColor="#070716" stopOpacity=".22" />
      </linearGradient>
      <linearGradient id={id + "glass"} x2=".7" y2="1">
        <stop stopColor="#fff" stopOpacity=".21" /><stop offset=".4" stopColor="#fff" stopOpacity=".03" />
        <stop offset=".41" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".04" />
      </linearGradient>
      <radialGradient id={id + "chrome"} cx=".32" cy=".23" r=".75">
        <stop stopColor="#fafafa" /><stop offset=".65" stopColor="#929499" />
        <stop offset="1" stopColor="#4a4d51" />
      </radialGradient>
      <pattern id={id + "ribs"} width="5" height="5" patternUnits="userSpaceOnUse">
        <path d="M0 0h5" stroke="white" strokeOpacity=".12" />
        <path d="M0 2h5" stroke="#000" strokeOpacity=".65" />
      </pattern>
    </defs>
  );
}

function Screw({ x, y, id }: { x: number; y: number; id: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${x % 65})`}>
      <circle r="8" fill="#090909" stroke="#606165" />
      <circle r="5.7" fill={`url(#${id}chrome)`} />
      <path d="M-4 0H4M0-4V4" stroke="#161616" strokeWidth="2.2" />
    </g>
  );
}

function Barcode({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {sequence(37, i => <rect key={i} x={i * 3.5} width={1 + ((i * i + i * 3) % 7) / 3} height="21" />)}
    </g>
  );
}

function Reel({ x, id }: { x: number; id: string }) {
  return (
    <g transform={`translate(${x} 132)`}>
      <circle r="39" fill="black" stroke="#74767c" />
      <circle r="35" fill={`url(#${id}chrome)`} />
      <circle r="30" stroke="#191b1f" fill="#d8d8ce" />
      <circle r="22" fill="#111215" stroke="#777" strokeWidth="2" />
      <g className="spindle">
        {sequence(6, i => (
          <g key={i} transform={`rotate(${i * 60})`}>
            <rect x="-4" y="-26" width="8" height="12" rx="1" fill="#deddd2" />
            <circle cx="13" cy="22" r="2.3" fill="#525359" />
          </g>
        ))}
      </g>
    </g>
  );
}

function Cassette({ id }: { id: string }) {
  const url = (name: string) => `url(#${id + name})`;
  return (
    <g transform="translate(81 55) rotate(-9 230 144) skewX(4)">
      <rect y="12" width="460" height="284" rx="18" fill={url("edge")} stroke="#737373" />
      <rect y="7" width="460" height="284" rx="18" fill="#08090a" />
      <rect width="460" height="284" rx="18" fill={url("shell")} stroke={url("edge")} strokeWidth="3" />
      <rect x="6" y="5" width="448" height="273" rx="14" fill={url("ribs")} stroke="#141416" />
      <rect x="27" y="22" width="406" height="203" rx="16" fill="#111215" stroke="#626265" strokeWidth="2" />
      <rect x="32" y="27" width="396" height="193" rx="12" fill="currentColor" />
      <rect x="32" y="27" width="396" height="193" rx="12" fill={url("foil")} />
      <g fill="#101110">
        <rect x="48" y="42" width="33" height="33" rx="4" />
        <text x="56" y="67" fontSize="23" fontWeight="700" fill="currentColor">A</text>
        <text x="92" y="68" fontSize="32" letterSpacing="-1.8" fontWeight="700">PodChamber</text>
        <g className="print-code" fontSize="11" fontWeight="600" textAnchor="end">
          <text x="410" y="53">REMOTE</text><text x="410" y="67">STEREO</text>
        </g>
        <path d="M32 85H428V89H32ZM32 95H428V176H32ZM32 182H428V186H32Z" />
        <path d="M55 199v9m6-13v17m6-14v11m6-13v15m6-12v9" stroke="#111" strokeWidth="3" />
        <text x="90" y="208" fontSize="11" className="print-code" letterSpacing="1">HOST + GUEST</text>
        {sequence(14, i => <path key={i} d={`M${286 + i * 9} 211l10-16h5l-10 16Z`} />)}
      </g>
      <rect x="91" y="88" width="278" height="90" rx="45" fill="#08080a" stroke="#505154" strokeWidth="2" />
      <rect x="181" y="109" width="98" height="46" rx="6" fill="#777675" stroke="#404045" strokeWidth="3" />
      <path d="M184 111h22q7 21 0 42h-22ZM276 111h-19q-7 21 0 42h19Z" fill="#2e201b" />
      <path d="M231 113v38M220 121v22M242 121v22" stroke="#141414" strokeWidth="1.5" />
      <rect x="182" y="110" width="96" height="44" rx="5" fill={url("glass")} />
      <Reel x={136} id={id} /><Reel x={324} id={id} />
      <path d="M93 283l16-50q1-4 7-4h228q6 0 7 4l16 50Z" fill={url("shell")} stroke="#616266" strokeWidth="1.5" />
      <path d="M103 278l14-42h226l14 42Z" fill={url("ribs")} />
      {[138, 178, 282, 322].map((x, i) => <circle key={x} cx={x} cy={i === 0 || i === 3 ? 264 : 253} r={i === 0 || i === 3 ? 10 : 7} fill="#060607" stroke="#585a5f" strokeWidth="2" />)}
      {[[16,16],[444,16],[16,267],[444,267],[230,244]].map(([x,y]) => <Screw x={x} y={y} id={id} key={x + "/" + y} />)}
    </g>
  );
}

export const lessons = ["Your first types", "Functions", "Unions", "Generics"];
export const products = [{ name: "Canvas tote", price: 24 }, { name: "Notebook", price: 12 }];
export const courseProgress = (completed: number) => Math.round(100 * completed / lessons.length);
export const cartTotal = (quantities: number[]) =>
  products.reduce((sum, item, i) => sum + item.price * quantities[i], 0);

function CourseDeck({ id, completed }: { id: string; completed: number }) {
  return (
    <g transform="translate(110 52) rotate(7 210 149) skewX(-4)">
      <rect x="3" y="15" width="434" height="292" rx="29" fill="currentColor" />
      <rect x="3" y="15" width="434" height="292" rx="29" fill="#171329" opacity=".65" />
      <rect y="9" width="434" height="292" rx="29" fill="#24202f" />
      <rect width="434" height="292" rx="29" fill="currentColor" stroke="#f5eaff" strokeWidth="2" />
      <rect width="434" height="292" rx="29" fill={`url(#${id}foil)`} />
      <rect x="20" y="18" width="394" height="209" rx="18" fill={`url(#${id}shell)`} stroke="#292432" strokeWidth="3" />
      <rect x="32" y="30" width="370" height="184" rx="10" fill="#12111a" stroke="#07070f" strokeWidth="4" />
      <g fill="currentColor" className="print-code">
        <text x="52" y="65" fontSize="17" fontWeight="600">TypeScript</text>
        <path d="M52 79h328" stroke="currentColor" opacity=".4" />
        {lessons.map((name, i) => (
          <g key={name} transform={`translate(52 ${104 + i * 28})`} opacity={i < completed ? 1 : .6}>
            <circle cy="-5" cx="7" r="8" fill={i < completed ? "currentColor" : "none"} stroke="currentColor" />
            {i < completed && <path d="M3-5l3 3 5-6" fill="none" stroke="#13121a" strokeWidth="2" />}
            <text x="26" fontSize="15">{name}</text>
          </g>
        ))}
        <circle cx="322" cy="142" r="44" fill="none" stroke="currentColor" opacity=".16" strokeWidth="8" />
        <circle cx="322" cy="142" r="44" fill="none" stroke="currentColor" strokeWidth="8" pathLength={lessons.length}
          transform="rotate(-90 322 142)" strokeDasharray={completed + " " + lessons.length} className="course-progress" />
        <text x="322" y="149" fontSize="20" fontWeight="600" textAnchor="middle">{courseProgress(completed)}%</text>
      </g>
      <rect x="32" y="30" width="370" height="184" rx="10" fill={`url(#${id}glass)`} />
      <rect x="32" y="30" width="370" height="184" rx="10" fill={`url(#${id}ribs)`} opacity=".28" />
      <text x="26" y="267" fontSize="25" fontWeight="700" letterSpacing="-1.3" fill="#231b38">StudyNotion</text>
      {sequence(9, i => <path key={i} d={`M${214 + i * 8} 246l-8 22`} stroke="#4a415c" strokeWidth="3" strokeLinecap="round" />)}
      {[340, 387].map(x => <g key={x}>
        <circle cx={x} cy="259" r="18" fill="#251e32" />
        <circle cx={x} cy="255" r="16" fill={`url(#${id}shell)`} stroke="#6d6479" />
        <path transform={`translate(${x} 255) rotate(${x === 340 ? 180 : 0})`} d="M-3-5l8 5-8 5Z" fill="currentColor" />
      </g>)}
    </g>
  );
}

function Checkout({ id, quantities }: { id: string; quantities: number[] }) {
  const total = cartTotal(quantities);
  const tooth = "l5 -5 5 5".repeat(24);
  return (
    <g transform="translate(60 8)">
      <g transform="rotate(-12 160 220)">
        <path d="M84 139C100 4 222 4 236 142" stroke="currentColor" strokeWidth="16" fill="none" />
        <path d="M37 115H265L288 341H12Z" fill="currentColor" stroke="#fde3cf" />
        <path d="M37 115H265L288 341H12Z" fill={`url(#${id}foil)`} />
        <path d="M37 115L12 341H78L70 115Z" fill="#231909" opacity=".33" />
        <path d="M51 119L32 318 76 340 12 341Z" fill="#100e0c" opacity=".33" />
        <circle cx="109" cy="139" r="9" fill="#332519" /><circle cx="231" cy="139" r="9" fill="#332519" />
        <path d="M109 140C110 16 231 16 231 140" stroke="#201b18" strokeWidth="10" fill="none" />
        <text x="95" y="248" fill="#1c130f" fontWeight="700" fontSize="46" letterSpacing="-3">Ecomzy</text>
        <g fill="#221a16"><Barcode x={106} y={291} /></g>
      </g>
      <g transform="translate(274 26) rotate(10 119 157)">
        <path d={`M0 5${tooth}V324${"l-5 5 -5 -5".repeat(24)}Z`} fill="#f6f3e8" />
        <rect y="5" width="240" height="319" fill={`url(#${id}foil)`} />
        <g className="print-code" fill="#272720">
          <text x="120" y="49" fontSize="24" textAnchor="middle" fontWeight="700">ECOMZY</text>
          <text x="120" y="72" fontSize="13" textAnchor="middle" letterSpacing="3">CART RECEIPT</text>
          <path d="M16 90h208M16 193h208M16 247h208" stroke="#333" strokeDasharray="4 4" />
          {products.map((item, i) => (
            <g key={item.name} fontSize="16" transform={`translate(16 ${124 + i * 39})`}>
              <text>{quantities[i]} × {item.name}</text>
              <text x="208" textAnchor="end">${quantities[i] * item.price}</text>
            </g>
          ))}
          <g fontSize="23" fontWeight="700"><text x="16" y="228">TOTAL</text><text x="224" y="228" textAnchor="end">${total}</text></g>
          <Barcode x={55} y={269} />
          <text x="120" y="309" fontSize="11" textAnchor="middle">SAMPLE ORDER</text>
        </g>
      </g>
    </g>
  );
}

type ArtProps = {
  project: ProjectId;
  completed?: number;
  quantities?: number[];
};

export function ProjectArt({ project, completed = 2, quantities = [1, 1] }: ArtProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 640 400" className="project-art" aria-hidden="true" focusable="false">
      <Finish id={id} />
      {project === "podchamber" && <Cassette id={id} />}
      {project === "studynotion" && <CourseDeck id={id} completed={completed} />}
      {project === "ecomzy" && <Checkout id={id} quantities={quantities} />}
    </svg>
  );
}

