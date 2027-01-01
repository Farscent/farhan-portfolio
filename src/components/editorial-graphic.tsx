import type { achievements } from "@/data/achievements";

type AwardKind = (typeof achievements)[number]["icon"];
type MarkKind = "technology" | "strategy" | "leadership" | AwardKind;

/** Original editorial symbols: shared two-unit strokes, open geometry, selective ink. */
export function EditorialMark({ kind }: { kind: MarkKind }) {
  if (kind !== "technology" && kind !== "strategy" && kind !== "leadership") {
    return <AwardArtwork kind={kind} />;
  }
  return (
    <svg className={`editorial-mark editorial-mark-${kind}`} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true" focusable="false">
      {kind === "technology" && <>
        <path d="M14 28H39L61 50H86M14 72H39L61 50M50 14V35M50 65V86" />
        <path className="graphic-blue" d="M39 39H61V61H39Z" />
        <path className="graphic-orange" d="M8 22H20V34H8ZM80 44H92V56H80Z" fill="var(--bg)" />
        <circle cx="14" cy="72" r="6" fill="var(--bg)"/><circle cx="50" cy="14" r="4"/><circle cx="50" cy="86" r="4"/>
      </>}
      {kind === "strategy" && <>
        <path d="M14 77H42V50H67V23H88M42 50V23H55" />
        <path className="graphic-blue" d="M33 50L42 41L51 50L42 59Z" fill="var(--bg)"/>
        <path className="graphic-orange" d="M75 10H89V24H75Z" fill="var(--bg)"/>
        <circle cx="14" cy="77" r="6" fill="var(--bg)"/><path d="M20 89H88M56 77H67M67 61H78" opacity=".3"/>
      </>}
      {kind === "leadership" && <>
        <path d="M50 34V49M20 66V49H80V66M50 49V66" />
        <circle className="graphic-orange" cx="50" cy="22" r="8"/>
        <path className="graphic-blue" d="M36 37C36 25 64 25 64 37M8 86V82C8 70 32 70 32 82V86M38 86V82C38 70 62 70 62 82V86M68 86V82C68 70 92 70 92 82V86" />
        <circle cx="20" cy="66" r="6" fill="var(--bg)"/><circle cx="50" cy="66" r="6" fill="var(--bg)"/><circle cx="80" cy="66" r="6" fill="var(--bg)"/>
      </>}
    </svg>
  );
}

const blue = "var(--blue)";
const paper = "var(--bg)";
const accent = "var(--vermilion)";

const awardPlates = {
  analytics: <>
    <path d="M28 27H12Q12 53 35 53M72 27H88Q88 53 65 53M50 63V77M32 83H68" />
    <path fill={blue} d="M24 18H76L73 42Q70 61 50 68Q30 61 27 42Z" />
    <path d="M32 24H68M39 48V41M50 48V36" stroke={paper} strokeWidth="5"/>
    <path d="M61 48V31" stroke={accent} strokeWidth="6"/>
    <path fill={paper} d="M35 77H65L69 85H31Z"/>
  </>,
  capstone: <>
    <path fill={paper} d="M13 67L48 49L87 67V74L52 91L13 74Z"/>
    <path fill={blue} d="M19 37L49 21L81 37V66L66 74V46L49 38L34 46V74L19 66Z"/>
    <path fill={paper} d="M19 37L49 21L81 37L66 46L49 38L34 46Z"/>
    <path d="M34 46L19 37M66 46L81 37M13 67L52 84L87 67M52 84V91"/>
    <path fill={accent} d="M39 19L50 13L62 19V31L50 37L39 31Z"/>
    <path d="M39 19L50 25L62 19M50 25V37"/>
  </>,
  business: <>
    <path fill={blue} d="M12 75L39 48L28 37L56 37V65L45 54L18 81Z"/>
    <path d="M16 45V26H28M56 75H76V61" strokeDasharray="4 5"/>
    <path fill={paper} d="M38 24L51 11L64 24L51 37ZM64 48L77 35L90 48L77 61Z"/>
    <circle cx="76" cy="23" r="9" fill={accent}/>
    <circle cx="45" cy="76" r="7" fill={paper}/>
  </>,
  royale: <>
    <path fill={blue} d="M34 49L18 85L35 79L44 90L53 59L66 90L73 78L86 83L68 47Z"/>
    <circle cx="50" cy="40" r="29" fill={paper}/>
    <circle cx="50" cy="40" r="23" stroke={blue}/>
    <path fill={accent} d="M34 33L44 39L50 27L56 39L66 33L61 48H39Z"/>
    <path d="M40 53H60"/>
  </>,
  security: <>
    <path fill={blue} d="M16 25L50 12L84 25V44Q84 68 50 89Q16 68 16 44Z"/>
    <path stroke={paper} d="M23 31L50 21L77 31V45Q77 64 50 80"/>
    <circle cx="50" cy="49" r="18" fill={paper}/>
    <path fill={accent} d="M46 49A6 6 0 1 1 54 49L56 59H44Z"/>
  </>,
  network: <>
    <path d="M17 26L49 16L82 50L49 84L17 74L49 50L17 26ZM17 26L49 84M17 74L49 16M49 50H82" stroke={blue}/>
    {[[17,26],[17,74],[49,16],[49,84]].map(([x,y]) =>
      <circle key={y} cx={x} cy={y} r="7" fill={paper}/>)}
    <path fill={blue} d="M37 50L49 38L61 50L49 62Z"/>
    <circle cx="82" cy="50" r="9" fill={accent}/>
  </>,
};

