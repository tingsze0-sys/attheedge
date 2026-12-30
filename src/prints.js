// Project thumbnails use a deterministic grain screen and a moving diffusion field. Only visible plates are painted.
import { useEffect, useRef } from 'react'
function lfScreen(plate, width, height, ink, paper) {
  let count = width * height
  let scale = width / 448
  let round = Math.round
  let seed = 217015 + plate * 4401
  function random() {
    return (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  }
  let grain = new Float32Array(count)
  let jitterX = grain.slice()
  let jitterY = grain.slice()
  let notch = grain.slice()
  let _ = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
  let step = scale > 1.48 ? 2 : 1
  for (let e = 0, r = 0; e < height; e++)
    for (let n = 0; n < width; n++, r++) {
      let t = (n / step) | 0
      let i = (e / step) | 0
      let a = (_[(t & 3) + 4 * (i & 3)] + 0.5) / 16
      grain[r] = 0.05 + 0.91 * (0.51 * a + 0.41 * random() + 0.08 * random())
      jitterX[r] = (random() + random() + random() - 1.5) * scale * 1.24
      jitterY[r] = (random() + random() + random() - 1.5) * scale * 0.76
      notch[r] = random() - 0.5
    }
  let pixels = new Uint8ClampedArray(count * 4)
  let words = new Uint32Array(pixels.buffer)
  let palette = new Uint32Array(256)
  let C = parseInt(paper.slice(1), 16)
  let w = parseInt(ink.slice(1), 16)
  for (let e = 0; e < 256; e++) {
    let t = round(66 + (e / 255) * 189) << 24
    for (let n = 0; n <= 16; n += 8) {
      let r = (C >> n) & 255
      let i = (w >> n) & 255
      t |= round(r + (i - r) * (e / 255)) << (16 - n)
    }
    palette[e] = t
  }
  return {
    grain: grain,
    dx: jitterX,
    dy: jitterY,
    notch: notch,
    out: pixels,
    words: words,
    lut: palette,
  }
}
function lfDiffusion(plate, source, width, height, ink, paper) {
  let { floor: o, cos: s, sin: u, min: d, max: f, PI: m, pow: h, round: g, abs: _ } = Math
  let v = width * height
  let y = width / 448
  let b = (e) => (e <= 0 ? 0 : e >= 1 ? 1 : e)
  let S = new Float32Array(v)
  let C = S.slice()
  let w = Array(9).fill([0, 255, 1])
  w[3] = [32, 190, 0.87]
  w[6] = [20, 173, 1.21]
  let [T, E, D] = w[plate]
  for (let i = 0, a = 0; i < height; i++)
    for (let o = 0; o < width; o++, a++) {
      let s = a * 4
      let u = o / width
      let d = i / height
      let m =
        1 -
        h(
          b(
            ((plate === 0 ? source[s] : 0.255 * source[s] + 0.62 * source[s + 1] + 0.125 * source[s + 2]) -
              T) /
              (E - T),
          ),
          D,
        )
      S[a] = m
      let g = 0
      plate === 0 &&
        (g =
          0.45 * b(1.37 - Math.hypot((u - 0.315) * 1.78, d - 0.32) * 2.47) +
          0.14 * b(1.15 - Math.hypot((u - 0.53) * 1.52, d - 0.55) * 2.08))
      plate === 1 &&
        (g = f(
          0.52 * b(1.23 - Math.hypot((u - 0.48) * 1.55, d - 0.48) * 1.74),
          0.694 * b(1.44 - Math.hypot((u - 0.337) * 1.7, d - 0.387) * 5.7),
        ))
      plate === 2 && (g = 0.67 * b(1 - Math.hypot((u - 0.52) * 1.62, (d - 0.63) * 1.2) * 1.4))
      plate === 3 && (g = 0.91 * b(1.36 - Math.hypot((u - 0.5) * 2.5, d - 0.45) * 1.6))
      plate === 4 && (g = 0.55 * b(1 - Math.hypot(u - 0.46, d - 0.5) * 3.5))
      plate === 5 && (g = 0.64 * b(1 - Math.hypot((u - 0.54) * 1.8, d - 0.44) * 1.46))
      plate === 6 && (g = 0.6 * b(1 - Math.hypot(u - 0.5, (d - 0.5) * 0.65) * 2.95))
      plate === 7 && (g = 0.53 * b(1 - Math.hypot((u - 0.42) * 1.44, d - 0.53) * 1.68))
      plate === 8 &&
        (g = f(
          0.65 * b(1.36 - Math.hypot((u - 0.534) * 1.6, d - 0.605) * 2.06),
          0.5 * b(1.29 - Math.hypot((u - 0.73) * 2.4, d - 0.45) * 2.18),
        ))
      C[a] = g
    }
  function O(e, t) {
    let i = Math.max(1, Math.round(t * y))
    let a = 2 * i + 1
    let o = e.slice()
    let s = new Float32Array(v)
    for (let e = 0; e < 4; e++) {
      let t = e % 2 ? height : width
      let u = e % 2 ? width : height
      for (let e = 0; e < u; e++) {
        let n = e * t
        let r = i * o[n]
        for (let e = 0; e < i; e++) r += o[n + e]
        for (let m = 0; m < t; m++)
          ((r += o[n + d(t - 1, m + i)]), (s[m * u + e] = r / a), (r -= o[n + f(0, m - i)]))
      }
      let m = o
      o = s
      s = m
    }
    return o
  }
  let k = O(S, 2.6)
  let A = O(S, 10)
  let j = O(S, 24)
  let M = (e, t, n) => e + (t - e) * n
  let N = S
  function P(e, t, i) {
    let a = d(width - 1, f(0, g(t)))
    return e[d(height - 1, f(0, g(i))) * width + a]
  }
  if (plate !== 6) {
    for (let t = 0, i = 0; t < height; t++)
      for (let a = 0; a < width; a++, i++) {
        let o = a / width
        let s = t / height
        let u = N[i]
        let d = k[i]
        let f = A[i]
        let m = j[i]
        if (plate === 1) {
          let e = P(k, a + 31 * y, t + 4 * y)
          u += 0.075 * (e - u) + 0.084 * (0.39 - u)
        }
        if (plate === 2) {
          let e = b((s - 0.52) * 3.1)
          let n = P(k, a + y * (12 - 24 * s), t - y * 5)
          u = M(u, 0.37 * d + 0.34 * f + 0.29 * n, 0.18 + e * 0.17) - 0.067 * b(u - 0.25)
          u += e * (0.043 - 0.11 * (0.6 - m))
        }
        if (plate === 3) {
          let e = P(k, a + y * (26 - 30 * s), t + y * 14)
          // Keep the kite strings visible as the grain moves through the clouds.
          u += 0.35 * (u - f) + 0.048 * (e - u)
        }
        if (plate === 4) {
          let e = 1 + 0.118 * b(Math.hypot(o - 0.5, (s - 0.5) * 0.562) * 4)
          let i = P(k, (a - width * 0.5) * e + width * 0.46, (t - height * 0.5) * e + height * 0.5)
          let f = b(1.4 - Math.hypot(o - 0.466, (s - 0.497) * 0.565) * 2.34)
          u += 0.071 * (0.27 - u) + 0.136 * (i - u) * f - 0.066 * o * o + 0.061 * (d - u)
        }
        if (plate === 5) {
          let e = P(k, a + y * 29, t - y * 2)
          let n = 0.18 * b((0.645 - o) * 3.8)
          u += n * (e - u) + 0.036 * (0.53 - u) + 0.043 * (d - u)
        }
        if (plate === 7) {
          let e = P(k, a + y * 13, t - y * 8)
          let n = 0.114 * b((o - 0.4) * 4)
          u += 0.06 * (f - u) + n * (e - u) + 0.065 * (0.84 - u)
        }
        if (plate === 8) {
          let e = b((s - 0.31) * 3.7)
          let n = P(A, a + y * 12, t - y * 8)
          u += 0.035 + 0.042 * (0.63 - u) + e * (0.166 * u + 0.105 * n - 0.021) - 0.044 * (1 - e) * u
        }
        S[i] = b(u)
      }
    k = O(S, 2.65)
    A = O(S, 10)
    j = O(S, 24)
  }
  let {
    grain: F,
    dx: I,
    dy: L,
    notch: R,
    out: z,
    words: B,
    lut: V,
  } = lfScreen(plate, width, height, ink, paper)
  let H = 8
  let U = Math.ceil(width / 8) + 1
  let W = Math.ceil(height / 8) + 1
  let G = new Float32Array(U * W)
  let K = G.slice()
  let te = G.slice()
  let re = G.slice()
  let ae = [1, -1, 1, 1, -1, 1, -1, -1, 1][plate]
  let q = [1.16, 0.92, 1.05, 1.04, 1.07, 1.09, 1.16, 1.04, 1.03][plate]
  let J = plate * 2.17 + (plate === 8 ? 1.13 : 0)
  let Y = 12
  let X = [0.094, 0.069, 0.094, 0.088, 0.105, 0.066, 0.16, 0.111, 0.059]
  let Z = plate === 1 ? S.slice() : null
  let oe = plate === 1 ? k.slice() : null
  function se(e) {
    let t = (2 * m * e) / 12
    let i = g(y * (272 + 9 * u(t)))
    let a = g(y * (128 + 7 * s(2 * t + 0.42)))
    let o = 77
    let d = 19 * u(2 * t + 0.34)
    for (let e = 0, t = 0; e < height; e++) {
      let r = (e - a) / y
      for (let o = 0; o < width; o++, t++) {
        let s = (o - i) / y
        let u = s * s + r * r
        let f = s * 0.811 + r * 0.585
        let m = s * 0.585 - r * 0.811
        let h = b((f - 77 + 3) / 28) * b(1 - _(m) / (10 + 0.16 * f)) * b((257 - f) / 164)
        if (u > 101 ** 2 && !h) {
          S[t] = Z[t]
          k[t] = oe[t]
          continue
        }
        let v = Math.sqrt(u) - 77
        if (v < -6) {
          let f = 0.755 + (0.165 * u) / 5929
          let m = g(i + (o - i) * f) + width * g(a + (e - a) * f)
          let h = r + 0.52 * s + 54 + d
          let y = 0.26 * b(1 - _(h) / 16) + 0.09 * b(1 - _(h) / 42)
          let C = 0.61 * b(1 - _(v + 6) / 13)
          S[t] = b(Z[m] - y + C)
          k[t] = b(oe[m] - y + C)
        } else {
          let e = b((r - 0.59 * s + 56 + d) / 103)
          let n = b(1 - _(v - 1) / 8)
          let i = b(1 - _(v - 1) / 24)
          let a = (0.29 + 0.67 * e + 0.53 * b((-r - s - 51) / 45)) * n
          let o = 0.38 * b((1 - v / 18) * 0.78) - 0.929 * a - 0.77 * h - 0.115 * i
          S[t] = b(Z[t] + o)
          k[t] = b(oe[t] + o)
        }
      }
    }
  }
  let ue = plate === 0 ? [S.slice(), k.slice(), A.slice(), j.slice()] : null
  let Q = plate === 0 ? Float32Array.from(S, (e, n) => 1 - source[4 * n + 1] / 255) : null
  let $ = plate === 0 ? [Q, O(Q, 2.65), O(Q, 10), O(Q, 24)] : null
  let fe =
    plate === 0
      ? S.map(
          (e, t) =>
            0.51 * (((t / width) | 0) / height - 0.5) +
            0.24 * ((t % width) / width - 0.5) +
            0.07 * u(((t % width) / width) * 7 + (t / v) * 3) +
            0.073 * R[t],
        )
      : null
  function me(e) {
    let t = (0.5 - 0.5 * s((2 * m * e) / 12)) * 2.05 - 0.595
    let n = 0.09 * (1 - s((4 * m * e) / 12))
    for (let e = 0; e < v; e++) {
      let r = b(t + fe[e])
      let i = r * r * (3 - 2 * r)
      let a = 1 - i
      let o = 4 * a * i
      let s = n * o
      let u = a * ue[0][e] + i * $[0][e]
      let d = a * ue[2][e] + i * $[2][e]
      S[e] = u + (d - u) * o * 0.73 - s * 0.6
      k[e] = a * ue[1][e] + i * $[1][e] - s * 0.55
      A[e] = d - s * 0.49
      j[e] = a * ue[3][e] + i * $[3][e] - s * 0.37
    }
  }
  return function (t, i = 0.55) {
    plate === 0 && (me(t), (t += 1.12))
    plate === 1 && se(t)
    let a = i - 0.55
    let h = X[plate] + 0.7 * a
    let g = 1.07 + a * 0.77
    let _ = ((t * 2 * m) / 12) * ae + J
    for (let t = 0, i = 0; t < W; t++)
      for (let a = 0; a < U; a++, i++) {
        let o = (a * 8) / width
        let d = (t * 8) / height
        let f = u(_ + d * 4.7 + J)
        let m = s(_ * 2 - o * 5 + d * 3)
        let h = o
        let g = d
        ;(plate === 1 || plate === 3) && ((h = o + 0.42 * d), (g = d - 0.2 * o))
        plate === 2 && ((h = (o - 0.44) * (0.55 + d)), (g = d))
        plate === 4 && ((h = Math.hypot(o - 0.457, (d - 0.5) * 0.567) * 1.48), (g = d - 0.45))
        ;(plate === 5 || plate === 7) && ((h = d), (g = o))
        plate === 8 && ((h = d + 0.19 * o), (g = o))
        let v = u(7 * h + 2 * _ + 1.22 * f + 0.9 * s(4 * g + _))
        let S = s(12 * g + 3 * _ - 4 * h + 0.9 * m)
        let C = 0.53 + 0.325 * v + 0.19 * S + 0.125 * m + 0.09 * u(18 * h + _ * 2 + 2 * f)
        te[i] = b(C)
        G[i] = y * q * (16 * f + 9 * m + 8 * v + 8 * u(5 * d - 4 * o + _))
        K[i] = y * q * (10 * s(4 * o + _) + 8 * u(4 * d + _ * 2 + 2 * h))
        plate === 4 && ((G[i] *= 2 * (o - 0.46)), (K[i] *= 2 * (d - 0.5)))
        plate === 0 && ((G[i] *= 1.07), (K[i] = 0.81 * K[i] - 0.23 * G[i]))
        plate === 2 && (K[i] *= 0.84)
        plate === 5 && ((G[i] *= 1.25), (K[i] *= 0.6))
        plate === 8 && ((K[i] *= 0.73), (G[i] *= 0.81))
        re[i] = 0.12 * v + 0.13 * m + 0.12 * u(5 * g - _ - 3 * h) + 0.09 * S
      }
    for (let t = 0, i = 0; t < height; t++) {
      let s = (t / 8) | 0
      let m = t / 8 - s
      let v = o(t / (9 * y))
      let w = u(v * 4.35 + 2 * _)
      let T = t / (9 * y) - v < 0.15 ? f(0, w) : 0
      let E = y * T * 12 * w
      for (let o = 0; o < width; o += 8) {
        let u = s * U + ((o / 8) | 0)
        let f = (e) => e[u] + m * (e[u + U] - e[u])
        let _ = f(G)
        let v = f(K)
        let y = f(te)
        let w = f(re)
        u++
        let D = (f(G) - _) / 8
        let O = (f(K) - v) / 8
        let M = (f(te) - y) / 8
        let N = (f(re) - w) / 8
        let P = d(o + 8, width)
        for (let s = o; s < P; s++, i++, _ += D, v += O, y += M, w += N) {
          let o = C[i]
          let u = (0.26 + 0.74 * y) * (1 - (0.8 - 0.46 * a) * o)
          let d = (1.75 + 33 * u * u) * q * g
          let f = s + (_ * u * g + I[i] * d + E * u)
          let m = t + (v * u * g + L[i] * d)
          let D = f < 0 ? -f : f >= width ? 2 * width - f - 1 : f
          let O = m < 0 ? -m : m >= height ? 2 * height - m - 1 : m
          let M = (D | 0) + (O | 0) * width
          let N = S[i]
          let P = S[M]
          let z = A[M]
          let H = j[i]
          let U = b(1.15 * N - 0.15 * k[i])
          let W = 0.29 * P + 0.4 * k[M] + 0.31 * z
          let G = b(0.21 + 0.78 * u - o * 0.26 + h)
          let K = U + (W - U) * G
          K += u * (H - z) * 0.29
          plate === 5 && (K += (N - A[i]) * (0.122 - 0.22 * a))
          ;(plate === 0 || plate === 1 || plate === 2 || plate === 7) &&
            (K += (N - A[i]) * (0.068 - 0.14 * a))
          plate === 3 && (K = b(K + (N - A[i]) * (0.31 - 0.18 * a)))
          plate === 8 && (K += (N - A[i]) * (0.038 - 0.15 * a))
          plate === 8 && (K = b(K))
          let te = 0.025 + 3.8 * H * (1 - H)
          K += (w * 0.69 + (0.44 - y) * 0.14) * te * (0.6 + u * 0.61)
          K += T * (0.13 - 0.3 * K) * u
          let re = b(K + Math.max(0, a) * 0.44 * (H - K))
          let ae = b((re - F[i] + R[i] * u * 0.11) * 7.1 + 0.5)
          let J = b(re * 0.28 + 0.72 * ae)
          let Y = V[(J * 255 + 0.5) | 0]
          B[i] = Y
        }
      }
    }
    return z
  }
}
function useLFPrints(grid, category, muted, active, staticView) {
  let a = useRef(0)
  let isActive = useRef(active)
  isActive.current = active
  let s = useRef(() => {})
  useEffect(() => {
    let t = grid.current
    let r = t?.ownerDocument
    let u = r?.defaultView
    if (!t || !r || !u) return
    let d = 448
    let f = 252
    let m = 0
    let h = 0
    let g = 0
    let _ = 0
    let v = false
    let y = []
    function b(e) {
      let t = e.render(a.current)
      e.frame ||= new ImageData(t, 448, 252)
      e.ctx.putImageData(e.frame, 0, 0)
    }
    function S(e) {
      if (((m = 0), v || !isActive.current || r.hidden)) return
      let t = y.filter((e) => e.visible && e.render)
      if (!t.length) return
      h && (a.current = (a.current + Math.min(0.1, (e - h) * 0.001)) % 12)
      h = e
      let n = t.length > 4
      e - g > (n ? 15 : 31) &&
        ((g = e),
        _++,
        t.forEach((e, t) => {
          ;(!n || t % 2 == _ % 2) && b(e)
        }))
      m = u.requestAnimationFrame(S)
    }
    function C() {
      m && u.cancelAnimationFrame(m)
      h = m = 0
      !v &&
        isActive.current &&
        !r.hidden &&
        y.some((e) => e.visible && e.render) &&
        (m = u.requestAnimationFrame(S))
    }
    function w(e) {
      if (e.img || e.render) return
      let t = Number(e.el.dataset.plate)
      let a = lfEditions[t]
      let o = muted ? a.muted : a.vivid
      function s(t) {
        v || ((e.render = t), b(e), staticView && (e.render = void 0), C())
      }
      let d = (e.img = new u.Image())
      d.onload = () => {
        if (v) return
        let e = r.createElement('canvas')
        e.width = 448
        e.height = 252
        let n = e.getContext('2d')
        if (!n) return
        n.drawImage(d, 0, 0, 448, 252)
        let i = n.getImageData(0, 0, 448, 252).data
        e.width = 0
        s(lfDiffusion(a.plate, i, 448, 252, o.ink, o.paper))
      }
      d.src = a.image
    }
    let T =
      !staticView && u.IntersectionObserver
        ? new u.IntersectionObserver(
            (e) => {
              for (let t of e) {
                let e = y.find((e) => e.el === t.target)
                e && ((e.visible = t.isIntersecting), e.visible && w(e))
              }
              C()
            },
            {
              rootMargin: '70px',
            },
          )
        : null
    t.querySelectorAll('canvas[data-plate]').forEach((e) => {
      let t = e.getContext('2d', {
        alpha: true,
      })
      if (!t) return
      let n = {
        el: e,
        ctx: t,
        visible: !T,
      }
      y.push(n)
      T ? T.observe(e) : w(n)
    })
    s.current = C
    r.addEventListener('visibilitychange', C)
    return () => {
      v = true
      T?.disconnect()
      u.cancelAnimationFrame(m)
      y.forEach((e) => {
        e.img && ((e.img.onload = null), (e.img.onerror = null))
      })
      r.removeEventListener('visibilitychange', C)
      s.current = () => {}
    }
  }, [category, muted, staticView])
  useEffect(() => {
    s.current()
  }, [active])
}
// Plate IDs control the grain and motion of each cover, independently of list order.
const lfSourceEditions = [
  {
    id: 'voice',
    plate: 4,
    image: '/print/4.webp',
    summary: 'An exhibition proposal on how identity shapes what people say and what they leave unsaid.',
    muted: {
      bg: '#292a28',
      fg: '#f2f2ec',
      ink: '#20211f',
      paper: '#f1f0e6',
    },
    vivid: {
      bg: '#272727',
      fg: '#f2f2ef',
      ink: '#121213',
      paper: '#f8f6f0',
    },
  },
  {
    id: 'rules',
    plate: 7,
    image: '/print/7.webp',
    summary: 'A participatory exhibition on why using the wrong bin can feel like a moral failure.',
    muted: {
      bg: '#cbd4b9',
      fg: '#28341f',
      ink: '#354d31',
      paper: '#f1efdc',
    },
    vivid: {
      bg: '#cfdcb7',
      fg: '#1e2e15',
      ink: '#254625',
      paper: '#faf9dd',
    },
  },
  {
    id: 'tethered',
    plate: 3,
    image: '/media/tethered/poster.jpg',
    muted: { bg: '#dedcd1', fg: '#222529' },
    vivid: { bg: '#dedcd1', fg: '#222529', ink: '#262927', paper: '#e7e1d3' },
  },
]
const lfEditions = lfSourceEditions.map((e) => ({
  ...e,
  muted: {
    ...e.muted,
    ink: '#222222',
    paper: '#eeeeee',
  },
}))
export { lfEditions, useLFPrints }
