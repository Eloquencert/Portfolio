import type { PortfolioContent } from '../../data/portfolioContent'

export const SECTION_IDS = ['top', 'about', 'work', 'lab', 'contact'] as const

export interface NavSection {
  id: string
  number: string
  label: string
}

export function getNavSections(content: PortfolioContent['navigation']): NavSection[] {
  const labels = [content.start, content.about, content.work, content.lab, content.contact]
  return SECTION_IDS.map((id, index) => ({ id, number: `0${index}`, label: labels[index] }))
}
