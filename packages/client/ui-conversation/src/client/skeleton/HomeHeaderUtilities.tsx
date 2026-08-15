/** Codex-style home chrome utilities: summary, bottom panel, and side panel toggles. */
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import clsx from 'clsx'
import {
  IconDataOutline16, IconListPenOutline16, IconPanelLeftOutline16, Tooltip,
} from '@deepseek-ai/dsh-client-ui-primitives'
import type { InjectFace, PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import type { ConversationKey } from '../locales.ts'
import css from './HomeHeaderUtilities.module.css'

export type HomeUtilityId = 'pinned-summary' | 'bottom-panel' | 'side-panel'

export interface HomeHeaderUtilitiesInjected {
  openSidePanel: () => void
  closeSidePanel: () => void
}

export interface HomeShellToggleEventDetail {
  id: HomeUtilityId
  active: boolean
}

export interface HomeSidePanelStateEventDetail {
  open: boolean
}

export interface ReservedBottomPanelEntry {
  id: string
  titleKey: ConversationKey
  bodyKey: ConversationKey
}

const BOTTOM_PANEL_ENTRIES: readonly ReservedBottomPanelEntry[] = [
  { id: 'terminal', titleKey: 'home.bottomPanel.terminal', bodyKey: 'home.bottomPanel.terminal.desc' },
  { id: 'activity', titleKey: 'home.bottomPanel.activity', bodyKey: 'home.bottomPanel.activity.desc' },
  { id: 'ports', titleKey: 'home.bottomPanel.ports', bodyKey: 'home.bottomPanel.ports.desc' },
]

function emitToggle(id: HomeUtilityId, active: boolean): void {
  window.dispatchEvent(new CustomEvent<HomeShellToggleEventDetail>('dsh/home-shell-toggle', {
    detail: { id, active },
  }))
}

function emitSidePanelState(open: boolean): void {
  window.dispatchEvent(new CustomEvent<HomeSidePanelStateEventDetail>('dsh/side-panel-state', {
    detail: { open },
  }))
}

function sidePanelLooksOpen(): boolean {
  if (typeof document === 'undefined') return false
  return document.querySelector('[data-details-collapsed="true"]') === null
}

function UtilityButton({
  label, pressed, onClick, children,
}: {
  label: string
  pressed: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <Tooltip label={label} side="bottom" delayMs={500}>
      <button
        type="button"
        className={clsx(css.button, pressed && css.buttonActive)}
        aria-label={label}
        aria-pressed={pressed}
        onClick={onClick}
      >
        {children}
      </button>
    </Tooltip>
  )
}

export type HomeHeaderUtilitiesProps =
  PropsRuntime<'conversation.session.header.utilities'>
  & InjectFace<HomeHeaderUtilitiesInjected>
  & PropsLocale<'conversation'>

export function HomeHeaderUtilities({
  t, openSidePanel, closeSidePanel,
}: HomeHeaderUtilitiesProps) {
  const [summaryOpen, setSummaryOpen] = useState(false)
  const [bottomOpen, setBottomOpen] = useState(false)
  const [sidePanelOpen, setSidePanelOpen] = useState(sidePanelLooksOpen)

  useEffect(() => {
    setSidePanelOpen(sidePanelLooksOpen())
    const onState = (event: Event) => {
      setSidePanelOpen(Boolean((event as CustomEvent<HomeSidePanelStateEventDetail>).detail?.open))
    }
    window.addEventListener('dsh/side-panel-state', onState)
    return () => { window.removeEventListener('dsh/side-panel-state', onState) }
  }, [])

  const toggleSummary = () => {
    setSummaryOpen((open) => {
      emitToggle('pinned-summary', !open)
      return !open
    })
  }
  const toggleBottom = () => {
    setBottomOpen((open) => {
      emitToggle('bottom-panel', !open)
      return !open
    })
  }
  const toggleSidePanel = () => {
    setSidePanelOpen((open) => {
      const next = !open
      if (next) openSidePanel()
      else closeSidePanel()
      emitSidePanelState(next)
      emitToggle('side-panel', next)
      return next
    })
  }

  return (
    <>
      <div className={css.controls}>
        <UtilityButton label={t('home.summary.toggle')} pressed={summaryOpen} onClick={toggleSummary}>
          <IconListPenOutline16 size={16} />
        </UtilityButton>
        <UtilityButton label={t('home.bottomPanel.toggle')} pressed={bottomOpen} onClick={toggleBottom}>
          <IconDataOutline16 size={16} />
        </UtilityButton>
        <UtilityButton label={t('home.sidePanel.toggle')} pressed={sidePanelOpen} onClick={toggleSidePanel}>
          <IconPanelLeftOutline16 className={css.sideIcon} size={16} />
        </UtilityButton>
      </div>

      {summaryOpen && (
        <aside className={css.summary} aria-label={t('home.summary.title')}>
          <div className={css.surfaceLabel}>{t('home.surface.reserved')}</div>
          <strong>{t('home.summary.title')}</strong>
          <p>{t('home.summary.desc')}</p>
        </aside>
      )}

      {bottomOpen && (
        <aside className={css.bottomPanel} aria-label={t('home.bottomPanel.title')}>
          <div className={css.bottomHeader}>
            <div>
              <div className={css.surfaceLabel}>{t('home.surface.reserved')}</div>
              <strong>{t('home.bottomPanel.title')}</strong>
            </div>
            <button type="button" className={css.textButton} onClick={toggleBottom}>
              {t('home.panel.close')}
            </button>
          </div>
          <div className={css.bottomGrid}>
            {BOTTOM_PANEL_ENTRIES.map(entry => (
              <section key={entry.id} className={css.bottomItem}>
                <strong>{t(entry.titleKey)}</strong>
                <p>{t(entry.bodyKey)}</p>
              </section>
            ))}
          </div>
        </aside>
      )}
    </>
  )
}
