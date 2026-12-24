import { ArrowUpRight } from 'lucide-react'
import { SOCIAL_LINKS } from '../../data/contacts'

export function SocialLinks() {
  return (
    <ul className="social-links">
      {SOCIAL_LINKS.map(({ label, url }) => (
        <li key={label}>
          <a href={url} target="_blank" rel="noreferrer">
            {label}<ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
