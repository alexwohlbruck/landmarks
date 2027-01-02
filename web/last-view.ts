/** Where the map was last looked at, kept in this browser as text. */
import type { CameraState } from './ressel'

export const writeView = ({ center: { lon, lat }, zoom, bearing, pitch }: CameraState) => JSON.stringify({ lon, lat, zoom, bearing, pitch })

/** The view kept, or nothing if there is none or it can't be one. */
export function readView(text: string | null): CameraState | undefined {
  let kept: Record<string, unknown> | null
  try { kept = JSON.parse(text ?? 'null') } catch { return undefined }
  const { lon, lat, zoom, bearing, pitch } = (kept ?? {}) as Record<string, number>
  if (![lon, lat, zoom, bearing, pitch].every(Number.isFinite) || Math.abs(lat) > 90) return undefined
  return { center: { lon, lat }, zoom, bearing, pitch }
}
