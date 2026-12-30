// Section links, project switching, and the phone category menu.
import { CategoryGlassSurface } from './glass.jsx'
import { categories, pad, portfolioRoutes } from './catalog.js'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
function SlidingNav({ area, children }) {
  let navRef = useRef(null)
  let [r, i] = useState({
    left: 0,
    width: 0,
  })
  let [a, o] = useState(false)
  useEffect(() => {
    let e = requestAnimationFrame(() => o(true))
    return () => cancelAnimationFrame(e)
  }, [])
  useLayoutEffect(() => {
    let e = navRef.current
    if (!e) return
    let t = () => {
      let t = e.querySelector('button[aria-current="page"]')
      if (!t) return
      let n = {
        left: t.offsetLeft,
        width: t.offsetWidth,
      }
      i((e) => (e.left === n.left && e.width === n.width ? e : n))
    }
    t()
    let r = new ResizeObserver(t)
    r.observe(e)
    e.querySelectorAll('button').forEach((e) => r.observe(e))
    return () => r.disconnect()
  }, [area])
  return (
    <nav ref={navRef} aria-label="Portfolio sections">
      <span
        className="vs-nav-indicator"
        aria-hidden="true"
        style={{
          width: r.width,
          transition: a ? void 0 : 'none',
          transform: 'translateX(' + r.left + 'px)',
          visibility: r.width ? 'visible' : 'hidden',
        }}
      />
      {children}
    </nav>
  )
}
function standaloneProjectTitle(title) {
  return String(title || '').replace(/\s*[:：]\s*$/u, '')
}
function ProjectRail({ items, activeId, onSelect, label }) {
  if (items.length < 2) return null
  let activeIndex = items.findIndex((e) => e.id === activeId)
  let currentItem = items[activeIndex] || items[0]
  return (
    <div className="vs-project-rail">
      <div className="vs-project-rail-heading">
        <span className="vs-project-count">
          {pad(activeIndex + 1)}
          {' / '}
          {pad(items.length)}
        </span>
        <span className="vs-project-current-name">{standaloneProjectTitle(currentItem?.title)}</span>
      </div>
      <div
        className="vs-project-track"
        aria-label={label}
        onKeyDown={(t) => {
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(t.key)) return
          let r = Array.from(t.currentTarget.querySelectorAll('button'))
          let i = r.indexOf(t.target)
          if (i < 0) return
          t.preventDefault()
          let a =
            t.key === 'Home'
              ? 0
              : t.key === 'End'
                ? items.length - 1
                : (i + (t.key === 'ArrowRight' ? 1 : -1) + items.length) % items.length
          r[a]?.focus({
            preventScroll: true,
          })
          onSelect(items[a])
        }}
      >
        {items.map((e) => (
          <button
            key={e.id}
            type="button"
            aria-label={'Switch to ' + standaloneProjectTitle(e.title)}
            aria-pressed={activeId === e.id}
            onClick={() => onSelect(e)}
          >
            <span className="vs-project-tick" aria-hidden="true" />
            <span className="vs-project-tip" aria-hidden="true">
              {standaloneProjectTitle(e.title)}
            </span>
            <span className="vs-project-category" aria-hidden="true">
              {e.category || (label === 'Switch essays' ? 'Writing' : '')}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
function portfolioRoute(path) {
  let normalized = (path || '/').replace(/\/+$/, '').toLowerCase() || '/'
  return portfolioRoutes.find((e) => e.path.toLowerCase() === normalized) || portfolioRoutes[0]
}
function Mark({ active = false }) {
  return (
    <span className={'vs-mark ' + (active ? 'is-active' : '')} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  )
}
function Visual({ p: project, detail = false, sampleForGlass = false }) {
  let r = useRef(null)
  let [i, a] = useState(null)
  let o = sampleForGlass && !!project.video && project.video !== i
  useEffect(() => {
    let t = r.current
    if (t) return (project.autoplay === false ? t.pause() : t.play().catch(() => {}), () => t.pause())
  }, [project.video, project.mediaMode, project.autoplay, o])
  let s = typeof project.cover == 'string' ? project.cover : project.cover?.src
  let u = project.mediaMode === 'Video' && project.video
  let d = project.mediaMode === 'Image' && s ? s : project.image
  return (
    <div
      className={'vs-visual ' + (detail ? 'is-detail' : '')}
      style={{
        background: project.bg || 'transparent',
      }}
    >
      {u ? (
        <video
          key={project.video + (o ? '-sample' : '-display')}
          ref={r}
          crossOrigin={o ? 'anonymous' : void 0}
          onError={o ? () => a(project.video) : void 0}
          src={project.video}
          poster={s || project.image || void 0}
          autoPlay={project.autoplay !== false}
          loop
          muted
          playsInline
          controls={detail}
          preload={detail ? 'metadata' : 'auto'}
          style={{
            width: '100%',
            height: '100%',
            objectFit: project.fit || 'contain',
          }}
        />
      ) : d ? (
        <img
          loading={detail ? 'eager' : 'lazy'}
          src={d}
          srcSet={project.mediaMode === 'Image' ? project.cover?.srcSet : void 0}
          alt={project.cover?.alt || project.title}
          style={{
            objectFit: project.fit || 'contain',
            padding: 0,
          }}
        />
      ) : null}
    </div>
  )
}
function defaultSections(e) {
  return e.abstract
    ? [
        {
          title: 'Abstract',
          body: e.abstract,
          images: [],
        },
        {
          title: 'Topics',
          body: e.topics.join('\n'),
          images: [],
        },
        {
          title: 'Full essay',
          body: e.date + ' · ' + e.length,
          images: [],
        },
      ]
    : [
        {
          title: 'Context',
          body: e.context,
          images: [],
        },
        {
          title: 'Approach',
          body: e.approach,
          images: [],
        },
        {
          title: 'Selected visuals',
          body: '',
          images: [],
          showCover: true,
        },
      ]
}
function PhoneProjectFilter({ value, count, onChange }) {
  let [r, i] = useState(false)
  let [a, o] = useState({
    above: false,
    height: 244,
  })
  let s = useRef(null)
  let u = useRef(null)
  let d = useRef(null)
  let f = useId()
  let m = ['All', ...categories]
  let h = (e) => (e === 'All' ? 'All projects' : e)
  let g = () => {
    i(false)
    s.current?.focus({
      preventScroll: true,
    })
  }
  useLayoutEffect(() => {
    if (!r) return
    let e = s.current
    let t = e?.ownerDocument.defaultView
    if (!e || !t) return
    let n = e.ownerDocument
    let a = () => {
      let n = e.getBoundingClientRect()
      let r = t.visualViewport?.offsetTop ?? 0
      let a = r + (t.visualViewport?.height ?? t.innerHeight)
      if (!n.width || n.bottom <= r || n.top >= a) {
        i(false)
        return
      }
      let s = a - n.bottom - 70
      let u = n.top - r - 8
      let d = s < 236 && u > s
      let f = Math.max(44, Math.min(244, (d ? u : s) - 6))
      o((e) =>
        e.above === d && e.height === f
          ? e
          : {
              above: d,
              height: f,
            },
      )
    }
    let f = (e) => {
      u.current?.contains(e.target) || i(false)
    }
    a()
    d.current?.querySelector('[aria-checked="true"]')?.focus({
      preventScroll: true,
    })
    n.addEventListener('pointerdown', f, true)
    t.addEventListener('scroll', a, {
      capture: true,
      passive: true,
    })
    t.addEventListener('resize', a)
    t.visualViewport?.addEventListener('resize', a)
    return () => {
      n.removeEventListener('pointerdown', f, true)
      t.removeEventListener('scroll', a, true)
      t.removeEventListener('resize', a)
      t.visualViewport?.removeEventListener('resize', a)
    }
  }, [r])
  return (
    <div
      className="vs-phone-project-filter"
      ref={u}
      data-open={r || void 0}
      onKeyDownCapture={(e) => {
        e.currentTarget.dataset.keyboard = 'true'
      }}
      onPointerDownCapture={(e) => {
        delete e.currentTarget.dataset.keyboard
      }}
      onBlur={(e) => {
        e.currentTarget.contains(e.relatedTarget) || i(false)
      }}
    >
      <button
        className="vs-category-trigger"
        ref={s}
        type="button"
        aria-haspopup="menu"
        aria-expanded={r}
        aria-controls={r ? f : void 0}
        aria-label={'Filter projects by category: ' + h(value) + ' / ' + count(value)}
        onClick={() => i((e) => !e)}
        onKeyDown={(e) => {
          ;(e.key === 'ArrowDown' || e.key === 'ArrowUp') && (e.preventDefault(), i(true))
        }}
      >
        <span>
          {h(value)}
          {' / '}
          {count(value)}
        </span>
      </button>
      <CategoryGlassSurface
        open={r}
        above={a.above}
        menuRef={d}
        id={f}
        scene={'project-filter-' + value}
        onKeyDown={(e) => {
          let t = Array.from(d.current?.querySelectorAll('[role="menuitemradio"]') || [])
          if (!t.length) return
          let n = t.indexOf(e.target)
          let r
          switch (e.key) {
            case 'Escape':
              e.preventDefault()
              e.stopPropagation()
              g()
              return
            case 'ArrowDown':
              r = (n + 1) % t.length
              break
            case 'ArrowUp':
              r = (n - 1 + t.length) % t.length
              break
            case 'Home':
              r = 0
              break
            case 'End':
              r = t.length - 1
              break
            default:
              if (
                e.key.length !== 1 ||
                e.ctrlKey ||
                e.metaKey ||
                e.altKey ||
                ((r = m.findIndex((t) => h(t).toLowerCase().startsWith(e.key.toLowerCase()))), r < 0)
              )
                return
          }
          e.preventDefault()
          t[r].focus({
            preventScroll: true,
          })
          let i = t[r].parentElement
          if (i && i.scrollHeight > i.clientHeight) {
            let e = t[r].getBoundingClientRect()
            let n = i.getBoundingClientRect()
            e.bottom > n.bottom
              ? (i.scrollTop += e.bottom - n.bottom)
              : e.top < n.top && (i.scrollTop += e.top - n.top)
          }
        }}
      >
        <div
          className="vs-category-options"
          role="none"
          style={{
            maxHeight: a.height,
          }}
        >
          {m.map((r) => (
            <button
              key={r}
              type="button"
              role="menuitemradio"
              aria-checked={r === value}
              tabIndex={-1}
              onClick={() => {
                onChange(r)
                g()
              }}
            >
              <span>{h(r)}</span>
              <span className="vs-category-count">{count(r)}</span>
              <span className="vs-category-check" aria-hidden="true" />
            </button>
          ))}
        </div>
      </CategoryGlassSurface>
    </div>
  )
}
export {
  Mark,
  PhoneProjectFilter,
  ProjectRail,
  SlidingNav,
  Visual,
  defaultSections,
  portfolioRoute,
  standaloneProjectTitle,
}
