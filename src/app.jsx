// The current page, reader and browser history share the same route table.
import { ContentRail, PushDocument, readerNavigationOffset } from './reader.jsx'
import { Publication, alignLFDocument } from './publication.jsx'
import {
  Mark,
  ProjectRail,
  defaultSections,
  portfolioRoute,
  standaloneProjectTitle,
} from './navigation.jsx'
import { PortfolioLoadingStatus, usePortfolioLoading } from './loading.jsx'
import { baseEssays, baseWorks, pad, portfolioHistoryKey, portfolioRoutes } from './catalog.js'
import { preservedPages } from './layouts.js'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
function useMobileCaseSurface(rootRef, open, staticView) {
  useLayoutEffect(() => {
    if (!open || staticView) return
    let r = rootRef.current
    let i = r?.ownerDocument.defaultView
    if (!r || !i) return
    let a = ['--vs-case-top', '--vs-case-left', '--vs-case-width', '--vs-case-height'].map((e) => ({
      name: e,
      value: r.style.getPropertyValue(e),
      priority: r.style.getPropertyPriority(e),
    }))
    let o = r.getAttribute('data-case-edge-mode')
    let s = r.style.getPropertyValue('position')
    let u = r.style.getPropertyPriority('position')
    let d = false
    let f = 0
    let m = () => {
      d &&= (s ? r.style.setProperty('position', s, u) : r.style.removeProperty('position'), false)
    }
    let h = () => {
      o === null ? r.removeAttribute('data-case-edge-mode') : r.setAttribute('data-case-edge-mode', o)
      m()
    }
    let g = (e, t) => {
      let n = `${Math.round(t * 100) / 100}px`
      r.style.getPropertyValue(e) !== n && r.style.setProperty(e, n)
    }
    let _ = () => {
      if (((f = 0), r.clientWidth < 1 || r.clientWidth > 650)) {
        h()
        return
      }
      let e = i.visualViewport
      if (e && Math.abs(e.scale - 1) > 0.01) return
      let t = e?.width || i.innerWidth
      let n = e?.height || i.innerHeight
      if (t <= 0 || n <= 0) return
      i.getComputedStyle(r).position === 'static' &&
        (r.style.setProperty('position', 'relative'), (d = true))
      let a = r.getBoundingClientRect()
      let o = a.width / r.offsetWidth || 1
      let s = a.height / r.offsetHeight || 1
      g('--vs-case-left', ((e?.offsetLeft || 0) - a.left) / o - r.clientLeft + r.scrollLeft)
      g('--vs-case-top', ((e?.offsetTop || 0) - a.top) / s - r.clientTop + r.scrollTop)
      g('--vs-case-width', t / o)
      g('--vs-case-height', n / s)
      r.setAttribute('data-case-edge-mode', 'document')
    }
    let v = (e) => {
      let t = e?.target
      ;(t instanceof Element && t.closest('.vs-overlay')) || (f ||= i.requestAnimationFrame(_))
    }
    let y = typeof ResizeObserver < 'u' ? new ResizeObserver(() => v()) : null
    y?.observe(r)
    i.addEventListener('scroll', v, true)
    i.addEventListener('resize', v)
    i.visualViewport?.addEventListener('resize', v)
    i.visualViewport?.addEventListener('scroll', v)
    _()
    v()
    return () => {
      i.cancelAnimationFrame(f)
      y?.disconnect()
      i.removeEventListener('scroll', v, true)
      i.removeEventListener('resize', v)
      i.visualViewport?.removeEventListener('resize', v)
      i.visualViewport?.removeEventListener('scroll', v)
      h()
      a.forEach(({ name: e, value: t, priority: n }) => {
        t ? r.style.setProperty(e, t, n) : r.style.removeProperty(e)
      })
    }
  }, [open, staticView, rootRef])
}
function Portfolio(settings) {
  let makeProject = (t) => ({
    ...t,
    ...(settings[t.id] || {}),
    id: t.id,
    category: t.category,
    subtitle: settings[t.id]?.subtitle || t.subtitle,
    title:
      t.category === 'Spatial'
        ? (settings[t.id]?.title || t.title).replace(/:?\s*$/, ':')
        : settings[t.id]?.title || t.title,
    link: (settings[t.id] || {}).sourcePage || t.link,
    sections: preservedPages[t.id]?.sections || [],
    layoutContent: (settings[t.id] || {}).layoutContent || preservedPages[t.id]?.blocks || [],
  })
  let works = baseWorks.map(makeProject)
  let essays = baseEssays.map(makeProject)
  let hero = settings.hero || {}
  let windowStyle = settings.windowStyle || {}
  let entry = portfolioRoute(settings.entryPath)
  let [area, setArea] = useState(entry.area)
  let [filter, setFilter] = useState('All')
  let [opened, setOpened] = useState(
    () => [...works, ...essays].find((e) => e.id === entry.project) || null,
  )
  let [activeSection, setSection] = useState(0)
  let [contentsOpen, setContentsOpen] = useState(false)
  const staticView = false
  // The print layout has a 1440 px reference width. When changing sections,
  // measure the incoming sheet on that grid before restoring the device viewport.
  useLayoutEffect(() => {
    const viewport = document.querySelector('meta[name="viewport"]')
    const previous = viewport.content
    viewport.content = 'width=device-width, initial-scale=1, viewport-fit=cover'
    return () => {
      viewport.content = previous
    }
  }, [area])
  const library = useRef(null)
  library.current = {
    area: area,
    opened: opened,
    works: works,
    essays: essays,
  }
  const restorePosition = useRef(null)
  function setPageTitle(route) {
    const { works, essays } = library.current
    const project = [...works, ...essays].find((item) => item.id === route.project)
    if (route.area === 'Info') document.title = 'Info · ' + settings.infoContent.name
    else if (route.area === 'Work' && !project) document.title = 'blank space · Szewa Ting'
    else document.title = (project?.title || route.area) + ' · blank space'
  }
  useLayoutEffect(() => {
    let t = portfolioRoute(window.location.pathname)
    setPageTitle(t)
    let n = library.current
    if (
      (setArea(t.area),
      setOpened([...n.works, ...n.essays].find((e) => e.id === t.project) || null),
      setFilter('All'),
      setSection(0),
      setContentsOpen(false),
      staticView)
    )
      return
    window.history.replaceState(
      {
        ...window.history.state,
        [portfolioHistoryKey]: {
          path: t.path,
          x: window.scrollX,
          y: window.scrollY,
        },
      },
      '',
      t.path === '/' ? '/' + window.location.search + window.location.hash : window.location.href,
    )
    let r = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    let i = (e) => {
      let t = e.state?.[portfolioHistoryKey]
      if (!t) return
      e.stopImmediatePropagation()
      let n = portfolioRoute(t.path)
      let r = library.current
      restorePosition.current = {
        x: t.x || 0,
        y: t.y || 0,
      }
      setArea(n.area)
      setOpened([...r.works, ...r.essays].find((e) => e.id === n.project) || null)
      setSection(0)
      setContentsOpen(false)
      setPageTitle(n)
    }
    window.addEventListener('popstate', i, true)
    return () => {
      window.removeEventListener('popstate', i, true)
      window.history.scrollRestoration = r
    }
  }, [settings.entryPath, staticView])
  useLayoutEffect(() => {
    let e = restorePosition.current
    e &&
      ((restorePosition.current = null),
      window.scrollTo({
        left: e.x,
        top: e.y,
        behavior: 'instant',
      }))
  }, [area, opened?.id])
  let navigate = (e, t) => {
    if (staticView) return
    let n = portfolioRoutes.find((n) => (t ? n.project === t : !n.project && n.area === e))
    if (!n) return
    let r = window.history.state?.[portfolioHistoryKey]
    r?.path !== n.path &&
      (window.history.replaceState(
        {
          ...window.history.state,
          [portfolioHistoryKey]: {
            ...r,
            x: window.scrollX,
            y: window.scrollY,
          },
        },
        '',
      ),
      window.history.pushState(
        {
          ...window.history.state,
          [portfolioHistoryKey]: {
            path: n.path,
            x: e === area ? window.scrollX : 0,
            y: e === area ? window.scrollY : 0,
          },
        },
        '',
        n.path,
      ),
      setPageTitle(n))
  }
  let [phone, setPhone] = useState(false)
  let rootRef = useRef(null)
  let documentRef = useRef(null)
  let dialogRef = useRef(null)
  let openerRef = useRef(null)
  useMobileCaseSurface(rootRef, !!opened, staticView)
  useLayoutEffect(() => {
    let e = rootRef.current
    if (!e) return
    let t = -1
    let n = () => {
      let n = e.clientWidth
      if (n < 1 || n === t) return
      t = n
      let r = n <= 760 ? 'phone' : n <= 1100 ? 'tablet' : 'desktop'
      e.dataset.layout = r
      setPhone(r === 'phone' && !staticView)
    }
    n()
    let r = new ResizeObserver(n)
    r.observe(e)
    let i = staticView ? void 0 : alignLFDocument(e)
    return () => {
      r.disconnect()
      i?.()
    }
  }, [staticView])
  let loading = usePortfolioLoading(rootRef, area + ':' + (opened?.id || 'index'), opened?.id)
  let loadingShown = loading.visible || settings.loadingPreview === true
  let isEssay = !!opened?.abstract
  let chapters = (
    opened ? (Array.isArray(opened.sections) ? opened.sections : defaultSections(opened)) : []
  ).map((e, t) => e.title || 'Section ' + pad(t + 1))
  let [paragraphs, setParagraphs] = useState({
    id: '',
    labels: [],
  })
  useLayoutEffect(() => {
    if (!isEssay || !opened) return
    let e = dialogRef.current?.querySelector('.vs-push-stage')
    if (!e) return
    let t = null
    let n = []
    let r = () => {
      let e = documentRef.current
      e &&
        e.dataset.readerProject === opened.id &&
        e !== t &&
        ((t = e),
        (n = Array.from(e.querySelectorAll('.is-essay [data-essay-section]'))),
        n.length || (n = Array.from(e.querySelectorAll('.is-essay .vs-original-rich p')).filter((e) => {
          if (
            e.closest(
              'details,.role-article-title,.role-article-subtitle,.role-metadata,.role-caption,.role-reference,.group-contents-row',
            )
          )
            return false
          let t = e.textContent?.trim() || ''
          if (!t) return false
          let n = e.querySelector('strong')
          return !(n && n.textContent?.trim() === t)
        })),
        n.forEach((e, t) => e.setAttribute('data-essay-paragraph', String(t))),
        setParagraphs({
          id: opened.id,
          labels: n.map((e) => {
            if (e.dataset.essaySection) return e.dataset.essaySection
            let t = (e.textContent || '').replace(/\s+/g, ' ').trim()
            return t.length > 64 ? t.slice(0, 61).replace(/\s+\S*$/, '') + '…' : t
          }),
        }))
    }
    let i = new MutationObserver(r)
    i.observe(e, {
      childList: true,
      subtree: true,
    })
    r()
    let a = requestAnimationFrame(r)
    return () => {
      i.disconnect()
      cancelAnimationFrame(a)
      n.forEach((e) => e.removeAttribute('data-essay-paragraph'))
    }
  }, [opened?.id, opened?.layoutContent, isEssay])
  let sectionLabels = isEssay ? (paragraphs.id === opened?.id ? paragraphs.labels : []) : chapters
  let sectionSelector = isEssay ? '[data-essay-paragraph]' : '[data-section]'
  let projectGroup = isEssay ? essays : works
  let openProject = (e) => {
    navigate(e.abstract ? 'Writing' : 'Work', e.id)
    opened || (openerRef.current = document.activeElement)
    setOpened(e)
    setSection(0)
    setContentsOpen(false)
  }
  let closeProject = () => {
    navigate(area)
    setOpened(null)
    setContentsOpen(false)
    requestAnimationFrame(() =>
      openerRef.current?.focus({
        preventScroll: true,
      }),
    )
  }
  let selectCategory = (e) => {
    setFilter(e)
  }
  let projectCount = (e) => pad(e === 'All' ? works.length : works.filter((t) => t.category === e).length)
  let changeArea = (e) => {
    ;(e !== area || opened) && (navigate(e), setOpened(null), setArea(e))
  }
  useEffect(() => {
    opened &&
      (setSection(0),
      setContentsOpen(false),
      dialogRef.current?.focus({
        preventScroll: true,
      }))
  }, [opened?.id])
  useEffect(() => {
    if (!opened) return
    let e = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = e
    }
  }, [!!opened])
  let jumpVersion = useRef(0)
  let stopJump = useRef(null)
  let jumpTo = async (e) => {
    if (loadingShown) return
    stopJump.current?.()
    let t = documentRef.current
    let n = t?.querySelector((isEssay ? '[data-essay-paragraph="' : '[data-section="') + e + '"]')
    if (!t || !n) return
    let r = ++jumpVersion.current
    setSection(e)
    setContentsOpen(false)
    let i = [...Array.from(t.querySelectorAll(sectionSelector)).slice(0, e), n]
    i.forEach((e) =>
      e
        .querySelectorAll('.vs-deferred-chart')
        .forEach((e) => e.dispatchEvent(new Event('vs-prepare-navigation'))),
    )
    n.dispatchEvent(new Event('lf-prepare-bundle'))
    let a = n.querySelectorAll('[data-lf-reader-image],video')
    for (let e of Array.from(a).slice(0, 2))
      e.closest('[aria-hidden="true"]') ||
        e.dispatchEvent(new Event(e.tagName === 'VIDEO' ? 'lf-prepare-video' : 'lf-prepare-image'))
    if (
      r !== jumpVersion.current ||
      documentRef.current !== t ||
      !t.contains(n) ||
      (i.some((e) => e.querySelector('.vs-deferred-chart'))
        ? await new Promise((e) => {
            let t
            let n
            let r = () => {
              clearTimeout(t)
              clearTimeout(n)
              a.disconnect()
              e()
            }
            let a = new ResizeObserver(() => {
              clearTimeout(t)
              t = setTimeout(r, 160)
            })
            i.forEach((e) => a.observe(e))
            t = setTimeout(r, 160)
            n = setTimeout(r, 2e3)
          })
        : await new Promise((e) => requestAnimationFrame(() => e())),
      r !== jumpVersion.current || documentRef.current !== t)
    )
      return
    let o = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let s = false
    let u
    let d = () => readerNavigationOffset(t, n)
    let f = () => {
      if (!s) {
        s = true
        clearTimeout(u)
        g.disconnect()
        t.removeEventListener('scrollend', h)
        for (let e of ['wheel', 'touchstart', 'pointerdown', 'keydown']) t.removeEventListener(e, f)
      }
    }
    let m = () => {
      s || r !== jumpVersion.current || documentRef.current !== t
        ? f()
        : t.scrollTo({
            top: d(),
            behavior: o ? 'auto' : 'smooth',
          })
    }
    let h = () => {
      Math.abs(t.scrollTop - d()) > 1 && m()
    }
    let g = new ResizeObserver(() => {
      clearTimeout(u)
      u = setTimeout(f, 2500)
      m()
    })
    i.forEach((e) => g.observe(e))
    t.addEventListener('scrollend', h)
    for (let e of ['wheel', 'touchstart', 'pointerdown', 'keydown'])
      t.addEventListener(e, f, {
        passive: true,
      })
    stopJump.current = f
    u = setTimeout(f, 2500)
    m()
  }
  let scrollFrame = useRef(0)
  let trackScroll = useCallback(() => {
    scrollFrame.current ||= requestAnimationFrame(() => {
      scrollFrame.current = 0
      let e = documentRef.current
      if (!e) return
      let t = Array.from(e.querySelectorAll(sectionSelector))
      let n = 0
      e.scrollTop > 1 &&
        t.forEach((t, r) => {
          e.scrollTop + 1 >= readerNavigationOffset(e, t) && (n = r)
        })
      setSection((e) => (e === n ? e : n))
    })
  }, [sectionSelector])
  useLayoutEffect(() => {
    let e = dialogRef.current?.querySelector('.vs-push-stage')
    if (!e) return
    let t = null
    let n = new ResizeObserver(trackScroll)
    let r = () => {
      let e = documentRef.current
      e &&
        e.dataset.readerProject === opened?.id &&
        (e !== t &&
          (n.disconnect(),
          (t = e),
          n.observe(e),
          e.querySelectorAll('[data-section]').forEach((e) => n.observe(e))),
        trackScroll())
    }
    let i = new MutationObserver(r)
    i.observe(e, {
      childList: true,
      subtree: true,
    })
    e.addEventListener('vs-content-mounted', r)
    r()
    return () => {
      n.disconnect()
      i.disconnect()
      e.removeEventListener('vs-content-mounted', r)
      jumpVersion.current++
      stopJump.current?.()
    }
  }, [opened?.id, sectionSelector, sectionLabels.length, trackScroll])
  useEffect(() => () => cancelAnimationFrame(scrollFrame.current), [])
  let handleDialogKey = (e) => {
    if ((e.key === 'Escape' && (e.stopPropagation(), closeProject()), e.key === 'Tab')) {
      let t = Array.from(
        dialogRef.current?.querySelectorAll('button:not([disabled]),a[href],[tabindex="0"]') || [],
      ).filter((e) => e.offsetParent !== null)
      if (!t?.length) return
      let n = t[0]
      let r = t[t.length - 1]
      e.shiftKey && (document.activeElement === n || document.activeElement === dialogRef.current)
        ? (e.preventDefault(), r.focus())
        : !e.shiftKey && document.activeElement === r && (e.preventDefault(), n.focus())
    }
  }
  return (
    <div
      className="vs-root lf-edition lf3-site"
      data-area={area}
      data-navigation-mode="persistent-push"
      data-runtime={staticView ? 'canvas' : 'browser'}
      ref={rootRef}
      style={{
        ...settings.style,
        fontFamily: 'Google Sans Flex, sans-serif',
        '--vs-reader-font': settings.font?.fontFamily || 'Google Sans Flex',
        '--vs-bg': '#dbdbdb',
        '--vs-accent': settings.accent || '#333333',
        '--vs-card-width': (settings.cardWidth || 280) + 'px',
        '--vs-card-height': (settings.cardHeight || 360) + 'px',
        '--vs-lift': -(settings.cardHover?.lift ?? 8) + 'px',
        '--vs-shadow-opacity': (settings.cardHover?.shadow ?? 20) / 100,
        '--vs-window': windowStyle.background || '#f2f2f2',
        '--vs-backdrop': windowStyle.backdrop || '#333333',
        '--vs-opacity': (windowStyle.opacity ?? 12) / 100,
        '--vs-blur': (windowStyle.blur ?? 10) + 'px',
      }}
    >
      <PortfolioLoadingStatus
        visible={!opened && loadingShown}
        pending={loading.pending}
        phase={loading.phase}
        onRetry={loading.retry}
        onContinue={loading.continueReading}
      />
      <Publication
        area={area}
        changeArea={changeArea}
        works={works}
        essays={essays}
        filter={filter}
        selectProjectCategory={selectCategory}
        projectCount={projectCount}
        open={openProject}
        opened={opened}
        loadingShown={loadingShown}
        phoneNavigation={phone}
        isFramerCanvas={staticView}
        hero={hero}
        infoContent={settings.infoContent}
      />
      {opened && (
        <div
          className="vs-overlay"
          onClick={(e) => {
            e.target === e.currentTarget && closeProject()
          }}
        >
          <div className="vs-scrim" onClick={closeProject} />
          <div
            className="vs-focus"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={standaloneProjectTitle(opened.title)}
            tabIndex={-1}
            onKeyDown={handleDialogKey}
          >
            <ProjectRail
              items={projectGroup}
              activeId={opened.id}
              onSelect={openProject}
              label={isEssay ? 'Switch essays' : 'Switch projects'}
            />
            <div className="vs-window">
              <div className="vs-window-top">
                <span>
                  {isEssay ? '02 / Writing' : '01 / Work'}
                  <span className="vs-breadcrumb">
                    {' '}
                    {'/ '}
                    {standaloneProjectTitle(opened.title)}
                  </span>
                </span>
                <button className="vs-close" onClick={closeProject} aria-label="Close document">
                  ×
                </button>
              </div>
              <div className="vs-window-body">
                <ContentRail
                  project={opened}
                  sections={sectionLabels}
                  active={activeSection}
                  onJump={jumpTo}
                />
                <PushDocument
                  loading={{
                    ...loading,
                    visible: loadingShown,
                  }}
                  project={opened}
                  order={projectGroup.map((e) => e.id)}
                  documentRef={documentRef}
                  onScroll={trackScroll}
                  onClose={closeProject}
                />
              </div>
            </div>
            <div
              className="vs-mobile-rail"
              style={{
                display: sectionLabels.length ? void 0 : 'none',
              }}
            >
              {contentsOpen && (
                <div className="vs-mobile-menu">
                  {sectionLabels.map((e, t) => (
                    <button
                      key={t}
                      onClick={() => jumpTo(t)}
                      className={activeSection === t ? 'is-current' : ''}
                    >
                      <Mark active={activeSection === t} />
                      <span>
                        {pad(t + 1)}
                        {' / '}
                        {e}
                      </span>
                    </button>
                  ))}
                </div>
              )}
              <button
                className="vs-mobile-trigger"
                aria-label="Document section menu"
                aria-expanded={contentsOpen}
                onClick={() => setContentsOpen(!contentsOpen)}
              >
                <span>
                  {pad(activeSection + 1)}
                  {' / '}
                  {sectionLabels[activeSection]}
                </span>
                <span>{contentsOpen ? '−' : '+'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
export { Portfolio }
