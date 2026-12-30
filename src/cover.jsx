// Build the cover from a glyph mask, a stack of blur levels and a WebGL 2 pass. The image remains visible if the context is unavailable.
import { useEffect, useRef } from 'react'
import lfVertex from './art/lfVertex.glsl?raw'
import lfFragment from './art/lfFragment.glsl?raw'
import wordmark from './art/blank-space.svg?no-inline'

function lfSpread(e, t, n, r, i) {
  let a = 1 / (2 * i + 1)
  for (let o = 0; o < r; o++) {
    let s = o * n
    let u = e[s] * i
    for (let t = 0; t < i; t++) u += e[s + t]
    for (let d = 0; d < n; d++)
      ((u += e[s + Math.min(n - 1, d + i)]),
        (t[d * r + o] = Math.round(u * a)),
        (u -= e[s + Math.max(d - i, 0)]))
  }
}
function lfMarkBox(image, width, height) {
  let r = image.naturalWidth / image.naturalHeight
  let i = Math.min(0.91 * width, 0.83 * height * r)
  return {
    w: i,
    h: i / r,
    aspect: r,
  }
}
function lfLayers(doc, mark, phone, r = false, i, scale = 1) {
  let s = mark ? 840 : Math.round((phone ? 780 : 1440) * scale)
  let u = mark ? 460 : Math.round((phone ? 1688 : 900) * scale)
  let d = doc.createElement('canvas')
  d.width = s
  d.height = u
  let f = d.getContext('2d', {
    willReadFrequently: true,
  })
  if (!f) throw Error('2D surface unavailable')
  if (mark) r ? f.drawImage(mark, 24, 13, s - 48, u - 26) : f.drawImage(mark, 0, 0, s, u)
  else {
    let e = lfMarkBox(i, s, u)
    f.drawImage(i, (s - e.w) / 2, (u - e.h) / 2, e.w, e.h)
  }
  let m = f.getImageData(0, 0, s, u).data
  let h = s * u
  let g = new Uint8Array(h)
  let _ = new Uint8Array(h)
  for (let e = 0; e < h; e++) g[e] = m[e * 4 + 3]
  d.width = 1
  d.height = 1
  let v = r ? [0, 2, 5, 11, 20, 34] : mark ? [1, 17] : phone ? [0, 1, 2, 4, 8, 18] : [0, 1, 3, 8, 17, 36]
  let y = new Uint8Array(h * v.length)
  for (let e = 0; e < v.length; e++) {
    let n = y.subarray(e * h, (e + 1) * h)
    n.set((mark && !r) || e === 0 ? g : y.subarray((e - 1) * h, e * h))
    let i = Math.round(v[e] * scale)
    if (i !== 0)
      for (let e = 0; e < 3; e++)
        (lfSpread(n, _, s, u, mark && !r ? i : Math.max(1, Math.floor(i * 0.73))), lfSpread(_, n, u, s, i))
  }
  return {
    w: s,
    h: u,
    depth: v.length,
    bytes: y,
  }
}
function lfPress(canvas, closing, ambient = false) {
  let gl = canvas.getContext('webgl2', {
    antialias: false,
    depth: false,
    alpha: true,
    stencil: false,
    preserveDrawingBuffer: true,
  })
  if (!gl) return null
  let program = gl.createProgram()
  if (!program) return null
  let textures = []
  let release = () => {
    for (let e of textures) gl.deleteTexture(e)
    gl.deleteProgram(program)
  }
  try {
    for (let [e, t] of [
      [gl.VERTEX_SHADER, lfVertex],
      [gl.FRAGMENT_SHADER, lfFragment],
    ]) {
      let n = gl.createShader(e)
      if (!n) throw Error('WebGL shader unavailable')
      if ((gl.shaderSource(n, t), gl.compileShader(n), !gl.getShaderParameter(n, gl.COMPILE_STATUS)))
        throw (gl.deleteShader(n), Error('WebGL compile failed'))
      gl.attachShader(program, n)
      gl.deleteShader(n)
    }
    if ((gl.linkProgram(program), !gl.getProgramParameter(program, gl.LINK_STATUS)))
      throw Error('WebGL link failed')
    gl.useProgram(program)
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
    let s = (e) => gl.getUniformLocation(program, e)
    let u = s('size')
    let d = s('fit')
    let f = s('phone')
    let m = s('clock')
    let h = s('focus')
    let g = closing ? s('exposure') : null
    let _ = closing ? canvas.closest('.lf3-paper') : null
    gl.uniform1f(s('closing'), +!!closing)
    let v = (e, t) => {
      let n = gl.TEXTURE_2D_ARRAY
      if (!textures[e]) {
        let t = gl.createTexture()
        if (!t) throw Error('WebGL texture unavailable')
        textures[e] = t
      }
      gl.activeTexture(gl.TEXTURE0 + e)
      gl.bindTexture(n, textures[e])
      gl.texParameteri(n, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(n, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(n, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(n, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texImage3D(n, 0, gl.R8, t.w, t.h, t.depth, 0, gl.RED, gl.UNSIGNED_BYTE, t.bytes)
      gl.uniform1i(s(e ? 'lettermark' : 'plates'), e)
    }
    let y = -1
    function b(i, a, o, s, m) {
      let h = !closing && a <= 650
      let g = closing ? 840 : h ? 780 : 1440
      let _ = closing ? 460 : h ? 1688 : 900
      let b = a / o / (g / _)
      let S = !!m && !closing && !ambient
      let C = S ? Math.min(s, 3200 / a, 2400 / o, Math.sqrt(54e5 / (a * o))) : s
      let w = Math.max(1, Math.min(S ? 3200 : g, Math.round(a * C)))
      let T = Math.max(1, Math.min(S ? 2400 : _, Math.round(o * C)))
      let E = S
        ? 0.9 * Math.min(w * (a <= 1049 ? 0.896 : 0.8), T * 0.64 * (m.naturalWidth / m.naturalHeight))
        : 0
      let D = S ? Math.max(1, Math.min(2, Math.ceil((E / (g * 0.91)) * 2) / 2)) : 1
      let O = Number(h) + 4 * D
      if (
        ((w !== canvas.width || T !== canvas.height) && ((canvas.width = w), (canvas.height = T)),
        gl.viewport(0, 0, w, T),
        y < 0 &&
          v(
            1,
            closing
              ? {
                  w: 1,
                  h: 1,
                  depth: 2,
                  bytes: new Uint8Array(2),
                }
              : lfLayers(canvas.ownerDocument, i, false),
          ),
        y !== O &&
          (v(
            0,
            ambient
              ? {
                  w: 1,
                  h: 1,
                  depth: 6,
                  bytes: new Uint8Array(6),
                }
              : lfLayers(canvas.ownerDocument, closing ? i : null, h, closing, m, D),
          ),
          (y = O)),
        gl.uniform2f(u, g, _),
        gl.uniform1f(f, Number(h)),
        m && !closing && !ambient)
      ) {
        let e = lfMarkBox(m, g, _)
        let t = 0.9 * Math.min(a * (a <= 1049 ? 0.896 : 0.8), o * 0.64 * e.aspect)
        let n = t / e.aspect
        gl.uniform2f(d, ((e.w / g) * a) / t, ((e.h / _) * o) / n)
      } else gl.uniform2f(d, closing ? 1 : Math.max(1, b * 0.935), closing ? 1 : Math.max(1, 0.935 / b))
    }
    return {
      resize: b,
      release: release,
      paint: (e, t, n, i, a = false) => {
        gl.uniform1f(m, Math.PI * 2 * (0.58 + (e % 12) / 12))
        gl.uniform3f(h, t, n, i)
        g && gl.uniform1f(g, a ? 1 : Number(_?.dataset.exposure ?? 1))
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      },
      valid: () => {
        if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) return false
        if (closing) return true
        let e = new Uint8Array(4)
        gl.readPixels(1, Math.max(0, gl.drawingBufferHeight - 2), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, e)
        return e[3] > 0 && e[1] > 12
      },
    }
  } catch {
    release()
    return null
  }
}
// The title, moving paper on every page and non-WebGL fallback share one wordmark.
function LFArtwork({ closing = false, staticView = false, ambient = false }) {
  const isCover = !ambient && !closing
  let canvasRef = useRef(null)
  let snapshotRef = useRef(null)
  useEffect(() => {
    let o = canvasRef.current
    let s = o?.parentElement
    if (!o || !s) return
    let u = o.ownerDocument
    let d = u.defaultView
    if (!d) return
    let f = d.matchMedia('(prefers-reduced-motion: reduce)')
    let m = s.closest('.lf3-shell')
    let h = ambient ? s : m || s
    let g = new d.Image()
    let S = null
    let C = false
    let w = false
    let T = staticView
    let E = false
    let D = 0
    let O = 0
    let k = staticView ? 1.35 : 0
    let A = 0.5
    let j = 0.5
    let M = 0.5
    let N = 0.5
    let P = 0
    let F = false
    let I = 0
    let L = 0
    let R = 0
    let z = () => {
      D && d.cancelAnimationFrame(D)
      D = 0
      O = 0
    }
    let B = () => {
      z()
      w = true
      s.removeAttribute('data-live')
      S?.release()
      S = null
    }
    let V = (r) => {
      if (((D = 0), C || !T || !E || w || (u.hidden && !staticView))) return
      let i = m?.dataset.paused === 'true'
      let h = staticView || i || (!m && f.matches)
      let _ = !closing && m?.dataset.printLayer === (ambient ? 'opening' : 'background')
      if (!h && O && r - O < (ambient ? 40 : 31)) {
        D = d.requestAnimationFrame(V)
        return
      }
      let y = O ? Math.min(0.08, (r - O) / 1e3) : 0
      O = r
      h || (k = (r * 0.001) % 12)
      let b = s.clientWidth
      let z = s.clientHeight
      let H = Math.min(ambient ? 1 : 2, d.devicePixelRatio || 1)
      if (b && z) {
        try {
          if (((S ||= lfPress(o, closing, ambient)), !S)) {
            B()
            return
          }
          let t = b !== I || z !== L || H !== R
          t && (S.resize(g, b, z, H, isCover ? g : null), (I = b), (L = z), (R = H))
          let r = 1 - Math.exp(-y * 14)
          if (
            ((M += (A - M) * r),
            (N += (j - N) * r),
            (P += (+!!F - P) * (1 - Math.exp(-y * (F ? 8 : 2.8)))),
            S.paint(k, M, N, h ? 0 : P, h),
            t && !S.valid())
          ) {
            B()
            return
          }
          let i = snapshotRef.current
          i &&
            (h && ((i.width = o.width), (i.height = o.height), i.getContext('2d')?.drawImage(o, 0, 0)),
            (i.style.display = h ? 'block' : 'none'),
            (o.style.visibility = h ? 'hidden' : 'visible'))
          s.dataset.live !== 'true' && (s.dataset.live = 'true')
        } catch {
          B()
          return
        }
        !h && !_ && (D = d.requestAnimationFrame(V))
      }
    }
    let H = () => {
      !D && E && T && !w && !C && (D = d.requestAnimationFrame(V))
    }
    let U = () => {
      z()
      H()
    }
    let W = (t) => {
      let n = s.getBoundingClientRect()
      t.clientY > n.bottom || (closing && (t.clientY < n.top || t.clientX < n.left || t.clientX > n.right))
        ? (F = false)
        : ((A = (t.clientX - n.left) / Math.max(1, n.width)),
          (j = (t.clientY - n.top) / Math.max(1, n.height)),
          P < 0.02 && ((M = A), (N = j)),
          (F = true))
    }
    let G = () => {
      F = false
    }
    let K = (e) => {
      e.pointerType !== 'mouse' && G()
    }
    let te = (e) => {
      e.preventDefault()
      B()
    }
    let re = () => {
      w = false
      I = 0
      U()
    }
    let ae = new d.ResizeObserver(U)
    ae.observe(s)
    let q = new d.IntersectionObserver(
      (e) => {
        T = staticView || e[0].isIntersecting
        T ? H() : z()
      },
      {
        rootMargin: '100px',
      },
    )
    q.observe(s)
    u.addEventListener('visibilitychange', U)
    f.addEventListener('change', U)
    m?.addEventListener('lf-motion', U)
    h.addEventListener('pointermove', W)
    h.addEventListener('pointerdown', W)
    h.addEventListener('pointerleave', G)
    h.addEventListener('pointercancel', G)
    h.addEventListener('pointerup', K)
    o.addEventListener('webglcontextlost', te)
    o.addEventListener('webglcontextrestored', re)
    g.onload = () => {
      if (C) return
      E = true
      H()
    }
    g.src = wordmark
    return () => {
      C = true
      z()
      ae.disconnect()
      q.disconnect()
      g.onload = null
      S?.release()
      s.removeAttribute('data-live')
      u.removeEventListener('visibilitychange', U)
      f.removeEventListener('change', U)
      h.removeEventListener('pointermove', W)
      m?.removeEventListener('lf-motion', U)
      h.removeEventListener('pointerdown', W)
      h.removeEventListener('pointerleave', G)
      h.removeEventListener('pointercancel', G)
      h.removeEventListener('pointerup', K)
      o.removeEventListener('webglcontextlost', te)
      o.removeEventListener('webglcontextrestored', re)
    }
  }, [closing, staticView, ambient, isCover])
  return (
    <div
      className={closing ? 'lf-print lf-shade' : ambient ? 'lf-print lf-ambient' : 'lf-print lf-opening'}
      aria-hidden="true"
    >
      <div
        className="lf-impression"
        style={{
          backgroundImage: 'url(' + wordmark + ')',
        }}
      />
      {isCover && <img className="lf-mark-fallback" src={wordmark} alt="" />}
      <canvas ref={canvasRef} />
      <canvas
        ref={snapshotRef}
        width={1}
        height={1}
        style={{
          display: 'none',
        }}
      />
    </div>
  )
}
export { LFArtwork }
