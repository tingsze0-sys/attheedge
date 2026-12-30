import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export function FilmTitle({ title, source }) {
  return (
    <div className="film-title">
      <h1>{title}</h1>
      <a
        className="film-site"
        href={source}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open the project website in a new tab"
      >
        <span>Project site</span>
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
          <path d="M3 13 13 3M3 3H13V13" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </a>
    </div>
  )
}

export function FilmPlayer({ media, title }) {
  const player = useRef(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  return (
    <div className="film-player">
      {started && !failed ? (
        <video
          controls
          onLoadedMetadata={(event) => {
            const video = event.currentTarget
            const reader = video.closest('.vs-document')
            const bounds = video.getBoundingClientRect()
            const viewport = reader.getBoundingClientRect()
            if (bounds.bottom > viewport.bottom || bounds.top < viewport.top) {
              reader.scrollTop += bounds.top - viewport.top - (viewport.height - bounds.height) / 2
            }
          }}
          ref={player}
          playsInline
          poster={media.poster}
          src={media.video}
          aria-label={title}
          onError={() => setFailed(true)}
        />
      ) : (
        <button
          type="button"
          className="film-poster"
          aria-label={(failed ? 'Retry ' : 'Play ') + title}
          onClick={() => {
            // Start playback inside the click gesture so mobile browsers permit audio.
            flushSync(() => {
              setFailed(false)
              setStarted(true)
            })
            const video = player.current
            video.focus({ preventScroll: true })
            video.play().catch(() => {
              if (video.error) setFailed(true)
            })
          }}
        >
          <img src={media.poster} alt="" width="1206" height="678" />
          <span className="film-play">
            <svg viewBox="0 0 22 22" width="19" height="19" aria-hidden="true">
              <path fill="currentColor" d="M5 2 20 11 5 20Z" />
            </svg>
            {failed ? 'Retry' : 'Play film'} <span>{media.duration}</span>
          </span>
        </button>
      )}
    </div>
  )
}

export function ScriptExcerpt({ script }) {
  const [language, setLanguage] = useState('en')
  return (
    <div className="vs-original-rich film-script">
      <header>
        <h2>Script excerpt</h2>
        <div role="group" aria-label="Script language">
          {['en', 'zh'].map((code) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={language === code}
              onClick={() => setLanguage(code)}
            >
              {code === 'en' ? 'EN' : '中文'}
            </button>
          ))}
        </div>
      </header>
      <div lang={language}>
        {script[language].map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </div>
  )
}
