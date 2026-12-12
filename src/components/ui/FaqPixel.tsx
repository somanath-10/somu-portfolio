// One SVG path per ink keeps the six little pixel drawings inexpensive to render.
const ink = {
  w: "#f5f6dd", s: "#aaab9f", d: "#676d68", k: "#10151a",
  l: "var(--accent)", g: "#85b743", b: "#85ccff", n: "#5885c8",
  o: "#ff9a5e", p: "#c7aeff", v: "#9779cf",
};

const art = {
  roles: [
    "....wwwwwwwwwwwwww..",
    "...wssssssssssssssw.",
    "...wsddddddddddddss.",
    "...wsdkkkkkkkkkkdss.",
    "...wsdkklkkkklkkdss.",
    "...wsdkklkkkklkkdss.",
    "...wsdkkkkkkkkkkdss.",
    "...wsdkklkkkklkkdss.",
    "...wsdkkkllllkkkdss.",
    "...wsddddddddddddss.",
    "...wwwwwwwwwwwwwwws.",
    "...wsssssssssddslss.",
    "....dddddddddddddd..",
    "........ssssss......",
    ".....wwwwwwwwwwww...",
    ".....dddddddddddd...",
  ],
  location: [
    ".......bbbbbb.......",
    ".....bbwwllggbb.....",
    "....bwbllllgggbb....",
    "...bwbbgllgbbbbnn...",
    "...bwbbllbbbbbbgn...",
    "..bwlbbbbbbblggggn..",
    "..blllbblbbllllggn..",
    "..bllggbbbllllgggn..",
    "..blggggbbbbglggbn..",
    "..bbglgggbbbblgbnn..",
    "...bbgggbbbbbgbnn...",
    "...bbgggbbbbbbnnn...",
    "....bbggbbbbnnnn....",
    ".....bbgnnnnnnn.....",
    ".......nnnnnn.......",
  ],
  projects: [
    "..ooooooo...........",
    ".owwwwwwwo..........",
    ".owwwwwwwwoooooooo..",
    ".owwwwwwwwwwwwwwwwo.",
    ".owwwwwwwwwwwwwwwwo.",
    ".oooooooooooooooooo.",
    ".ollllllllllllllllg.",
    ".olllllllkllllllllg.",
    ".olllllllkkkllllllg.",
    ".olllllllkkkkkllllg.",
    ".olllllllkkkllllllg.",
    ".olllllllkllllllllg.",
    ".ollllllllllllllllg.",
    "..gggggggggggggggg..",
  ],
  code: [
    ".pppppppppppppppppp.",
    ".pvkvkvkvvvvvvvvvvp.",
    ".pppppppppppppppppp.",
    ".pkkkkkkkkkkkkkkkkv.",
    ".pkkkkkkkkkllkkkkkv.",
    ".pkkkkkkkkkllkkkkkv.",
    ".pkkkwwkkkllkwwkkkv.",
    ".pkkwwkkkkllkkwwkkv.",
    ".pkwwkkkkllkkkkwwkv.",
    ".pkkwwkkkllkkkwwkkv.",
    ".pkkkwwkllkkkwwkkkv.",
    ".pkkkkkkllkkkkkkkkv.",
    ".pkkkkkkkkkkkkkkkkv.",
    ".vvvvvvvvvvvvvvvvvv.",
  ],
  ai: [
    ".........oo.........",
    ".........oo.........",
    ".........ss.........",
    "....pppppppppppp....",
    "...pwwwwwwwwwwwwv...",
    "...pwddddddddddwv...",
    ".oopwdkkkkkkkkdwvoo.",
    ".oopwdkllkkllkdwvoo.",
    ".oopwdkllkkllkdwvoo.",
    ".oopwdkkkkkkkkdwvoo.",
    "...pwddddddddddwv...",
    "...pwwwwwwwwwwwwv...",
    "...pwwdwdwdwdwdwv...",
    "....vvvvvvvvvvvv....",
    ".......ss..ss.......",
    "......ppp..ppp......",
  ],
  contact: [
    ".........nn.........",
    "........nbbn........",
    ".......nbbbbn.......",
    "......nbbbbbbn......",
    "....wwwwwwwwwwww....",
    "....wwwoowwoowww....",
    "...nwwwoooooowwwn...",
    "..nnwwwwoooowwwwnn..",
    ".bnnwwwwwwwwwwwwnnb.",
    ".bbbnwwwwwwwwwwnbbb.",
    ".bbbbnnwwwwwwnnbbbb.",
    ".bbbbbbnnwwnnbbbbbb.",
    ".bbbbbbwwwwwwbbbbbb.",
    ".bbbbwwwwwwwwwwbbbb.",
    ".bbwwwwwwwwwwwwwwbb.",
    "..nnnnnnnnnnnnnnnn..",
  ],
};

export type Topic = keyof typeof art;

function pixels(rows: string[]) {
  const paths = new Map<string, string>();
  rows.forEach((row, y) => {
    for (const match of row.matchAll(/([a-z])\1*/g)) {
      const color = ink[match[1] as keyof typeof ink];
      const line = "M" + match.index + " " + y + "h" + match[0].length + "v1h-" + match[0].length + "Z";
      paths.set(color, (paths.get(color) ?? "") + line);
    }
  });
  return Array.from(paths, ([fill, d]) => <path key={fill} fill={fill} d={d} />);
}

const drawings = Object.fromEntries(Object.entries(art).map(([id, rows]) => [id, pixels(rows)]));

export default function FaqPixel({ topic }: { topic: Topic }) {
  return (
    <svg className="faq-pixel" viewBox="0 0 20 16" aria-hidden="true" shapeRendering="crispEdges">
      {drawings[topic]}
    </svg>
  );
}
