export default function WorkspaceArt() {
  return <div className="workspace-art" aria-hidden="true">
    <svg viewBox="0 0 510 350" className="workspace-scene" fill="none">
      <defs>
        <linearGradient id="deskTop" x1="100" y1="140" x2="360" y2="240" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5EEFF"/><stop offset="1" stopColor="#C4B5FD"/>
        </linearGradient>
        <linearGradient id="screen" x1="0" y1="0" x2="135" y2="70" gradientUnits="userSpaceOnUse">
          <stop stopColor="#382557"/><stop offset="1" stopColor="#69439E"/>
        </linearGradient>
        <pattern id="isoGrid" width="44" height="22" patternUnits="userSpaceOnUse">
          <path d="M0 0 44 22M0 22 44 0" stroke="#A78BFA" strokeOpacity=".28" strokeWidth=".8"/>
        </pattern>
        <filter id="deskShadow" x="-30%" y="-50%" width="160%" height="200%">
          <feGaussianBlur stdDeviation="9"/>
        </filter>
      </defs>
      <path d="M20 182 256 64 496 183 258 305Z" fill="url(#isoGrid)"/>
      <path d="M63 217 258 119 463 220 269 318Z" fill="#6844A6" opacity=".18" filter="url(#deskShadow)"/>
      {/* The raised platform */}
      <path d="m63 212 198-99 201 101-198 99Z" fill="#DDD2FC" stroke="#B9A5EF"/>
      <path d="m63 212 201 101v10L63 222Z" fill="#B29AE9"/>
      <path d="m264 313 198-99v10l-198 99Z" fill="#9578D6"/>
      {/* Desk legs */}
      <g stroke="#8062B8" strokeWidth="1">
        <path d="m91 165 8 4v49l-8-4Z" fill="#B29AE9"/><path d="m99 169 6-3v49l-6 3Z" fill="#8F70CD"/>
        <path d="m263 251 8 4v50l-8-4Z" fill="#B29AE9"/><path d="m271 255 6-3v50l-6 3Z" fill="#8F70CD"/>
        <path d="m431 166 8 4v49l-8-4Z" fill="#B29AE9"/><path d="m439 170 6-3v49l-6 3Z" fill="#8F70CD"/>
      </g>
      {/* Desk surface */}
      <path d="m74 161 185-93 189 94-185 94Z" fill="url(#deskTop)" stroke="#A78BFA" strokeWidth="1.4"/>
      <path d="m74 161 189 95v12L74 173Z" fill="#A78BFA" stroke="#9476D9"/>
      <path d="m263 256 185-94v12l-185 94Z" fill="#8764C6" stroke="#8062B8"/>
      <path d="m86 160 173-86 176 88" stroke="white" strokeOpacity=".75" strokeWidth="2"/>
      {/* Monitor stand */}
      <path d="m190 183 32-16 32 16-32 16Z" fill="#A78BFA" stroke="#8062B8"/>
      <path d="m190 183 32 16 32-16v5l-32 16-32-16Z" fill="#8764C6"/>
      <path d="m216 139 10 5v37l-10-5Z" fill="#B29AE9"/>
      <path d="m226 144 7-4v37l-7 4Z" fill="#7654B3"/>
      {/* Monitor */}
      <path d="m145 42 8-5 153 76-8 5Z" fill="#C4B5FD" stroke="#8062B8"/>
      <path d="m298 118 8-5v80l-8 5Z" fill="#7956B7" stroke="#69489E"/>
      <path d="m145 42 153 76v80l-153-76Z" fill="#A78BFA" stroke="#7654B3" strokeWidth="1.4"/>
      <g transform="matrix(1 .5 0 1 151 51)">
        <rect width="141" height="61" rx="3" fill="url(#screen)"/>
        <path d="M0 12h141" stroke="#9878C5" strokeOpacity=".7"/>
        <circle cx="8" cy="6" r="2" fill="#E9D5FF"/><circle cx="15" cy="6" r="2" fill="#C4B5FD"/><circle cx="22" cy="6" r="2" fill="#A78BFA"/>
        <g strokeLinecap="round" strokeWidth="2.6">
          <path d="M9 21h4m-4 9h4m-4 9h4m-4 9h4" stroke="#A78BFA"/>
          <path d="M21 21h17m5 0h29" stroke="#D8B4FE"/>
          <path d="M27 30h25m5 0h35" stroke="#A7E8DD"/>
          <path d="M27 39h14m5 0h28" stroke="#C4B5FD"/>
          <path d="M21 48h8" stroke="#F5D0FE"/>
        </g>
      </g>
      {/* Keyboard */}
      <path d="m223 218 77-39 38 19-77 39Z" fill="#8364BD"/>
      <g transform="matrix(1 -.5 1 .5 223 214)">
        <rect width="76" height="36" rx="3" fill="#F5F0FF" stroke="#9B82D3"/>
        {Array.from({length: 3}, (_, row) => Array.from({length: 8}, (_, col) =>
          <rect key={row + '-' + col} x={5 + col * 8.5} y={5 + row * 7} width="6" height="4.5" rx="1" fill={row === 0 ? '#B9A5EF' : '#D6C8F6'}/>
        ))}
        <rect x="20" y="26" width="34" height="4" rx="1" fill="#C4B5FD"/>
      </g>
      {/* Mouse */}
      <path d="M340 183c7-4 16-1 21 4 5 5 2 10-4 13-7 3-16 0-21-5-4-4-2-9 4-12Z" fill="#F5EEFF" stroke="#9B82D3"/>
      <path d="m344 182 11 7" stroke="#B29AE9"/>
      {/* Plant and pot */}
      <path d="m376 148 5 22c5 7 17 7 23 0l5-22Z" fill="#A78BFA" stroke="#8062B8"/>
      <ellipse cx="392.5" cy="148" rx="16.5" ry="7.5" fill="#D9C8FF" stroke="#8062B8"/>
      <ellipse cx="392.5" cy="148" rx="12" ry="5" fill="#70519F"/>
      <g stroke="#527F73" strokeWidth="2.3" strokeLinecap="round">
        <path d="M393 148q-4-22-14-32M393 148q5-25 13-38M393 148q0-25-2-42"/>
      </g>
      <g stroke="#527F73" strokeWidth="1">
        <path d="M389 138q-19-2-20-22 19 3 20 22Z" fill="#8FC8AB"/>
        <path d="M397 136q1-20 19-24-1 19-19 24Z" fill="#76B99A"/>
        <path d="M391 125q-13-10-5-27 13 11 5 27Z" fill="#A8D8BA"/>
      </g>
      {/* Coffee cup */}
      <path d="M120 154v14c0 8 20 11 24 0v-14Z" fill="#F5EEFF" stroke="#A18ACF"/>
      <path d="M144 157c12-4 12 10 0 10" stroke="#A18ACF" strokeWidth="3"/>
      <ellipse cx="132" cy="154" rx="12" ry="6" fill="#DDD0FA" stroke="#A18ACF"/>
      <ellipse cx="132" cy="154" rx="9" ry="4" fill="#82629D"/>
      {/* Floating code tile */}
      <g transform="translate(352 47)">
        <path d="m0 12 20-10 20 10-20 10Z" fill="#fff" stroke="#B9A5EF"/>
        <path d="m0 12 20 10v7L0 19Z" fill="#C4B5FD"/>
        <path d="m20 22 20-10v7L20 29Z" fill="#A78BFA"/>
        <path d="m15 10-4 3 7 3m6-9 6 3-5 3" stroke="#6D28D9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <g stroke="#9165E8" strokeWidth="1.8" strokeLinecap="round">
        <path d="M105 82v14m-7-7h14M432 102v10m-5-5h10"/>
      </g>
      <circle cx="117" cy="108" r="2.5" fill="#A78BFA"/>
      <circle cx="333" cy="48" r="2.5" fill="#A78BFA"/>
    </svg>
  </div>
}
