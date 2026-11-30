// Original abstract art, drawn from the project's id so each card keeps its own composition.
function seeded(text) {
  let state = [...text].reduce((hash, c) => Math.imul(hash ^ c.codePointAt(0), 16777619), 2166136261) >>> 0
  return (min, max) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return Math.round(min + (state / 4294967296) * (max - min))
  }
}

export default function ProjectArt({ seed }) {
  const random = seeded(seed)
  const turn = random(-24, 24)
  const x = random(110, 210)
  const rings = [random(46, 70), random(84, 112), random(126, 160)]
  const tiles = [0, 1, 2].map((i) => ({ x: 70 + i * 92 + random(-14, 14), y: random(46, 100), h: random(110, 156) }))

  return (
    <svg className="art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect className="art__bg" width="400" height="260" />
      {rings.map((r) => <circle className="art__ring" key={r} cx={x} cy="130" r={r} />)}
      <circle className="art__sun" cx={random(250, 340)} cy={random(50, 110)} r={random(22, 46)} />
      <g transform={`rotate(${turn} 200 130)`}>
        {tiles.map((tile, i) => (
          <g key={i} className={`art__tile art__tile--${i}`}>
            <rect x={tile.x} y={tile.y} width="74" height={tile.h} rx="14" />
            <path d={`M${tile.x + 14} ${tile.y + 22}h${random(24, 46)}M${tile.x + 14} ${tile.y + 38}h${random(14, 40)}`} />
          </g>
        ))}
      </g>
    </svg>
  )
}
