const inputs = [
  { label: "bank statements", y: 64, x: 118, accent: true, path: "M118 60 C190 60 190 200 238 214" },
  { label: "KYC documents", y: 144, x: 112, accent: false, path: "M112 140 C185 140 190 210 238 220" },
  { label: "voice calls", y: 224, x: 96, accent: true, path: "M96 220 C170 220 200 226 238 226" },
  { label: "match video", y: 304, x: 104, accent: false, path: "M104 300 C185 300 190 240 238 232" },
  { label: "property files", y: 384, x: 118, accent: false, path: "M118 380 C190 380 190 252 238 238" },
];

const outputs = [
  { value: "~99%", label: "transaction tagging", y: 84, path: "M322 214 C380 200 380 92 420 88" },
  { value: "40%", label: "call conversion", y: 222, path: "M322 226 C380 226 380 226 420 226" },
  { value: "91→96%", label: "monthly recovery", y: 360, path: "M322 238 C380 252 380 362 420 364" },
];

const MONO = "var(--font-geist-mono), monospace";
const delay = (i: number) => ({ animationDelay: `${0.3 + i * 0.12}s` });

/**
 * Hero illustration: real inputs → models → measured production outcomes.
 * Lines draw in once via a CSS stroke animation (`.draw` in globals.css),
 * which is switched off under prefers-reduced-motion.
 */
export function HeroDiagram() {
  return (
    <figure className="m-0 rounded-[14px] border border-line bg-bg2 px-6 pb-5 pt-7">
      <svg
        viewBox="0 0 560 470"
        className="block h-auto w-full"
        role="img"
        aria-label="Diagram: bank statements, KYC documents, voice calls, match video and property files flow into models and LLMs, producing measured outcomes — about 99% transaction tagging accuracy, 40% call conversion and monthly recovery up from 91% to 96%."
      >
        <g fontFamily={MONO} fontSize="12" fill="#9299A5">
          {inputs.map((i) => (
            <text key={i.label} x="0" y={i.y}>
              {i.label}
            </text>
          ))}
        </g>

        <g fill="none" strokeWidth="1.2">
          {inputs.map((inp, i) => (
            <path
              key={inp.path}
              d={inp.path}
              pathLength={1}
              className="draw"
              style={delay(i)}
              stroke={inp.accent ? "#A5B4FC" : "rgba(255,255,255,.22)"}
            />
          ))}
          {outputs.map((o, i) => (
            <path key={o.path} d={o.path} pathLength={1} className="draw" style={delay(i + 5)} stroke="#A5B4FC" />
          ))}
        </g>

        <g fill="#0B0D10" stroke="rgba(255,255,255,.3)">
          {inputs.map((i) => (
            <circle key={i.label} cx={i.x} cy={i.y - 4} r="3" />
          ))}
        </g>

        <rect x="238" y="186" width="84" height="80" rx="8" fill="#151A21" stroke="#A5B4FC" />
        <g fill="#A5B4FC" opacity=".55">
          {[208, 222].flatMap((cy) =>
            [258, 272, 286, 300].map((cx) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.2" />),
          )}
        </g>
        <text x="280" y="250" textAnchor="middle" fontFamily={MONO} fontSize="11" fill="#F4F5F7">
          models · LLMs
        </text>

        <g fontFamily="var(--font-geist-sans), sans-serif">
          {outputs.map((o) => (
            <g key={o.label}>
              <text x="430" y={o.y} fontSize="30" fontWeight="600" fill="#F4F5F7">
                {o.value}
              </text>
              <text x="430" y={o.y + 22} fontSize="12" fill="#9299A5">
                {o.label}
              </text>
            </g>
          ))}
        </g>

        <line x1="0" y1="436" x2="560" y2="436" stroke="rgba(255,255,255,.08)" />
        <g fontFamily={MONO} fontSize="11" fill="#5B6270">
          <text x="0" y="460">INPUT</text>
          <text x="280" y="460" textAnchor="middle">
            INFERENCE
          </text>
          <text x="560" y="460" textAnchor="end">
            MEASURED IN PRODUCTION
          </text>
        </g>
      </svg>
    </figure>
  );
}
