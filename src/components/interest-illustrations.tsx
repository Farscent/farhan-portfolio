import "server-only";
import { useId } from "react";

const cream = "#eee8d8";
const ink = "#223041";
const cedar = "#a65540";
const amber = "#e7b977";

function Paper({ id }: { id: string }) {
  return <pattern id={id} width="7" height="7" patternUnits="userSpaceOnUse">
    <circle cx="2" cy="2" r=".65" fill={ink} opacity=".16" />
  </pattern>;
}

function Pine({ x, y, scale }: {x: number; y: number; scale: number}) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-5 12Q-14-66 10-103L-33-127L15-110L34-166L26-96L2-58L57-85L3-43L8 12Z" fill="#293938"/>
    <path fill="#25463f" d="M-117-83Q-125-109-86-118Q-85-143-46-139Q-40-169-13-167C11-211 86-190 80-159Q124-150 111-125L81-116Q52-99 26-111Q-7-81-38-90Q-70-64-117-83M18-81Q29-106 60-100Q91-121 116-99Q148-96 148-76Q114-64 91-71Q48-52 18-81"/>
    <path fill="#547365" d="M-113-95Q-103-113-79-113Q-70-145-36-131Q-28-168-7-159Q17-193 57-170L73-150Q35-162 24-143Q-4-148-11-124Q-46-125-50-105Q-80-113-113-95M37-85Q66-105 74-96Q103-116 129-91Q100-93 88-83Q72-92 37-85"/>
    <path d="M-71-104Q-49-111-38-104M-7-134Q0-146 16-143M48-164L63-157M75-81Q89-89 104-85" fill="none" stroke="#93a08a" strokeWidth="2" opacity=".6"/>
  </g>;
}

function TokyoTower() {
  return <g transform="translate(451 96) scale(.99)">
    <path d="M0 0V106" stroke={cream} strokeWidth="4"/>
    <path d="M0 0V95" stroke="#c46e50" strokeWidth="5" strokeDasharray="14 12"/>
    <path d="M-7 91H7V109H-7ZM-13 112H13V123H-13Z" fill={amber}/>
    <g stroke="#cc7755" fill="none" strokeWidth="5">
      <path d="M-6 123L-17 222Q-23 313-88 390M6 123L17 222Q23 313 88 390M-55 390Q0 268 55 390"/>
      <path d="M-7 125L10 151L-13 182L16 220M7 125L-10 151L13 182L-16 220M-20 244L27 281L-45 322L60 350M20 244L-27 281L45 322L-60 350" strokeWidth="3"/>
      <path d="M-12 156H12M-14 185H14M-29 280H29M-46 320H46"/>
    </g>
    <path fill={cream} d="M-31 219H31L27 241H-27Z"/>
    <path d="M-30 227H30M-12 162H12" stroke={cedar} strokeWidth="6"/>
    <path d="M-23 234H23" stroke={ink} strokeWidth="5" strokeDasharray="6 2"/>
  </g>;
}