function AwardArtwork({ kind }: { kind: AwardKind }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
      <ellipse cx="51" cy="90" rx="33" ry="4" fill="currentColor" opacity=".09" stroke="none"/>
      {awardPlates[kind]}
    </svg>
  );
}

// Project a sampled surface onto the same oblique axes as the open manuscript.
function surfacePoint(u: number, v: number) {
  const height = 88 * Math.exp(-((u - 7) ** 2 + (v - 6) ** 2) / 12);
  return [235 + u * 17 + v * 9, 96 - u * 3 + v * 6 - height].map(Math.round);
}

export function ResearchArtwork() {
  const ticks = Array.from({ length: 13 }, (_, i) => i);
  return (
    <svg className="research-artwork" viewBox="0 0 600 224" aria-hidden="true" fill="none" strokeLinejoin="round">
      <path fill="#c6d4e3" d="M0 0H600V224H0Z"/>
      <path fill="#23324b" opacity=".16" d="M49 133L394 66L567 151L224 217Z"/>
      <g stroke="#263342" strokeWidth="1.8">
        <path fill="#2459a6" d="M44 115L396 49L553 139V151L203 214L44 128Z"/>
        <path fill="#efeee9" d="M56 109L390 48L539 132V145L205 205L56 121Z"/>
        <path d="M58 115L205 199L539 138" stroke="#969eaa"/>
        <path fill="#faf8f0" d="M56 109L202 193Q271 167 343 172Q401 151 539 132L391 46Q284 55 222 85Q157 79 56 109Z"/>
        <path fill="#e9e7dc" d="M222 85Q244 93 343 172L321 161L197 84Z" stroke="none"/>
        <path d="M222 85L343 172V180M91 112L171 96M102 118L153 108" />
        <path stroke="#8b9399" d="M119 128L233 105M128 134L242 111M138 140L216 124M166 156L275 134M176 162L284 140M186 168L252 154"/>
        <path stroke="#f26332" strokeWidth="5" d="M154 146L219 133"/>
      </g>
      <g stroke="#2459a6" strokeWidth="1.3">
        {ticks.slice(1).map(v => (
          <polygon key={v} fill={v < 7 ? "#adc7e2" : "#e4edf6"}
            points={[...ticks.map(u => surfacePoint(u,v-1)), ...ticks.map(u => surfacePoint(12-u,v))].join(" ")}/>
        ))}
        {ticks.map(u => <polyline key={u} points={ticks.map(v => surfacePoint(u,v)).join(" ")}/>)}
      </g>
      <path d="M127 71Q240 -18 408 33T538 104" stroke="#24354c" strokeWidth="1.5" strokeDasharray="5 5"/>
      <g stroke="#2459a6" strokeWidth="1.8" fill="#f8f7f4">
        <path d="M83 60L148 34L207 63L148 77L83 60ZM148 34V77M207 63L275 82" fill="none"/>
        {[[83,60],[148,34],[148,77],[207,63],[408,33],[538,104]].map(([x,y],i) =>
          <circle key={i} cx={x} cy={y} r={i===4?8:6} fill={i===2||i===4?accent:"#f8f7f4"}/>)}
      </g>
    </svg>
  );
}
