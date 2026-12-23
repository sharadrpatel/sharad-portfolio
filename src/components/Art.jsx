// One small drawing per project, in two inks: the cobalt of the opening
// screen and the brick red of the building in the portrait. Classes carry the
// ink (site.css): a = cobalt line, w = cobalt wash, b = brick, bl = brick line.
// Groups named m-* move while their card is pointed at (motion.css).

const pts = (a) => a.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");
const range = (n) => [...Array(n).keys()];

// A long bone lying along x from 0 to `len`: shaft half-width r, knuckle size k
const bone = (len, r, k) =>
  `M${k} ${-r}Q${len / 2} ${-r * 0.55} ${len - k} ${-r}C${len - k} ${-k * 1.8} ${len + k * 0.9} ${-k * 1.5} ${len} 0` +
  `C${len + k * 0.9} ${k * 1.5} ${len - k} ${k * 1.8} ${len - k} ${r}Q${len / 2} ${r * 0.55} ${k} ${r}` +
  `C${k} ${k * 1.8} ${-k * 0.9} ${k * 1.5} 0 0C${-k * 0.9} ${-k * 1.5} ${k} ${-k * 1.8} ${k} ${-r}Z`;

const bell = (s, h, cx = 120, base = 146) =>
  "M" + pts(range(61).map((i) => [20 + (i * 200) / 60, base - h * Math.exp(-(((20 + (i * 200) / 60 - cx) / s) ** 2) / 2)]));

const Antibody = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path className="bl" d="M0 13V0L-9 -10M0 0L9 -10M-13 -6L-5 -14M13 -6L5 -14" />
  </g>
);

