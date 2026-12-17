import type { Role } from '../features/experience/experience.types'
import type { WorkflowStep } from '../features/principles/principles.types'
import type { StackGroup } from '../features/stack/stack.types'
import type { LanguageCode } from '../shared/types'

type ContentByKey = { roles: Role[]; 'principles.items': WorkflowStep[]; 'stack.groups': StackGroup[] }

export type PortfolioTranslator = {
  (key: string): string
  <K extends keyof ContentByKey>(
    key: K,
    options: { lng?: LanguageCode; returnObjects: true },
  ): ContentByKey[K]
}

export type PortfolioContent = {
  principles: WorkflowStep[]
  roles: Role[]
  stackGroups: StackGroup[]
}
