// Keep the pages mounted so switching sections preserves their scroll positions.
import { FloatingPortfolioNav } from './glass.jsx'
import { Fragment, useLayoutEffect, useRef, useState } from 'react'
import { InfoPanel } from './profile.jsx'
import { LFArtwork } from './cover.jsx'
import { Mark, PhoneProjectFilter, SlidingNav, Visual, standaloneProjectTitle } from './navigation.jsx'
import { WorkRailFooter } from './footer.jsx'
import { areas, categories, pad } from './catalog.js'
import { lfEditions, useLFPrints } from './prints.js'
function lfIndexTitle(title) {
  if (typeof title != 'string') return title
  let lines = /^(Rules for Sorting,)\s+(.+)$/.exec(title)
  return lines ? (
    <Fragment>
      {lines[1]} <span className="lf-break">{lines[2]}</span>
    </Fragment>
  ) : (
    title
  )
}
function alignLFDocument(root) {
  let view = root.ownerDocument.defaultView
  let initialScroll = view.scrollY
  let bleed = 0
  let frame = 0
  function align() {
    frame = 0
    !(!bleed || Math.abs((view.visualViewport?.scale ?? 1) - 1) > 0.01) &&
      Math.abs(view.scrollY - bleed) > 0.5 &&
      view.scrollTo({
        left: view.scrollX,
        top: bleed,
        behavior: 'instant',
      })
  }
  function schedule() {
    bleed && !frame && (frame = view.requestAnimationFrame(align))
  }
  function measure() {
    let n = bleed
    bleed = parseFloat(view.getComputedStyle(root).getPropertyValue('--lf-top-bleed')) || 0
    bleed
      ? align()
      : n &&
        view.scrollTo({
          top: 0,
          behavior: 'instant',
        })
  }
  let observer = new ResizeObserver(measure)
  observer.observe(root)
  measure()
  view.addEventListener('scroll', schedule, {
    passive: true,
  })
  view.addEventListener('pageshow', schedule)
  view.visualViewport?.addEventListener('resize', schedule)
  return () => {
    observer.disconnect()
    view.removeEventListener('scroll', schedule)
    view.removeEventListener('pageshow', schedule)
    view.visualViewport?.removeEventListener('resize', schedule)
    frame && view.cancelAnimationFrame(frame)
    bleed &&
      Math.abs(view.scrollY - bleed) < 1 &&
      view.scrollTo({
        top: initialScroll,
        behavior: 'instant',
      })
  }
}
function lfSheetInset(page) {
  return parseFloat(page.ownerDocument.defaultView.getComputedStyle(page).paddingTop) || 0
}
function useLFPagePush(shell, area, changeArea, still, phone) {
  let onChange = useRef(changeArea)
  onChange.current = changeArea
  let state = useRef({
    index: areas.indexOf(area),
    still: still,
  })
  state.current.still = still
  let s = useRef(() => {})
  useLayoutEffect(() => {
    let t = shell.current
    if (!t) return
    let n = Array.from(t.querySelectorAll('.lf3-leaf'))
    let r = state.current
    let u = t.querySelector('.lf3-mast')
    let d = t.querySelector('.lf3-scene')
    let f = n.map((e) => e.querySelector('.lf3-inset'))
    let m = t.querySelector('.lf3-paper')
    let h = n.map((e) => e.querySelector('.lf-colophon'))
    let g = h.map((e) => e.querySelector('.lf-grove'))
    let _ = t.ownerDocument.defaultView
    let v = null
    let y = 0
    let b = 0
    let S = false
    let C = 0
    let w = 0
    let T = 0
    let E = (e) => Math.min(1, Math.max(0, e))
    let D = (e) => {
      let t = E(e)
      return t * t * (3 - 2 * t)
    }
    let O = (e) => Math.max(0, Math.min(n[e].scrollTop, w))
    let k = t.querySelector('.vs-mobile-floating-nav')
    let A = 0
    let j = 0
    let M = 0
    let N = 0
    let P = 0
    let F = 0
    function I(e) {
      if (((P = 0), !k)) return
      let t = Math.max(0, Math.min(34, e - F))
      F = e
      M += (N - M) * (1 - Math.exp(-t / 115))
      ;(r.still || Math.abs(N - M) < 0.003) && (M = N)
      k.style.setProperty('--lf-shade', M.toFixed(4))
      let n = k.dataset.footerInk === 'light'
      M > 0.53 && !n && (k.dataset.footerInk = 'light')
      M < 0.45 && n && delete k.dataset.footerInk
      M !== N && (P = _.requestAnimationFrame(I))
    }
    function L(e) {
      k &&
        N !== e &&
        ((N = e), !P && ((F = _.performance.now()), r.still ? I(F) : (P = _.requestAnimationFrame(I))))
    }
    function R(e) {
      let t = h[e].offsetHeight || 1
      let r = h[e].offsetTop - n[e].scrollTop
      let i = r - m.offsetTop
      let a = Math.max(-0.72, Math.min(1, (m.clientHeight - i) / t))
      let o = j ? Math.max(0, (g[e]?.offsetHeight || t) - t) : 0
      return {
        size: t,
        extent: a,
        nav: j ? (j - r + o) / (t + o) : 0,
      }
    }
    let z = ''
    let B = ''
    let V = ''
    function H(e, t = e, n = 0) {
      let i = R(e)
      let a = t === e ? i : R(t)
      let o = i.size + (a.size - i.size) * n
      let s = i.extent + (a.extent - i.extent) * n
      let u = (m.clientHeight - o * s).toFixed(1) + 'px'
      let d = o + 'px'
      let f = (1 + (r.still ? 0 : 0.035) * D((s + 0.22) / 1.22)).toFixed(4)
      let h = E(s).toFixed(3)
      m.dataset.exposure !== h && (m.dataset.exposure = h)
      z !== u && (m.style.setProperty('--end-y', u), (z = u))
      B !== d && (m.style.setProperty('--end-h', d), (B = d))
      V !== f && (m.style.setProperty('--end-zoom', f), (V = f))
      let g = i.nav + (a.nav - i.nav) * n
      L(D((g - 0.465) / 0.27))
    }
    function U(e, n) {
      u.style.transform = 'translate3d(0,' + -Math.min(e, T + 1) + 'px,0)'
      phone || ((d.style.transform = 'translate3d(0,' + -e + 'px,0)'), (d.style.opacity = String(1 - n)))
      let r = n >= 1 || e >= w ? 'background' : n <= 0 && e === 0 ? 'opening' : 'both'
      t.dataset.printLayer !== r && ((t.dataset.printLayer = r), t.dispatchEvent(new Event('lf-motion')))
      u.inert = e >= T
    }
    function W() {
      S || (H(r.index), U(O(r.index), r.index === 0 ? 0 : 1), $ && !oe($) && (($ = 0), (Q = 0)))
    }
    function G() {
      if (
        ((w = d.offsetHeight),
        (T = u.offsetHeight),
        (C = Math.min(76, t.clientWidth * 0.11)),
        xe(X && t.clientWidth > 760),
        (A = lfSheetInset(n[0])),
        (j = 0),
        k && k.offsetHeight)
      ) {
        let e = parseFloat(_.getComputedStyle(k).bottom) || 0
        j = A + _.innerHeight - e - k.offsetHeight / 2
      }
      W()
    }
    function K() {
      b && _.cancelAnimationFrame(b)
      b = 0
      S = false
      v = null
      n.forEach((e, t) => {
        e.style.removeProperty('opacity')
        f[t].style.removeProperty('transform')
        delete e.dataset.slide
      })
      W()
    }
    function te(e, t) {
      S = true
      let r = n[e]
      let i = n[t]
      r.scrollTo({
        top: r.scrollTop,
        behavior: 'instant',
      })
      r.dataset.slide = i.dataset.slide = 'true'
    }
    function re(e, t, r) {
      let a = Math.sign(t - e)
      let o = D(r / 0.56)
      let s = D((r - 0.38) / 0.62)
      n[e].style.opacity = String(1 - o)
      n[t].style.opacity = String(s)
      f[e].style.transform = 'translate3d(' + -a * C * o + 'px,0,0)'
      f[t].style.transform = 'translate3d(' + a * C * (1 - s) + 'px,0,0)'
      let u = O(e)
      let m = O(t)
      let h = D(r)
      H(e, t, h)
      let g = e === 0 ? o : t === 0 ? 1 - s : 1
      let _ = u + (m - u) * h
      U(Math.min(u, T) + (Math.min(m, T) - Math.min(u, T)) * h, g)
      !phone && _ > T && (d.style.transform = 'translate3d(0,' + -_ + 'px,0)')
    }
    function ae(e, t, n, i = false) {
      if (r.still) {
        K()
        return
      }
      let a = +!i
      let o = Math.max(100, 360 * Math.abs(a - n))
      let s = _.performance.now()
      re(e, t, n)
      let u = (r) => {
        let i = E((r - s) / o)
        i === 1 ? K() : (re(e, t, n + (a - n) * i), (b = _.requestAnimationFrame(u)))
      }
      b = _.requestAnimationFrame(u)
    }
    s.current = (e) => {
      let t = r.index
      t !== e && n[e] && (K(), (r.index = e), r.still ? W() : (te(t, e), ae(t, e, 0)))
    }
    let q = n[0]
    let J = q.querySelector('.lf3-body')
    let Y = () => Math.max(0, J.offsetTop - A)
    let X = !!t.closest('[data-runtime="browser"]')
    let Z = false
    function oe(e) {
      if (!Z || r.index !== 0 || S || t.inert || w <= 0) return false
      let n = q.scrollTop
      let i = Y()
      return e > 0 ? n < i - 1 : n > 1 && n <= i + 1
    }
    function se(e) {
      q.scrollTo({
        top: e > 0 ? Y() : 0,
        behavior: r.still ? 'instant' : 'smooth',
      })
    }
    let ue = -1 / 0
    let Q = 0
    let $ = 0
    let fe = -1 / 0
    function me(e) {
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.defaultPrevented ||
        !e.deltaY ||
        Math.abs(e.deltaX) >= Math.abs(e.deltaY)
      )
        return
      let t = n[r.index]
      let i = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? t.clientHeight : 1)
      let a = Math.sign(i)
      if (oe(a)) {
        let t = _.performance.now()
        if ((e.cancelable && e.preventDefault(), $ === a && t - fe < 750)) return
        ;(t - ue > 140 || a * Q < 0) && (Q = 0)
        ue = t
        Q += i
        Math.abs(Q) >= 7 && (($ = a), (fe = t), (Q = 0), se(a))
      } else
        (($ = 0),
          (Q = 0),
          e.currentTarget === u && (e.cancelable && e.preventDefault(), (t.scrollTop += i)))
    }
    function he(e) {
      if (
        e.defaultPrevented ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.shiftKey ||
        e.target.closest('input,textarea,select,[contenteditable=true]')
      )
        return
      let t =
        e.key === 'PageDown' || e.key === 'ArrowDown'
          ? 1
          : e.key === 'PageUp' || e.key === 'ArrowUp'
            ? -1
            : 0
      t && oe(t) && (e.preventDefault(), se(t))
    }
    let ge = null
    function ve(e) {
      let t = e.touches[0]
      ge =
        e.touches.length === 1 && r.index === 0 && q.scrollTop <= Y() + 1
          ? {
              x: t.clientX,
              y: t.clientY,
              dir: 0,
            }
          : null
    }
    function ye(e) {
      if (!ge) return
      if (e.touches.length !== 1 || e.defaultPrevented) {
        ge = null
        return
      }
      let t = ge.x - e.touches[0].clientX
      let n = ge.y - e.touches[0].clientY
      if (!ge.dir) {
        if (Math.abs(n) <= Math.abs(t) || !oe(Math.sign(n))) {
          ge = null
          return
        }
        ge.dir = Math.sign(n)
      }
      e.cancelable && e.preventDefault()
    }
    function be(e) {
      let t = ge
      if (
        ((ge = null), !t?.dir || e.type === 'touchcancel' || e.touches.length || !e.changedTouches.length)
      )
        return
      let n = e.changedTouches[0]
      let r = t.y - n.clientY
      t.dir * r >= 24 && Math.abs(r) > Math.abs(n.clientX - t.x) && oe(t.dir) && se(t.dir)
    }
    function xe(e) {
      e !== Z &&
        ((Z = e),
        (ge = null),
        ($ = Q = 0),
        (ue = fe = -1 / 0),
        e
          ? (q.addEventListener('wheel', me, {
              passive: false,
            }),
            q.addEventListener('keydown', he),
            q.addEventListener('touchstart', ve, {
              passive: true,
            }),
            q.addEventListener('touchmove', ye, {
              passive: false,
            }),
            q.addEventListener('touchend', be, {
              passive: true,
            }),
            q.addEventListener('touchcancel', be, {
              passive: true,
            }))
          : (q.removeEventListener('wheel', me),
            q.removeEventListener('keydown', he),
            q.removeEventListener('touchstart', ve),
            q.removeEventListener('touchmove', ye),
            q.removeEventListener('touchend', be),
            q.removeEventListener('touchcancel', be)))
    }
    let Se = new ResizeObserver(G)
    Se.observe(d)
    Se.observe(u)
    Se.observe(m)
    k && Se.observe(k)
    h.forEach((e) => Se.observe(e))
    f.forEach((e) => Se.observe(e))
    n.forEach((e) => Se.observe(e))
    G()
    n.forEach((e) =>
      e.addEventListener('scroll', W, {
        passive: true,
      }),
    )
    u.addEventListener('wheel', me, {
      passive: false,
    })
    let Ce = (e) => {
      let t = e.target
      e.isPrimary &&
        e.button === 0 &&
        t.closest('.lf3-leaf,.vs-mobile-floating-nav') &&
        !t.closest('.lf3-work,.lf3-dots,.vs-phone-project-filter,a,input,textarea,select') &&
        ((e.pointerType === 'mouse' && t.closest('button')) ||
          (K(),
          (v = {
            pointer: e.pointerId,
            from: r.index,
            x: e.clientX,
            y: e.clientY,
            time: e.timeStamp,
            dir: 0,
            p: 0,
          })))
    }
    let we = (e) => {
      let i = v
      if (!i || i.pointer !== e.pointerId) return
      let a = e.clientX - i.x
      let o = e.clientY - i.y
      if (!i.dir) {
        if (Math.max(Math.abs(a), Math.abs(o)) < 9) return
        let r = a < 0 ? 1 : -1
        let s = i.from + r
        if (Math.abs(a) < 1.32 * Math.abs(o) || !n[s]) {
          v = null
          return
        }
        i.to = s
        i.dir = r
        t.setPointerCapture?.(e.pointerId)
        te(i.from, s)
      }
      i.p = Math.min(1, Math.max(0, (-i.dir * a) / (0.92 * t.clientWidth)))
      r.still ? (n[i.to].style.opacity = '0') : re(i.from, i.to, i.p)
    }
    let Te = (e) => {
      let t = v
      if (!t || t.pointer !== e.pointerId || ((v = null), !t.dir)) return
      y = performance.now() + 300
      let n =
        e.type === 'pointerup' &&
        (t.p > 0.19 ||
          (t.p > 0.075 && Math.abs(e.clientX - t.x) / Math.max(1, e.timeStamp - t.time) > 0.43))
      n && ((r.index = t.to), onChange.current(areas[t.to]))
      ae(t.from, t.to, t.p, !n)
    }
    let Ee = (e) => {
      e.detail && performance.now() < y && (e.preventDefault(), e.stopImmediatePropagation())
    }
    t.addEventListener('pointerdown', Ce)
    t.addEventListener('pointermove', we)
    t.addEventListener('pointerup', Te)
    t.addEventListener('pointercancel', Te)
    t.addEventListener('lostpointercapture', Te)
    t.addEventListener('click', Ee, true)
    return () => {
      K()
      P && _.cancelAnimationFrame(P)
      k?.style.removeProperty('--lf-shade')
      k && delete k.dataset.footerInk
      Se.disconnect()
      n.forEach((e) => e.removeEventListener('scroll', W))
      u.removeEventListener('wheel', me)
      xe(false)
      t.removeEventListener('pointerdown', Ce)
      t.removeEventListener('pointermove', we)
      t.removeEventListener('pointerup', Te)
      t.removeEventListener('pointercancel', Te)
      t.removeEventListener('lostpointercapture', Te)
      t.removeEventListener('click', Ee, true)
    }
  }, [phone])
  useLayoutEffect(() => {
    s.current(areas.indexOf(area))
  }, [area])
}
function useLFWorkFilter(container, category, animated, setIndex) {
  let [visible, setVisible] = useState(category)
  let o = useRef(category)
  let s = useRef(category)
  let u = useRef([])
  let d = useRef(null)
  let f = useRef(null)
  let m = useRef(0)
  function h() {
    d.current && (d.current.onfinish = null)
    d.current = null
    u.current.forEach((e) => e.cancel())
    u.current = []
  }
  function g() {
    h()
    f.current?.cancel()
    f.current = null
  }
  useLayoutEffect(() => g, [])
  useLayoutEffect(() => {
    o.current = category
    let _ = container.current
    let v = _?.ownerDocument.defaultView
    let y = s.current !== visible
    if (((s.current = visible), !animated || !_ || !v || typeof _.animate != 'function')) {
      g()
      visible !== category && setVisible(category)
      y && (_ && (_.scrollLeft = 0), setIndex(0))
      return
    }
    let b = _.nextElementSibling
    let S = b?.classList.contains('lf3-track') ? [_, b] : [_]
    if (category !== visible) {
      if (d.current) {
        d.current.playState === 'finished' && setVisible(category)
        return
      }
      let e = Number(v.getComputedStyle(_).opacity)
      h()
      u.current = S.map((t) =>
        t.animate(
          [
            {
              opacity: e,
            },
            {
              opacity: 0,
            },
          ],
          {
            duration: 45 + 70 * e,
            easing: 'cubic-bezier(.4,0,.8,.55)',
            fill: 'forwards',
          },
        ),
      )
      let n = (d.current = u.current[0])
      n.onfinish = () => {
        d.current === n && ((m.current = parseFloat(v.getComputedStyle(_).height)), setVisible(o.current))
      }
      return
    }
    if (!d.current && !y) return
    let C = y ? 0 : Number(v.getComputedStyle(_).opacity)
    if ((h(), y)) {
      f.current?.cancel()
      f.current = null
      _.scrollLeft = 0
      setIndex(0)
      let e = m.current
      let t = parseFloat(v.getComputedStyle(_).height)
      if (e > 0 && t > 0 && Math.abs(e - t) > 1) {
        let n = 'inset(-24px -24px 0px)'
        f.current = _.animate(
          [
            {
              height: e + 'px',
              clipPath: n,
            },
            {
              height: t + 'px',
              clipPath: n,
            },
          ],
          {
            duration: 310,
            easing: 'cubic-bezier(.22,.65,.27,1)',
          },
        )
      }
    }
    u.current = S.map((e) =>
      e.animate(
        [
          {
            opacity: C,
            transform: y ? 'translateY(5px)' : 'none',
          },
          {
            opacity: 1,
            transform: 'translateY(0)',
          },
        ],
        {
          duration: y ? 245 : 150,
          delay: y ? 16 : 0,
          fill: 'backwards',
          easing: 'cubic-bezier(.2,.55,.32,1)',
        },
      ),
    )
  }, [category, visible, animated, container, setIndex])
  return visible
}
function Publication({
  area,
  changeArea,
  works,
  essays,
  filter,
  selectProjectCategory,
  projectCount,
  open,
  opened,
  loadingShown,
  phoneNavigation,
  isFramerCanvas,
  infoContent,
  hero,
}) {
  let shell = useRef(null)
  let workGrid = useRef(null)
  let [reducedMotion, setReducedMotion] = useState(false)
  let [workIndex, setWorkIndex] = useState(0)
  let still = reducedMotion || isFramerCanvas
  let paused = !!opened || loadingShown
  let behavior = still ? 'auto' : 'smooth'
  let animateWork = !paused && !still && area === 'Work'
  let visibleCategory = useLFWorkFilter(workGrid, filter, animateWork, setWorkIndex)
  let filteredWorks =
    visibleCategory === 'All' ? works : works.filter((e) => e.category === visibleCategory)
  useLFPrints(workGrid, visibleCategory, true, animateWork, isFramerCanvas)
  let compact = phoneNavigation
  useLFPagePush(shell, area, changeArea, still, compact)
  useLayoutEffect(() => {
    let e = shell.current?.ownerDocument.defaultView
    if (!e) return
    let t = e.matchMedia('(prefers-reduced-motion:reduce)')
    let n = () => setReducedMotion(t.matches)
    n()
    t.addEventListener('change', n)
    return () => t.removeEventListener('change', n)
  }, [])
  useLayoutEffect(() => {
    let e = shell.current
    e && e.dispatchEvent(new Event('lf-motion'))
  }, [reducedMotion, paused])
  let getPage = (e) => shell.current?.querySelectorAll('.lf3-leaf')[e]
  function scrollPage(e, t) {
    let n = getPage(e)
    if (!n) return
    let r = t ? n.querySelector(t) : null
    let i = r
      ? n.scrollTop +
        r.getBoundingClientRect().top -
        n.getBoundingClientRect().top -
        lfSheetInset(n) -
        (areas[e] === 'Info' ? 24 : 0)
      : 0
    n.scrollTo({
      top: i,
      behavior: behavior,
    })
  }
  function applyFilter(e) {
    if (e === filter) return
    selectProjectCategory(e)
    let t = workGrid.current?.closest('.lf3-body')
    let n = getPage(0)
    t &&
      n &&
      t.getBoundingClientRect().top < n.getBoundingClientRect().top + lfSheetInset(n) - 1 &&
      scrollPage(0, '.lf3-body')
  }
  function onGalleryScroll() {
    const grid = workGrid.current
    if (!grid?.firstElementChild) return
    const step = grid.children[1]?.offsetLeft - grid.firstElementChild.offsetLeft
    const index = step > 0 ? Math.round(grid.scrollLeft / step) : 0
    setWorkIndex(Math.max(0, Math.min(filteredWorks.length - 1, index)))
  }
  function scrollToCard(index) {
    const grid = workGrid.current
    if (!grid?.children[index]) return
    grid.scrollTo({
      left: grid.children[index].offsetLeft - grid.children[0].offsetLeft,
      behavior,
    })
  }
  const visibleCounts = { Work: filteredWorks.length, Writing: essays.length }
  let backToCover = () => {
    changeArea('Work')
    scrollPage(0)
  }
  const totals = { Work: works.length, Writing: essays.length }
  function footerNavigate(name) {
    if (name === area) scrollPage(areas.indexOf(name), name === 'Work' ? '.lf3-body' : undefined)
    else changeArea(name)
  }
  let scene = (
    <div className="lf3-scene" aria-hidden="true">
      <div className="lf3-field" aria-hidden="true">
        {hero.mediaMode === 'Image' && hero.image?.src ? (
          <img
            src={hero.image.src}
            srcSet={hero.image.srcSet}
            alt=""
            style={{
              objectFit: hero.fit || 'contain',
            }}
          />
        ) : hero.mediaMode === 'Video' && hero.video ? (
          <video
            src={hero.video}
            poster={hero.image?.src}
            muted
            autoPlay
            loop
            playsInline
            style={{
              objectFit: hero.fit || 'contain',
            }}
          />
        ) : (
          <LFArtwork staticView={isFramerCanvas} />
        )}
      </div>
    </div>
  )
  return (
    <div
      className="vs-shell lf3-shell"
      ref={shell}
      data-paused={reducedMotion || paused}
      aria-hidden={paused || void 0}
      inert={paused ? '' : undefined}
      onKeyDown={(n) => {
        let r = n.target.closest('.lf3-mast nav,.vs-mobile-floating-nav')
        if (!r || !['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(n.key)) return
        let i = areas.indexOf(area)
        let a =
          n.key === 'Home'
            ? 0
            : n.key === 'End'
              ? areas.length - 1
              : Math.min(areas.length - 1, Math.max(0, i + (n.key === 'ArrowRight' ? 1 : -1)))
        n.preventDefault()
        let o = r.closest('.lf3-mast')
        changeArea(areas[a])
        requestAnimationFrame(() => {
          let e = getPage(a)
          o && e && e.scrollTop >= o.clientHeight
            ? e.focus({
                preventScroll: true,
              })
            : r.querySelectorAll('button')[a]?.focus({
                preventScroll: true,
              })
        })
      }}
    >
      <div className="lf3-paper" aria-hidden="true">
        <div className="lf3-ink">
          <LFArtwork ambient staticView={isFramerCanvas} />
        </div>
      </div>
      {!compact && scene}
      <header className="lf3-mast">
        <SlidingNav area={area}>
          {areas.map((n) => (
            <button
              key={n}
              type="button"
              aria-current={area === n ? 'page' : void 0}
              onClick={() => (n === 'Work' && n === area ? backToCover() : changeArea(n))}
            >
              {n}
            </button>
          ))}
        </SlidingNav>
      </header>
      <main className="lf3-stage">
        {areas.map((t) => {
          return (
            <div
              key={t}
              className="lf3-leaf"
              data-name={t}
              aria-label={t}
              role="region"
              tabIndex={area === t ? 0 : -1}
              aria-hidden={area !== t}
              inert={area !== t ? '' : undefined}
            >
              {t === 'Work' && compact && scene}
              <div className="lf3-opening">
                {t === 'Work' && (
                  <section className="lf3-cover" aria-label="blank space">
                    <div className="lf3-jump">
                      <button
                        type="button"
                        aria-label="Selected work"
                        onClick={() => scrollPage(0, '.lf3-body')}
                      >
                        <span>Selected work</span>
                        <svg
                          aria-hidden="true"
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.55"
                        >
                          <path d="M12 1V22M4 14L12 22L20 14" />
                        </svg>
                      </button>
                      <div className="lf-opening-credit">
                        <span>by Szewa Ting</span>
                        <span>Independent researcher</span>
                      </div>
                    </div>
                  </section>
                )}
              </div>
              <div className="lf3-body">
                <div className="lf3-inset">
                  <div className="headcount">
                    <div className="areaTitle">
                      <h1 className="areaName">{t}</h1>
                      {visibleCounts[t] != null && <sup className="qty">{pad(visibleCounts[t])}</sup>}
                    </div>
                    {t === 'Work' && categories.length > 1 ? (
                      <Fragment>
                        <nav className="filters" aria-label="Work categories">
                          {['All', ...categories].map((e) => (
                            <button
                              key={e}
                              type="button"
                              aria-pressed={filter === e}
                              onClick={() => applyFilter(e)}
                            >
                              {e} <small>{projectCount(e)}</small>
                            </button>
                          ))}
                        </nav>
                        <PhoneProjectFilter value={filter} count={projectCount} onChange={applyFilter} />
                      </Fragment>
                    ) : t === 'Writing' ? (
                      <span className="note">Essays &amp; research</span>
                    ) : null}
                  </div>
                  {t === 'Writing' && (
                    <div className="lf3-writing">
                      <div className="vs-essays">
                        {essays.map((e, t) => (
                          <button
                            key={e.id}
                            type="button"
                            className="vs-essay"
                            onClick={() => open(e)}
                            aria-haspopup="dialog"
                          >
                            <span className="vs-essay-no">
                              {pad(t + 1)}
                              <Mark />
                            </span>
                            <div>
                              <div className="vs-overline">
                                {e.type}
                                {' / '}
                                {e.year}
                              </div>
                              <h3>{e.title}</h3>
                              <p>{e.subtitle}</p>
                              <div className="vs-tags">
                                {(e.topics || []).slice(0, 3).map((e) => (
                                  <span key={e}>{e}</span>
                                ))}
                              </div>
                            </div>
                            <span className="vs-plus" aria-hidden="true">
                              +
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {t === 'Work' && (
                    <Fragment>
                      <div
                        ref={workGrid}
                        className="lf3-work"
                        aria-busy={visibleCategory !== filter || void 0}
                        onScroll={onGalleryScroll}
                      >
                        {filteredWorks.map((e) => {
                          let t = lfEditions.findIndex((t) => t.id === e.id)
                          let r = lfEditions[t]
                          let i = r?.muted || {
                            bg: e.bg,
                            fg: e.ink,
                            paper: e.bg,
                          }
                          return (
                            <article
                              key={e.id}
                              className="folio"
                              data-key={e.id}
                              style={{
                                '--print-ink': r?.muted.ink || e.ink || '#242422',
                              }}
                            >
                              <div
                                className="jacket"
                                aria-hidden="true"
                                style={{
                                  background: r ? 'transparent' : i.paper,
                                }}
                              >
                                {r ? <canvas width={448} height={252} data-plate={t} /> : <Visual p={e} />}
                              </div>
                              <div className="byline">
                                <div className="lf-title">
                                  <h3>{lfIndexTitle(e.title)}</h3>
                                  <p>{e.subtitle}</p>
                                </div>
                                <div className="lf-details">
                                  <div className="pair">
                                    <span>{e.type || e.category}</span>
                                    <time>{e.year}</time>
                                  </div>
                                  <p className="blip">{r?.summary || e.context}</p>
                                </div>
                              </div>
                              <button
                                type="button"
                                disabled={visibleCategory !== filter}
                                aria-label={'Open ' + standaloneProjectTitle(e.title) + ' — ' + e.subtitle}
                                aria-haspopup="dialog"
                                onClick={() => open(e)}
                              />
                            </article>
                          )
                        })}
                      </div>
                      <div className="lf3-track">
                        <div className="lf3-dots">
                          {filteredWorks.map((e, t) => (
                            <button
                              key={e.id}
                              type="button"
                              aria-label={'Show ' + e.title}
                              aria-current={workIndex === t}
                              onClick={() => scrollToCard(t)}
                            />
                          ))}
                        </div>
                        <span>
                          {pad(workIndex + 1)}
                          {' / '}
                          {pad(filteredWorks.length)}
                        </span>
                      </div>
                    </Fragment>
                  )}
                  {t === 'Info' && <InfoPanel content={infoContent} />}
                </div>
              </div>
              <WorkRailFooter
                active={area === t && !paused}
                still={still}
                name={t}
                counts={totals}
                onSection={footerNavigate}
              />
            </div>
          )
        })}
      </main>
      <FloatingPortfolioNav
        areas={areas}
        area={area}
        scene={area + '/' + filter}
        visible={phoneNavigation && !opened}
        glass={!paused}
        onChange={changeArea}
      />
    </div>
  )
}
export { Publication, alignLFDocument }
