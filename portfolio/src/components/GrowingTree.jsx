import React from 'react'

const leaves = [
  [180,173,-35],[196,144,15],[219,126,-20],[238,110,25],[258,94,-15],
  [281,107,35],[300,84,-20],[320,72,20],[341,89,-40],[359,65,15],
  [379,82,-25],[397,58,30],[418,76,-30],[439,58,15],[458,82,35],
  [479,72,-25],[500,91,15],[520,82,35],[541,103,-20],[563,94,25],
  [585,116,-25],[607,126,25],[630,146,-20],[648,170,35],[659,197,-15],
  [638,190,25],[613,178,-35],[591,190,20],[565,177,-35],[541,158,25],
  [516,137,-20],[492,116,35],[471,145,-20],[448,165,30],[413,152,-30],
  [392,128,20],[366,111,-25],[340,137,30],[320,165,-25],[295,184,20],
  [265,173,-35],[241,155,20],[214,188,-15],[191,204,35],[245,229,-25],
  [270,211,30],[310,230,-25],[335,194,20],[387,179,30],[408,217,-30],
  [443,232,20],[468,194,-35],[491,237,25],[540,227,-20],[571,219,30],
  [600,239,-20],[645,231,30],
]

const colors = ['#F472B6','#FBBF24','#A78BFA']
const fruitsPerPage = 12

// Place balanced rows inside the crown and keep a readable fruit size.
export function fruitPositions(count) {
  if (!count) return []
  const rows = Math.ceil(count / 4)
  const heights = rows === 1 ? [165] : rows === 2 ? [128, 201] : [100, 165, 230]
  const widths = rows === 1 ? [320] : rows === 2 ? [330, 400] : [320, 400, 310]
  const base = Math.floor(count / rows)
  const extra = count % rows
  return heights.flatMap((y, row) => {
    const size = base + (row < extra ? 1 : 0)
    return Array.from({ length: size }, (_, col) => [
      size === 1 ? 400 : 400 - widths[row] / 2 + widths[row] * col / (size - 1),
      y,
    ])
  })
}

