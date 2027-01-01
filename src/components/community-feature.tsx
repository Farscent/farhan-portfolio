import { Reveal } from "./ui";

export function CommunityFeature() {
  return (
    <Reveal className="community-feature-reveal">
      <article className="community-feature" aria-labelledby="community-heading">
        <Reveal className="community-print" kind="image"><CommunityArtwork /></Reveal>
        <div className="community-content">
          <h3 id="community-heading">Learning is better when shared.</h3>
          <ol className="community-contributions" role="list">
            <li>
              <div>
                <span className="community-role">Community Leadership</span>
                <h4>GDGoC UGM</h4>
                <p>Co-led a 24-member core team, supporting <strong>460+ members</strong> and 12 major technology events.</p>
              </div>
            </li>
            <li>
              <div>
                <span className="community-role">Data Science &amp; AI Education</span>
                <h4>Computer Science Expo 2025</h4>
                <p>Taught introductory Python, data analysis, and machine learning to <strong>80+ high school students</strong>.</p>
              </div>
            </li>
            <li>
              <div>
                <span className="community-role">Invited Speaker</span>
                <h4>KUBIK 2026</h4>
                <p>Shared university experiences and lessons on personal growth with <strong>138 incoming Computer Science students</strong>.</p>
              </div>
            </li>
            <li>
              <div>
                <span className="community-role">Award Judge</span>
                <h4>Malam Apresiasi MIPA 2026</h4>
                <p>Evaluated <strong>10 student organizations</strong> for the Futuristic Organization Award, assessing innovation, impact, and sustainability.</p>
              </div>
            </li>
          </ol>
          <details className="community-details">
            <summary>Session &amp; judging notes</summary>
            <p>At the invitation of Himpunan Mahasiswa Ilmu Komputer UGM, delivered “Here’s How I’d Start Uni Again” on October 18, 2026.</p>
            <p>Malam Apresiasi MIPA was organized by the Faculty of Mathematics and Natural Sciences, Universitas Gadjah Mada. Judging used a structured, weighted scoring framework.</p>
          </details>
        </div>
      </article>
    </Reveal>
  );
}

function CommunityArtwork() {
  return (
    <svg className="community-artwork" viewBox="0 0 600 212" aria-hidden="true">
      {/* Window bays and shadows on the rear wall */}
      <path fill="#e5dfcf" d="M0 0H600V212H0Z"/>
      <path fill="#a9bfcb" d="M0 0H173V127H0Z"/>
      <path fill="#fbf7e9" d="M0 0H162L0 96ZM0 100L84 62V123H0Z"/>
      <path fill="#779b92" d="M0 34Q24 10 44 39Q82 30 76 66Q111 59 117 92Q134 62 166 73V128H0Z"/>
      <path fill="none" stroke="#345957" strokeWidth="3" d="M29 121L44 58M38 87L17 63M36 94L72 72M114 123L143 87"/>
      <path fill="#f9f5e9" d="M0 120H166L360 212H160Z"/>
      <path stroke="#344552" strokeWidth="6" d="M0 119H171M50 0V121M113 0V121M168 0V124M0 21H169"/>
      <path fill="#b6b4a9" d="M176 0H206L307 147H258ZM499 0H600V148H561Z"/>
      <path fill="#1d3556" d="M204 13H526V127H204Z"/>
      <path fill="#2459a6" d="M210 18H520V121H210Z"/>
      <path stroke="#eef2eb" strokeWidth="1.6" fill="none" d="M292 33V101H396M301 91Q327 89 341 66T391 40M423 38H490M423 49H469M423 78H479M423 89H458"/>
      <g fill="#f7f1e2">
        {[[308,81],[320,89],[330,68],[355,60],[361,41],[377,52],[389,32]].map(([x,y])=>
          <circle key={x} cx={x} cy={y} r="3"/>)}
      </g>
      <path fill="#f26332" d="M340 61H350V71H340Z"/>
      <path stroke="#263342" strokeWidth="4" d="M199 127H531"/>
      {/* Tutor in profile, tracing the curve with the class */}
      <path fill="#232d38" d="M198 115L249 115L262 184H191Z"/>
      <path fill="#c68e70" d="M218 56L219 80L241 85L239 65L251 63L248 55L254 54L246 34L216 39Z"/>
      <path fill="#192738" d="M217 65Q209 54 212 40Q217 23 245 29L254 36L234 44L231 56L225 50L224 62Z"/>
      <path fill="none" stroke="#243247" strokeWidth="2" d="M231 46L251 44L250 51H242L240 46"/>
      <path fill="#f26332" d="M218 69L239 77L250 90L246 135L191 135L198 90Q199 79 218 69"/>
      <path fill="#c68e70" d="M268 88L301 71L311 60L325 58L310 68L306 77L278 102Z"/>
      <path fill="#f8f1de" d="M216 73L238 79L268 87L282 79L292 99L267 111L229 101Z"/>
      <path stroke="#8a533f" fill="none" strokeWidth="2" d="M229 101L206 95M204 115L224 109"/>
      {/* Shared workbench, laptop and notes */}
      <path fill="#ae8d73" d="M0 164L413 141L600 183V212H0Z"/>
      <path fill="#f1dfbd" d="M0 158L411 135L600 177V208L0 196Z"/>
      <path fill="#263342" d="M240 144L304 142L315 179L252 181Z"/>
      <path fill="#abc6dd" d="M245 148L301 146L310 174L254 176Z"/>
      <path stroke="#2459a6" strokeWidth="3" d="M254 154H275M258 161H292M261 168H283"/>
      <path fill="#637587" d="M252 181L315 179L344 189L280 192Z"/>
      <path fill="#fffaf0" d="M102 173L179 162L209 181L134 192ZM380 160L430 155L460 171L400 178Z"/>
      {/* Three participants seen from the near side of the table */}
      <path fill="#222e3e" d="M42 163Q28 140 45 111Q52 88 80 94Q104 95 102 123L112 156Z"/>
      <path fill="#d79f7e" d="M85 117L100 113L108 130L102 131L100 140H90L91 153H76Z"/>
      <path fill="#356e70" d="M0 212L13 176Q22 148 77 144L105 151L135 180L165 174L170 190L121 203L92 188L99 212Z"/>
      <path fill="#d79f7e" d="M162 174L183 169L192 176L166 189Z"/>
      <path stroke="#232d38" strokeWidth="3" d="M184 180L174 156"/>
      <path fill="#182c4a" d="M311 212L326 178Q341 162 383 163L431 180L449 212Z"/>
      <path fill="#ab765c" d="M350 139L394 137L390 170L366 178L350 166Z"/>
      <path fill="#17242e" d="M349 156L339 135L344 131L339 122L351 120Q356 103 379 111Q412 112 401 145L389 164L361 158L356 144Z"/>
      <path fill="#2459a6" d="M356 165L380 181L394 162L414 173L396 212H348Z"/>
      <path fill="#cb9071" d="M491 117L525 106L539 151L505 157L504 141L489 137L492 131L484 130Z"/>
      <path fill="#293642" d="M485 117Q488 89 518 95Q543 94 549 119L564 150L525 167L510 131L506 116Z"/>
      <circle cx="546" cy="99" r="15" fill="#293642"/>
      <path fill="#eee9dc" d="M421 182L466 173L498 146Q549 133 572 163L600 191V212H454Z"/>
      <path fill="#344552" d="M482 212V184L600 178V212Z"/>
      <path stroke="#758693" strokeWidth="2" d="M492 195L598 190M13 194L89 196"/>
    </svg>
  );
}
