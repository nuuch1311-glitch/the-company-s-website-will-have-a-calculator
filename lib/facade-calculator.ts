export function calculateFacadeArea(width: string, height: string, openings: string) {
  if (!width.trim() || !height.trim() || !openings.trim()) return null
  const w = Number(width), h = Number(height), excluded = Number(openings)
  if (![w, h, excluded].every(Number.isFinite) || w <= 0 || h <= 0 || excluded < 0) return null
  const gross = w * h
  if (!Number.isFinite(gross) || excluded >= gross) return null
  return gross - excluded
}