const ART = {
  // The thumb's three bones, its sore base joint, and the muscle that pulls it
  "thumb-musculoskeletal-modeling": (
    <g transform="translate(44 144) rotate(-38)">
      <circle className="b" cx="4" cy="0" r="19" />
      <path className="a w" d={bone(76, 9, 12)} />
      <g className="m-flex" style={{ transformOrigin: "82px 0" }}>
        <g transform="translate(84 0) rotate(14)">
          <path className="a w" d={bone(54, 7.5, 9.5)} />
          <g transform="translate(61 0) rotate(16)">
            <path className="a w" d={bone(34, 6, 8)} />
          </g>
        </g>
        <path className="bl" d="M8 30C46 48 92 46 128 24" />
        <path className="bl" d="M10 37C48 57 96 53 130 29" />
      </g>
    </g>
  ),
  // A leaf with disease spots
  "holt-lab": (
    <g className="m-sway" style={{ transformOrigin: "52px 150px" }}>
      <path className="a w" d="M62 138C50 78 104 28 188 28C196 104 142 158 62 138Z" />
      <path className="a" d="M40 160C76 124 126 82 188 28M84 118C82 98 84 82 90 68M106 99C104 78 110 58 122 44M130 78C130 62 138 46 152 34M84 118C102 122 120 122 134 118M106 99C126 104 146 102 162 94M130 78C148 82 164 78 178 70" />
      <circle className="b" cx="118" cy="68" r="9" />
      <circle className="b" cx="142" cy="112" r="12" />
      <circle className="b" cx="98" cy="126" r="6" />
      <circle className="b" cx="164" cy="60" r="6.5" />
    </g>
  ),
  // Lungs, one lobe injured
  "lung-transplant-pgd": (
    <g className="m-breathe">
      <path className="a w" d="M106 62C94 40 74 42 62 66C48 94 42 124 46 144C49 158 64 156 78 148C92 141 106 142 108 126Z" />
      <path className="a w" d="M134 62C146 40 166 42 178 66C192 94 198 124 194 144C191 158 176 156 162 148C148 141 134 142 132 126Z" />
      <path className="b" d="M137 104C158 96 178 98 191 106C197 126 198 138 194 145C190 158 176 156 162 148C148 141 134 142 133 126Z" />
      <path className="a" d="M120 20V62M113 26H127M113 35H127M113 44H127M120 62C116 74 98 74 88 88M120 62C124 74 142 74 152 88M88 88C84 100 72 106 66 116M88 88C92 102 90 114 84 126M152 88C156 100 168 106 174 116M152 88C148 102 150 114 156 126" />
    </g>
  ),
  // The low end of the spine, and a needle finding its way in
  "caudal-block-simulator": (
    <g>
      {[[62, 28, 12], [68, 56, 8], [73, 84, 0], [72, 111, -12], [64, 136, -28]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <rect className="a w" x="-19" y="-10" width="38" height="20" rx="6" />
          <path className="a" d="M19 -4C28 -6 34 -2 42 4" />
        </g>
      ))}
      <path className="bl" d="M94 22C102 60 106 92 98 122" />
      <g className="m-needle">
        <path className="a" d="M102 118L160 90" />
        <g transform="translate(160 90) rotate(-26)">
          <rect className="b" x="0" y="-8" width="16" height="16" rx="3" />
          <rect className="a w" x="16" y="-11" width="40" height="22" rx="4" />
          <path className="a" d="M56 0H70M70 -9V9M26 -11V-4M36 -11V-4M46 -11V-4" />
        </g>
      </g>
    </g>
  ),
  // A neuron with a clump of protein inside, and antibodies arriving
  "parkinsons-immunotherapy": (
    <g>
      <path className="a w" d="M84 62C96 50 116 52 124 66C132 78 146 82 150 88C140 98 126 102 116 114C104 122 86 118 80 106C70 98 58 98 50 94C60 84 74 76 84 62Z" />
      <path className="a" d="M150 88C172 94 184 122 214 122M214 122L226 112M214 122L228 126M214 122L222 136M84 62C80 48 66 42 60 26M72 40L52 40M50 94C38 92 28 98 16 92M30 95L22 108M80 106C72 120 74 134 62 148M71 130L84 144M124 66C130 52 128 38 138 24M131 40L148 38" />
      <circle className="b" cx="102" cy="86" r="14" />
      <g className="m-drift">
        <Antibody x={168} y={52} r={56} />
        <Antibody x={132} y={146} r={-24} />
        <Antibody x={196} y={78} r={82} />
      </g>
    </g>
  ),
  // A stent holding an artery open, with tissue growing over it
  "in-stent-restenosis": (
    <g>
      <path className="b" d="M16 52C60 52 78 74 120 74C162 74 180 52 224 52V44H16Z" />
      <path className="b" d="M16 128C60 128 78 106 120 106C162 106 180 128 224 128V136H16Z" />
      <path className="a" d="M16 40H224M16 140H224" />
      <g className="m-expand">
        {range(6).map((i) => (
          <path key={i} className="a" d={`M${42 + i * 26} 44${range(4).map((j) => `L${42 + i * 26 + (j % 2 ? 0 : 26)} ${44 + (j + 1) * 23}`).join("")}`} />
        ))}
        {range(6).map((i) => (
          <path key={i} className="a" d={`M${68 + i * 26} 44${range(4).map((j) => `L${42 + i * 26 + (j % 2 ? 26 : 0)} ${44 + (j + 1) * 23}`).join("")}`} />
        ))}
      </g>
    </g>
  ),
  // The biceps and the forearm bone its tendon is fixed back to
  "distal-biceps-repair": (
    <g>
      <g transform="translate(58 26) rotate(68)">
        <path className="a w" d={bone(104, 9, 13)} />
      </g>
      <path className="b" d="M66 34C96 40 128 66 126 96C124 108 126 110 134 116L128 121C116 116 110 112 104 104C84 92 66 64 66 34Z" />
      <g className="m-flex" style={{ transformOrigin: "100px 134px" }}>
        <g transform="translate(102 138) rotate(-14)">
          <path className="a w" d={bone(110, 7.5, 11)} />
          <path className="a" d="M32 -15V15M25 15H39" />
        </g>
      </g>
    </g>
  ),
  // Each generation of model remembers a narrower world
  "ai-model-collapse": (
    <g>
      <path className="a w" d={`${bell(46, 46)}L220 146L20 146Z`} />
      <path className="a" d={bell(31, 68)} />
      <path className="a" d={bell(20, 94)} />
      <g className="m-narrow" style={{ transformOrigin: "120px 146px" }}>
        <path className="b" d={`${bell(10, 122)}L220 146L20 146Z`} />
      </g>
      <path className="a" d="M16 146H224" />
    </g>
  ),
  // Two wells and a ball that can't settle in either
  "duffing-oscillator": (
    <g>
      <path className="a w" d="M36 30C44 110 62 140 84 140C106 140 106 92 120 92C134 92 134 140 156 140C178 140 196 110 204 30L204 158H36Z" style={{ strokeWidth: 0 }} />
      <path className="a" d="M36 30C44 110 62 140 84 140C106 140 106 92 120 92C134 92 134 140 156 140C178 140 196 110 204 30" />
      <circle className="b m-hop" cx="84" cy="127" r="12" />
    </g>
  ),
  // Two foragers among the trees, talking
  "canopy-foraging": (
    <g>
      {[[44, 54, 22], [92, 40, 14], [196, 46, 24], [148, 66, 13], [60, 126, 18], [112, 144, 13], [192, 128, 20]].map(([x, y, r]) => (
        <circle key={x} className="a w" cx={x} cy={y} r={r} />
      ))}
      <path className="bl m-talk" d="M88 90C108 76 134 82 152 102" strokeDasharray="1 9" />
      <circle className="b" cx="84" cy="93" r="9" />
      <circle className="b" cx="156" cy="106" r="9" />
    </g>
  ),
  "smartphone-battery": (
    <g>
      <rect className="a w" x="80" y="16" width="80" height="148" rx="14" />
      <path className="a" d="M110 28H130" />
      <g className="m-drain" style={{ transformOrigin: "120px 150px" }}>
        <path className="b" d="M90 84C104 74 116 96 130 86C138 80 146 82 150 86V146C150 151 147 154 142 154H98C93 154 90 151 90 146Z" />
      </g>
      <path className="a" d="M124 62L110 88H128L114 114" />
    </g>
  ),
  seatrout: (
    <g className="m-swim">
      <path className="a w" d="M26 96C48 62 112 50 168 86L208 58C202 80 202 104 210 126L168 104C116 138 52 126 26 96Z" />
      <path className="a" d="M62 72C70 86 70 104 62 118M98 64C108 44 130 44 146 74M106 121C112 134 124 136 132 118M26 96H40" />
      <circle className="a" cx="46" cy="88" r="2.5" />
      {[[88, 78, 4], [104, 88, 5], [122, 80, 4], [138, 90, 5], [154, 88, 3.5], [92, 98, 3.5], [184, 82, 4], [192, 102, 4]].map(([x, y, r]) => (
        <circle key={x} className="b" cx={x} cy={y} r={r} />
      ))}
    </g>
  ),
  // A half court and where the shots come from
  "shot-dna": (
    <g>
      <rect className="a w" x="30" y="18" width="180" height="144" rx="4" />
      <path className="a" d="M96 162V104H144V162M96 104A24 24 0 0 1 144 104M46 162V136C52 66 188 66 194 136V162M110 148H130" />
      <g className="m-pop">
        {[[120, 140, 10], [62, 96, 7], [84, 72, 9], [120, 58, 6], [156, 72, 10], [180, 100, 6], [104, 122, 5], [140, 118, 4], [52, 140, 6], [188, 146, 7]].map(([x, y, r]) => (
          <circle key={x + "," + y} className="b" cx={x} cy={y} r={r} />
        ))}
      </g>
    </g>
  ),
  "pediatric-crutch": (
    <g transform="rotate(14 120 90)">
      <g className="m-extend">
        <path className="a w" d="M96 18H144C150 18 150 30 144 30H96C90 30 90 18 96 18Z" />
        <path className="a" d="M102 30L112 104M138 30L128 104" />
        <rect className="b" x="103" y="62" width="34" height="11" rx="5.5" />
      </g>
      <path className="a w" d="M112 92H128V152H112Z" />
      <path className="a" d="M120 104V105M120 118V119M120 132V133" />
      <rect className="b" x="108" y="152" width="24" height="12" rx="4" />
    </g>
  ),
  // A printed hand, its fingers curling on a signal from the arm
  "prosthetic-hand": (
    <g>
      <g className="m-curl" style={{ transformOrigin: "120px 86px" }}>
        {[[84, 30, 52], [103, 18, 64], [122, 22, 60], [141, 34, 48]].map(([x, y, h]) => (
          <g key={x}>
            <rect className="a w" x={x} y={y} width="15" height={h} rx="7.5" />
            <path className="a" d={`M${x} ${y + h * 0.55}H${x + 15}`} />
          </g>
        ))}
      </g>
      <path className="a w" d="M84 84H156V104C168 96 176 86 184 80C192 74 200 84 194 92C182 108 170 122 152 130H92C86 126 84 120 84 112Z" />
      <path className="a w" d="M98 130H142V166H98Z" />
      <path className="bl" d="M34 148H66L74 130L84 164L92 148H146" />
      <circle className="b" cx="120" cy="106" r="9" />
    </g>
  ),
  // Collagen fibres and a cell stretching along them
  "collagen-fibroblasts": (
    <g>
      {range(6).map((i) => (
        <path key={i} className="a" d={`M14 ${34 + i * 23}C54 ${14 + i * 23} 84 ${54 + i * 23} 122 ${34 + i * 23}S190 ${14 + i * 23} 226 ${34 + i * 23}`} />
      ))}
      <g className="m-stretch">
        <path className="b" d="M46 104C82 96 92 74 120 76C146 78 156 92 196 82C164 104 152 116 124 114C98 112 84 110 46 104Z" />
        <ellipse className="a w" cx="120" cy="95" rx="13" ry="9" />
      </g>
    </g>
  ),
  "neural-network": (
    <g>
      {[45, 90, 135].flatMap((y) => [28, 69, 111, 152].map((z) => <path key={`${y}${z}`} className="a" style={{ opacity: 0.45 }} d={`M56 ${y}L120 ${z}`} />))}
      {[28, 69, 111, 152].flatMap((z) => [66, 114].map((y) => <path key={`${z}-${y}`} className="a" style={{ opacity: 0.45 }} d={`M120 ${z}L184 ${y}`} />))}
      {[[56, 45], [56, 90], [56, 135], [120, 28], [120, 111], [120, 152], [184, 114]].map(([x, y]) => <circle key={`${x}${y}`} className="a w" cx={x} cy={y} r="12" />)}
      <circle className="b" cx="120" cy="69" r="13" />
      <circle className="b" cx="184" cy="66" r="13" />
    </g>
  ),
  "review-bias": (
    <g>
      <path className="a" d="M36 24V150H212" />
      {[[62, 118, 30], [96, 104, 34], [130, 82, 28], [164, 96, 32], [196, 74, 26]].map(([x, y, h], i) => (
        <g key={x}>
          <path className="a" d={`M${x} ${y - h}V${y + h * 0.8}`} />
          <rect className={i === 2 ? "b" : "a w"} x={x - 10} y={y - h / 2} width="20" height={h} rx="3" />
        </g>
      ))}
    </g>
  ),
  connections: (
    <g>
      {range(4).flatMap((r) => range(4).map((c) => (
        <rect key={`${r}${c}`} className={r === 1 ? "b" : "a w"} x={42 + c * 40} y={18 + r * 37} width="34" height="31" rx="5" />
      )))}
    </g>
  ),
};

export const hasArt = (name) => name in ART;

export default function Art({ name }) {
  if (!hasArt(name)) return null;
  return (
    <svg className="art" viewBox="0 0 240 180" aria-hidden="true">
      {ART[name]}
    </svg>
  );
}
