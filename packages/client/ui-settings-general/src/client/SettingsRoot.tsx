/**
 * Settings shell root: the sidebar-foot trigger row plus the centered modal
 * panel (figma 501:29947, 1080x700) with the section nav rail. The shell is
 * a pure composition face — every piece of text (trigger label, panel title,
 * close label, sections) arrives from registrants through slots; accessible
 * names resolve to that content (trigger: its own text; dialog:
 * aria-labelledby the title node; close: visually-hidden slot text). Modal
 * open state and the active section id are component-local viewing state;
 * the onboarding coordinator mounts exactly one ordered registrant while the
 * sessions-derived empty-Hero fact is active. Visible dialog chrome belongs
 * to the step, so a mounted-but-deciding step paints nothing here.
 */
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import clsx from 'clsx'
import {
  IconAgentPresetOutline16, IconArchiveOutline20, IconBrowseOutline16, IconCloseOutline16,
  IconCodeOutline16, IconCordisPluginOutline14, IconDataOutline16, IconDownloadOutline16,
  IconGlobeOutline14, IconLinkOutline16, IconListPenOutline16, IconPersonalizationOutline16,
  IconRightUpOutline14, IconSettingsOutline16, IconUserOutline16,
} from '@deepseek-ai/dsh-client-ui-primitives'
import type { IconProps } from '@deepseek-ai/dsh-client-ui-primitives'
import type {
  SettingsRootComponentProps, SettingsSectionRow, SettingsShellCopy,
} from './shell-contract.ts'
import { SETTINGS_GROUPS } from './settings-navigation.ts'
import { SettingsPlaceholderSection } from './SettingsPlaceholderSection.tsx'
import css from './SettingsRoot.module.css'

/** Nav glyph by section id; unknown ids fall back to the settings gear. */
function navIcon(id: string) {
  if (id === 'import') return <IconDownloadOutline16 className={css.navIcon} size={16} />
  if (id === 'profile') return <IconUserOutline16 className={css.navIcon} size={16} />
  if (id === 'appearance') return <IconAppearance className={css.navIcon} size={16} />
  if (id === 'voice') return <IconVoice className={css.navIcon} size={16} />
  if (id === 'models') return <IconDataOutline16 className={css.navIcon} size={16} />
  if (id === 'agent-presets') return <IconAgentPresetOutline16 className={css.navIcon} size={16} />
  if (id === 'pets') return <IconPet className={css.navIcon} size={16} />
  if (id === 'keyboard-shortcuts') return <IconKeyboard className={css.navIcon} size={16} />
  if (id === 'usage-billing') return <IconUsage className={css.navIcon} size={16} />
  if (id === 'account') return <IconAccount className={css.navIcon} size={16} />
  if (id === 'plugins') return <IconPersonalizationOutline16 className={css.navIcon} size={16} />
  if (id === 'browser') return <IconBrowseOutline16 className={css.navIcon} size={16} />
  if (id === 'computer-control') return <IconComputerControl className={css.navIcon} size={16} />
  if (id === 'hooks') return <IconHook className={css.navIcon} size={16} />
  if (id === 'connections') return <IconGlobeOutline14 className={css.navIcon} size={16} />
  if (id === 'git') return <IconGit className={css.navIcon} size={16} />
  if (id === 'environment') return <IconEnvironment className={css.navIcon} size={16} />
  if (id === 'worktrees') return <IconWorktrees className={css.navIcon} size={16} />
  if (id === 'archived-chats') return <IconArchiveOutline20 className={css.navIcon} size={16} />
  return <IconSettingsOutline16 className={css.navIcon} size={16} />
}

