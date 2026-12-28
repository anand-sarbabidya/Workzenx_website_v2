const TONES = ['#0F6E6B', '#1E4A46', '#8A6230', '#3D5A80', '#6B4F3A', '#245E58']

function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'WX'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase()
}

export function PersonMark({ name, size = 28 }: { name: string; size?: number }) {
  const initials = initialsFor(name)
  const tone = TONES[initials.charCodeAt(0) % TONES.length]
  return (
    <span
      className="person-mark"
      aria-hidden="true"
      style={{ width: size, height: size, background: tone, fontSize: size < 26 ? 10 : 11 }}
    >
      {initials}
    </span>
  )
}