export function ShrineIllustration() {
  const id = useId();
  return <svg style={{ height: "auto" }} viewBox="0 0 1200 800" role="img" aria-label="A moonlit torii gate and lanterns frame a wooden shrine overlooking Tokyo Tower.">
    <defs>
      <Paper id={id+"-paper"}/>
      <linearGradient id={id+"-sky"} x2="0" y2="1">
        <stop stopColor="#293b59"/><stop offset="1" stopColor="#8499a8"/>
      </linearGradient>
      <pattern id={id+"-windows"} width="47" height="60" patternUnits="userSpaceOnUse">
        <path d="M3 9H12M20 9H28M20 29H28M35 49H43" stroke="#a8b7b8" strokeWidth="6" opacity=".55"/>
        <path d="M35 9H43M3 49H12" stroke="#edce94" strokeWidth="6"/>
      </pattern>
      <pattern id={id+"-lattice"} width="19" height="25" patternUnits="userSpaceOnUse">
        <path d="M0 25V0H19" fill="none" stroke="#533e36" strokeWidth="5"/>
      </pattern>
    </defs>
    <path fill={`url(#${id}-sky)`} d="M0 0H1200V546H0Z"/>
    <circle cx="216" cy="137" r="64" fill={cream}/>
    <path d="M0 146C129 123 143 188 337 156M598 98C762 54 879 134 1200 63M693 150Q826 133 933 154" stroke="#a4b4c2" fill="none" opacity=".42" strokeWidth="17"/>
    <path d="M0 347H88V300H130V337H244V385H302V363H370V411H475V364H501V325H555V351H680V560H0Z" fill="#718699"/>
    <TokyoTower/>
    {[[0,325,112],[101,381,83],[194,353,56],[247,433,74],[320,402,50],[361,451,65],[426,432,48],[474,444,50],[514,385,76],[586,295,93],[687,330,74]].map(([x,y,w],i) =>
      <g key={x} transform={`translate(${x} ${y})`}>
        <path d={`M0 0H${w}V255H0Z`} fill={i%2 ? "#465b72" : "#526a80"}/>
        <path d={`M0 0L-17 8V254H0Z M8 0V-11H${w*.65}V0Z`} fill="#374e66"/>
        <rect x="5" y="6" width={w-10} height="216" fill={`url(#${id}-windows)`} opacity={i%3===0 ? .45 : .8}/>
        <path d={`M0 22H${w}M0 84H${w}`} stroke="#364d61" strokeWidth="4"/>
      </g>)}
    <path fill="#34574f" d="M0 518Q82 478 143 533Q208 493 251 530Q322 495 349 544Q397 521 422 556Q478 506 532 520Q554 493 621 505L1200 499V800H0Z"/>
    <path fill="#556961" d="M0 647L766 605L1200 627V800H0Z"/>
    <path fill="#8f9690" d="M120 800L734 613H956L696 800Z"/>
    <path d="M222 769L755 757M388 718L817 711M423 800L617 719M664 717L766 665" stroke="#596461" strokeWidth="3" fill="none"/>
    <Pine x={1110} y={584} scale={2.35}/>
    <Pine x={558} y={608} scale={.82}/>

    {/* Timber hall, its shaded return wall and panelled sliding doors. */}
    <path d="M632 405L1018 414L1153 384V605L1024 649L632 625Z" fill="#513f3a"/>
    <g transform="matrix(1 .052 0 1 654 440)">
      <path fill="#d1b88a" d="M0 0H356V153H0Z"/>
      {[0,91,182,273].map(x=><g key={x} transform={`translate(${x} 0)`}>
        <rect width="81" height="153" fill="#74443a"/>
        <rect x="6" y="20" width="69" height="90" fill={x===0||x===273 ? "#a7835d" : amber}/>
        <rect x="6" y="20" width="69" height="90" fill={`url(#${id}-lattice)`}/>
        <path d="M40 15V152M7 119H74" stroke="#382f31" strokeWidth="5"/>
      </g>)}
    </g>
    <path d="M627 420L1021 443L1153 403V462L1020 509L632 490Z" fill="#212c38" opacity=".52"/>
    {[622,735,919,1016,1115].map((x,i)=><g key={x} transform={`translate(${x} ${i===4?390:417+i*7})`}>
      <path fill={cedar} d="M0 0H19V191H0Z"/>
      <path fill="#633937" d="M12 0H19V191H12Z"/>
      <path d="M-9 24H28M-5 33H23M-3 190H22" stroke="#b2724e" strokeWidth="8"/>
    </g>)}
    <path d="M573 589L1045 616L1174 576V598L1045 643L573 611Z" fill="#714539"/>
    <path d="M573 589L1045 616L1174 576" stroke="#d39a68" strokeWidth="7" fill="none"/>
    <path d="M578 611L1045 643L1174 598V624L1044 669L578 635Z" fill="#364344"/>
    {[0,1,2,3,4].map(i=><path key={i} d={`M${702-i*24} ${599+i*17}l228 13 -13 18 -240 -13Z`} fill="#828888" stroke="#424e54" strokeWidth="3"/>)}

    {/* Raised ridge, curved hip, projecting eaves and exposed rafter ends. */}
    <path d="M592 359L771 208L1046 211L1148 368Z" fill="#824b3e"/>
    <path d="M660 339L780 221L906 343ZM710 326H849L780 256Z" fill={cream} fillRule="evenodd"/>
    <path fill={ink} d="M563 338Q720 302 760 190L1039 194Q1088 287 1162 311L926 354Q821 307 778 226Q720 320 563 359Z"/>
    <path d="M775 249L763 310H787ZM730 297H830V304H730Z" fill="#ccaf88"/>
    <path d="M754 188L1042 192M572 347Q724 311 778 215Q836 311 926 342" fill="none" stroke="#99a9af" strokeWidth="6"/>
    <path d="M777 215L1036 217Q1089 296 1162 311L928 343Q819 292 777 215Z" fill="#43596a"/>
    <path d="M524 395Q620 404 713 324L1002 333L1118 311Q1141 359 1196 368L1054 455L551 423Z" fill="#543e37"/>
    <path d="M521 387Q629 400 712 316L1001 328Q1026 393 1064 419Q778 429 521 387Z" fill="#43596a"/>
    <path d="M1001 328L1118 306Q1146 353 1196 361L1064 419Q1026 393 1001 328Z" fill="#334555"/>
    {[0,1,2,3].map(i=><path key={i} d={`M${684-i*34} ${337+i*17}Q780 ${354+i*19} ${1006+i*13} ${343+i*18}`} stroke="#809099" opacity=".48" strokeWidth="2" fill="none"/>)}
    <path d="M711 319Q640 395 531 388M762 323Q728 388 641 403M843 325L826 415M922 327L954 417M1000 330L1064 418" fill="none" stroke="#8b9da8" opacity=".42" strokeWidth="3"/>
    <path d="M521 387Q778 429 1064 419L1196 361" stroke="#9cadb2" strokeWidth="7" fill="none"/>
    <path d="M537 400Q780 441 1063 433L1186 377" stroke={ink} strokeWidth="17" fill="none"/>
    <path d="M555 413Q782 450 1057 442L1178 388" stroke="#be9063" strokeWidth="10" strokeDasharray="7 12" fill="none"/>
    <path d="M1045 471L1103 445V572L1045 591Z" fill="#3b3433"/>
    <path d="M1054 480V582M1066 475V579M1078 470V574M1090 464V570" stroke="#92634d" strokeWidth="5"/>
    <path d="M573 548L713 557M939 570L1045 576L1176 537M594 551V590M696 556V596M955 572V610M1045 577V615M1165 541V575" fill="none" stroke="#a55540" strokeWidth="9"/>
    <path d="M573 542L713 551M939 564L1045 570L1176 531" stroke="#c69668" strokeWidth="3" fill="none"/>
    {[675,974].map((x,i)=><g key={x} transform={`translate(${x} ${433+i*15})`}>
      <path d="M0 0V32M-14 29H14M-12 79H12" stroke={ink} strokeWidth="6"/>
      <rect x="-17" y="32" width="34" height="45" rx="11" fill={amber}/>
      <path d="M-14 43H14M-16 54H16M-14 65H14" stroke="#ac7049" strokeWidth="2"/>
    </g>)}
    <Pine x={1154} y={734} scale={1.35}/>
    <Pine x={64} y={680} scale={1.65}/>
    {/* Near gate follows the angle of the approach. */}
    <g transform="translate(-14 142) scale(.77 .81)">
    <path fill="#303f42" opacity=".48" d="M70 770L492 716L718 724L322 791Z"/>
    <path fill={cedar} d="M76 760L111 321H153L132 760ZM430 714L406 350H443L479 714Z"/>
    <path fill="#713f38" d="M112 760L138 322H153L132 760ZM458 714L429 350H443L479 714Z"/>
    <path d="M74 418L486 439L484 462L74 446ZM268 356L311 360V447H268Z" fill={cedar}/>
    <path d="M18 265Q152 323 532 307L509 354Q269 375 45 325Z" fill={ink}/>
    <path d="M39 312Q211 363 520 340L504 369Q233 390 57 344Z" fill={cedar}/>
    <path d="M20 266Q152 323 532 307" fill="none" stroke="#91a3aa" strokeWidth="6"/>
    <path d="M270 363L309 366V430L270 428Z" fill={ink} stroke="#c09560" strokeWidth="5"/>
    <path fill={ink} d="M76 693H138L133 768H68ZM421 664H478L486 720H425Z"/>
    <path d="M139 462Q263 552 420 461" fill="none" stroke="#c5a371" strokeWidth="6"/>
    <path d="M193 491l-3 15 9 4 -3 15M252 501l-2 14 9 4 -3 17M327 498l2 14 9 3 -1 14M383 478l2 14 9 3 -1 14" stroke={cream} strokeWidth="5" fill="none"/>
    </g>
    <Pine x={16} y={830} scale={1}/>
    <Pine x={998} y={874} scale={1.1}/>
    <path fill={`url(#${id}-paper)`} d="M0 0H1200V800H0Z"/>
  </svg>;
}

