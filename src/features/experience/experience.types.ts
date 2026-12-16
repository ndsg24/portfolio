export type CompanyId =
  | 'amaris'
  | 'esmax'
  | 'cencosud-itx'
  | 'cencosud'
  | 'ripley'
  | 'falabella-logistics'
  | 'kti'

type ProjectId =
  | 'esmax-benefits'
  | 'itx-lead'
  | 'itx-store-operations'
  | 'cencosud-unify'
  | 'ripley-marketplace'
  | 'ripley-loyalty'
  | 'falabella-atlas'
  | 'kti-apps'

export type Role = {
  company: string
  companyId: CompanyId
  period: string
  title: string
  stages: {
    id: ProjectId
    aliases?: ProjectId[]
    contributions: string[]
    assignment?: {
      client: CompanyId
      period: string
      title: string
    }
  }[]
}

export type ExperienceStop = {
  role: Role
  stage: Role['stages'][number]
  title: string
}
