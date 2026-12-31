// Original motorsport editorial print. Track geometry is illustrative.
export function FormulaOneArtwork({ pattern }: { pattern: string }) {
  const graphite = "#263437";
  const teal = "#397e79";
  const silver = "#bfc9c8";
  const white = "#f8f7f4";
  return <>
    <rect width="1000" height="640" fill="#e4e7de" />
    <path d="M0 475L725 0H1000V242L400 640H0Z" fill="#d0d8d3" />
    <path d="M-90 609L813 0M160 710L1060 104" stroke={white} strokeWidth="5" />
    <path d="M-40 578L868-18" stroke={teal} strokeWidth="3" strokeDasharray="42 15" opacity=".7" />
    <path d="M50 65H264V203H50Z" fill={white} />
    <text x="66" y="147" fill={graphite} fontSize="77" fontWeight="800" letterSpacing="-6">2027</text>
    <text x="70" y="179" fill={teal} fontSize="19" fontWeight="600" letterSpacing="2">WDC / FORECAST</text>
    <path d="M50 64H264" stroke={teal} strokeWidth="5" />
    <g transform="translate(60 260)" stroke={graphite} strokeWidth="2" opacity=".65">
      <path d="M0 0H50V22H0M4 58H54V80H4M8 116H58V138H8M12 174H62V196H12" />
      <path d="M76 29H126V51H76M80 87H130V109H80M84 145H134V167H84" />
    </g>
    <path d="M810 482H950V587H810Z" fill={`url(#${pattern})`} opacity=".5" />
    <path d="M728 562H952M728 576H896" stroke={graphite} strokeWidth="2" />
    <g transform="translate(579 345) rotate(58) scale(1.04)">
      {/* Offset print shadow, floor and suspension */}
      <path d="M-144-247H144V-196H116V-117L84-40L117 65L143 200L127 266H-127L-143 200L-117 65L-84-40L-116-117V-196H-144Z" fill="#52615c" opacity=".3" transform="translate(12 16)" />
      <path d="M-38-156L-93-80L-116 35L-128 155L-85 204H85L128 155L116 35L93-80L38-156Z" fill={graphite} stroke="#151b1d" strokeWidth="3" />
      {[-1,1].map(side => <g key={side} transform={`scale(${side} 1)`}>
        <path d="M26-141L92-172L103-137L32-92M29-105L103-99L101-77L37-72M56 120L103 102L111 138L59 162" fill="#192124" stroke="#0d1415" strokeWidth="3" />
        <path d="M28-128L102-157M37-91L101-83M63 140L109 121" stroke="#7a8988" strokeWidth="3" />
        {/* Slick tires with sidewall and shoulder detail */}
        {[-158,137].map((y,i) => <g key={y} transform={`translate(${i ? 113 : 104} ${y})`}>
          <rect x={i ? -39 : -33} y={i ? -55 : -48} width={i ? 78 : 66} height={i ? 110 : 96} rx="12" fill="#171c1c" stroke="#0d1213" strokeWidth="3" />
          <path d={i ? "M-28-47V47M27-47V47" : "M-23-40V40M23-40V40"} stroke="#465052" strokeWidth="3" />
          <path d={i ? "M-16-49H18M-16 49H18" : "M-12-42H13M-12 42H13"} stroke="#6a7777" strokeWidth="2" />
          <rect x="-9" y="-18" width="18" height="36" rx="6" fill="#343e3f" />
        </g>)}
        <path d="M23-69L66-31Q97-12 99 24L109 117L83 168L42 143L29 74Z" fill={silver} stroke={graphite} strokeWidth="3" />
        <path d="M42-39L77-12L90 33L88 115L68 145L49 110L41 36Z" fill="#687c7a" />
        <path d="M54-17L78 4L84 25L57 20Z" fill="#202c2e" />
        <path d="M95 20L107 112L84 161L76 151L96 109L85 28Z" fill={teal} />
        <path d="M45 44Q78 73 77 122M52 53L60 99M59 58L68 103" stroke={white} strokeWidth="2" opacity=".8" />
        <path d="M-2-247L130-250L147-232L149-197L88-191L45-208L0-204Z" fill={silver} stroke={graphite} strokeWidth="3" />
        <path d="M0-235L132-238L141-219L75-215L0-224Z" fill={white} />
        <path d="M0-215L76-206L141-209L145-198L87-193L46-210L0-207Z" fill={teal} />
        <path d="M140-250L151-249L151-190L140-194Z" fill={graphite} />
      </g>)}
      {/* Nose, monocoque and cockpit */}
      <path d="M-24-239L24-239L30-183L42-106L55-29L48 48L35 120L21 211H-21L-35 120L-48 48L-55-29L-42-106L-30-183Z" fill={silver} stroke={graphite} strokeWidth="3" />
      <path d="M-17-231L-14-157L-29-95L-35-44L-26 60L-17 161L0 195L0-231Z" fill={white} />
      <path d="M4-230L18-228L23-173L33-104L43-35L34 75L16 173L5 198Z" fill="#8e9e9d" />
      <path d="M-21-114L0-139L21-114L23-78L0-65L-23-78Z" fill={teal} />
      <path d="M0-114V-75" stroke={white} strokeWidth="3" />
      <ellipse cy="-4" rx="39" ry="57" fill="#152023" stroke="#596b6d" strokeWidth="4" />
      <path d="M-24 30V-9Q-24-35 0-40Q24-35 24-9V30" stroke="#e7ece6" strokeWidth="9" strokeLinejoin="round" />
      <path d="M0-40V-62" stroke="#e7ece6" strokeWidth="8" />
      <ellipse cy="3" rx="17" ry="22" fill={teal} stroke="#151d1e" strokeWidth="2" />
      <path d="M-15 1Q0-12 15 1L13 8H-13Z" fill="#171c1c" />
      <path d="M-16 66Q0 44 16 66L11 88H-11Z" fill="#253133" />
      <path d="M-19 91L-10 177H10L19 91L0 105Z" fill="#657978" />
      <path d="M-7 110L0 177L7 110" stroke={teal} strokeWidth="4" />
      <path d="M-31 165L-22 204H22L31 165M-40 185H40" stroke={graphite} strokeWidth="5" />
      {/* Rear wing and endplates */}
      <path d="M-104 185H104V235H-104Z" fill={graphite} stroke="#151b1d" strokeWidth="3" />
      <path d="M-100 188H100V207H-100Z" fill={silver} />
      <path d="M-100 209H100V228H-100Z" fill={teal} />
      <path d="M-100 205H100M-100 230H100" stroke={white} strokeWidth="2" />
      <path d="M-110 180H-98V240H-110ZM98 180H110V240H98Z" fill="#151b1d" />
      <rect x="-9" y="240" width="18" height="7" rx="2" fill="#e96b45" />
    </g>
    <path d="M731 54L825 54L898 100" stroke={graphite} strokeWidth="2" fill="none" />
    <circle cx="898" cy="100" r="5" fill="#e96b45" />
  </>;
}
