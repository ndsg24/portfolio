export type WorkflowStep = {
  id: 'discover' | 'plan' | 'build' | 'deliver'
  title: string
  description: string
}
