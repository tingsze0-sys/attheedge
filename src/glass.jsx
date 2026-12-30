// Sample content beneath the mobile navigation and draw a refracted rim. Use canvas compositing when WebGL is unavailable.
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import vertexSource from './art/vertexSource.glsl?raw'
import fragmentSource from './art/fragmentSource.glsl?raw'
import selectedSurfaceStyle from './styles/selectedSurfaceStyle.css?raw'
import navigationSurfaceStyle from './styles/navigationSurfaceStyle.css?raw'
import menuSurfaceStyle from './styles/menuSurfaceStyle.css?raw'
let scratch, locale
function radiusOf(e, t, n) {
  let r = e.borderRadius
  if (r && !r.includes('%') && !r.includes(' ') && !r.includes('/'))
    return Math.min(parseFloat(r) || 0, t / 2, n / 2)
  let i = e.borderTopLeftRadius
  return !i.includes('%') &&
    !i.includes(' ') &&
    i === e.borderTopRightRadius &&
    i === e.borderBottomRightRadius &&
    i === e.borderBottomLeftRadius
    ? Math.min(parseFloat(i) || 0, t / 2, n / 2)
    : CORNERS.map((r) => {
        let [i = '0', a = i] = e[`border${r}Radius`].split(' ')
        return {
          x: Math.max(0, lengthOf(i, t)),
          y: Math.max(0, lengthOf(a, n)),
        }
      })
}
function splitTop(e, t) {
  let n = []
  let r = 0
  let i = 0
  for (let a = 0; a < e.length; a++) {
    let o = e[a]
    o === '(' ? r++ : o === ')' ? r-- : o === t && r === 0 && (n.push(e.slice(i, a)), (i = a + 1))
  }
  n.push(e.slice(i))
  return n.map((e) => e.trim()).filter(Boolean)
}
function along(e, t) {
  if (!e) return t / 2
  let n = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e)
  return n
    ? (t * Number(n[1])) / 100 + (n[2] === '-' ? -1 : 1) * Number(n[3])
    : /^-?[\d.]/.test(e)
      ? lengthOf(e, t)
      : e === 'left' || e === 'top'
        ? 0
        : e === 'right' || e === 'bottom'
          ? t
          : t / 2
}
function placeOf(e, t, n) {
  let [r, i, a, o] = splitTop(e, ' ')
  return o
    ? [r === 'right' ? t - along(i, t) : along(i, t), a === 'bottom' ? n - along(o, n) : along(o, n)]
    : ((r === 'top' || r === 'bottom' || i === 'left' || i === 'right') && ([r, i] = [i, r]),
      [along(r, t), along(i, n)])
}
function isClean(e, t = '') {
  let n = verdicts.get(e)
  if (n && n.key === t) return n.ok
  let r = false
  try {
    let t = document.createElement('canvas')
    t.width = t.height = 1
    let n = t.getContext('2d', {
      willReadFrequently: true,
    })
    n && (n.drawImage(e, 0, 0, 1, 1), n.getImageData(0, 0, 1, 1), (r = true))
  } catch {}
  verdicts.set(e, {
    key: t,
    ok: r,
  })
  return r
}
function isLoaded(e, t) {
  if (e.complete) return e.naturalWidth > 0
  if (!t) return false
  let n = waiting.get(e)
  if (!n) {
    let t = (n = new Set())
    waiting.set(e, t)
    e.addEventListener(
      'load',
      () => {
        waiting.delete(e)
        t.forEach((e) => e())
      },
      {
        once: true,
      },
    )
  }
  n.add(t)
  return false
}
function imageCopy(e) {
  let t = copies.get(e)
  t ||
    (copies.size > 200 && copies.clear(),
    (t = new Image()),
    isSameOrigin(e) || (t.crossOrigin = 'anonymous'),
    (t.decoding = 'async'),
    (t.src = e),
    copies.set(e, t))
  return t
}
function drawFitted(e, t, n, r, i, a, o) {
  let s = o.objectFit
  let u = i.w
  let d = i.h
  if (s !== 'fill') {
    let e = Math.min(i.w / n, i.h / r)
    let t =
      s === 'cover'
        ? Math.max(i.w / n, i.h / r)
        : s === 'none'
          ? 1
          : s === 'scale-down'
            ? Math.min(1, e)
            : e
    u = n * t
    d = r * t
  }
  let [f, m] = placeOf(o.objectPosition, i.w - u, i.h - d)
  let h = isRounded(a) || u > i.w + 0.5 || d > i.h + 0.5
  h && (e.save(), e.beginPath(), e.roundRect(i.x, i.y, i.w, i.h, a), e.clip())
  e.drawImage(t, i.x + f, i.y + m, u, d)
  h && e.restore()
}
function drawSvg(e, t, n, r, i, a) {
  if (svgTaints) return
  let o = `${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`
  let s = svgCache.get(t)
  if (!s || s.key !== o) {
    let e = t.cloneNode(true)
    let i = [t, ...t.querySelectorAll('*')]
    let a = [e, ...e.querySelectorAll('*')]
    i.forEach((e, t) => {
      let n = getComputedStyle(e)
      let r = a[t]
      r.removeAttribute('class')
      r.style.fill = n.fill
      r.style.stroke = n.stroke
      r.style.animation = 'none'
    })
    e.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
    e.setAttribute('width', String(r.w))
    e.setAttribute('height', String(r.h))
    e.style.color = n
    let u = new Image()
    u.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`
    s = {
      key: o,
      image: u,
    }
    svgCache.set(t, s)
  }
  isLoaded(s.image, i) && (isClean(s.image) ? e.drawImage(s.image, r.x, r.y, r.w, r.h) : (svgTaints = true))
}
function parseStops(e, t) {
  let n = []
  for (let r of e) {
    let e = splitTop(r, ' ')
    let i = []
    for (; e.length && /^-?[\d.]+(%|px)$/.test(e[e.length - 1]);) i.unshift(e.pop())
    if (!e.length) continue
    let a = e.join(' ').replace(/currentcolor/gi, t)
    i.length ||
      n.push({
        color: a,
        at: null,
        px: false,
      })
    for (let e of i)
      n.push({
        color: a,
        at: parseFloat(e),
        px: e.endsWith('px'),
      })
  }
  return n.length > 1 ? n : null
}
function parseImage(e, t) {
  let n = /^url\((['"]?)(.*)\1\)$/.exec(e)
  if (n)
    return {
      kind: 'url',
      src: n[2],
    }
  let r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e)
  if (!r) return null
  let i = !!r[1]
  let a = splitTop(r[3], ',')
  let o = a[0] ?? ''
  let s = o.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, '').trim()
  let u = s === '' && o !== ''
  if (r[2] === 'linear') {
    let e = Math.PI
    let n = ''
    let r = u
    if (/^to\s/.test(s)) {
      let t = /top/.test(s) ? 't' : /bottom/.test(s) ? 'b' : ''
      let i = /left/.test(s) ? 'l' : /right/.test(s) ? 'r' : ''
      t && i
        ? (n = t + i)
        : (e =
            {
              t: 0,
              r: Math.PI / 2,
              b: Math.PI,
              l: Math.PI * 1.5,
            }[t || i] ?? Math.PI)
      r = true
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(s)) {
      let t = parseFloat(s)
      e = s.endsWith('turn')
        ? t * Math.PI * 2
        : s.endsWith('grad')
          ? (t * Math.PI) / 200
          : s.endsWith('rad')
            ? t
            : (t * Math.PI) / 180
      r = true
    }
    let o = parseStops(r ? a.slice(1) : a, t)
    return (
      o && {
        kind: 'linear',
        repeating: i,
        stops: o,
        angle: e,
        corner: n,
      }
    )
  }
  let d = u || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(s)
  let [f = '', m = 'center'] = d ? s.split(/\s*\bat\s+/) : []
  let h = f.match(/-?[\d.]+(px|%)/g) ?? []
  let g = parseStops(d ? a.slice(1) : a, t)
  return (
    g && {
      kind: 'radial',
      repeating: i,
      stops: g,
      circle: /circle/.test(f) || h.length === 1,
      extent: /(closest|farthest)-(side|corner)/.exec(f)?.[0] ?? 'farthest-corner',
      size: h,
      at: m,
    }
  )
}
function imagesOf(e) {
  let t = e.backgroundImage
  let n = /currentcolor/i.test(t) ? `${t}|${e.color}` : t
  let r = parsed.get(n)
  r ||
    (parsed.size > 300 && parsed.clear(),
    (r = splitTop(t, ',').map((t) => parseImage(t, e.color))),
    parsed.set(n, r))
  return r
}
function clearOf(e) {
  let t = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e)
  if (t) return `rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`
  let n = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e)
  return n ? `${n[1]} / 0)` : e
}
function rampOf(e, t, n, r = 1) {
  let i = e.map((e) => (e.at === null ? null : e.px ? e.at / Math.max(t, 1e-6) : e.at / 100))
  i[0] === null && (i[0] = 0)
  i[i.length - 1] === null && (i[i.length - 1] = 1)
  for (let e = 1; e < i.length; e++) {
    if (i[e] === null) {
      let t = e
      for (; i[t] === null;) t++
      let n = i[e - 1]
      let r = Math.max(i[t], n)
      for (let a = e; a < t; a++) i[a] = n + ((r - n) * (a - e + 1)) / (t - e + 1)
    }
    i[e] = Math.max(i[e], i[e - 1])
  }
  let a = []
  e.forEach((t, n) => {
    let r = i[n]
    let o = e[n - 1]
    let s = e[n + 1]
    let u = !isVisibleColor(t.color)
    let d = u && !!o && isVisibleColor(o.color)
    let f = u && !!s && isVisibleColor(s.color)
    d && a.push([r, clearOf(o.color)])
    f && a.push([r, clearOf(s.color)])
    !d && !f && a.push([r, t.color])
  })
  let o = a[0][0]
  let s = a[a.length - 1][0]
  let u = s - o
  if (n && u > 1e-4) {
    let e = Math.floor(-o / u)
    let t = Math.ceil((r - o) / u) - e
    if (t > 200) return null
    let n = a
    a = []
    for (let r = e; r < e + t; r++) for (let [e, t] of n) a.push([e + r * u, t])
    o += e * u
    s = o + t * u
  }
  let d = Math.max(s - o, 0.02 / Math.max(t, 1e-6))
  return {
    from: o,
    to: o + d,
    stops: a.map(([e, t]) => [Math.min(1, Math.max(0, (e - o) / d)), t]),
  }
}
function fillGradient(e, t, n, r) {
  if (t.kind === 'linear') {
    let i = t.angle
    if (t.corner) {
      let e = Math.atan2(r, n)
      i =
        {
          tr: e,
          br: Math.PI - e,
          bl: Math.PI + e,
          tl: -e,
        }[t.corner] ?? e
    }
    let a = Math.sin(i)
    let o = Math.cos(i)
    let s = Math.abs(n * a) + Math.abs(r * o)
    let u = rampOf(t.stops, s, t.repeating)
    if (!u) return
    let d = (e) => n / 2 + a * s * (e - 0.5)
    let f = (e) => r / 2 - o * s * (e - 0.5)
    let m = e.createLinearGradient(d(u.from), f(u.from), d(u.to), f(u.to))
    for (let [e, t] of u.stops) m.addColorStop(e, t)
    e.fillStyle = m
    e.fillRect(0, 0, n, r)
    return
  }
  let [i, a] = placeOf(t.at, n, r)
  let o = [Math.abs(i), Math.abs(n - i)]
  let s = [Math.abs(a), Math.abs(r - a)]
  let u = t.extent.startsWith('closest') ? Math.min : Math.max
  let d = u(...o)
  let f = u(...s)
  if (
    (t.size.length
      ? ((d = lengthOf(t.size[0], n)), (f = t.size[1] ? lengthOf(t.size[1], r) : d))
      : t.circle
        ? (d = f = t.extent.endsWith('corner') ? Math.hypot(d, f) : u(d, f))
        : t.extent.endsWith('corner') && ((d *= Math.SQRT2), (f *= Math.SQRT2)),
    d < 0.01 || f < 0.01)
  )
    return
  let m = rampOf(t.stops, d, t.repeating, Math.hypot(Math.max(...o) / d, Math.max(...s) / f))
  if (!m) return
  let h = Math.max(0, d * m.from)
  let g = e.createRadialGradient(0, 0, h, 0, 0, Math.max(d * m.to, h + 0.001))
  for (let [e, t] of m.stops) g.addColorStop(e, t)
  e.save()
  e.translate(i, a)
  e.scale(1, f / d)
  e.fillStyle = g
  e.fillRect(-i, (-a * d) / f, n, (r * d) / f)
  e.restore()
}
function paintBackgrounds(e, t, n, r, i) {
  let a = imagesOf(t)
  let o = splitTop(t.backgroundSize, ',')
  let s = splitTop(t.backgroundPosition, ',')
  let u = splitTop(t.backgroundRepeat, ',')
  for (let t = a.length - 1; t >= 0; t--) {
    let d = a[t]
    if (!d) continue
    let f = null
    let m = n.w
    let h = n.h
    if (d.kind === 'url') {
      if (((f = imageCopy(d.src)), !isLoaded(f, i) || !isClean(f))) continue
      m = f.naturalWidth
      h = f.naturalHeight
    }
    let g = o[t % o.length] ?? 'auto'
    if (g === 'cover' || g === 'contain') {
      let e = (g === 'cover' ? Math.max : Math.min)(n.w / m, n.h / h)
      m *= e
      h *= e
    } else {
      let [e = 'auto', t = 'auto'] = splitTop(g, ' ')
      let r = m / h
      e !== 'auto' && (m = lengthOf(e, n.w))
      t !== 'auto' && (h = lengthOf(t, n.h))
      f && e !== 'auto' && t === 'auto' && (h = m / r)
      f && e === 'auto' && t !== 'auto' && (m = h * r)
    }
    if (!(m >= 0.5 && h >= 0.5)) continue
    let [_, v] = placeOf(s[t % s.length] ?? '0% 0%', n.w - m, n.h - h)
    let y = u[t % u.length] ?? 'repeat'
    let [b, S = b] = y.split(' ')
    let C = y !== 'repeat-y' && b !== 'no-repeat'
    let w = y !== 'repeat-x' && S !== 'no-repeat'
    let T = n.x + _
    let E = n.y + v
    let D = C ? Math.floor((r.x - T) / m) : 0
    let O = C ? Math.floor((r.x + r.w - T - 0.01) / m) : 0
    let k = w ? Math.floor((r.y - E) / h) : 0
    let A = w ? Math.floor((r.y + r.h - E - 0.01) / h) : 0
    if (!((O - D + 1) * (A - k + 1) > 400))
      try {
        for (let t = k; t <= A; t++)
          for (let n = D; n <= O; n++)
            (e.save(),
              e.translate(T + n * m, E + t * h),
              f ? e.drawImage(f, 0, 0, m, h) : fillGradient(e, d, m, h),
              e.restore())
      } catch {
        e.restore()
      }
  }
}
function drawText(e, t, n, r, i, a, o, s) {
  let u = t.textContent ?? ''
  let d = u.replace(/\s+/g, ' ').trim()
  if (!d) return
  s.selectNodeContents(t)
  let f = [...s.getClientRects()].filter((e) => e.width > 0.5)
  if (!f.some(o)) return
  let m = n.textTransform
  m === 'uppercase'
    ? (d = d.toLocaleUpperCase(a))
    : m === 'lowercase'
      ? (d = d.toLocaleLowerCase(a))
      : m === 'capitalize' && (d = d.replace(/(^|\s)(\S)/g, (e, t, n) => t + n.toUpperCase()))
  let h = n.direction === 'rtl'
  e.font = `${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`
  'letterSpacing' in e && (e.letterSpacing = n.letterSpacing === 'normal' ? '0px' : n.letterSpacing)
  e.direction = h ? 'rtl' : 'ltr'
  e.textAlign = 'left'
  e.fillStyle = n.color
  e.textBaseline = 'alphabetic'
  let g = e.measureText('Hgİş')
  let _ = g.fontBoundingBoxAscent
  let v = g.fontBoundingBoxDescent
  let y = e.measureText(' ').width
  let b = d.split(' ')
  let S = 0
  f.forEach((t, n) => {
    let a = ''
    if (n === f.length - 1) a = b.slice(S).join(' ')
    else
      for (; S < b.length;) {
        let n = a ? `${a} ${b[S]}` : b[S]
        if (a && e.measureText(n).width > t.width + 1) break
        a = n
        S++
      }
    if (!a || !o(t)) return
    let s = n === 0 && !h && /^\s/.test(u) && t.width - e.measureText(a).width > y * 0.5 ? y : 0
    let d = t.top - i + (t.height - (_ + v)) / 2 + _
    e.fillText(a, t.left - r + s, d)
  })
}
function blurBackdrop(e, t, n, r) {
  let i = e.getTransform()
  let a = i.a
  let o = i.d
  let s = Math.max(0, Math.floor(t.x * a + i.e))
  let u = Math.max(0, Math.floor(t.y * o + i.f))
  let d = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * a + i.e)) - s
  let f = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * o + i.f)) - u
  if (d < 1 || f < 1) return
  let m = Math.ceil(r * a * 3)
  scratch ??= document.createElement('canvas')
  scratch.width = d + 2 * m
  scratch.height = f + 2 * m
  let h = scratch.getContext('2d')
  h &&
    ((h.imageSmoothingEnabled = false),
    h.drawImage(e.canvas, s, u, d, f, m, m, d, f),
    h.drawImage(scratch, m, m, 1, f, 0, m, m, f),
    h.drawImage(scratch, m + d - 1, m, 1, f, m + d, m, m, f),
    h.drawImage(scratch, 0, m, d + 2 * m, 1, 0, 0, d + 2 * m, m),
    h.drawImage(scratch, 0, m + f - 1, d + 2 * m, 1, 0, m + f, d + 2 * m, m),
    e.save(),
    e.beginPath(),
    e.roundRect(t.x, t.y, t.w, t.h, n),
    e.clip(),
    e.setTransform(1, 0, 0, 1, 0, 0),
    (e.globalAlpha = 1),
    e.clearRect(s, u, d, f),
    (e.filter = `blur(${r * a}px)`),
    e.drawImage(scratch, s - m, u - m),
    e.restore())
}
function maskOf(e, t) {
  let n = e.maskImage || e.webkitMaskImage
  if (!n || n === 'none' || !n.includes('gradient(') || splitTop(n, ',').length !== 1) return null
  let r = e.maskSize || 'auto'
  let i = e.maskPosition || '0% 0%'
  if ((r !== 'auto' && r !== 'auto auto') || !/^(0%|0px) (0%|0px)$/.test(i)) return null
  let a = /gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n) ? t.w : t.h
  let o = n.replace(
    /calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,
    (e, t, n, r) => `${(a * Number(t)) / 100 + (n === '-' ? -1 : 1) * Number(r)}px`,
  )
  if (o.includes('calc(')) return null
  let s = parseImage(o, e.color)
  return s && s.kind !== 'url' ? s : null
}
function paintMasked(e, t, n, r) {
  let i = e.getTransform()
  let a = Math.max(0, Math.floor(t.x * i.a + i.e))
  let o = Math.max(0, Math.floor(t.y * i.d + i.f))
  let s = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * i.a + i.e)) - a
  let u = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * i.d + i.f)) - o
  if (s < 1 || u < 1) return
  let d = (maskScratch[maskDepth] ??= [document.createElement('canvas'), document.createElement('canvas')])
  let [f, m] = d.map((e) => ((e.width = s), (e.height = u), e.getContext('2d')))
  if (!f || !m) return void r()
  f.drawImage(e.canvas, a, o, s, u, 0, 0, s, u)
  e.save()
  e.beginPath()
  e.rect(t.x, t.y, t.w, t.h)
  e.clip()
  maskDepth++
  try {
    r()
  } finally {
    maskDepth--
    e.restore()
  }
  m.drawImage(e.canvas, a, o, s, u, 0, 0, s, u)
  try {
    for (let [e, r] of [
      [f, 'destination-out'],
      [m, 'destination-in'],
    ])
      ((e.globalCompositeOperation = r),
        e.setTransform(i.a, 0, 0, i.d, i.e - a + t.x * i.a, i.f - o + t.y * i.d),
        fillGradient(e, n, t.w, t.h),
        e.setTransform(1, 0, 0, 1, 0, 0),
        (e.globalCompositeOperation = 'source-over'))
  } catch {
    return
  }
  e.save()
  e.setTransform(1, 0, 0, 1, 0, 0)
  e.globalAlpha = 1
  e.filter = 'none'
  e.clearRect(a, o, s, u)
  e.drawImage(d[0], a, o)
  e.globalCompositeOperation = 'lighter'
  e.drawImage(d[1], a, o)
  e.restore()
}
function layerOf(e, t) {
  let n = e.position !== 'static'
  let r = ((n || t) && e.zIndex !== 'auto' && parseInt(e.zIndex, 10)) || 0
  return r
    ? [r < 0 ? 0 : 3, r]
    : [
        n ||
        e.opacity !== '1' ||
        e.transform !== 'none' ||
        e.filter !== 'none' ||
        e.isolation === 'isolate' ||
        (e.backdropFilter || 'none') !== 'none'
          ? 2
          : 1,
        0,
      ]
}
function clipShape(e, t) {
  if (!e || e === 'none') return null
  let n = RegExp('^path\\((?:[a-z-]+\\s*,\\s*)?["\'](.*)["\']\\)$', 's').exec(e)
  if (n) {
    let e = new Path2D()
    e.addPath(new Path2D(n[1]), new DOMMatrix().translate(t.x, t.y))
    return e
  }
  let r = RegExp('^inset\\((.*)\\)$', 's').exec(e)
  if (!r) return null
  let [i, a = ''] = r[1].split(/\s+round\s+/)
  let o = (e, t) => (e.endsWith('%') ? (parseFloat(e) / 100) * t : parseFloat(e) || 0)
  let s = i.trim().split(/\s+/)
  let u = o(s[0], t.h)
  let d = o(s[1] ?? s[0], t.w)
  let f = o(s[2] ?? s[0], t.h)
  let m = o(s[3] ?? s[1] ?? s[0], t.w)
  let h = Math.max(0, t.w - m - d)
  let g = Math.max(0, t.h - u - f)
  let _ = new Path2D()
  _.roundRect(
    t.x + m,
    t.y + u,
    h,
    g,
    Math.min(a ? o(a.trim().split(/\s+/)[0], Math.min(h, g)) : 0, h / 2, g / 2),
  )
  return _
}
function localeOf(e) {
  if (locale?.of === e) return locale.is
  let t
  try {
    t = Intl.getCanonicalLocales(e)[0]
  } catch {}
  locale = {
    of: e,
    is: t,
  }
  return t
}
function drawDom(e, t, n) {
  let {
    origin: r,
    region: i,
    pinnedIn: a,
    skip: o,
    onStale: s,
    cacheKey: u = document.documentElement.className,
    found: d,
  } = n
  let f = r.left
  let m = r.top
  let h = []
  let g = (e) => !i || (e.right > i.left && e.left < i.right && e.bottom > i.top && e.top < i.bottom)
  let _ = localeOf(document.documentElement.lang)
  let v = document.createRange()
  let y = (n, r, i = false, a = getComputedStyle(n), s) => {
    if (o?.(n)) return
    let u = a.display
    if (u === 'none' || a.visibility === 'hidden') return
    let S = r * Number(a.opacity)
    if (S < 0.01) return
    let C = i || n === t ? '' : a.position
    if (C === 'fixed' || (C === 'sticky' && (Number(a.zIndex) || 0) > 0)) {
      h.push({
        element: n,
        opacity: r,
      })
      d?.pinned.push(n)
      return
    }
    let w = () => {
      let t = /flex|grid/.test(u)
      let r = []
      if (a.contentVisibility === 'hidden') return
      let i = n instanceof HTMLDetailsElement && !n.open ? n.querySelector(':scope > summary') : void 0
      for (let e of n.childNodes) {
        if (i !== void 0 && e !== i) continue
        if (!(e instanceof Element)) {
          r.push({
            node: e,
            childStyle: null,
            layer: 1,
            z: 0,
          })
          continue
        }
        let n = getComputedStyle(e)
        let a
        let o = n.position
        if (
          o !== 'fixed' &&
          o !== 'sticky' &&
          n.display !== 'contents' &&
          ((a = e.getBoundingClientRect()), isEmpty(a) || !g(a))
        )
          continue
        let [s, u] = layerOf(n, t)
        r.push({
          node: e,
          childStyle: n,
          layer: s,
          z: u,
          rect: a,
        })
      }
      r.sort((e, t) => e.layer - t.layer || e.z - t.z)
      for (let { node: t, childStyle: n, rect: i } of r)
        n
          ? y(t, S, false, n, i)
          : t.nodeType === Node.TEXT_NODE && ((e.globalAlpha = S * 0.6), drawText(e, t, a, f, m, _, g, v))
    }
    if (u === 'contents') {
      w()
      return
    }
    let T = s ?? n.getBoundingClientRect()
    if (isEmpty(T) || !g(T)) return
    if (d) {
      if (i) d.touched = true
      else if (!d.loose) {
        let e = n.style
        d.loose =
          a.animationName !== 'none' ||
          (a.backgroundImage !== 'none' && a.backgroundAttachment.includes('fixed')) ||
          (!!e && !!(e.transform || e.translate || e.rotate || e.scale))
      }
    }
    let E = {
      x: T.left - f,
      y: T.top - m,
      w: T.width,
      h: T.height,
    }
    let D = clipShape(a.clipPath, E)
    D && (e.save(), e.clip(D))
    try {
      let t = maskOf(a, E)
      t ? paintMasked(e, E, t, () => b(n, a, T, E, S, w)) : b(n, a, T, E, S, w)
    } finally {
      D && e.restore()
    }
  }
  let b = (n, r, a, o, d, h) => {
    let g
    let _ = () => (g ??= radiusOf(r, a.width, a.height))
    let v = /blur\(([\d.]+)px\)/.exec(r.backdropFilter || r.getPropertyValue('-webkit-backdrop-filter'))
    v && blurBackdrop(e, o, _(), Number(v[1]))
    e.globalAlpha = d
    let y = r.backgroundClip !== 'text'
    let b = y ? r.backgroundColor : ''
    if (
      (y &&
        isVisibleColor(b) &&
        (e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, _()), (e.fillStyle = b), e.fill()),
      y && r.backgroundImage !== 'none')
    ) {
      let t = {
        ...o,
      }
      i &&
        ((t.x = Math.max(o.x, i.left - f)),
        (t.y = Math.max(o.y, i.top - m)),
        (t.w = Math.min(o.x + o.w, i.right - f) - t.x),
        (t.h = Math.min(o.y + o.h, i.bottom - m) - t.y))
      let n = r.backgroundAttachment.includes('fixed')
        ? {
            x: -f,
            y: -m,
            w: innerWidth,
            h: innerHeight,
          }
        : o
      e.save()
      e.beginPath()
      e.roundRect(o.x, o.y, o.w, o.h, _())
      e.clip()
      paintBackgrounds(e, r, n, t, s)
      e.restore()
    }
    if (n.classList.contains('vs-main') && n.parentElement?.getAttribute('data-area') === 'Work') {
      let t = getComputedStyle(n, '::before')
      let r = {
        x: -f,
        y: o.y,
        w: document.documentElement.clientWidth,
        h: o.h,
      }
      let i = /blur\(([\d.]+)px\)/.exec(t.backdropFilter || t.getPropertyValue('-webkit-backdrop-filter'))
      i && blurBackdrop(e, r, 0, Number(i[1]))
      e.fillStyle = t.backgroundColor
      e.fillRect(r.x, r.y, r.w, r.h)
    }
    if (r.borderWidth !== '0px') {
      let t = SIDES.map((e) => ({
        width: parseFloat(r[`border${e}Width`]) || 0,
        line: r[`border${e}Style`],
        color: r[`border${e}Color`],
      }))
      let [n, i, a, s] = t.map((e) => e.width)
      let u = t.every((e) => e.width === n && e.line === t[0].line && e.color === t[0].color)
      let d = [
        [o.x, o.y],
        [o.x + o.w, o.y],
        [o.x + o.w, o.y + o.h],
        [o.x, o.y + o.h],
      ]
      let f = [
        [o.x + s, o.y + n],
        [o.x + o.w - i, o.y + n],
        [o.x + o.w - i, o.y + o.h - a],
        [o.x + s, o.y + o.h - a],
      ]
      t.forEach(({ width: t, line: n, color: r }, i) => {
        if (!(!(t > 0) || n === 'none' || !isVisibleColor(r) || (u && i > 0))) {
          if ((e.save(), e.beginPath(), u))
            e.roundRect(o.x + t / 2, o.y + t / 2, o.w - t, o.h - t, insetRadius(_(), t / 2))
          else {
            let [t, n, r, a] = [d[i], d[(i + 1) % 4], f[(i + 1) % 4], f[i]]
            isRounded(_()) && (e.roundRect(o.x, o.y, o.w, o.h, _()), e.clip(), e.beginPath())
            for (let [i, o] of [past(t, a), past(n, r), past(r, n), past(a, t)]) e.lineTo(i, o)
            e.clip()
            e.beginPath()
            let s = [(t[0] + a[0]) / 2, (t[1] + a[1]) / 2]
            let u = [(n[0] + r[0]) / 2, (n[1] + r[1]) / 2]
            e.moveTo(...past(s, u))
            e.lineTo(...past(u, s))
          }
          e.lineWidth = t
          e.strokeStyle = r
          e.setLineDash(n === 'dashed' ? [4, 3] : [])
          e.stroke()
          e.restore()
        }
      })
    }
    if (n instanceof SVGSVGElement) {
      drawSvg(e, n, r.color, o, s, u)
      return
    }
    if (n instanceof HTMLCanvasElement) {
      if (n.width && n.height && isClean(n)) {
        let t = e.globalAlpha
        n.classList.contains('vs-responsive-rail-hero') && (e.globalAlpha = t * 0.46)
        e.drawImage(n, o.x, o.y, o.w, o.h)
        e.globalAlpha = t
      }
      return
    }
    if (n instanceof HTMLImageElement) {
      let t = n.currentSrc || n.src
      if (!t) return
      let i = n.complete && n.naturalWidth && isClean(n, t) ? n : imageCopy(t)
      isLoaded(i, s) && isClean(i, t) && drawFitted(e, i, i.naturalWidth, i.naturalHeight, o, _(), r)
      return
    }
    if (n instanceof HTMLVideoElement) {
      n.readyState >= 2 &&
        n.videoWidth &&
        isClean(n, n.currentSrc) &&
        drawFitted(e, n, n.videoWidth, n.videoHeight, o, _(), r)
      return
    }
    let S = n !== t && r.overflow !== 'visible' && n !== document.body && n !== document.documentElement
    S && (e.save(), e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, _()), e.clip())
    h()
    S && e.restore()
  }
  y(t, 1)
  for (let e = 0; e < h.length; e++) {
    if (a) {
      let t = h[e].element.getBoundingClientRect()
      if (!(t.right > a.left && t.left < a.right && t.bottom > a.top && t.top < a.bottom)) continue
    }
    y(h[e].element, h[e].opacity, true)
  }
  e.globalAlpha = 1
}
function roundedRim(e, t, n, r, i) {
  let a = i?.x ?? 0
  let o = i?.y ?? 0
  let s = a + (i?.width ?? e)
  let u = o + (i?.height ?? t)
  let d = Math.max(0, o, i?.clipTop ?? 0)
  let f = Math.min(t, u, i?.clipBottom ?? t)
  let m = Math.min((i ? 4 : 7) * n, r * 0.55)
  let h = []
  if (m <= 0) return h
  for (let g = d; g < f; g++)
    for (let d = Math.max(a, 0); d < Math.min(s, e); d++) {
      let f = d + 0.5
      let _ = g + 0.5
      let v = Math.max(a + r, Math.min(s - r, f))
      let y = Math.max(o + r, Math.min(u - r, _))
      let b = f - v
      let S = _ - y
      let C = Math.hypot(b, S)
      let w = r - C
      if (w <= 0 || w >= m || C === 0) continue
      let T = w / m
      let E = 0.56 * m * (1 - T) * (1 - T * T)
      let D = b / C
      let O = S / C
      let k = 2 * Math.abs(D * O)
      let A = D * -0.7 + O * -0.714
      let j =
        (i ? 0.06 : 0.15) * k * k * Math.abs(A) ** 4 * (A > 0 ? 1 : 0.55) * Math.max(0, 1 - w / (1.15 * n))
      let M = Math.min(e - 1.001, Math.max(0, d - D * E))
      let N = Math.min(t - 1.001, Math.max(0, g - O * E))
      let P = Math.floor(M)
      let F = Math.floor(N)
      h.push({
        target: (g * e + d) * 4,
        source: (F * e + P) * 4,
        fx: M - P,
        fy: N - F,
        alpha: (i ? 0.7 : 0.91) * Math.min(1, w / (0.65 * n)),
        glint: j,
      })
    }
  return h
}
function createRimFallback(e) {
  let t = ''
  let n = []
  let r
  return (i, a, o, s) => {
    let { width: u, height: d } = e.canvas
    let f = [u, d, a, o, s?.x, s?.y, s?.width, s?.height, s?.clipTop, s?.clipBottom].join(',')
    t !== f &&
      ((t = f),
      (r = e.createImageData(u, d)),
      (n = roundedRim(u, d, a, o)),
      s && (n = n.concat(roundedRim(u, d, a, Math.min(s.width, s.height) / 2, s))))
    let m = r.data
    for (let e of n) {
      let t = e.source
      let n = e.target
      let r = t + 4 * u
      let { fx: a, fy: o, glint: s } = e
      let d = (1 - a) * (1 - o) * i[t + 3]
      let f = a * (1 - o) * i[t + 7]
      let h = (1 - a) * o * i[r + 3]
      let g = a * o * i[r + 7]
      let _ = d + f + h + g
      let v = Math.min(_, i[n + 3]) / 255
      let y = 0
      for (let e = 0; e < 3; e++) {
        let a = _ > 0 ? (i[t + e] * d + i[t + 4 + e] * f + i[r + e] * h + i[r + 4 + e] * g) / _ : i[n + e]
        m[n + e] = a
        y = Math.max(y, Math.abs(a - i[n + e]))
      }
      let b = e.alpha * v * Math.min(1, y / 32) * (1 - s)
      let S = b + s
      if (s > 0) for (let e = 0; e < 3; e++) m[n + e] = (m[n + e] * b + 255 * s) / S
      m[n + 3] = 255 * S
    }
    e.putImageData(r, 0, 0)
  }
}
function buildGlassPass(e) {
  let t = e.createProgram()
  if (!t) return null
  for (let [n, r] of [
    [e.VERTEX_SHADER, vertexSource],
    [e.FRAGMENT_SHADER, fragmentSource],
  ]) {
    let i = e.createShader(n)
    if (!i) return (e.deleteProgram(t), null)
    e.shaderSource(i, r)
    e.compileShader(i)
    e.attachShader(t, i)
    e.deleteShader(i)
  }
  if ((e.linkProgram(t), !e.getProgramParameter(t, e.LINK_STATUS))) return (e.deleteProgram(t), null)
  let n = e.createTexture()
  if (!n) return (e.deleteProgram(t), null)
  e.useProgram(t)
  e.bindTexture(e.TEXTURE_2D, n)
  e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE)
  e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE)
  e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR)
  e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR)
  e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1)
  let r = (n) => e.getUniformLocation(t, n)
  e.uniform1i(r('backdrop'), 0)
  let i = r('size')
  let a = r('origin')
  let o = r('density')
  let s = r('radius')
  let u = r('selection')
  let d = r('clipY')
  let f = r('travel')
  let m = r('faceZoom')
  let h = 0
  let g = 0
  let _ = null
  return (t) => {
    let { source: n, context: r, row: v, zoom: y } = t
    let { width: b, height: S } = r.canvas
    let C = e.canvas
    b > C.width && (C.width = b)
    S > C.height && (C.height = S)
    e.viewport(0, 0, b, S)
    let w = n.width !== h || n.height !== g
    w
      ? (e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, e.RGBA, e.UNSIGNED_BYTE, n), (h = n.width), (g = n.height))
      : (w || y === void 0 || _ !== n) && e.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, e.RGBA, e.UNSIGNED_BYTE, n)
    _ = n
    e.uniform2f(i, b, S)
    e.uniform2f(a, t.x, t.y)
    e.uniform1f(o, t.scale)
    e.uniform1f(s, t.radius)
    e.uniform1f(f, y ?? 0)
    e.uniform1f(m, t.faceZoom ?? navMagnification)
    e.uniform4f(u, v?.x ?? 0, v?.y ?? 0, v?.width ?? 0, v?.height ?? 0)
    e.uniform2f(d, v?.clipTop ?? 0, v?.clipBottom ?? 0)
    e.drawArrays(e.TRIANGLES, 0, 3)
    return (
      !e.isContextLost() &&
      (r.save(),
      (r.globalCompositeOperation = 'copy'),
      r.drawImage(C, 0, C.height - S, b, S, 0, 0, b, S),
      r.restore(),
      true)
    )
  }
}
function createGlassRenderer(doc) {
  let canvas = doc.createElement('canvas')
  let gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
  })
  if (!gl) return null
  let listeners = new Set()
  let drawPass = buildGlassPass(gl)
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    drawPass = null
    listeners.forEach((e) => e())
  })
  canvas.addEventListener('webglcontextrestored', () => {
    drawPass = buildGlassPass(gl)
    listeners.forEach((e) => e())
  })
  return {
    listeners: listeners,
    draw(e) {
      try {
        return drawPass?.(e) ?? false
      } catch {
        return false
      }
    },
  }
}
function rendererFor(e) {
  if (!renderers.has(e))
    try {
      renderers.set(e, createGlassRenderer(e))
    } catch {
      renderers.set(e, null)
    }
  return renderers.get(e)
}
function setGlassInk(target, samples, width, height, left, top, right, bottom) {
  let luminance = 0
  let count = 0
  for (let e = Math.max(0, Math.floor(top)); e < Math.min(height, bottom); e += 3)
    for (let r = Math.max(0, Math.floor(left)); r < Math.min(width, right); r += 3) {
      let i = (e * width + r) * 4
      let a = samples[i + 3] / 255
      luminance +=
        a * (0.213 * samples[i] + 0.715 * samples[i + 1] + 0.072 * samples[i + 2]) + (1 - a) * 220
      count++
    }
  if (!count) return
  let f = target.dataset.glassInk === 'light' ? 109 : 91
  let m = luminance / count < f ? 'light' : 'dark'
  target.dataset.glassInk !== m && (target.dataset.glassInk = m)
}
function setNavLabelTones(e, t, n, r) {
  let i = e.querySelectorAll(':scope > button')
  i.forEach((e, a) => {
    let o = ((a + 0.5) * n) / i.length
    let s = n / 2 + (o - n / 2) / navMagnification
    let u = Math.min((n / i.length) * 0.28, r * 0.5)
    setGlassInk(e, t, n, r, s - u, r * 0.25, s + u, r * 0.75)
  })
}
function setMenuLabelTones(e, t, n, r, i) {
  let a = r / t.width / menuMagnification
  let o = i / t.height / menuMagnification
  let s = t.left - (t.width * (menuMagnification - 1)) / 2
  let u = t.top - (t.height * (menuMagnification - 1)) / 2
  for (let t of Array.from(e.querySelectorAll('[role="menuitemradio"] > span'))) {
    let e = t.getBoundingClientRect()
    setGlassInk(t, n, r, i, (e.left - s) * a, (e.top - u) * o, (e.right - s) * a, (e.bottom - u) * o)
  }
}
function selectionFrame(e, t, n, r) {
  if (!e?.parentElement) return
  let i = e.getBoundingClientRect()
  let a = e.parentElement.getBoundingClientRect()
  let o = n / t.width
  let s = r / t.height
  return {
    x: Math.round((i.left - t.left) * o),
    y: Math.round((i.top - t.top) * s),
    width: Math.round(i.width * o),
    height: Math.round(i.height * s),
    clipTop: Math.round((a.top - t.top) * s),
    clipBottom: Math.round((a.bottom - t.top) * s),
  }
}
function MobileNavGlass({ scene, menu = false, snapshot }) {
  let r = useRef(null)
  useEffect(() => {
    let e = r.current
    let i = e?.parentElement
    let a = i?.closest('.vs-shell')
    let o = e?.ownerDocument.defaultView
    if (!e || !i || !a || !o) return
    let s = e.getContext('2d')
    let u = e.ownerDocument.createElement('canvas')
    let d = u.getContext('2d', {
      willReadFrequently: true,
    })
    if (!s || !d || typeof d.roundRect != 'function') return
    let f = o.matchMedia('(prefers-reduced-transparency: reduce)')
    let m = o.matchMedia('(prefers-reduced-motion: reduce)')
    let h = 0
    let g = 0
    let _ = false
    let v = -1 / 0
    let y = createRimFallback(s)
    let b = menu ? menuMagnification : navMagnification
    let S = o.getComputedStyle(a).getPropertyValue('--vs-bg').trim() || '#dbdbdb'
    let C = rendererFor(e.ownerDocument)
    let w = menu ? i.querySelector('[role="menuitemradio"][aria-checked="true"]') : null
    let T = () => i.querySelectorAll('[data-glass-ink]').forEach((e) => e.removeAttribute('data-glass-ink'))
    let E = o.performance.now() + 550
    let D = () => {
      !_ && !h && !e.ownerDocument.hidden && (h = o.requestAnimationFrame(k))
    }
    let O = () => {
      E = Math.max(E, o.performance.now() + 230)
      D()
    }
    let k = (r) => {
      if (((h = 0), _ || e.ownerDocument.hidden)) return
      if (f.matches) {
        s.clearRect(0, 0, e.width, e.height)
        T()
        snapshot && (snapshot.current = null)
        return
      }
      if (r - v < 15) {
        D()
        return
      }
      v = r
      let O = e.getBoundingClientRect()
      if (O.width < 2 || O.height < 2) return
      let k = Math.min(o.devicePixelRatio || 1, 2)
      let A = Math.round(e.clientWidth * k)
      let j = Math.round(e.clientHeight * k)
      if (A < 2 || j < 2) return
      let M = texturePadding
      ;(e.width !== A || e.height !== j || u.width !== A + 36 || u.height !== j + 36) &&
        ((e.width = A), (e.height = j), (u.width = A + 36), (u.height = j + 36))
      let N = Math.min(A / 2, j / 2, (parseFloat(o.getComputedStyle(i).borderTopLeftRadius) || 18) * k)
      let P = selectionFrame(w, O, A, j)
      let F = (M * O.width) / A
      let I = (M * O.height) / j
      let L = {
        left: O.left - F,
        top: O.top - I,
        right: O.right + F,
        bottom: O.bottom + I,
      }
      d.setTransform(A / O.width, 0, 0, j / O.height, 0, 0)
      d.globalAlpha = 1
      d.fillStyle = S
      d.fillRect(0, 0, L.right - L.left, L.bottom - L.top)
      let R = false
      try {
        drawDom(d, a, {
          origin: L,
          region: L,
          pinnedIn: L,
          onStale: D,
          skip(e) {
            return e === i ||
              e.classList.contains('vs-nav-glass-rim') ||
              e.hasAttribute('inert') ||
              (menu && e.classList.contains('vs-category-trigger'))
              ? true
              : (e instanceof HTMLVideoElement && !e.paused && (R = true),
                e instanceof HTMLCanvasElement && e.dataset.motionState === 'running' && (R = true),
                false)
          },
        })
        let r = C?.draw({
          source: u,
          context: s,
          scale: k,
          radius: N,
          row: P,
          faceZoom: b,
          x: M,
          y: M,
        })
        let o = r ? 'webgl2' : '2d'
        e.dataset.optics !== o && (e.dataset.optics = o)
        let f = d.getImageData(M, M, A, j).data
        if (!r) {
          let e = A / b
          let t = j / b
          let n = M + (A - e) / 2
          let r = M + (j - t) / 2
          s.drawImage(u, n, r, e, t, 0, 0, A, j)
          y(s.getImageData(0, 0, A, j).data, k, N, P)
          s.save()
          s.globalCompositeOperation = 'destination-over'
          s.drawImage(u, n, r, e, t, 0, 0, A, j)
          s.restore()
        }
        menu ? setMenuLabelTones(i, O, f, A, j) : setNavLabelTones(i, f, A, j)
        snapshot && (snapshot.current = u)
      } catch {
        s.clearRect(0, 0, A, j)
        snapshot && (snapshot.current = null)
        u.width = 0
        return
      }
      o.clearTimeout(g)
      r < E || i.hasAttribute('data-expanding') ? D() : R && !m.matches && (g = o.setTimeout(D, 32))
    }
    C?.listeners.add(O)
    let A = new ResizeObserver(O)
    A.observe(i)
    o.addEventListener('scroll', O, {
      passive: true,
      capture: true,
    })
    o.addEventListener('resize', O)
    i.addEventListener('glass-settled', O)
    a.addEventListener('load', O, true)
    a.addEventListener('transitionend', O, true)
    a.addEventListener('scrollend', O, true)
    e.ownerDocument.addEventListener('visibilitychange', O)
    f.addEventListener('change', O)
    m.addEventListener('change', O)
    D()
    return () => {
      _ = true
      C?.listeners.delete(O)
      snapshot?.current === u && (snapshot.current = null)
      T()
      A.disconnect()
      o.cancelAnimationFrame(h)
      o.clearTimeout(g)
      o.removeEventListener('scroll', O, true)
      o.removeEventListener('resize', O)
      i.removeEventListener('glass-settled', O)
      a.removeEventListener('load', O, true)
      a.removeEventListener('transitionend', O, true)
      a.removeEventListener('scrollend', O, true)
      e.ownerDocument.removeEventListener('visibilitychange', O)
      f.removeEventListener('change', O)
      m.removeEventListener('change', O)
    }
  }, [scene, menu, snapshot])
  return (
    <Fragment>
      <style>{selectedSurfaceStyle + (menu ? menuSurfaceStyle : navigationSurfaceStyle)}</style>
      <canvas aria-hidden="true" ref={r} className="vs-nav-glass-rim" />
    </Fragment>
  )
}
function paintMovingLens(e, t, n, r) {
  let i = e.getContext('2d')
  let a = e.getBoundingClientRect()
  let o = t.getBoundingClientRect()
  if (!i || typeof i.roundRect != 'function' || o.width < 2 || o.height < 2 || a.width < 2 || a.height < 2)
    return
  let s = (n.width - 36) / o.width
  let u = (n.height - 36) / o.height
  let d = Math.round(a.width * s)
  let f = Math.round(a.height * u)
  ;(e.width !== d || e.height !== f) && ((e.width = d), (e.height = f))
  i.clearRect(0, 0, d, f)
  let m = texturePadding + (a.left - o.left) * s
  let h = texturePadding + (a.top - o.top) * u
  if (
    rendererFor(e.ownerDocument)?.draw({
      source: n,
      context: i,
      scale: u,
      x: m,
      y: h,
      radius: f / 2,
      zoom: 0.6 + 0.4 * Math.sin(r * Math.PI),
    })
  )
    return
  let g = m + d / 2
  let _ = h + f / 2
  let v = Math.min(5 * u, f / 4)
  for (let e = 0; e <= 8; e++) {
    let t = e / 8
    let r = v * t
    let a = 1.095 + 0.115 * (1 - t) ** 2
    let o = d / a
    let s = f / a
    i.save()
    i.beginPath()
    i.roundRect(r, r, d - 2 * r, f - 2 * r, (f - 2 * r) / 2)
    i.clip()
    i.drawImage(n, g - o / 2, _ - s / 2, o, s, 0, 0, d, f)
    i.restore()
  }
}
function FloatingPortfolioNav({ areas, area, scene, visible, glass, onChange }) {
  let [o, s] = useState(null)
  let u = useRef(null)
  let d = useRef(null)
  let f = useRef(null)
  let m = useRef(onChange)
  m.current = onChange
  let h = o && o.from === area && visible && glass ? o : null
  let g = (e, n) => {
    let r = n.currentTarget.ownerDocument.defaultView
    !r ||
    n.detail === 0 ||
    !glass ||
    r.matchMedia('(prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce)').matches
      ? (s(null), onChange(e))
      : e === area
        ? s(null)
        : h?.to !== e &&
          s({
            from: area,
            to: e,
          })
  }
  useLayoutEffect(() => {
    if (!h) {
      o && s(null)
      return
    }
    let e = u.current
    let t = d.current
    let n = e?.ownerDocument.defaultView
    let r = e?.querySelector(':scope > .vs-nav-glass-rim')
    if (!e || !t || !n || !r) {
      s(null)
      m.current(h.to)
      return
    }
    let i = n.performance.now()
    let a = 0
    let g = (e) => {
      let o = Math.min(1, (e - i) / lensTravelMs)
      f.current && paintMovingLens(t, r, f.current, o)
      t.style.opacity = String(Math.min(1, o / 0.12, (1 - o) / 0.22))
      o < 1 && (a = n.requestAnimationFrame(g))
    }
    a = n.requestAnimationFrame(g)
    let _ = n.setTimeout(() => {
      s(null)
      m.current(h.to)
    }, lensTravelMs)
    return () => {
      n.cancelAnimationFrame(a)
      n.clearTimeout(_)
      t.style.opacity = '0'
    }
  }, [h, o])
  return (
    <nav
      ref={u}
      className="vs-mobile-floating-nav"
      data-visible={visible ? 'true' : 'false'}
      aria-label="Portfolio sections"
      aria-hidden={!visible}
    >
      {visible && glass && <MobileNavGlass scene={scene} snapshot={f} />}
      <span
        aria-hidden="true"
        className="vs-nav-selection-track"
        style={{
          '--nav-count': areas.length,
          '--nav-index': Math.max(0, areas.indexOf(h?.to ?? area)),
        }}
      >
        <i
          style={
            h
              ? {
                  transitionDuration: '210ms',
                }
              : void 0
          }
        >
          {h && (
            <canvas
              ref={d}
              aria-hidden="true"
              style={{
                display: 'block',
                width: '100%',
                height: '100%',
                borderRadius: 'inherit',
                opacity: 0,
              }}
            />
          )}
        </i>
      </span>
      {areas.map((e) => (
        <button
          key={e}
          className={area === e ? 'is-current' : ''}
          onClick={(t) => g(e, t)}
          aria-current={area === e ? 'page' : void 0}
          tabIndex={visible ? 0 : -1}
        >
          <span className="vs-nav-label">{e}</span>
        </button>
      ))}
    </nav>
  )
}
function CategoryGlassSurface({ open, above, menuRef, id, scene, onKeyDown, children }) {
  let [s, u] = useState(false)
  let d = useRef(null)
  useLayoutEffect(() => {
    let r = menuRef.current
    let i = r?.ownerDocument.defaultView
    if (!r || !i) return
    let a = r.parentElement
    let o = a?.querySelector('.vs-category-trigger')
    let s = r.querySelector('.vs-category-options')
    r.toggleAttribute('inert', !open)
    a && !open && (a.style.zIndex = '12')
    let f = () => {
      a && !open && a.style.removeProperty('z-index')
    }
    if (
      (open && u(true), !o || !s || !r.animate || i.matchMedia('(prefers-reduced-motion: reduce)').matches)
    )
      return ((d.current = null), open || (u(false), f()), f)
    let m = o.getBoundingClientRect()
    let h = r.getBoundingClientRect()
    let g = Math.min(36, h.height)
    let _ = m.right - h.right
    let v = m.top + m.height / 2 - (above ? h.bottom - g / 2 : h.top + g / 2)
    let y =
      'translate(' +
      _ +
      'px,' +
      v +
      'px) scale(' +
      Math.min(1, m.width / h.width) +
      ',' +
      g / h.height +
      ')'
    let b = above ? -1 : 1
    let S = 'translate(0px,0px) scale(1,1)'
    let C = d.current
    d.current = null
    let w = open
      ? [
          {
            transform: C?.transform ?? y,
            opacity: C?.opacity ?? 0,
            offset: 0,
            easing: 'cubic-bezier(.18,.65,.24,1)',
          },
          {
            transform: 'translateY(' + b * 5 + 'px) scale(1.014,1.028)',
            opacity: 1,
            offset: 0.61,
            easing: 'cubic-bezier(.22,.72,.36,1)',
          },
          {
            transform: S,
            opacity: 1,
            offset: 1,
          },
        ]
      : [
          {
            transform: C?.transform ?? S,
            opacity: C?.opacity ?? 1,
            easing: 'cubic-bezier(.35,0,.55,1)',
          },
          {
            transform: y,
            opacity: 0,
          },
        ]
    let T = open ? 350 : 190
    r.setAttribute('data-expanding', '')
    let E = r.animate(w, {
      duration: T,
      fill: 'both',
    })
    let D = s.animate(
      [
        {
          opacity: C?.content ?? +!open,
          transform: open ? 'scale(1.16)' : 'scale(1)',
        },
        {
          opacity: +!!open,
          transform: open ? 'scale(1)' : 'scale(1.05)',
        },
      ],
      {
        duration: open ? 230 : 105,
        delay: open && !C ? 66 : 0,
        easing: 'cubic-bezier(.23,.76,.25,1)',
        fill: 'both',
      },
    )
    E.onfinish = () => {
      r.removeAttribute('data-expanding')
      open ? (D.cancel(), E.cancel(), r.dispatchEvent(new Event('glass-settled'))) : (u(false), f())
    }
    return () => {
      if (E.playState === 'running') {
        let e = i.getComputedStyle(r)
        d.current = {
          transform: e.transform,
          opacity: e.opacity,
          content: i.getComputedStyle(s).opacity,
        }
      } else d.current = null
      E.onfinish = null
      E.cancel()
      D.cancel()
      r.removeAttribute('data-expanding')
      f()
    }
  }, [open, above, menuRef])
  return !open && !s ? null : (
    <div
      className="vs-category-menu"
      data-above={above || void 0}
      ref={menuRef}
      id={id}
      role="menu"
      aria-hidden={!open}
      aria-label="Project categories"
      onKeyDown={onKeyDown}
      style={{
        transformOrigin: above ? 'right bottom' : 'right top',
        pointerEvents: open ? 'auto' : 'none',
      }}
    >
      <MobileNavGlass scene={scene} menu />
      {children}
    </div>
  )
}
const CORNERS = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft']
const isRounded = (e) => (typeof e == 'number' ? e > 0 : e.some((e) => e.x > 0 && e.y > 0))
const insetRadius = (e, t) =>
  typeof e == 'number'
    ? Math.max(0, e - t)
    : e.map((e) => ({
        x: Math.max(0, e.x - t),
        y: Math.max(0, e.y - t),
      }))
const isVisibleColor = (e) =>
  !!e && e !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e)
const lengthOf = (e, t) => (e.endsWith('%') ? (t * parseFloat(e)) / 100 : parseFloat(e) || 0)
const verdicts = new WeakMap()
const waiting = new WeakMap()
const isSameOrigin = (e) => {
  try {
    let t = new URL(e, location.href)
    return t.protocol === 'data:' || t.protocol === 'blob:' || t.origin === location.origin
  } catch {
    return false
  }
}
const copies = new Map()
const svgCache = new WeakMap()
let svgTaints = false
const parsed = new Map()
let maskScratch = []
let maskDepth = 0
const SIDES = ['Top', 'Right', 'Bottom', 'Left']
const past = (e, t) => [2 * e[0] - t[0], 2 * e[1] - t[1]]
const isEmpty = (e) => e.width <= 0 || e.height <= 0 || (e.width <= 1 && e.height <= 1)
const renderers = new WeakMap()
const texturePadding = 18
const navMagnification = 1.1
const menuMagnification = 1.045
const lensTravelMs = 210
export { CategoryGlassSurface, FloatingPortfolioNav }
