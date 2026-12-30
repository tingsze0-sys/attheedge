// Reader images and video are prepared near the viewport or on a chapter jump.
import { useState, useRef, useEffect, useLayoutEffect, useMemo, Fragment } from 'react'
import { createPortal } from 'react-dom'
import { lfReaderSources } from './sources.js'
function LFImageDetail({ src, preview, alt, close }) {
  let i = useRef(null)
  let [a, o] = useState(false)
  let [s, u] = useState(false)
  let [d, f] = useState(false)
  useLayoutEffect(() => {
    let e = i.current
    if (e && e.showModal)
      return (
        e.open || e.showModal(),
        () => {
          e.open && e.close()
        }
      )
  }, [])
  return (
    <dialog
      ref={i}
      aria-label={alt || 'Image detail'}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onKeyDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation()
        e.target === e.currentTarget && close()
      }}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        maxWidth: 'none',
        maxHeight: 'none',
        padding: 0,
        margin: 0,
        border: 0,
        background: 'rgba(22,22,22,.98)',
        color: 'white',
        font: '500 15px/1.2 system-ui',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          height: 54,
          padding: '0 22px',
          gap: 24,
        }}
      >
        <span
          role="status"
          style={{
            marginRight: 'auto',
            fontSize: 13,
          }}
        >
          {d ? 'Preview only' : s ? '' : 'Loading detail…'}
        </span>
        <button
          type="button"
          aria-pressed={a}
          onClick={() => o((e) => !e)}
          style={{
            color: 'inherit',
            border: 0,
            font: 'inherit',
            cursor: 'pointer',
            padding: '12px 0',
            background: 'none',
          }}
        >
          {a ? 'Fit' : 'Zoom in'}
        </button>
        <button
          type="button"
          onClick={close}
          style={{
            color: 'inherit',
            border: 0,
            font: 'inherit',
            cursor: 'pointer',
            padding: '12px 0',
            background: 'none',
          }}
        >
          Close ×
        </button>
      </div>
      <div
        tabIndex={0}
        style={{
          height: 'calc(100% - 54px)',
          overflow: 'auto',
          overscrollBehavior: 'contain',
          touchAction: 'pan-x pan-y pinch-zoom',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: a ? '200%' : '100%',
            height: a ? '200%' : '100%',
          }}
        >
          {!s && preview && (
            <img
              src={preview}
              alt=""
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />
          )}
          {!d && (
            <img
              src={src}
              alt={alt}
              decoding="async"
              onLoad={() => u(true)}
              onError={() => f(true)}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                maxWidth: 'none',
                objectFit: 'contain',
                opacity: +!!s,
              }}
            />
          )}
        </div>
      </div>
    </dialog>
  )
}
function LFReaderImage({
  src = '',
  srcSet,
  width,
  height,
  thumb = false,
  enlarge = false,
  loading,
  alt = '',
  style,
  ...d
}) {
  let f = useRef(null)
  let m = useMemo(
    () => lfReaderSources(src, srcSet, Number(width) || void 0, Number(height) || void 0),
    [src, srcSet, width, height],
  )
  let [h, g] = useState(null)
  let [_, v] = useState('')
  let [y, b] = useState('')
  let S = useRef(null)
  let [C, w] = useState(false)
  let T = h?.src === src ? h : null
  let E = _ === src
  useLayoutEffect(() => {
    let t = f.current
    let n = t?.ownerDocument.defaultView
    if (!t || !n || !src) return
    let r = !!t.closest('.vs-opening-hero')
    let s = t.closest('.vs-document') || t.closest('[data-reader-project]')
    w(
      !(
        !enlarge ||
        thumb ||
        t.closest('a,button,summary,[role=button]') ||
        typeof n.HTMLDialogElement?.prototype.showModal != 'function'
      ),
    )
    let d = true
    let h = false
    let _
    let v
    let y = () => {
      if (!d) return
      let a = t.clientWidth || t.parentElement?.clientWidth || (thumb ? 96 : n.innerWidth)
      let o = t.clientHeight
      if (o && m.width && m.height) {
        let e = n.getComputedStyle(t).objectFit
        let r = (o * m.width) / m.height
        e === 'contain' && (a = Math.min(a, r))
        e === 'cover' && (a = Math.max(a, r))
      }
      a = Math.max(1, Math.ceil(a))
      g((t) =>
        t?.src === src && t.px === a && t.hero === r
          ? t
          : {
              src: src,
              px: a,
              hero: r,
            },
      )
    }
    let b = () => {
      !h &&
        d &&
        ((h = true),
        _?.disconnect(),
        y(),
        m.srcSet && n.ResizeObserver && ((v = new n.ResizeObserver(y)), v.observe(t)))
    }
    t.addEventListener('lf-prepare-image', b)
    r || loading === 'eager' || !n.IntersectionObserver || (!m.width && !style?.aspectRatio)
      ? b()
      : ((_ = new n.IntersectionObserver(
          (e) => {
            e.some((e) => e.isIntersecting) && b()
          },
          {
            root: s,
            rootMargin: '640px 120px',
          },
        )),
        _.observe(t))
    return () => {
      d = false
      _?.disconnect()
      v?.disconnect()
      t.removeEventListener('lf-prepare-image', b)
    }
  }, [m, src, loading, thumb, enlarge, style?.aspectRatio])
  let D = () => {
    f.current && C && !f.current.closest('[aria-hidden="true"]') && b(f.current.currentSrc || src)
  }
  let O = T && !E ? m.srcSet : void 0
  return (
    <Fragment>
      <img
        {...d}
        ref={f}
        alt={alt}
        data-lf-reader-image=""
        width={width ?? (thumb ? void 0 : m.width)}
        height={height ?? (thumb ? void 0 : m.height)}
        decoding="async"
        loading={T ? 'eager' : 'lazy'}
        sizes={O && /\d+w(?:\s*,|$)/.test(O) ? T.px + 'px' : void 0}
        srcSet={O}
        src={(T && src) || void 0}
        style={{
          ...(m.width && m.height && !thumb
            ? {
                aspectRatio: 'auto ' + m.width + ' / ' + m.height,
              }
            : {}),
          ...style,
          ...(T
            ? {}
            : {
                opacity: 0,
              }),
          ...(C
            ? {
                cursor: 'zoom-in',
              }
            : {}),
        }}
        onError={() => {
          O && v(src)
        }}
        role={C ? 'button' : void 0}
        tabIndex={C ? 0 : void 0}
        aria-haspopup={C ? 'dialog' : void 0}
        onPointerDown={
          C
            ? (e) => {
                S.current = [e.clientX, e.clientY]
              }
            : void 0
        }
        onClick={
          C
            ? (e) => {
                let t = S.current
                S.current = null
                !(t && e.detail && Math.hypot(e.clientX - t[0], e.clientY - t[1]) > 6) &&
                  (e.currentTarget.closest('[aria-hidden="true"]') || D())
              }
            : void 0
        }
        onKeyDown={
          C
            ? (e) => {
                ;(e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), e.stopPropagation(), D())
              }
            : void 0
        }
      />
      {y &&
        f.current &&
        createPortal(
          <LFImageDetail src={m.original} preview={y} alt={alt} close={() => b('')} />,
          f.current.ownerDocument.body,
        )}
    </Fragment>
  )
}
function useLFVideoSource(ref, src, eager) {
  let [url, setUrl] = useState('')
  useLayoutEffect(() => {
    let r = ref.current
    if (!r || !src || eager) return
    let a = r.ownerDocument.defaultView
    let o = true
    let s = () => {
      o && setUrl(src)
    }
    if (!a?.IntersectionObserver || r.closest('.vs-opening-hero')) {
      s()
      return
    }
    let u = new a.IntersectionObserver(
      (e) => {
        e.some((e) => e.isIntersecting) && (u.disconnect(), s())
      },
      {
        root: r.closest('.vs-document') || r.closest('[data-reader-project]'),
        rootMargin: '480px 80px',
      },
    )
    u.observe(r)
    r.addEventListener('lf-prepare-video', s)
    return () => {
      o = false
      u.disconnect()
      r.removeEventListener('lf-prepare-video', s)
    }
  }, [ref, src, eager])
  return ((eager || url === src) && src) || void 0
}
function EditorialVideo({ src, label, priority = false, ratio }) {
  let i = useRef(null)
  let a = useLFVideoSource(i, src, priority)
  let o = useRef(false)
  let [s, u] = useState(false)
  useEffect(() => {
    let e = i.current
    if (!e || !a) return
    if (((e.muted = true), typeof IntersectionObserver > 'u')) {
      o.current || e.play().catch(() => u(true))
      return
    }
    let t = new IntersectionObserver(
      ([t]) => {
        t.isIntersecting && !o.current ? e.play().catch(() => u(true)) : e.pause()
      },
      {
        root: e.closest('.vs-document'),
        threshold: 0.05,
      },
    )
    t.observe(e)
    return () => {
      t.disconnect()
      e.pause()
    }
  }, [a])
  return (
    <div className={'vs-video-player' + (s ? ' is-paused' : '')}>
      <video
        ref={i}
        src={a}
        style={
          ratio
            ? {
                aspectRatio: 'auto ' + ratio,
              }
            : void 0
        }
        muted
        loop
        playsInline
        preload={priority ? 'auto' : a ? 'metadata' : 'none'}
        aria-label={label}
        onPlay={() => u(false)}
        onPause={() => u(true)}
      />
      <button
        className="vs-video-toggle"
        aria-label={(s ? 'Play ' : 'Pause ') + label}
        onClick={() => {
          let e = i.current
          e && ((o.current = !e.paused), e.paused ? e.play().catch(() => {}) : e.pause())
        }}
      >
        {s ? 'Play' : 'Pause'}
      </button>
    </div>
  )
}
export { LFReaderImage, EditorialVideo, useLFVideoSource }
