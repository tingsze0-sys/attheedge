// The forest is drawn on a worker when possible. Its renderer must stay self-contained for the worker script.
import { areas, pad } from './catalog.js'
import { useEffect, useRef } from 'react'
function lfForestPrint(width, height, pixels, small = false) {
  let { sin: i, cos: a, PI: o, min: s, max: u, floor: d, imul: f, abs: m, sqrt: h } = Math
  let g = width * height
  let _ = (e) => (e < 0 ? 0 : e > 1 ? 1 : e)
  let v = (e, t, n) => {
    let r = _((n - e) / (t - e))
    return r * r * (3 - 2 * r)
  }
  let y = (e, t, n = 0) => {
    let r = f(e + 604, 73244475) ^ f(t + 12, 2654435761) ^ f(n, 2246822507)
    r = f(r ^ (r >>> 16), 2146121005)
    r = f(r ^ (r >>> 15), 2221713035)
    return ((r ^ (r >>> 16)) >>> 0) / 4294967296
  }
  let b = 99751
  function S() {
    b = (f(1664525, b) + 1013904223) >>> 0
    return b / 4294967296
  }
  function C(e, t, n, r = 65535) {
    let i = d(e)
    let a = d(t)
    e -= i
    t -= a
    e *= e * (3 - 2 * e)
    t *= t * (3 - 2 * t)
    let o = i & r
    let s = (i + 1) & r
    return (
      ((1 - e) * y(o, a, n) + e * y(s, a, n)) * (1 - t) +
      ((1 - e) * y(o, a + 1, n) + e * y(s, a + 1, n)) * t
    )
  }
  let w = () => new Float32Array(g)
  function T(n, r) {
    let i = n
    let a = w()
    let o = 1 / (2 * r + 1)
    for (let n = 0; n < 4; n++) {
      let d = n % 2 ? height : width
      let f = n % 2 ? width : height
      for (let e = 0; e < f; e++) {
        let t = e * d
        let n = i[t] * r
        for (let e = 0; e < r; e++) n += i[t + e]
        for (let m = 0; m < d; m++)
          ((n += i[t + s(m + r, d - 1)]), (a[f * m + e] = n * o), (n -= i[t + u(0, m - r)]))
      }
      let m = i
      i = a
      a = m
    }
    return i
  }
  let E = [
    [0.47, 0.52, 0.45, 0.48, 0.39, 0.46, 0.415, 0.35, 0.415, 0.425, 0.48, 0.39, 0.43],
    [0.375, 0.33, 0.43, 0.46, 0.57, 0.59, 0.526, 0.55, 0.48, 0.5, 0.438, 0.428, 0.42],
    [0.84, 0.78, 0.79, 0.76, 0.7, 0.64, 0.59, 0.61, 0.536, 0.465, 0.42, 0.36, 0.3],
    [0.44, 0.485, 0.52, 0.58, 0.64, 0.696, 0.738, 0.745, 0.82, 0.84, 0.89, 0.95, 0.97],
    [1.12, 1.07, 1.05, 1, 0.988, 0.9, 0.845, 0.81, 0.74, 0.72, 0.676, 0.605, 0.52],
    [0.72, 0.76, 0.8, 0.905, 0.986, 1.03, 1.06, 1.11, 1.14, 1.17, 1.21, 1.14, 1.17],
  ]
  let D = w()
  let O = w()
  let k = w()
  let A = w()
  let j = new Float32Array(width)
  let M = small ? height / 485 : height / 403
  function N(n, r, i, a, o, d) {
    let f = (1 + u(m(i - n), m(a - r))) | 0
    for (let m = 0; m <= f; m++) {
      let h = m / f
      let g = n + (i - n) * h
      let _ = r + (a - r) * h + 0.39 * (S() - 0.5)
      let v = o * (1 - 0.77 * h) * (0.34 + 1.14 * S())
      let y = u(0, (g - v) | 0)
      let b = s(width - 1, (g + v) | 0)
      let C = _ | 0
      if (!(C < 0 || C >= height))
        for (let t = C * width + y, n = C * width + b; t <= n; t++) A[t] = u(A[t], d)
    }
  }
  function P(e, n, r) {
    if (n - r > height + 3) return
    let a = r * (0.062 + 0.095 * S())
    let o = 0.6 + 0.4 * S()
    let s = (S() - 0.5) * 0.067 * r
    let d = n - r
    N(e, n, e + s, d, 0.011 * r, o * 0.91)
    let f = S() > 0.5 ? 1 : -1
    for (let t = 0.025; t < 0.96; t += (0.48 + S()) * u(0.014, 1.4 / r)) {
      f = -f
      let n = h(t) * (0.42 + 0.82 * S()) * (0.84 + 0.2 * i(16 * t))
      let g = f * n * a
      let _ = m(g) * (0.04 + 0.64 * S()) - r * 0.022
      let v = e + s * (1 - t)
      let y = d + t * r
      if ((N(v, y, v + g, y + _, u(0.35, 0.025 * r * n), o * (0.63 + 0.36 * S())), r > 17))
        for (let e = 0; e < m(g) * 0.92; e++) {
          let e = S()
          let t = v + e * g
          let n = y + e * _
          N(
            t,
            n,
            t + f * (S() * 0.37 + 0.1) * m(g),
            n - m(g) * (0.02 + 0.43 * S()),
            0.009 * r,
            o * (0.47 + 0.53 * S()),
          )
        }
    }
  }
  for (let n = 0; n < E.length; n++) {
    let i = E[n]
    let a = [2.9, 6.7, 12, 21, 41, 70][n] * M
    A.fill(0)
    for (let o = 0; o < width; o++) {
      let d = o / width
      let f = d * 12
      let m = f | 0
      let h = f - m
      let g = i[u(m - 1, 0)]
      let v = i[m]
      let y = i[m + 1]
      let b = i[s(12, m + 2)]
      let w = v + 0.5 * h * (y - g + h * (2 * g - 5 * v + 4 * y - b + h * (3 * (v - y) + b - g)))
      let T =
        (C(37 * d, 3, n) - 0.5) * 0.046 + (C(d * 93, 5, n) - 0.5) * 0.02 + (C(o * 0.23, 7, n) - 0.5) * 0.012
      j[o] = height * ((small ? 0.19 : 0) + (small ? 0.81 : 1) * (w + T))
      for (let n = u(0, j[o] | 0); n < height; n++) {
        let t = (n - j[o]) / a
        A[n * width + o] = (0.78 + 0.19 * S()) * (0.83 + 0.17 * _(t))
      }
    }
    for (let t = 0; t < 3; t++)
      for (let r = 0; r < width; r += u(0.6, M * 0.38 + S() * a * 0.108)) {
        let e = C(r / (a * 0.92), n, 42)
        let i = a * (0.42 + 0.81 * S()) * (0.5 + 0.87 * e) * (t === 2 ? 1 : 0.76)
        P(r, j[r | 0] + i * (0.02 + 0.41 * S()) + a * t * 0.155, i)
      }
    if (!small && n === 5)
      for (let [t, n] of [
        [0.014, 88],
        [0.097, 111],
        [0.111, 84],
        [0.152, 73],
        [0.179, 102],
        [0.194, 64],
        [0.251, 48],
      ])
        P(t * width, j[(t * width) | 0] + 14 * M, n * M)
    if (n === 4)
      for (let [t, n] of [
        [0.745, 52],
        [0.789, 73],
        [0.836, 61],
        [0.895, 97],
        [0.92, 68],
        [0.965, 86],
      ])
        P(t * width, j[(t * width) | 0] + 13 * M, n * M)
    let o = n < 3 ? T(A.slice(), [5, 3, 1][n]) : A
    let d = [0.15, 0.29, 0.43, 0.58, 0.8, 0.98][n]
    for (let r = 0, i = 0; r < height; r++)
      for (let a = 0; a < width; a++, i++) {
        let s = o[i]
        if (s < 0.002) continue
        let u = (r - j[a]) / height
        let f = 0.5 + (0.5 - C((10 * a) / width, (r / height) * 7, n + 100)) * 0.82
        let m =
          d *
          (1 - v(-0.02, 0.2, u + 0.08 * (f - 0.5)) * (n < 4 ? 0.8 : n === 4 ? 0.29 : 0.06)) *
          (0.84 + 0.23 * f)
        D[i] += s * (m - D[i])
        O[i] += s * (d - O[i])
      }
  }
  let F = T(D.slice(), u(1, L(2.8 * M)))
  let I = T(D.slice(), L(13 * M))
  function L(e) {
    return d(0.5 + e)
  }
  let R = new Float32Array(131072)
  let z = new Float32Array(g)
  let B = w()
  for (let e = 0; e < 256; e++)
    for (let t = 0; t < 512; t++) {
      let n = t / 512
      let r = e / 256
      let i = C(n * 8, r * 6, 153, 7)
      let a = 0
      for (let e = 0; e < 5; e++) {
        let t = 4 << e
        a +=
          (C(n * t + i * 0.22, r * t * 1.65 + i * 0.83, e + 120, t - 1) - 0.5) *
          [0.64, 0.31, 0.17, 0.087, 0.045][e]
      }
      R[e * 512 + t] = a
    }
  let V = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
  for (let r = 0, i = 0; r < height; r++)
    for (let t = 0; t < width; t++, i++)
      ((z[i] = 0.035 + 0.93 * (0.81 * y(t, r, 23) + (0.19 * (V[(t & 3) + 4 * (r & 3)] + 0.5)) / 16)),
        (B[i] = y(t, r, 67) - 0.5),
        (k[i] = y(t, r, 26) - 0.5),
        (pixels[i * 4] = 24 + 5 * k[i]),
        (pixels[i * 4 + 1] = 37 + 5 * k[i]),
        (pixels[i * 4 + 2] = 39 + 4 * k[i] + 3 * O[i]))
  let H = []
  let U = []
  let W = []
  let G = []
  let K = small ? 0.353 : 0.224
  let te = new Float32Array(width)
  let re = te.slice()
  let ae = 0.25
  let q = o / 2
  for (let t = 0; t < width; t++)
    ((te[t] = i((7 * t) / width - q + 0.8 * i((14 * t) / width + q))),
      (re[t] = a((19 * t) / width + 2 * q)))
  for (let o = 0, u = 0; o < height; o++) {
    let d = o / height
    let f = small ? 0.337 : 0.215
    let m = v(f, f + 0.275, d)
    let h = v(0.79, 1.08, d)
    let g = 640 + 4 * i(q + d * 8)
    let b = 896 + 7 * i(2 * q - d * 3)
    let S = 82 + d * 108 + 4 * a(2 * q + d * 9)
    let C = (S | 0) * 512
    let w = S - (S | 0)
    let T = 19 + d * 165 + 2.7 * i(q + d * 17)
    let E = (T | 0) * 512
    let A = T - (T | 0)
    let j = 0.16 * a(q + 13 * d)
    for (let i = 0; i < width; i++, u++) {
      if (!m) {
        pixels[4 * u + 3] = 0
        continue
      }
      let e = g + i * (small ? 0.226 : 0.275)
      let a = b + i * (small ? 0.32 : 0.495)
      let f = e | 0
      let S = a | 0
      let T = R[C + (f & 511)] * (1 - e + f) + R[C + ((f + 1) & 511)] * (e - f)
      let M = R[E + (S & 511)] * (1 - a + S) + R[E + ((S + 1) & 511)] * (a - S)
      let N = R[C + 512 + (f & 511)] * (1 - e + f) + R[C + 512 + ((f + 1) & 511)] * (e - f)
      let P = R[E + 512 + (S & 511)] * (1 - a + S) + R[E + 512 + ((S + 1) & 511)] * (a - S)
      let L = T + w * (N - T)
      let V = M + A * (P - M)
      let ae = _(0.46 + 1.14 * L + 0.57 * V + te[i] * 0.19 + j)
      let q = O[u]
      let J = _(0.18 + 0.88 * ae - 0.23 * q + 0.078 * re[i])
      let Y = D[u] + (F[u] - D[u]) * (0.21 + 0.64 * J)
      Y += (I[u] - Y) * (0.19 + 0.71 * J)
      let X = I[u] * (1 - I[u]) * 4
      let Z = 1 - (0.71 - 0.36 * q) * ae
      let oe = (B[u] * 0.33 * J + k[u] * 0.17 * (1 - J) + 0.28 * V + 0.064 * re[i]) * X
      let se = _((Y * Z + 0.1 * I[u] + oe + 0.16 * h) * m)
      let ue = _((se - z[u]) * 8 + 0.5)
      let Q = m * v(0, 0.082, se) * (0.83 * ue + 0.17 * se)
      let $ = _(1.15 * X) * v(K, K + 0.14, d) * (1 - v(0.72, 1, se))
      if (
        ((pixels[4 * u + 3] = 255 * Q * (1 - 0.28 * $)), ue < 0.12 || $ < 0.02 || y(i, o, 133) > 0.65 * $)
      )
        continue
      let fe = s((d - K) * height, (0.081 + 0.14 * y(i, o, 45)) * height)
      fe < 5 ||
        (H.push(4 * u + 3), U.push(fe), W.push(y(i, o, 71)), G.push((0.73 + 0.23 * y(i, o, 132)) * Q))
    }
  }
  let J = pixels.slice()
  let Y = new Uint32Array(H)
  let X = new Float32Array(U)
  let Z = new Float32Array(W)
  let oe = new Float32Array(G)
  return (t) => {
    pixels.set(J)
    let r = (t % 16) / 16
    for (let t = 0; t < Y.length; t++) {
      let i = r * (t % 3 == 0 ? 3 : 2) + Z[t]
      let a = i - d(i)
      let o = X[t] * a
      let s = d(o)
      let u = o - s
      let f = Y[t] - 4 * width * s
      let m = oe[t] * v(0, 0.09, a) * (1 - v(0.29, 0.99, a))
      pixels[f] += (255 - pixels[f]) * m * (1 - u)
      pixels[f - 4 * width] += (255 - pixels[f - 4 * width]) * m * u
    }
  }
}
function LFGrove({ active, still }) {
  let n = useRef(null)
  let r = useRef(4)
  useEffect(() => {
    let i = n.current
    if (!i || !active) return
    let a = i.ownerDocument
    let o = a.defaultView
    if (!o) return
    let s = i.getContext('2d')
    if (!s) return
    let u = false
    let d = still || !o.IntersectionObserver
    let f
    let m = 0
    let h = 0
    let g = false
    let _
    let v = null
    let y
    function b() {
      m && o.cancelAnimationFrame(m)
      m = 0
      h = 0
    }
    function S() {
      v && v.terminate()
      v = null
      g = false
    }
    function C() {
      if (still || !o.Worker) return
      let e = ''
      try {
        let t =
          'const forest=' +
          lfForestPrint.toString() +
          ';let pixels, paint;self.onmessage=({data:{w,h,small,t}})=>{if(!paint){pixels=new Uint8ClampedArray(w*h*4);paint=forest(w,h,pixels,small)}paint(t);const out=pixels.slice();self.postMessage(out,[out.buffer])}'
        e = o.URL.createObjectURL(
          new o.Blob([t], {
            type: 'text/javascript',
          }),
        )
        let n = new o.Worker(e)
        v = n
        n.onmessage = ({ data: e }) => {
          u || n !== v || ((g = false), _.data.set(e), s.putImageData(_, 0, 0))
        }
        n.onerror = (e) => {
          u || n !== v || (e.preventDefault(), S(), E())
        }
      } catch {
        S()
      } finally {
        e && o.URL.revokeObjectURL(e)
      }
    }
    function w() {
      let e = i.clientWidth <= 760
      f !== e &&
        (S(),
        (y = void 0),
        (f = e),
        (i.width = e ? 780 : 1440),
        (i.height = e ? 992 : 678),
        (_ = s.createImageData(i.width, i.height)),
        C())
      v
        ? ((g = true),
          v.postMessage({
            w: i.width,
            h: i.height,
            small: e,
            t: r.current,
          }))
        : ((y ||= lfForestPrint(i.width, i.height, _.data, e)),
          y(r.current),
          s.putImageData(_, 0, 0),
          still && (y = void 0))
    }
    function T(e) {
      m = 0
      !(u || !d || a.hidden) &&
        (!g &&
          (!h || e - h >= 40) &&
          (h && (r.current = (r.current + Math.min(0.1, (e - h) / 1e3)) % 16), (h = e), w()),
        still || (m = o.requestAnimationFrame(T)))
    }
    function E() {
      b()
      !u &&
        d &&
        i.clientWidth &&
        (still ? f !== i.clientWidth <= 760 && w() : a.hidden || (m = o.requestAnimationFrame(T)))
    }
    let D =
      !still && o.IntersectionObserver
        ? new o.IntersectionObserver(
            (e) => {
              d = e[e.length - 1].isIntersecting
              E()
            },
            {
              rootMargin: '180px 0px',
            },
          )
        : null
    let O = new o.ResizeObserver(E)
    O.observe(i)
    D?.observe(i)
    a.addEventListener('visibilitychange', E)
    E()
    return () => {
      u = true
      b()
      S()
      D?.disconnect()
      O.disconnect()
      a.removeEventListener('visibilitychange', E)
    }
  }, [active, still])
  return <canvas ref={n} className="lf-grove" aria-hidden="true" />
}
function WorkRailFooter({ onSection, name, counts, active, still }) {
  return (
    <footer className="lf-colophon">
      <LFGrove active={active} still={still} />
      <div className="lf-end-index">
        <nav className="lf-end-pages" aria-label="Portfolio index">
          {areas
            .filter((section) => section !== 'Info')
            .map((r) => (
              <button
                key={r}
                type="button"
                aria-current={name === r ? 'page' : void 0}
                onClick={() => onSection(r)}
              >
                {r}
                <sup>{pad(counts[r])}</sup>
              </button>
            ))}
        </nav>
        {name !== 'Info' && (
          <div className="lf-end-actions">
            <button type="button" onClick={() => onSection('Info')}>
              Info
            </button>
          </div>
        )}
      </div>
    </footer>
  )
}
export { WorkRailFooter }
