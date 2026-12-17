/** Flecha de trazo fino. "down" para anclas internas, "out" para enlaces externos. */
export function Arrow({ dir = 'out', className }: { dir?: 'out' | 'down' | 'up'; className?: string }) {
  const d =
    dir === 'down'
      ? 'M7 2.5v9M3 7.5l4 4 4-4'
      : dir === 'up'
        ? 'M7 11.5v-9M3 6.5l4-4 4 4'
        : 'M3.5 10.5 10.5 3.5M5 3.5h5.5V9'
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
