/**
 * Published figures of the real thing a model shows, `specs` in
 * catalog/models: what a data sheet, a ride database or a listing gives, not
 * what was measured on the model. The viewer shows them beside the model's own.
 */
import type { ModelType } from './catalog'

type Spec = { label: string; unit?: string; /** The types it makes sense for; any when absent. */ types?: ModelType[]; whole?: true; text?: true }

export const SPECS = {
  design: { label: 'Design', text: true },
  height: { label: 'Height', unit: 'm' },
  length: { label: 'Length', unit: 'm' },
  speed: { label: 'Top speed', unit: 'km/h', types: ['coaster', 'ride'] },
  inversions: { label: 'Inversions', whole: true, types: ['coaster'] },
  drops: { label: 'Drops', whole: true, types: ['coaster', 'ride'] },
  cars: { label: 'Cars per train', whole: true, types: ['coaster', 'ride'] },
  cabins: { label: 'Cabins', whole: true, types: ['ride'] },
  span: { label: 'Main span', unit: 'm', types: ['bridge'] },
  floors: { label: 'Floors', whole: true, types: ['building', 'tower'] },
  capacity: { label: 'Capacity', whole: true, types: ['stadium', 'building'] },
  opened: { label: 'Opened', whole: true },
} as const satisfies Record<string, Spec>

export type SpecKey = keyof typeof SPECS
export type Specs = { [K in SpecKey]?: (typeof SPECS)[K] extends { text: true } ? string : number }

/** What is wrong with a model's `specs`, for messages; nothing when they are fine. */
export function specProblems(specs: unknown, type: ModelType = 'landmark'): string[] {
  if (!specs || typeof specs !== 'object' || Array.isArray(specs)) return ['specs must be an object']
  const problems: string[] = []
  for (const [key, value] of Object.entries(specs)) {
    const spec: Spec | undefined = Object.hasOwn(SPECS, key) ? SPECS[key as SpecKey] : undefined
    if (!spec) problems.push(`specs.${key} is not one of ${Object.keys(SPECS).join(', ')}`)
    else if (spec.types && !spec.types.includes(type)) problems.push(`specs.${key} is for a ${spec.types.join(' or ')}, not a ${type}`)
    else if (spec.text) { if (typeof value !== 'string' || !value.trim()) problems.push(`specs.${key} must be text`) }
    else if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || (spec.whole && !Number.isInteger(value)))
      problems.push(`specs.${key} must be a ${spec.whole ? 'whole ' : ''}number${spec.unit ? ` in ${spec.unit}` : ''}`)
  }
  return problems
}

/** A figure as people read it. Years have no thousands separator. */
export function specText(key: SpecKey, value: string | number): string {
  const { unit } = SPECS[key] as Spec
  if (typeof value === 'string' || key === 'opened') return String(value)
  return `${value.toLocaleString(undefined, { maximumFractionDigits: 1 })}${unit ? ` ${unit}` : ''}`
}