function Slick({ x, y, rear = false }: {x: number; y: number; rear?: boolean}) {
  return <g transform={`translate(${x} ${y}) scale(${rear ? 1.09 : 1})`}>
    <path d="M-33 16C-56-8-24-65 10-43L32-23L-13 35Z" fill="#283337"/>
    <path d="M-37 5Q-38-21-14-38L8-17Q-9 7-12 27Z" fill="#414a4a"/>
    <path d="M-28-25L-6-5M-20-34L2-14" stroke="#606966" strokeWidth="2"/>
    <g transform="translate(10 10) rotate(28)">
      <ellipse rx="27" ry="37" fill="#1c252b"/>
      <ellipse rx="22" ry="31" fill="none" stroke="#ac9c77" strokeWidth="1.8"/>
      <ellipse rx="15" ry="22" fill="#536065"/>
      <ellipse rx="12" ry="19" fill="#29343b"/>
      <ellipse rx="4" ry="6" fill="#adb3a9"/>
    </g>
  </g>;
}

// The local origin is the centre of the front wing at track level.
function GridCar({ x, y, scale, body, trim }: {
  x: number; y: number; scale: number; body: string; trim: string;
}) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-89-76L60 73L103 53M-89-76L-45-98" fill="none" stroke={cream} strokeWidth="6"/>
    <path fill="#263136" opacity=".52" d="M-62-56L44-97L227-170L367-272L422-277L543-175L385-96L297-35L205-28L94 42L65 64Z"/>
    <Slick x={49} y={-132}/>
    <Slick x={356} y={-278} rear/>
    {/* Underfloor, suspension and rear aerofoil */}
    <path fill="#202d33" d="M137-115L326-203L425-238L494-184L285-64L202-39Z"/>
    <path fill="none" stroke="#17262c" strokeWidth="6" d="M47-139L65-68L122-89L47-139M364-275L415-200L464-187L381-214L355-271M418-213L432-294M451-203L469-275"/>
    <path d="M392-330L459-357L549-275L484-245Z" fill="#223137"/>
    <path d="M403-334L446-351L537-269L494-251Z" fill={trim}/>
    <path d="M392-330L484-245L484-216L392-302Z" fill={body}/>
    <path d="M398-318L479-244" stroke="#23313a" strokeWidth="6"/>
    <path d="M484-245L549-275L541-229L503-210L484-216Z" fill={ink}/>
    <path d="M416-339L503-259M435-348L526-265" fill="none" stroke="#28393e" opacity=".54" strokeWidth="2"/>
    <path d="M493-242L541-264L536-249L492-229Z" fill={trim}/>
    {/* Engine cover, inlet and tapered sidepods */}
    <path d="M134-121L171-174Q197-198 263-211L369-238L443-235L435-198L286-99L189-70Z" fill={body}/>
    <path d="M135-124L171-174L217-192L182-160Z" fill={trim}/>
    <path d="M239-179L266-238Q279-260 310-257L424-229L380-204L276-150Z" fill={body}/>
    <path d="M298-252L424-229L384-212L310-209Z" fill="#192f37" opacity=".38"/>
    <path d="M265-223Q256-242 277-251Q300-260 303-242L301-224Z" fill="#223139" stroke={body} strokeWidth="4"/>
    <path d="M194-124Q244-154 308-180L397-212L419-196L286-96L198-58Z" fill={body}/>
    <path d="M187-127Q264-154 313-178L399-209L343-169L232-108Z" fill={cream} opacity=".38"/>
    <path d="M198-103Q252-127 294-143Q351-155 402-193L281-93L206-52Z" fill="#293b44" opacity=".58"/>
    <path d="M204-74Q300-113 353-157L313-108L213-58Z" fill={trim}/>
    <path d="M182-124L230-111L219-83L189-86Z" fill="#15272e"/>
    <path d="M211-110Q236-146 294-156L350-173L281-129L231-101Z" fill={trim}/>
    <path d="M221-111Q244-139 285-147L324-158L281-133L233-104Z" fill="#25323a"/>
    <path d="M272-176L327-203L362-203M282-170L340-197M296-168L348-193" fill="none" stroke="#314550" strokeWidth="3" opacity=".6"/>
    <path d="M191-130L164-165L138-177M184-110L217-89L244-95" stroke="#26333b" strokeWidth="4" fill="none"/>
    <path d="M126-181L148-192L156-184L135-172ZM228-95L252-107L261-98L237-86Z" fill={body} stroke="#344346" strokeWidth="2"/>
    {/* Driver, visor and halo */}
    <path d="M154-141Q156-176 245-211Q285-218 283-182Q241-143 191-130Z" fill="#192934"/>
    <path d="M210-177Q205-205 231-216Q258-224 266-195L261-179L229-164Z" fill={cream}/>
    <path d="M211-190L243-197L260-207L264-192L243-182L212-177Z" fill={ink}/>
    <path d="M217-203Q238-204 248-215" fill="none" stroke={trim} strokeWidth="6"/>
    <path d="M165-146L180-177Q197-159 221-160L290-191M180-177Q183-198 249-217" stroke="#1e3037" strokeWidth="9" strokeLinecap="round" fill="none"/>
    <path d="M182-177Q211-159 237-166L286-188" fill="none" stroke="#657276" strokeWidth="3"/>
    <path d="M165-148L180-180Q191-162 221-163L289-194" stroke="#9aa7a6" strokeWidth="2" fill="none"/>
    {/* Nose, transverse wishbones and three wing elements */}
    <path fill={body} d="M-1-20L128-133L165-154L202-123L185-88L24-13Z"/>
    <path d="M26-35L144-133L166-145" stroke={cream} strokeWidth="3" fill="none"/>
    <path d="M1-20L137-128L164-142L116-92L14-14Z" fill={cream} opacity=".58"/>
    <path d="M11-17L155-116L194-124L172-104L22-12Z" fill={trim}/>
    <path d="M24-13L178-102L208-108L190-84L25-5Z" fill="#354852"/>
    <path d="M66-47L160-37L150-83L66-47M159-51L186-90M140-70L155-110" fill="none" stroke="#18262b" strokeWidth="5"/>
    <path d="M62-132L117-111M150-56L97-52M439-192L382-174M439-178L383-152" stroke="#516062" strokeWidth="3" fill="none"/>
    <Slick x={463} y={-180} rear/>
    <Slick x={152} y={-34}/>
    <path d="M-67-65L-23-83L108 38L63 60Z" fill="#1b292e"/>
    <path d="M-61-64L-26-79L22-32L-1-19ZM30-7L54-18L105 33L69 49Z" fill={body}/>
    <path d="M-60-57L0 0L63 55" fill="none" stroke={trim} strokeWidth="5"/>
    <path d="M-49-68L-3-25M-38-73L7-32M46-1L90 42M38 5L81 46" fill="none" stroke="#35434a" strokeWidth="4"/>
    <path d="M-64-58L-66-77L-24-101L-22-80ZM64 58L63 34L103 10L107 37Z" fill={ink}/>
    <path d="M67 49L103 29M-61-72L-27-91" stroke={trim} strokeWidth="5"/>
    <path d="M-1-20L36-45L48-27L18-5L0-7Z" fill={body}/>
  </g>;
}