function IconAppearance({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M8 1.2V3M8 13v1.8M3.2 8H1.4M14.6 8h-1.8M4.6 4.6L3.3 3.3M12.7 12.7l-1.3-1.3M11.4 4.6l1.3-1.3M3.3 12.7l1.3-1.3" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      <path d="M10.65 8A2.65 2.65 0 1 1 5.35 8a2.65 2.65 0 0 1 5.3 0Z" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  )
}

function IconVoice({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M8 1.6a2.2 2.2 0 0 0-2.2 2.2v4.1a2.2 2.2 0 0 0 4.4 0V3.8A2.2 2.2 0 0 0 8 1.6Z" stroke="currentColor" strokeWidth="1.3" />
      <path d="M3.7 7.4a4.3 4.3 0 0 0 8.6 0M8 11.8v2.6M5.6 14.4h4.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

function IconPet({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M5 6.4c0 .55-.4 1-.9 1s-.9-.45-.9-1 .4-1 .9-1 .9.45.9 1ZM12.8 6.4c0 .55-.4 1-.9 1s-.9-.45-.9-1 .4-1 .9-1 .9.45.9 1Z" fill="currentColor" />
      <path d="M4 11.1c0-2.15 1.78-3.9 4-3.9s4 1.75 4 3.9c0 1.55-1.1 2.9-4 2.9s-4-1.35-4-2.9Z" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5.1 4.3c-.7-1.15-1.65-1.75-2.45-1.3-.78.44-.72 1.57.04 2.7M10.9 4.3c.7-1.15 1.65-1.75 2.45-1.3.78.44.72 1.57-.04 2.7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

function IconKeyboard({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M2.2 4.1h11.6v7.8H2.2V4.1Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M4.1 6.3h.01M6.1 6.3h.01M8.1 6.3h.01M10.1 6.3h.01M12.1 6.3h.01M4.1 8.2h.01M6.1 8.2h.01M8.1 8.2h.01M10.1 8.2h.01M5.1 10.1h5.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

function IconUsage({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} className={className} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M2 11.8a6.2 6.2 0 1 1 12 0" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      <path d="M8 8.2 11.1 5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      <path d="M8.8 8a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0Z" fill="currentColor" />
    </svg>
  )
}

function IconAccount({ size = 16, className }: IconProps) {
  return <IconCordisPluginOutline14 size={size} className={className} />
}

function IconComputerControl({ size = 16, className }: IconProps) {
  return <IconCodeOutline16 size={size} className={className} />
}

function IconHook({ size = 16, className }: IconProps) {
  return <IconListPenOutline16 size={size} className={className} />
}

function IconGit({ size = 16, className }: IconProps) {
  return <IconLinkOutline16 size={size} className={className} />
}

function IconEnvironment({ size = 16, className }: IconProps) {
  return <IconSettingsOutline16 size={size} className={className} />
}

function IconWorktrees({ size = 16, className }: IconProps) {
  return <IconRightUpOutline14 size={size} className={className} />
}

type PanelProps = {
  rows: readonly SettingsSectionRow[]
  renderSlot: SettingsRootComponentProps['renderSlot']
  copy: SettingsShellCopy
  activeId: string | undefined
  onSelect: (id: string) => void
  onClose: () => void
}

function groupedRows(rows: readonly SettingsSectionRow[]) {
  return SETTINGS_GROUPS
    .map(group => ({ group, rows: rows.filter(row => row.group === group.id) }))
    .filter(group => group.rows.length > 0)
}

/**
 * The modal layer: full-viewport mask + centered panel. Close paths: the
 * header button, a mask click, and document-level Escape (mounted only while
 * open, so the listener lifetime is the panel's).
 */
function SettingsPanel({ rows, renderSlot, copy, activeId, onSelect, onClose }: PanelProps) {
  // Entries can unmount underneath the requested id, so the render-time
  // projection falls back to the first row when the id is gone.
  const active = rows.find(r => r.id === activeId) ?? rows[0]
  const titleId = useId()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => { document.removeEventListener('keydown', onKeyDown) }
  }, [onClose])

  // Baseline focus management: entering the dialog lands on the close button.
  const closeButton = useRef<HTMLButtonElement | null>(null)
  useEffect(() => { closeButton.current?.focus() }, [])

  return (
    <div className={css.overlay} role="presentation">
      <div className={css.mask} aria-hidden="true" onClick={onClose} />
      <div className={css.panel} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <nav className={css.nav}>
          <div className={css.brandBlock}>
            <img className={css.brandLogo} src="/deepseek-whale.png" alt="" />
            <div className={css.navTitle} id={titleId}>{renderSlot('settings.header', {})}</div>
          </div>
          {groupedRows(rows).map(({ group, rows: groupRows }) => (
            <div key={group.id} className={css.navGroup}>
              <div className={css.groupLabel}>{copy.groupLabels[group.id]}</div>
              <div className={css.navList}>
                {groupRows.map(row => (
                  <button
                    key={row.id}
                    type="button"
                    className={clsx(css.navCell, row.id === active?.id && css.active)}
                    aria-current={row.id === active?.id ? 'true' : undefined}
                    onClick={() => { onSelect(row.id) }}
                  >
                    {navIcon(row.id)}
                    <span className={css.navLabel}>{row.label}</span>
                    {row.id === 'account' && <IconRightUpOutline14 className={css.externalIcon} size={12} />}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className={css.content}>
          <div className={css.header}>
            <div className={css.actions}>{renderSlot('settings.action', {})}</div>
            <button ref={closeButton} type="button" className={css.close} onClick={onClose}>
              <IconCloseOutline16 size={14} />
              <span className={css.hiddenLabel}>{renderSlot('settings.close', {})}</span>
            </button>
          </div>
          <div className={css.options}>
            {active !== undefined && active.hasSection
              ? renderSlot('settings.section', { close: onClose }, { only: active.id })
              : active !== undefined && (
                <SettingsPlaceholderSection
                  row={active}
                  copy={copy.placeholder}
                />
              )}
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Render the settings trigger and panel.
 * @param props - composed slot props (contract/slots.ts).
 * @returns the settings shell element tree.
 */
export function SettingsRoot(props: SettingsRootComponentProps) {
  const { wide, useSections, useOnboardingSteps, useSessions, renderSlot, copy } = props
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | undefined>(undefined)
  const [completedOnboarding, setCompletedOnboarding] = useState<ReadonlySet<string>>(() => new Set())
  const close = useCallback(() => {
    setOpen(false)
    setActiveId(undefined)
  }, [])
  const openSection = useCallback((id: string) => {
    setActiveId(id)
    setOpen(true)
  }, [])

  // The ledger tick keeps the nav rows fresh: registrants re-register with
  // freshly localized text on locale change, and the trigger/header/close
  // seats re-render through their own outlets' subscriptions.
  const rows = useSections(s => s)
  const onboardingSteps = useOnboardingSteps(s => s)
  const onboardingActive = useSessions(state =>
    state.phase === 'ready'
    && (state.current === undefined || state.byId[state.current]?.blank === true))
  const onboardingStep = onboardingActive
    ? onboardingSteps.find(step => !completedOnboarding.has(step.id))
    : undefined

  useEffect(() => {
    if (onboardingActive) return
    setCompletedOnboarding(new Set())
  }, [onboardingActive])

  const completeOnboardingStep = useCallback((id: string) => {
    setCompletedOnboarding((previous) => {
      if (previous.has(id)) return previous
      return new Set([...previous, id])
    })
  }, [])

  return (
    <>
      <button
        type="button"
        className={clsx(css.trigger, !wide && css.rail)}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => { setOpen(true) }}
      >
        {renderSlot('settings.trigger', { wide })}
      </button>
      {open && (
        <SettingsPanel
          rows={rows}
          renderSlot={renderSlot}
          copy={copy}
          activeId={activeId}
          onSelect={setActiveId}
          onClose={close}
        />
      )}
      {/* Dialog chrome and `#root` inert ownership live inside each step's
          visible branch. A step still deciding (private facts loading)
          renders null, so nothing paints or blocks while it decides. */}
      {onboardingStep !== undefined && renderSlot('settings.onboarding', {
        stepId: onboardingStep.id,
        complete: () => { completeOnboardingStep(onboardingStep.id) },
        openSection,
      }, { only: onboardingStep.id })}
    </>
  )
}
