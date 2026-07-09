import { useState } from 'react'
import { useAppState, useT } from '../../context/AppState.jsx'
import { languages } from '../../i18n/translations.js'
import { IconAccessibility } from './icons.jsx'

// Always-present floating control so elder and low-vision users can enlarge
// text or raise contrast from any page, before or after signing in.
export default function A11yToggle() {
  const { state, dispatch } = useAppState()
  const t = useT()
  const [open, setOpen] = useState(false)
  const a11y = state.a11y ?? {}

  return (
    <>
      {open && (
        <div className="a11y-panel" role="dialog" aria-label={t('a11y.title')}>
          <h3>{t('a11y.title')}</h3>
          <p>{t('a11y.desc')}</p>
          <div className="a11y-row">
            <span>{t('a11y.largeText')}</span>
            <button
              className="a11y-switch"
              role="switch"
              aria-pressed={!!a11y.largeText}
              aria-label={t('a11y.largeText')}
              onClick={() => dispatch({ type: 'set-a11y', patch: { largeText: !a11y.largeText } })}
            />
          </div>
          <div className="a11y-row">
            <span>{t('a11y.contrast')}</span>
            <button
              className="a11y-switch"
              role="switch"
              aria-pressed={!!a11y.contrast}
              aria-label={t('a11y.contrast')}
              onClick={() => dispatch({ type: 'set-a11y', patch: { contrast: !a11y.contrast } })}
            />
          </div>
          <div className="a11y-row" style={{ display: 'block' }}>
            <span style={{ display: 'block', marginBottom: 6 }}>{t('a11y.language')}</span>
            <div className="a11y-langs">
              {languages.map((l) => (
                <button
                  key={l.id}
                  className={`a11y-lang${(state.lang ?? 'en') === l.id ? ' active' : ''}`}
                  onClick={() => dispatch({ type: 'set-lang', lang: l.id })}
                >
                  {l.native}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      <button
        className="a11y-fab"
        aria-label="Accessibility settings"
        aria-expanded={open}
        title="Accessibility"
        onClick={() => setOpen((o) => !o)}
      >
        <IconAccessibility />
      </button>
    </>
  )
}