export default function GrowingTree({ mode = 'categories', categories = [], fruits = [], selected, onSelectCategory, onSelectTask }) {
  const [compact, setCompact] = React.useState(() => window.matchMedia('(max-width: 620px)').matches)
  const items = mode === 'categories' ? categories : fruits
  const pageCount = Math.max(1, Math.ceil(items.length / fruitsPerPage))
  const [page, setPage] = React.useState(() => {
    const index = mode === 'categories' ? -1 : fruits.indexOf(selected)
    return index < 0 ? 0 : Math.floor(index / fruitsPerPage)
  })
  const currentPage = Math.min(page, pageCount - 1)
  const visible = items.slice(currentPage * fruitsPerPage, (currentPage + 1) * fruitsPerPage)
  const positions = fruitPositions(visible.length)
  const selectedIndex = mode === 'categories' ? -1 : fruits.indexOf(selected)
  const selectedPage = selectedIndex < 0 ? -1 : Math.floor(selectedIndex / fruitsPerPage)
  React.useEffect(() => {
    if (selectedPage >= 0) setPage(selectedPage)
  }, [selectedPage])
  React.useEffect(() => {
    const media = window.matchMedia('(max-width: 620px)')
    const update = () => setCompact(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  function handleFruitKey(event, activate) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      activate()
      return
    }
    const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    const buttons = [...event.currentTarget.ownerSVGElement.querySelectorAll('[role="button"]')]
    const index = buttons.indexOf(event.currentTarget)
    const direction = ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
      : (index + direction + buttons.length) % buttons.length
    buttons[next]?.focus()
  }
  return <>
  <svg className="growing-tree" viewBox={compact ? '65 25 670 455' : '0 0 800 500'} role="group" aria-label={mode === 'categories' ? 'Growing Tree. Select a technology to see its days.' : `Growing Tree. Select a ${mode} day to open its task.`}>
    <defs>
      <linearGradient id="crownBack" x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#B8A2E0"/><stop offset="1" stopColor="#856BB8"/>
      </linearGradient>
      <linearGradient id="crownFront" x1="0" y1="0" x2=".8" y2="1">
        <stop stopColor="#A992D8"/><stop offset="1" stopColor="#7C61B0"/>
      </linearGradient>
      <linearGradient id="bark" x1="0" y1="0" x2="1" y2=".2">
        <stop stopColor="#8D6E56"/><stop offset=".47" stopColor="#AE8E74"/><stop offset="1" stopColor="#7D5E47"/>
      </linearGradient>
      <path id="smallLeaf" d="M0 0C-9-1-12-10-11-16C-2-14 4-7 0 0Z"/>
      <radialGradient id="treeGlow">
        <stop stopColor="#8B5CF6" stopOpacity=".14"/><stop offset="1" stopColor="#8B5CF6" stopOpacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="400" cy="251" rx="325" ry="233" fill="url(#treeGlow)"/>
    <g fill="#7C52B8" opacity=".45">
      <circle cx="132" cy="145" r="2"/><circle cx="669" cy="113" r="2.5"/>
      <circle cx="111" cy="250" r="1.7"/><circle cx="696" cy="249" r="2"/>
      <circle cx="237" cy="57" r="1.7"/><circle cx="553" cy="49" r="1.7"/>
    </g>
    <g stroke="#7C52B8" strokeWidth="1.5" strokeLinecap="round" opacity=".55">
      <path d="M146 98v12m-6-6h12M684 166v10m-5-5h10M193 277v8m-4-4h8"/>
    </g>
    {/* Back and middle layers of the canopy */}
    <path d="M157 220C133 198 145 166 166 154C151 132 177 107 204 105C210 79 240 69 266 76C282 48 316 42 340 55C363 31 393 31 416 47C441 27 473 38 490 57C519 42 547 57 559 77C591 68 621 86 626 112C659 115 679 138 674 164C705 183 692 214 672 228C654 254 625 259 596 249C570 271 538 265 515 252C482 277 450 264 426 251C397 274 367 262 340 250C310 270 281 257 263 244C223 262 182 248 157 220Z" fill="url(#crownBack)" stroke="#9A81C9" strokeWidth="2"/>
    <path d="M166 193C160 171 184 149 207 148C208 123 236 107 262 114C279 91 308 87 333 100C349 75 378 69 402 82C426 63 452 72 470 91C494 76 524 88 536 108C568 99 593 114 602 137C629 133 657 153 658 178C680 197 668 222 641 232C609 249 590 237 570 234C539 256 512 241 492 233C460 253 432 246 410 231C379 251 350 239 332 227C301 249 269 237 249 227C213 244 182 224 166 193Z" fill="url(#crownFront)"/>
    <g fill="#E9DDFB" opacity=".68">
      {leaves.map(([x,y,angle], index) => <use key={index} href="#smallLeaf" transform={`translate(${x} ${y}) rotate(${angle}) scale(${index % 3 === 0 ? .8 : .58})`}/>)}
    </g>
    {/* Trunk, roots and branching limbs */}
    <path d="M326 458C351 449 371 433 377 404C386 366 390 328 385 298C380 272 361 255 337 241C309 226 289 209 270 184C293 201 316 213 349 223C369 229 387 242 398 257C402 234 400 218 390 200C377 180 363 165 351 146C373 164 394 180 410 203C423 182 439 167 460 153C446 171 436 193 431 212C452 205 478 195 499 177C519 161 541 145 561 132C543 153 530 175 508 195C489 214 463 228 438 240C426 261 421 285 423 312C426 351 427 397 439 426C446 442 466 452 482 458C451 457 433 452 418 445C401 456 376 460 350 460L326 458Z" fill="url(#bark)" stroke="#70533E" strokeWidth="2" strokeLinejoin="round"/>
    <g stroke="#6D4F39" strokeWidth="3" strokeLinecap="round" opacity=".65">
      <path d="M387 431C401 390 396 351 400 313C402 284 396 267 384 251"/>
      <path d="M414 424C405 390 412 357 409 336"/>
      <path d="M406 275C412 243 418 228 431 212"/>
      <path d="M353 235C326 224 305 214 292 202"/>
      <path d="M441 229C464 220 480 211 495 198"/>
    </g>
    <g stroke="#C7A98F" strokeWidth="2" strokeLinecap="round" opacity=".65">
      <path d="M393 401C402 362 397 327 403 300"/>
      <path d="M420 390C416 364 418 342 415 323"/>
      <path d="M410 239C414 224 417 217 423 207"/>
    </g>
    <path d="M80 464H720" stroke="#C8B8A2" strokeWidth="2" strokeLinecap="round"/>
    <path d="M274 470h252" stroke="#E2D5C1" strokeWidth="3" strokeLinecap="round"/>
    {mode === 'categories' ? visible.map((cat, index) => {
      const pos = positions[index]
      if (!cat || !pos) return null
      const [x, y] = pos
      return <g key={cat.key} transform={`translate(${x} ${y}) scale(${visible.length > 4 ? .7 : 1})`}>
        <g className="tree-fruit tree-category-fruit"
          role="button" tabIndex="0" aria-label={`${cat.label}, ${cat.count} days`}
          onClick={() => onSelectCategory(cat.key)}
          onKeyDown={event => handleFruitKey(event, () => {
            onSelectCategory(cat.key)
            requestAnimationFrame(() => document.querySelector('.growing-tree [role="button"]')?.focus())
          })}>
          <title>{cat.label} ({cat.count} days)</title>
          <circle r="50" fill="transparent"/>
          <path d="M0-38q-1-12 6-18" stroke="#A88BB8" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
          <path d="M4-48q10-12 20-6-5 11-20 6Z" fill="#A78BFA"/>
          <circle className="fruit-halo" r="46" fill={cat.color} opacity=".18"/>
          <circle r="39" fill={cat.color}/>
          <path d="M-27-11q4-13 17-17" stroke="#fff" strokeOpacity=".5" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
          <text textAnchor="middle" y="1" fill="#21152C" fontSize="16" fontWeight="800">{cat.short}</text>
          <text textAnchor="middle" y="17" fill="#21152C" fontSize="11" fontWeight="700" opacity=".82">{cat.count} days</text>
        </g>
      </g>
    }) : visible.map((task, index) => {
      const pos = positions[index]
      if (!task || !pos) return null
      const [x, y] = pos
      const color = colors[(currentPage * fruitsPerPage + index) % colors.length]
      return <g key={task.type + task.day} transform={`translate(${x} ${y}) scale(${visible.length > 8 ? .9 : 1})`}>
        <g className={'tree-fruit' + (selected === task ? ' is-selected' : '')}
          role="button" tabIndex="0" aria-label={`Day ${task.day}, ${task.title}`} aria-pressed={selected === task}
          onClick={() => onSelectTask(task)}
          onKeyDown={event => handleFruitKey(event, () => onSelectTask(task))}>
          <title>Day {task.day}: {task.title}</title>
          <circle r="33" fill="transparent"/>
          <path d="M0-26q-1-10 5-15" stroke="#A88BB8" strokeWidth="3" strokeLinecap="round" fill="none"/>
          <path d="M3-35q8-10 16-5-4 9-16 5Z" fill="#A78BFA"/>
          <circle className="fruit-halo" r="35" fill={color} opacity=".15"/>
          <circle r="29" fill={color}/>
          <path d="M-20-8q3-10 13-13" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" fill="none"/>
          <text textAnchor="middle" y="5" fill="#21152C" fontSize="13" fontWeight="750">Day {task.day}</text>
        </g>
      </g>
    })}
  </svg>
  {pageCount > 1 && <div className="tree-pagination" aria-label="Tree pages">
    <button type="button" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}>Previous</button>
    <span aria-live="polite">Tree {currentPage + 1} of {pageCount}</span>
    <button type="button" disabled={currentPage === pageCount - 1} onClick={() => setPage(currentPage + 1)}>Next</button>
  </div>}
  </>
}
