import { Activity, Bot, Boxes, Braces, Database, PanelsTopLeft, Workflow } from 'lucide-react'
import type { StackGroupId } from './stack.types'

export const areaIcons = {
  frontend: PanelsTopLeft,
  backend: Braces,
  architecture: Workflow,
  data: Database,
  infrastructure: Boxes,
  ai: Bot,
  quality: Activity,
} satisfies Record<StackGroupId, typeof Activity>
