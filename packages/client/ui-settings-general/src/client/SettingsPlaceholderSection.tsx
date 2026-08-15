import type { SettingsSectionRow } from './shell-contract.ts'
import css from './SettingsPlaceholderSection.module.css'

export interface SettingsPlaceholderSectionCopy {
  title: string
  caption: string
}

export interface SettingsPlaceholderSectionProps {
  row: SettingsSectionRow
  copy: SettingsPlaceholderSectionCopy
}

export function SettingsPlaceholderSection({ row, copy }: SettingsPlaceholderSectionProps) {
  return (
    <section className={css.section} aria-label={row.label}>
      <div className={css.heading}>
        <div>
          <p className={css.caption}>{copy.caption}</p>
          <h2>{row.label}</h2>
        </div>
      </div>
      <p className={css.summary}>{row.summary ?? copy.title}</p>
      <div className={css.actions}>
        {(row.actions ?? []).map(action => (
          <button key={action.id} type="button" className={css.action}>
            <span>{action.label}</span>
            {action.status !== undefined && <small>{action.status}</small>}
          </button>
        ))}
      </div>
    </section>
  )
}
