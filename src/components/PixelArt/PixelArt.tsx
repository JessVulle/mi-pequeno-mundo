/**
 * Renders a pixel map (array of equal-length strings, '.' = transparent) as SVG rects.
 * Horizontal runs of the same colour are merged to keep the DOM small.
 */
export function PixelArt({
  rows,
  palette,
  className,
}: {
  rows: string[]
  palette: Record<string, string>
  className?: string
}) {
  const rects: { x: number; y: number; w: number; fill: string }[] = []
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const ch = row[x]
      let w = 1
      while (row[x + w] === ch) w++
      if (ch !== '.' && palette[ch]) rects.push({ x, y, w, fill: palette[ch] })
      x += w
    }
  })
  return (
    <g className={className}>
      {rects.map((r) => (
        <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
      ))}
    </g>
  )
}
