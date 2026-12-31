const HIGHLIGHT = 'After'

/** The studio name in text, with "After" in the accent colour when the name contains it. */
export function StudioName({ name }: { name: string }) {
  const highlightStart = name.indexOf(HIGHLIGHT)
  if (highlightStart === -1) return name

  return (
    <span>
      {name.slice(0, highlightStart)}
      <span className="text-accent">{HIGHLIGHT}</span>
      {name.slice(highlightStart + HIGHLIGHT.length)}
    </span>
  )
}
