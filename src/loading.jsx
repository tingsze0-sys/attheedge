// Wait for the visible opening media. Assets below the fold load independently.
import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
function watchPortfolioOpening(root, projectId, onUpdate, retry) {
  let doc = root.ownerDocument
  let view = doc.defaultView
  let o = false
  let s = false
  let u = null
  let d = 0
  let f = 0
  let m = 0
  let h = ''
  let g = ''
  let _ = 0
  let v = 0
  let y = new WeakSet()
  let b = new Map()
  let S = new Map()
  let C = new Set()
  let w = new WeakMap()
  let T = 0
  let E = view.performance.now()
  let D = 8e3
  let O = 100
  let k = ['load', 'error', 'loadeddata', 'loadedmetadata', 'canplay', 'emptied']
  let A = (e) => {
    let t = w.get(e)
    t === void 0 && ((t = ++T), w.set(e, t))
    return t
  }
  let j = (e) => {
    if (e.tagName === 'IMG') {
      let t = e
      return [
        t.getAttribute('src') || '',
        t.currentSrc || '',
        t.getAttribute('srcset') || '',
        t.getAttribute('sizes') || '',
      ].join('|')
    }
    let t = e
    return [
      t.getAttribute('src') || '',
      t.currentSrc || '',
      ...Array.from(t.querySelectorAll('source')).map((e) => e.src),
    ].join('|')
  }
  let M = (e) =>
    e.tagName === 'IMG'
      ? !!(
          e.getAttribute('src') ||
          e.getAttribute('srcset') ||
          e.parentElement?.querySelector('source[srcset]')
        )
      : !!(e.getAttribute('src') || e.querySelector('source[src]'))
  let N = (e, t) => {
    for (let n = e; n; n = n.parentElement) {
      if (n.hasAttribute('hidden') || (n !== t && n.getAttribute('aria-hidden') === 'true')) return false
      let e = view.getComputedStyle(n)
      if (e.display === 'none' || e.visibility === 'hidden') return false
      if (n === t) break
    }
    return !e.closest('details:not([open])') || !!e.closest('summary')
  }
  let P = (e, n, r = true) => {
    if (!N(e, n)) return false
    if (projectId && r && e.closest('.vs-opening-hero')) return true
    if (e.closest('.vs-row-preview')) return false
    let i = n.getBoundingClientRect()
    let o = e.getBoundingClientRect()
    let s = i.width / n.offsetWidth || 1
    let u = i.height / n.offsetHeight || 1
    let d = (o.top - i.top) / u - n.clientTop
    let f = (o.left - i.left) / s - n.clientLeft
    if (projectId)
      return (
        d < n.clientHeight &&
        d + Math.max(1, o.height / u) > 0 &&
        f < n.clientWidth &&
        f + Math.max(1, o.width / s) > 0
      )
    let m = view.visualViewport
    let h = m?.offsetTop || 0
    let g = m?.offsetLeft || 0
    return (
      o.top < h + (m?.height || view.innerHeight) &&
      o.bottom > h &&
      o.left < g + (m?.width || view.innerWidth) &&
      o.right > g
    )
  }
  let F = () => {
    view.cancelAnimationFrame(d)
    view.clearTimeout(f)
    view.clearTimeout(W)
    H.disconnect()
    U?.disconnect()
    for (let t of k) root.removeEventListener(t, I, true)
    root.removeEventListener('vs-content-mounted', I)
    view.removeEventListener('resize', I)
  }
  function I() {
    o || s || d || (d = view.requestAnimationFrame(V))
  }
  let L = (e) => {
    o || s || (_--, e && v++, (m = 0), I())
  }
  let R = (e) => {
    if (!doc.fonts) return
    let t = [
      e,
      ...Array.from(e.querySelectorAll('h1,h2,h3,p,.vs-opening-meta,.vs-opening-deck'))
        .filter((t) => P(t, e, false))
        .slice(0, 24),
    ]
    for (let e of t) {
      let t = view.getComputedStyle(e)
      let n = `${t.fontStyle} ${t.fontWeight} ${t.fontSize} ${t.fontFamily}`
      let r = (e.textContent || 'Aa').trim().slice(0, 100) || 'Aa'
      let o = n + '|' + r
      if (!C.has(o)) {
        C.add(o)
        _++
        try {
          doc.fonts.load(n, r).then(
            () => L(false),
            () => L(true),
          )
        } catch {
          L(true)
        }
      }
    }
  }
  let z = (e) => {
    if (retry && !y.has(e)) {
      if ((y.add(e), e.tagName === 'VIDEO')) {
        let t = e
        if (t.readyState < 2 || t.error)
          try {
            t.load()
          } catch {}
      } else {
        let t = e
        if (!t.complete || t.naturalWidth === 0) {
          let e = t.getAttribute('src')
          let n = t.getAttribute('srcset')
          n && t.setAttribute('srcset', n)
          e && t.setAttribute('src', e)
        }
      }
    }
  }
  let B = (e) => {
    z(e)
    let t = j(e)
    let n = b.get(e)
    if (!n || n.signature !== t) {
      if (
        ((n = {
          element: e,
          signature: t,
          state: 'waiting',
        }),
        b.set(e, n),
        e.tagName === 'IMG')
      ) {
        let t = e
        t.loading !== 'eager' && (t.loading = 'eager')
      } else {
        let t = e
        if (((t.preload = 'auto'), t.networkState === 0))
          try {
            t.load()
          } catch {
            n.state = 'error'
          }
      }
    }
    if (e.tagName === 'VIDEO') {
      let t = e
      n.state = t.error ? 'error' : t.readyState >= 2 && t.videoWidth > 0 ? 'ready' : 'waiting'
    } else {
      let t = e
      if (t.complete && t.naturalWidth === 0) n.state = 'error'
      else if (t.complete && t.naturalWidth > 0 && n.state === 'waiting') {
        if (typeof t.decode != 'function') n.state = 'ready'
        else {
          n.state = 'decoding'
          let r = n
          t.decode().then(
            () => {
              o || s || b.get(e) !== r || (j(e) === r.signature && (r.state = 'ready'), I())
            },
            () => {
              o || s || b.get(e) !== r || (j(e) === r.signature && (r.state = 'error'), I())
            },
          )
        }
      }
    }
    return n
  }
  function V() {
    if (((d = 0), o || s)) return
    view.clearTimeout(f)
    let r = projectId
      ? Array.from(root.querySelectorAll('[data-reader-project]')).find(
          (e) => e.dataset.readerProject === projectId && e.getAttribute('aria-hidden') !== 'true',
        ) || null
      : root.querySelector('.vs-area-page[data-area-current="true"]')
    let y = view.performance.now()
    if (!r || r.clientWidth < 1 || r.clientHeight < 1) {
      onUpdate({
        phase: y - E >= D ? 'slow' : 'loading',
        pending: 1,
      })
      f = view.setTimeout(I, 100)
      return
    }
    r !== u && ((u = r), b.clear(), (h = ''), (m = 0), U?.disconnect(), U?.observe(u))
    R(u)
    let C = 0
    for (let e of Array.from(u.querySelectorAll('.vs-opening-hero'))) {
      if (!N(e, u)) continue
      let t = Array.from(e.querySelectorAll('img,video')).some(M)
      let n = e.querySelector('svg path,svg circle,svg rect,svg image')
      !t && !n && !e.querySelector('canvas') && C++
    }
    for (let e of Array.from(u.querySelectorAll('.vs-deferred-chart')))
      P(e, u, false) && !e.classList.contains('is-ready') && C++
    let w = Array.from(u.querySelectorAll('img,video')).filter((e) => M(e) && P(e, u))
    if (!projectId) {
      let t = root.querySelector('.vs-header img')
      t && M(t) && !w.includes(t) && w.push(t)
    }
    for (let e of Array.from(u.querySelectorAll('.vs-opening-hero'))) {
      if (!N(e, u)) continue
      let t = view.getComputedStyle(e).backgroundImage
      for (let e of t.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
        let t = e[1]
        let n = S.get(t)
        n || ((n = doc.createElement('img')), (n.src = t), S.set(t, n))
        w.push(n)
      }
    }
    let T = new Set(w)
    for (let e of b.keys()) T.has(e) || b.delete(e)
    let O = w.map(B)
    let k = O.map((e) => A(e.element) + ':' + e.signature).join(';')
    let j = [u.clientWidth, u.clientHeight, u.scrollHeight].join(':')
    ;(k !== h || j !== g) && ((h = k), (g = j), (m = 0))
    let L = v + O.filter((e) => e.state === 'error').length
    let z = C + _ + O.filter((e) => e.state !== 'ready').length
    if (L)
      ((m = 0),
        onUpdate({
          phase: 'error',
          pending: Math.max(1, z),
        }))
    else if (z)
      ((m = 0),
        onUpdate({
          phase: y - E >= D ? 'slow' : 'loading',
          pending: z,
        }))
    else {
      if (((m ||= y), y - m >= 100)) {
        s = true
        F()
        onUpdate({
          phase: 'ready',
          pending: 0,
        })
        return
      }
      onUpdate({
        phase: 'loading',
        pending: 1,
      })
    }
    f = view.setTimeout(I, 100)
  }
  let H = new MutationObserver(I)
  let U = typeof ResizeObserver > 'u' ? null : new ResizeObserver(I)
  let W = view.setTimeout(I, D)
  H.observe(root, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['src', 'srcset', 'sizes', 'poster', 'hidden', 'aria-hidden'],
  })
  for (let t of k) root.addEventListener(t, I, true)
  root.addEventListener('vs-content-mounted', I)
  view.addEventListener('resize', I)
  onUpdate({
    phase: 'loading',
    pending: 1,
  })
  I()
  return () => {
    o = true
    F()
  }
}
function usePortfolioLoading(rootRef, routeKey, projectId) {
  let r = useRef(routeKey)
  let i = useRef(new Set())
  let [a, o] = useState({
    key: routeKey,
    count: 0,
  })
  let s = a.key === routeKey ? a.count : 0
  let [u, d] = useState({
    key: routeKey,
    attempt: 0,
    phase: 'loading',
    pending: 1,
  })
  let f = useRef(null)
  useLayoutEffect(() => {
    let a = rootRef.current
    if (!a) return
    let o = (e) =>
      d((n) =>
        n.key === routeKey && n.attempt === s && n.phase === e.phase && n.pending === e.pending
          ? n
          : {
              ...e,
              key: routeKey,
              attempt: s,
            },
      )
    if (
      (!projectId && a.querySelector('.lf-opening')) ||
      (!projectId && (routeKey !== r.current || i.current.has(routeKey)))
    ) {
      o({
        phase: 'ready',
        pending: 0,
      })
      return
    }
    let u = watchPortfolioOpening(
      a,
      projectId,
      (e) => {
        !projectId && e.phase === 'ready' && i.current.add(routeKey)
        o(e)
      },
      s > 0,
    )
    f.current = u
    return () => {
      u()
      f.current === u && (f.current = null)
    }
  }, [rootRef, routeKey, projectId, s])
  let m = u.key === routeKey && u.attempt === s
  let h =
    !projectId && (routeKey !== r.current || i.current.has(routeKey)) ? 'ready' : m ? u.phase : 'loading'
  let g = useCallback(
    () =>
      o((e) => ({
        key: routeKey,
        count: e.key === routeKey ? e.count + 1 : 1,
      })),
    [routeKey],
  )
  let _ = useCallback(() => {
    f.current?.()
    f.current = null
    projectId || i.current.add(routeKey)
    d({
      key: routeKey,
      attempt: s,
      phase: 'continued',
      pending: 0,
    })
  }, [routeKey, s, projectId])
  return {
    visible: h !== 'ready' && h !== 'continued',
    pending: m ? u.pending : 1,
    phase: h,
    retry: g,
    continueReading: _,
  }
}
function PortfolioLoadingStatus({
  visible,
  local = false,
  pending = 0,
  background,
  ink,
  phase = 'loading',
  onRetry,
  onContinue,
}) {
  let [u, d] = useState(false)
  useEffect(() => {
    if (!visible) {
      d(false)
      return
    }
    let t = setTimeout(() => d(true), 180)
    return () => clearTimeout(t)
  }, [visible])
  let f = visible && (u || phase === 'slow' || phase === 'error')
  return (
    <div
      className={'vs-loading-screen' + (local ? ' is-local' : '')}
      style={
        local
          ? {
              background: background || 'var(--vs-window)',
              color: ink || '#242424',
            }
          : void 0
      }
      data-pending={pending}
      data-load-state={f ? phase : phase === 'continued' ? 'continued' : 'ready'}
      data-visible={f}
      aria-hidden={!f}
    >
      {f && (
        <div
          className="vs-loading-status"
          role="status"
          aria-live="polite"
          aria-label={phase === 'error' ? 'Content loading issue' : 'Loading'}
        >
          <span className="vs-loading-label">
            {phase === 'error' ? 'Unable to load some content' : 'Loading'}
          </span>
          <span className="vs-loading-track" aria-hidden="true">
            <i className="vs-loading-dot" />
            <i className="vs-loading-dot" />
            <i className="vs-loading-line" />
          </span>
          {f && (phase === 'slow' || phase === 'error') && (
            <Fragment>
              <p className="vs-loading-notice">
                {phase === 'error'
                  ? 'A required image, video or font could not be loaded.'
                  : 'Some content is taking longer to load. You can keep waiting or continue reading.'}
              </p>
              <div className="vs-loading-actions">
                {onRetry && (
                  <button type="button" onClick={onRetry}>
                    Retry
                  </button>
                )}
                {onContinue && (
                  <button type="button" onClick={onContinue}>
                    Continue reading
                  </button>
                )}
              </div>
            </Fragment>
          )}
        </div>
      )}
    </div>
  )
}
export { PortfolioLoadingStatus, usePortfolioLoading }