export function GridIllustration() {
  const id = useId();
  return <svg style={{ height: "auto" }} viewBox="0 0 1200 900" role="img" aria-label="Five Formula cars wait in staggered grid boxes. A silver and teal car leads under five red lights.">
    <defs>
      <Paper id={id+"-paper"}/>
      <pattern id={id+"-truss"} width="74" height="48" patternUnits="userSpaceOnUse">
        <path d="M0 48L37 0L74 48M0 0V48" stroke="#414c50" strokeWidth="6" fill="none"/>
      </pattern>
    </defs>
    <path fill="#a1a5a0" d="M0 0H1200V900H0Z"/>
    <path fill="#868e8d" d="M0 498L1011 0H1200V332L41 900H0Z"/>
    <path fill="#394849" opacity=".22" d="M0 376L778 0H1020L0 517ZM1200 370L1200 534L448 900H118Z"/>
    <path d="M0 381L804-8M572 908L1200 600" stroke={cream} strokeWidth="8"/>
    <path d="M662 900L1200 637V900Z" fill="#53847d"/>
    <path d="M875 900L1200 742V900Z" fill="#c6c8b5"/>
    <path d="M922 900L1200 764" stroke="#627476" strokeWidth="13"/>
    {/* Shaded grandstand, clerestory and pit wall */}
    <path d="M0 0H784L0 378Z" fill="#d3d9c7"/>
    <g transform="matrix(1 -.482 0 1 0 357)">
      <path fill="#354955" d="M0-310H810V-115H0Z"/>
      {[0,1,2,3,4].map(row=><path key={row} d={`M0 ${-246+row*23}H760`} stroke={row%2 ? "#9b725c":"#81918b"} strokeWidth="16" strokeDasharray="21 5"/>)}
      <path d="M0-306H760M0-127H760" stroke="#243844" strokeWidth="14"/>
      <path d="M0-274H790" stroke={cream} strokeWidth="18"/>
      <path d="M0-210H778" stroke="#c2c6b8" strokeWidth="167" strokeDasharray="12 122"/>
      <path d="M0-115H790V-64H0Z" fill="#7e928e"/>
      <path d="M0-106H790M0-89H790" stroke="#394950" strokeWidth="8"/>
      <path d="M0-67H790V-3H0Z" fill="#eee8d8"/>
      <path d="M0-55H790V-3H0Z" fill="#b7b8aa"/>
      <path d="M0-30H790" stroke="#737f7d" strokeWidth="50" strokeDasharray="2 94"/>
      <path d="M0 0H790" stroke="#56676a" strokeWidth="7"/>
    </g>
    <path d="M895 900L1200 751" stroke={cream} strokeWidth="26"/>
    <path d="M895 900L1200 751" stroke={cedar} strokeWidth="26" strokeDasharray="52 52"/>
    <path d="M4 587L101 684M317 900L271 854" stroke={cream} opacity=".65" strokeWidth="4" fill="none"/>
    <GridCar x={947} y={231} scale={.368} body="#e4dfcc" trim="#a24c3d"/>
    <GridCar x={544} y={249} scale={.43} body="#d49a49" trim="#314756"/>
    <GridCar x={828} y={456} scale={.58} body="#354961" trim="#d4aa65"/>
    <GridCar x={115} y={511} scale={.73} body="#af5042" trim="#ebc9a0"/>
    <GridCar x={235} y={788} scale={1.05} body="#deded3" trim="#378f88"/>
    {/* Starting lights seen from the opposite side of the straight. */}
    <path fill="#374953" d="M0 0H54V321H0Z"/>
    <path fill="#7b8986" d="M0 0H17V306H0Z"/>
    <g transform="translate(0 -6) skewY(2.4)">
      <path fill={`url(#${id}-truss)`} d="M0 0H1200V48H0Z"/>
      <path d="M0 0H1200M0 48H1200" stroke="#29383e" strokeWidth="10"/>
      <path d="M0 7H1200" stroke="#a7b2ac" strokeWidth="4"/>
      <g transform="translate(-162 8) scale(.84)">
      <path d="M366 46V72M582 46V72" stroke={ink} strokeWidth="11"/>
      <rect x="315" y="63" width="315" height="83" fill="#243239"/>
      {[0,1,2,3,4].map(i=><g key={i} transform={`translate(${347+63*i} 104)`}>
        <circle r="25" fill="#172028"/><circle cy="3" r="19" fill="#d5553c"/>
        <path d="M-14-4Q0-18 14-4" fill="none" stroke="#e98a61" strokeWidth="3"/>
      </g>)}
      </g>
    </g>
    <path fill={`url(#${id}-paper)`} d="M0 0H1200V900H0Z"/>
  </svg>;
}
