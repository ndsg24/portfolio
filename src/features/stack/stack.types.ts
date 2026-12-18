export const stackLayerOrder = [
  'methodologies',
  'architecture',
  'repositories',
  'data',
  'backend',
  'frontend',
  'ai',
  'quality',
  'infrastructure',
] as const
export type StackGroupId = (typeof stackLayerOrder)[number]

export type StackGroup = {
  id: StackGroupId
  label: string
  items: string[]
}
