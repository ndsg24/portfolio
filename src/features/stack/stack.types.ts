export const stackLayerOrder = [
  'infrastructure',
  'architecture',
  'data',
  'methodologies',
  'repositories',
  'backend',
  'frontend',
  'ai',
  'quality',
] as const
export type StackGroupId = (typeof stackLayerOrder)[number]

export type StackGroup = {
  id: StackGroupId
  label: string
  items: string[]
}
