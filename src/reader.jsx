// Interpret each project’s section tree and coordinate the reading rail with the active document.
import { FilmPlayer, FilmTitle, ScriptExcerpt } from './film.jsx'
import { preserveEditedText } from './text.js'
import { Fragment, memo, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Mark, standaloneProjectTitle } from './navigation.jsx'
import { PortfolioLoadingStatus } from './loading.jsx'
import { authoredMediaSurfaces, preservedPages, typographyRoles, voiceZones } from './layouts.js'
import { LFReaderImage, EditorialVideo, useLFVideoSource } from './media.jsx'
import { pad } from './catalog.js'
function formatMetadata(html) {
  let paragraphs = html.match(/<p\b[^>]*>[\s\S]*?<\/p>/g) || [html]
  let groups = []
  for (let e of paragraphs) {
    let t = e
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .trim()
    ;(/^(Date|Status(?:\/Venue)?|Team(?:\/Role)?|Role|Key Contributions|Primary context|Format|Venue)\s*:/i.test(
      t,
    ) ||
      !groups.length) &&
      groups.push([])
    groups[groups.length - 1].push(e)
  }
  return (
    '<div class="vs-metadata-groups">' +
    groups
      .map((e) => {
        let t = e.join('')
        t = t.replace(
          /(?:<p\b[^>]*>\s*[·•]\s*[\s\S]*?<\/p>)+/g,
          (e) => '<ul>' + e.replace(/<p\b[^>]*>\s*[·•]\s*/g, '<li>').replace(/<\/p>/g, '</li>') + '</ul>',
        )
        return '<div class="vs-metadata-group">' + t + '</div>'
      })
      .join('') +
    '</div>'
  )
}
function formatReadingHtml(markup, role, essay) {
  let key = role + '|' + essay + '|' + markup
  let cached = readingMarkupCache.get(key)
  if (cached !== void 0) return cached
  let html = markup
    .replace(/<p\b[^>]*>(?:\s|&nbsp;|<br\s*\/?\s*>|<\/?span[^>]*>)*<\/p>/gi, '')
    .replace(/<\/ul>\s*<ul>/g, '')
  if (!essay) {
    if (role === 'subheading') html = html.replace(/^<p>([\s\S]*)<\/p>$/, '<h3>$1</h3>')
    else if (role === 'metadata') html = formatMetadata(html)
    else if (role === 'project-intro') {
      let e = html.search(/<p class="vs-project-fact"/)
      e >= 0 && (html = html.slice(0, e) + formatMetadata(html.slice(e)))
    } else if (
      ![
        'artwork-caption',
        'pullquote',
        'annotation',
        'caption',
        'reference',
        'metric-value',
        'metric-label',
        'index',
      ].includes(role)
    ) {
      let e = 0
      html = html.replace(/<p><strong>([^<]+)<\/strong><\/p>/g, (n, r) =>
        r.trim().length > 100
          ? n
          : (e++,
            role === 'site-description' && e === 2
              ? '<p class="vs-local-subtitle">' + r + '</p>'
              : '<h3 class="vs-recognised-heading">' + r + '</h3>'),
      )
      role === 'iteration-copy' &&
        (html = html.replace(
          /<p><strong>(Problem|Reframing\s*|Result)<\/strong><br>/g,
          '<p class="vs-labeled-copy"><strong>$1</strong>',
        ))
    }
  }
  readingMarkupCache.size > 1e3 && readingMarkupCache.clear()
  readingMarkupCache.set(key, html)
  return html
}
function EditorialCarousel({ node, items, p: project }) {
  let [slide, setSlide] = useState(0)
  let dragStart = useRef(null)
  let slides = node.slides || []
  if (!slides.length) return null
  let advance = (e) => setSlide((t) => (t + e + slides.length) % slides.length)
  return (
    <div
      className="vs-media-carousel"
      role="region"
      aria-label={node.name + ' carousel'}
      tabIndex={0}
      style={{
        '--carousel-ratio': node.ratio || 1.6,
        width: project.id === 'lingo' && node.name === 'Artwork selection' ? '80%' : void 0,
        marginInline: 'auto',
      }}
      onKeyDown={(e) => {
        e.key === 'ArrowRight' && (e.preventDefault(), advance(1))
        e.key === 'ArrowLeft' && (e.preventDefault(), advance(-1))
      }}
    >
      <div
        className="vs-carousel-viewport"
        onPointerDown={(e) => {
          dragStart.current = e.clientX
        }}
        onPointerUp={(e) => {
          dragStart.current !== null &&
            Math.abs(e.clientX - dragStart.current) > 45 &&
            advance(e.clientX < dragStart.current ? 1 : -1)
          dragStart.current = null
        }}
        onPointerCancel={() => {
          dragStart.current = null
        }}
      >
        <div
          className="vs-carousel-track"
          style={{
            transform: 'translateX(-' + slide * 100 + '%)',
          }}
        >
          {slides.map((e, i) => (
            <div key={e.imageId} className="vs-carousel-slide" aria-hidden={slide !== i}>
              <OriginalNode
                node={{
                  kind: 'item',
                  id: e.imageId,
                }}
                items={items}
                p={project}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="vs-carousel-controls">
        <button type="button" aria-label="Previous slide" onClick={() => advance(-1)}>
          ←
        </button>
        <div className="vs-carousel-pages">
          {slides.map((e, t) => (
            <button
              key={e.imageId}
              type="button"
              aria-label={'Go to slide ' + (t + 1)}
              aria-current={t === slide ? 'true' : void 0}
              onClick={() => setSlide(t)}
            />
          ))}
          <span className="vs-carousel-status" aria-live="polite">
            {String(slide + 1).padStart(2, '0')}
            {' /'} {String(slides.length).padStart(2, '0')}
          </span>
        </div>
        <button type="button" aria-label="Next slide" onClick={() => advance(1)}>
          →
        </button>
      </div>
    </div>
  )
}
function EditorialGallery({ node, items, p: project }) {
  let [r, i] = useState(0)
  let a = node.slides || []
  let o = a[r]
  if (!o) return null
  let s = (e) => i((t) => (t + e + a.length) % a.length)
  return (
    <div
      className="vs-art-gallery"
      tabIndex={0}
      aria-label="Artwork gallery"
      onKeyDown={(e) => {
        e.key === 'ArrowRight' && (e.preventDefault(), s(1))
        e.key === 'ArrowLeft' && (e.preventDefault(), s(-1))
      }}
    >
      <div className="vs-art-stage">
        <div key={o.imageId} className="vs-art-image">
          <OriginalNode
            node={{
              kind: 'item',
              id: o.imageId,
            }}
            items={items}
            p={project}
          />
        </div>
        <div className="vs-art-tools">
          <button aria-label="Previous artwork" onClick={() => s(-1)}>
            ←
          </button>
          <span>
            {String(r + 1).padStart(2, '0')}
            {' /'} {String(a.length).padStart(2, '0')}
          </span>
          <button aria-label="Next artwork" onClick={() => s(1)}>
            →
          </button>
        </div>
        <div className="vs-art-thumbs">
          {a.map((e, a) => {
            let o = preservedPages[project.id].blocks.find((t) => t.key === e.imageId)
            let s = items[e.imageId] || o
            return (
              <button
                key={e.imageId}
                aria-label={'View artwork by ' + e.artist}
                aria-pressed={r === a}
                onClick={() => i(a)}
              >
                <LFReaderImage
                  thumb
                  src={s?.image?.src || s?.imageUrl || o?.imageUrl}
                  srcSet={s?.image?.srcSet}
                  alt=""
                  loading="lazy"
                />
              </button>
            )
          })}
        </div>
      </div>
      <div key={o.captionId} className="vs-art-caption" aria-live="polite">
        <OriginalNode
          node={{
            kind: 'item',
            id: o.captionId,
          }}
          items={items}
          p={project}
        />
      </div>
    </div>
  )
}
function ContentRail({ project, sections, active, onJump }) {
  return (
    <aside
      className="vs-rail vs-compact-rail"
      style={{
        '--rail-reader-bg':
          project.pageStyle?.background || readerThemes[project.id]?.background || '#f2f2f2',
        '--rail-reader-ink': project.pageStyle?.ink || readerThemes[project.id]?.ink || '#242424',
      }}
      aria-label="Document sections"
    >
      <div
        className="vs-rail-cluster"
        style={{
          height: sections.length * 24,
        }}
      >
        {Array.from(
          {
            length: Math.max(12, sections.length),
          },
          (e, i) => {
            let a = i < sections.length
            return (
              <button
                key={i}
                onClick={() => a && onJump(i)}
                className={active === i && a ? 'is-current' : ''}
                aria-label={a ? pad(i + 1) + ' / ' + sections[i] : void 0}
                aria-current={active === i && a ? 'location' : void 0}
                aria-hidden={!a}
                tabIndex={a ? 0 : -1}
                disabled={!a}
                style={{
                  transform: 'translateY(' + Math.min(i, Math.max(0, sections.length - 1)) * 24 + 'px)',
                  opacity: +!!a,
                  pointerEvents: a ? 'auto' : 'none',
                }}
              >
                <Mark active={active === i && a} />
                <span>{a ? pad(i + 1) + ' / ' + sections[i] : ''}</span>
              </button>
            )
          },
        )}
      </div>
    </aside>
  )
}
function VoiceSpatial({ p: project, items }) {
  let [n, r] = useState(null)
  let i = useRef(null)
  let [a, o] = useState({})
  useLayoutEffect(() => {
    if (n === null || !i.current) return
    let e = i.current
    let t = e.closest('.vs-document')
    let r = 0
    let a = () => {
      r = 0
      let i = e.querySelectorAll('.vs-spatial-note')[n]
      if (!i || !t) return
      let a = e.getBoundingClientRect()
      let s = t.getBoundingClientRect()
      let u = Math.max(8, s.top - a.top + 12)
      let d = Math.max(u, Math.min(a.height - i.offsetHeight - 8, s.bottom - a.top - i.offsetHeight - 12))
      let f = {
        top: Math.max(u, Math.min(d, voiceZones[n].box[1] * a.height)),
        left: Math.max(
          8,
          Math.min(
            a.width - i.offsetWidth - 8,
            (voiceZones[n].box[0] + voiceZones[n].box[2] / 2) * a.width - i.offsetWidth / 2,
          ),
        ),
      }
      o((e) => {
        let t = e[n]
        return t?.top === f.top && t?.left === f.left
          ? e
          : {
              ...e,
              [n]: f,
            }
      })
    }
    let s = () => {
      r ||= requestAnimationFrame(a)
    }
    a()
    t?.addEventListener('scroll', s, {
      passive: true,
    })
    window.addEventListener('resize', s)
    return () => {
      cancelAnimationFrame(r)
      t?.removeEventListener('scroll', s)
      window.removeEventListener('resize', s)
    }
  }, [n])
  return (
    <div ref={i} className="vs-voice-spatial" onMouseLeave={() => r(null)}>
      <OriginalNode
        node={{
          kind: 'item',
          id: 'n16',
        }}
        items={items}
        p={project}
      />
      {voiceZones.map((e, t) => (
        <button
          key={e.key}
          className="vs-spatial-hotspot"
          aria-label={e.name === 'Church' ? 'Church of the Light' : e.name}
          aria-expanded={n === t}
          style={{
            left: e.box[0] * 100 + '%',
            top: e.box[1] * 100 + '%',
            width: e.box[2] * 100 + '%',
            height: e.box[3] * 100 + '%',
          }}
          onMouseEnter={() => r(t)}
          onFocus={() => r(t)}
          onBlur={() => r(null)}
          onClick={() => r(t)}
        />
      ))}
      {voiceZones.map((r, i) => (
        <div
          key={r.key}
          className={'vs-spatial-note note-' + i + (n === i ? ' is-visible' : '')}
          aria-hidden={n !== i}
          style={
            a[i]
              ? {
                  top: a[i].top,
                  left: a[i].left,
                  right: 'auto',
                  bottom: 'auto',
                }
              : void 0
          }
        >
          <OriginalNode
            node={{
              kind: 'item',
              id: r.key,
            }}
            items={items}
            p={project}
          />
        </div>
      ))}
    </div>
  )
}
function VoiceArtworks({ p: project, items }) {
  let [n, r] = useState(null)
  return (
    <div className="vs-voice-artworks" onMouseLeave={() => r(null)}>
      <div className="vs-voice-art-list">
        {Array.from(
          {
            length: 7,
          },
          (i, a) => (
            <div
              key={a}
              className={'vs-voice-art-item' + (n === a ? ' is-active' : '')}
              tabIndex={0}
              role="button"
              aria-label={'View artwork ' + (a + 1)}
              aria-pressed={n === a}
              onMouseEnter={() => r(a)}
              onFocus={() => r(a)}
              onBlur={() => r(null)}
              onClick={() => r(a)}
              onKeyDown={(e) => {
                ;(e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), r(a))
              }}
            >
              <OriginalNode
                node={{
                  kind: 'item',
                  id: 'n' + (18 + a),
                }}
                items={items}
                p={project}
              />
            </div>
          ),
        )}
      </div>
      <div className="vs-voice-art-preview" aria-hidden={n === null}>
        <div className="vs-voice-art-stage">
          {Array.from(
            {
              length: 7,
            },
            (r, i) => (
              <div key={i} className={'vs-voice-art-reveal' + (n === i ? ' is-visible' : '')}>
                {(i === 6 ? [7, 8, 9] : [i + 1]).map((n) => (
                  <OriginalNode
                    key={n}
                    node={{
                      kind: 'item',
                      id: 'voice-art-' + n,
                      eager: true,
                    }}
                    items={items}
                    p={project}
                  />
                ))}
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  )
}
function VoiceSite({ p: project, items }) {
  return (
    <div className="vs-voice-site">
      {[26, 28, 30, 32].map((n) => (
        <div key={n} className="vs-voice-site-card">
          <OriginalNode
            node={{
              kind: 'item',
              id: 'n' + n,
            }}
            items={items}
            p={project}
          />
          <div className="vs-voice-site-copy">
            <OriginalNode
              node={{
                kind: 'item',
                id: 'n' + (n + 1),
              }}
              items={items}
              p={project}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
function AuthoredArtworkDeck({ node, items, p: project }) {
  let r = node.slides || []
  let [i, a] = useState(0)
  let o = useRef(null)
  let s = useRef(false)
  let u = (e) => a((t) => (t + e + r.length) % r.length)
  let d = [
    [0, 0, 400 / 540, 1],
    [153 / 540, 0.25, 294 / 540, 0.5],
    [239 / 540, 0.2625, 223 / 540, 0.475],
    [157 / 540, 0.275, 320 / 540, 0.45],
    [238 / 540, 0.2875, 255 / 540, 0.425],
    [267 / 540, 0.3, 240 / 540, 0.4],
    [276 / 540, 0.2975, 241 / 540, 0.375],
    [278 / 540, 0.325, 249 / 540, 0.35],
    [431 / 540, 0.3375, 104 / 540, 0.325],
    [460 / 540, 0.35, 80 / 540, 0.3],
  ]
  if (!r.length) return null
  let f = r[i]
  return (
    <div
      className="vs-authored-artwork"
      role="region"
      tabIndex={0}
      aria-label="Artwork selection"
      onKeyDown={(e) => {
        ;(e.key === 'ArrowLeft' || e.key === 'ArrowRight') &&
          (e.preventDefault(), u(e.key === 'ArrowLeft' ? -1 : 1))
      }}
    >
      <div
        className="vs-authored-deck-stage"
        onDragStart={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          o.current = e.clientX
          s.current = false
        }}
        onPointerUp={(e) => {
          o.current !== null &&
            Math.abs(e.clientX - o.current) > 40 &&
            ((s.current = true), u(e.clientX < o.current ? 1 : -1))
          o.current = null
        }}
        onPointerCancel={() => {
          o.current = null
        }}
      >
        <div className="vs-authored-deck">
          {r.map((e, o) => {
            let u = (o - i + r.length) % r.length
            let f = d[u] || d[9]
            return (
              <button
                key={e.imageId}
                type="button"
                className="vs-authored-deck-layer"
                aria-label={'View artwork by ' + e.artist}
                aria-pressed={o === i}
                onClick={() => {
                  s.current ? (s.current = false) : a(o)
                }}
                style={{
                  left: f[0] * 100 + '%',
                  top: f[1] * 100 + '%',
                  width: f[2] * 100 + '%',
                  height: f[3] * 100 + '%',
                  zIndex: r.length - u,
                }}
              >
                <OriginalNode
                  node={{
                    kind: 'item',
                    id: e.imageId,
                  }}
                  items={items}
                  p={project}
                />
              </button>
            )
          })}
        </div>
        <div className="vs-hands-deck-controls">
          <button
            type="button"
            className="vs-hands-deck-prev"
            aria-label="Previous artwork"
            onClick={() => a((i + r.length - 1) % r.length)}
          >
            ←
          </button>
          <span className="vs-hands-deck-count" aria-live="polite">
            {String(i + 1).padStart(2, '0')}
            {' /'} {String(r.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="vs-hands-deck-next"
            aria-label="Next artwork"
            onClick={() => a((i + 1) % r.length)}
          >
            →
          </button>
        </div>
      </div>
      <div className="vs-art-caption" aria-live="polite">
        <OriginalNode
          node={{
            kind: 'item',
            id: f.captionId,
          }}
          items={items}
          p={project}
        />
      </div>
    </div>
  )
}
function WastendSystemShapes({ items, p: project }) {
  return (
    <div className="vs-system-shapes">
      {[
        {
          ids: ['n23', 'n24', 'n25', 'n26'],
          asset: '/media/D9Yy9CTIUUHDj6grxAMHesvbSE.svg',
          x: [115, 138, 146, 97],
          y: [99, 109.82, 125.2, 189.98],
          width: [30, 12, 240, 277],
          phone: {
            x: [128, 155, 164, 89],
            bodyY: 177,
            bodyWidth: 288,
          },
        },
        {
          ids: ['n28', 'n29', 'n30', 'n31'],
          asset: '/media/lYqtpIxdLoGJofI2fiXhjJ8wD4.svg',
          x: [124, 147, 155, 153],
          y: [99, 109.82, 125.2, 182.03],
          width: [30, 12, 230, 232],
          phone: {
            x: [124, 151, 160, 91],
            bodyY: 177,
            bodyWidth: 299,
          },
        },
        {
          ids: ['n33', 'n34', 'n35', 'n36'],
          asset: '/media/XapbLVCbt488hWD4M6Slg0NE8.svg',
          x: [85, 108, 116, 44],
          y: [99, 109.82, 125.2, 201.23],
          width: [30, 12, 280, 257],
          phone: {
            x: [85, 112, 121, 44],
            bodyY: 168,
            bodyWidth: 291,
          },
        },
      ].map((n, r) => (
        <div
          key={n.ids[0]}
          className="vs-system-shape"
          style={{
            backgroundImage: 'url("' + n.asset + '")',
          }}
        >
          {n.ids.map((r, i) => (
            <div
              key={r}
              className={'vs-system-shape-copy ' + (i === 3 ? 'is-body' : 'is-heading')}
              style={{
                left: (n.x[i] / 421) * 100 + '%',
                top: (n.y[i] / 426) * 100 + '%',
                width: (n.width[i] / 421) * 100 + '%',
                '--shape-phone-x': (n.phone.x[i] / 421) * 100 + '%',
                '--shape-phone-y': (n.phone.bodyY / 426) * 100 + '%',
                '--shape-phone-width': (n.phone.bodyWidth / 421) * 100 + '%',
              }}
            >
              <OriginalNode
                node={{
                  kind: 'item',
                  id: r,
                }}
                items={items}
                p={project}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
function WastendOutcome({ node, items, p: project }) {
  return (
    <div className="vs-authored-outcomes">
      {node.children.map((e, r) => (
        <article key={r} className="vs-authored-outcome">
          <div className="vs-outcome-index">
            <OriginalNode node={e.children[0]} items={items} p={project} />
          </div>
          <div className="vs-outcome-heading">
            <OriginalNode node={e.children[1]} items={items} p={project} />
          </div>
          <div className="vs-outcome-highlights">
            {e.children[2].children.map((e, r) => (
              <div key={r} className="vs-outcome-highlight">
                <OriginalNode node={e.children[0]} items={items} p={project} />
                <OriginalNode node={e.children[1]} items={items} p={project} />
              </div>
            ))}
          </div>
          <div className="vs-outcome-description">
            <OriginalNode node={e.children[3]} items={items} p={project} />
          </div>
        </article>
      ))}
    </div>
  )
}
function WechatFeature({ node, items, p: project }) {
  let r = ['n36', 'n40'].includes(node.children[0].id)
  let i = node.children[+!!r]
  let a = node.children[+!r]
  return (
    <div className={'vs-wechat-feature' + (r ? ' is-reverse' : '')}>
      <div className="vs-wechat-feature-copy">
        <OriginalNode node={i} items={items} p={project} />
      </div>
      <div className="vs-wechat-phone">
        <OriginalNode node={a} items={items} p={project} />
      </div>
    </div>
  )
}
function WechatPrototypes({ node, items, p: project }) {
  return (
    <div className="vs-wechat-prototypes">
      {node.children.map((e, r) => (
        <div key={r} className="vs-wechat-prototype">
          <div className="vs-wechat-phone">
            <OriginalNode node={e.children[0]} items={items} p={project} />
          </div>
          <div className="vs-wechat-prototype-label">
            <OriginalNode node={e.children[1]} items={items} p={project} />
          </div>
        </div>
      ))}
    </div>
  )
}
function FloorPlanMedia({ node, items, p: project }) {
  let r = preservedPages[project.id].blocks.find((t) => t.key === node.id)
  let i = {
    ...r,
    ...(items[node.id] || {}),
  }
  let a = project.floorPlanMotion || (i.kind === 'Video' ? i.video || i.videoUrl : '')
  let o = i.image?.src || i.imageUrl || r.imageUrl
  let [s, u] = useState('motion')
  let d = a ? s : 'static'
  let f = useRef(null)
  let m = useLFVideoSource(f, a, false)
  let h = useRef(false)
  let [g, _] = useState(false)
  let v = useId()
  let y = useRef(null)
  let b = useRef(null)
  let S = useRef(null)
  let C = useRef(null)
  useLayoutEffect(() => {
    let e = y.current
    let t = b.current
    if (!e || !t) return
    let n = false
    let r = (r) => {
      if (n) return
      let i = e.querySelector('[aria-selected="true"] span')
      if (!i) return
      let a = i.getBoundingClientRect()
      let o = a.top - e.getBoundingClientRect().top + a.height / 2 - 3
      if (t.style.visibility === 'visible' && C.current !== null && Math.abs(C.current - o) < 0.5) return
      let s = getComputedStyle(t)
      let u = parseFloat(s.top) || 0
      let d = parseFloat(s.height) || 6
      let f = t.style.visibility === 'visible' ? C.current : null
      if (
        (S.current?.cancel(),
        (t.style.top = o + 'px'),
        (t.style.height = '6px'),
        (t.style.visibility = 'visible'),
        (C.current = o),
        !r ||
          f === null ||
          Math.abs(f - o) < 0.5 ||
          window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      )
        return
      let m = Math.min(u, o)
      let h = Math.max(u + d, o + 6)
      S.current = t.animate(
        [
          {
            top: u + 'px',
            height: d + 'px',
            offset: 0,
          },
          {
            top: m + 'px',
            height: h - m + 'px',
            offset: 0.48,
          },
          {
            top: o + 'px',
            height: '6px',
            offset: 1,
          },
        ],
        {
          duration: 420,
          easing: 'cubic-bezier(.4,0,.2,1)',
        },
      )
    }
    r(true)
    let i = new ResizeObserver(() => r(false))
    i.observe(e)
    e.ownerDocument.fonts?.ready.then(() => r(false))
    return () => {
      n = true
      i.disconnect()
    }
  }, [d, a])
  useEffect(() => () => S.current?.cancel(), [])
  useEffect(() => {
    u('motion')
    h.current = false
  }, [a])
  useEffect(() => {
    let e = f.current
    if (!e || !m) return
    if (d !== 'motion') {
      e.pause()
      return
    }
    let t = new IntersectionObserver(
      ([t]) => {
        t.isIntersecting && !h.current ? e.play().catch(() => _(true)) : e.pause()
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
  }, [m, d])
  let w = (e) => {
    h.current = false
    u(e)
  }
  return (
    <div
      className="vs-floor-plan"
      data-content-key={node.id}
      data-floor-project={project.id}
      style={{
        width: '100%',
        maxWidth: node.maxWidth || '96%',
        marginInline: 'auto',
      }}
    >
      {a && (
        <div
          className="vs-floor-plan-tabs"
          ref={y}
          role="tablist"
          aria-label="Floor plan view"
          aria-orientation="vertical"
        >
          {['motion', 'static'].map((e) => (
            <button
              key={e}
              id={v + '-tab-' + e}
              role="tab"
              aria-selected={d === e}
              aria-controls={v + '-' + e}
              tabIndex={d === e ? 0 : -1}
              onClick={() => w(e)}
              onKeyDown={(e) => {
                if (['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
                  e.preventDefault()
                  let t =
                    e.key === 'Home' ? 'motion' : e.key === 'End' || d === 'motion' ? 'static' : 'motion'
                  w(t)
                  e.currentTarget.parentElement
                    ?.querySelectorAll('button')
                    ?.[t === 'motion' ? 0 : 1]?.focus()
                }
              }}
            >
              <span>{e === 'motion' ? 'Motion' : 'Static'}</span>
            </button>
          ))}
          <span className="vs-floor-plan-indicator" ref={b} aria-hidden="true" />
        </div>
      )}
      <div
        className="vs-floor-plan-stage"
        style={{
          aspectRatio: node.frameRatio || i.ratio || r.ratio || 16 / 9,
        }}
      >
        {a && (
          <div
            className={
              'vs-floor-plan-panel vs-video-player' +
              (d === 'motion' ? ' is-active' : '') +
              (g ? ' is-paused' : '')
            }
            role="tabpanel"
            id={v + '-motion'}
            aria-labelledby={v + '-tab-motion'}
            aria-hidden={d !== 'motion'}
            inert={d !== 'motion' ? '' : undefined}
          >
            <video
              ref={f}
              src={m}
              muted
              loop
              playsInline
              preload={d === 'motion' && m ? 'metadata' : 'none'}
              aria-label="Floor plan motion"
              onPlay={() => _(false)}
              onPause={() => _(true)}
            />
            <button
              className="vs-video-toggle"
              aria-label={(g ? 'Play' : 'Pause') + ' Floor plan motion'}
              onClick={() => {
                let e = f.current
                e && ((h.current = !e.paused), e.paused ? e.play().catch(() => {}) : e.pause())
              }}
            >
              {g ? 'Play' : 'Pause'}
            </button>
          </div>
        )}
        <div
          className={'vs-floor-plan-panel' + (d === 'static' ? ' is-active' : '')}
          role={a ? 'tabpanel' : void 0}
          id={v + '-static'}
          aria-labelledby={a ? v + '-tab-plan' : void 0}
          aria-hidden={d !== 'static'}
        >
          {d === 'static' && (
            <LFReaderImage
              enlarge
              src={o}
              srcSet={i.image?.srcSet}
              alt={i.alt || 'Floor plan'}
              loading="lazy"
            />
          )}
        </div>
      </div>
    </div>
  )
}
function ThesisContents({ rows, items, project }) {
  let r = []
  let i = new Map()
  for (let t of rows) {
    let e = t.children[0].id
    let n = {
      row: t,
      children: [],
    }
    let a = i.get(thesisContentsParents[e])
    ;(a ? a.children : r).push(n)
    i.set(e, n)
  }
  function a(e) {
    return (
      <ol role="list">
        {e.map(({ row: e, children: r }) => (
          <li key={e.children[0].id}>
            <OriginalNode node={e} items={items} p={project} />
            {r.length > 0 && a(r)}
          </li>
        ))}
      </ol>
    )
  }
  return <div className="vs-thesis-contents">{a(r)}</div>
}
function OriginalNode({ node, items, p: project }) {
  if (
    node.kind === 'item' &&
    ((project.id === 'lingo' && node.id === 'n8') || (project.id === 'rules' && node.id === 'n17'))
  )
    return <FloorPlanMedia node={node} items={items} p={project} />
  if (project.id === 'diploma' && node.id === 'n45') return null
  if (project.id === 'wechat' && node.name === 'feature')
    return <WechatFeature node={node} items={items} p={project} />
  if (project.id === 'wechat' && node.name === 'prototype-gallery')
    return <WechatPrototypes node={node} items={items} p={project} />
  if (project.id === 'wastend' && node.name === 'outcome-cards')
    return <WastendOutcome node={node} items={items} p={project} />
  if (project.id === 'wastend' && node.name === 'Cards')
    return <WastendSystemShapes items={items} p={project} />
  if (node.kind === 'scriptExcerpt') return <ScriptExcerpt script={project.script} />
  if (node.kind === 'voiceSpatial') return <VoiceSpatial p={project} items={items} />
  if (node.kind === 'voiceArtworks') return <VoiceArtworks p={project} items={items} />
  if (node.kind === 'voiceSite') return <VoiceSite p={project} items={items} />
  if (node.kind === 'item') {
    let r = (preservedPages[project.id]?.blocks || []).find((t) => t.key === node.id)
    if (!r) return null
    let i = {
      ...r,
      ...(items[node.id] || {}),
    }
    project.id === 'diploma' &&
      node.id === 'n15' &&
      [
        'Six views of official Census and Statistics Department data. Annual figures; foreign domestic helpers excluded where the official table provides that scope.',
        'Data source: Hong Kong Census and Statistics Department. The six charts use annual figures; each chart’s notes explain the population covered and any exclusions.',
      ].includes(i.text) &&
      (i.text =
        'Datasource:\nHong Kong Census and Statistics Department. The six charts use annual figures; each chart’s notes explain the population covered and any exclusions.')
    let a = typographyRoles[project.id]?.[node.id] || i.role || ''
    if (i.kind === 'Text') {
      let t = preserveEditedText(r, i.text ?? r.text)
      node.openingFacts && (t = t.replace(/<p class="vs-project-title">[\s\S]*?<\/p>/g, ''))
      return (
        <div
          className={'vs-original-rich' + (a ? ' role-' + a : '')}
          data-content-key={node.id}
          dangerouslySetInnerHTML={{
            __html:
              project.id === 'rules'
                ? t
                : formatReadingHtml(t, a, preservedPages[project.id]?.reading === 'essay'),
          }}
        />
      )
    }
    let o = {
      background:
        i.mediaBackground || authoredMediaSurfaces[project.id]?.[String(r.imageUrl || '').split('?')[0]],
      maxWidth: node.maxWidth || (i.mediaSize === 'Phone' ? 276 : '100%'),
      aspectRatio: node.frameRatio || void 0,
      marginInline: node.align === 'left' ? '0 auto' : node.align === 'right' ? 'auto 0' : 'auto',
    }
    return i.kind === 'Image' ? (
      <figure className="vs-original-media" data-content-key={node.id} style={o}>
        <LFReaderImage
          enlarge
          src={i.image?.src || i.imageUrl || r.imageUrl}
          srcSet={i.image?.srcSet}
          alt={i.alt || project.title}
          loading={node.eager ? 'eager' : 'lazy'}
          style={{
            aspectRatio: node.frameRatio || i.ratio || r.ratio || void 0,
            height: node.frameRatio ? '100%' : 'auto',
            objectFit: node.frameFit || 'contain',
          }}
        />
      </figure>
    ) : i.kind === 'Video' ? (
      <figure className="vs-original-media" data-content-key={node.id} style={o}>
        <EditorialVideo
          key={i.video || i.videoUrl || r.videoUrl}
          src={i.video || i.videoUrl || r.videoUrl}
          label={i.title}
          priority={!!node.eager}
          ratio={node.frameRatio || i.ratio || r.ratio}
        />
      </figure>
    ) : null
  }
  if (node.kind === 'divider')
    return (
      <hr
        className="vs-content-divider"
        style={{
          width: '100%',
          border: 0,
          borderTop: '1px solid color-mix(in srgb, var(--reader-ink, #242424) 25%, transparent)',
          margin: '16px 0 12px',
          flexShrink: 0,
        }}
      />
    )
  if (node.kind === 'carousel')
    return <EditorialCarousel key={project.id + ':' + node.name} node={node} items={items} p={project} />
  if (node.kind === 'gallery' && project.id === 'hands')
    return <AuthoredArtworkDeck node={node} items={items} p={project} />
  if (node.kind === 'gallery')
    return <EditorialGallery key={project.id + ':' + node.name} node={node} items={items} p={project} />
  if (node.kind === 'details') {
    let r =
      items[node.summaryId]?.text ||
      preservedPages[project.id].blocks.find((t) => t.key === node.summaryId)?.text
    return (
      <details
        key={project.id + ':' + node.summaryId}
        className={'vs-original-details' + (node.name ? ' is-' + node.name : '')}
      >
        <summary>{r}</summary>
        {project.id === 'dragonfly' && node.name === 'contents' ? (
          <ThesisContents rows={node.children} items={items} project={project} />
        ) : (
          node.children.map((e, r) => <OriginalNode key={r} node={e} items={items} p={project} />)
        )}
      </details>
    )
  }
  if (node.kind === 'toc')
    return (
      <nav className="vs-original-index" aria-label="Project contents">
        {preservedPages[project.id].sections.slice(1).map((e, t) => (
          <button
            key={t}
            onClick={(e) =>
              e.currentTarget
                .closest('.vs-document')
                ?.querySelector('[data-section="' + (t + 1) + '"]')
                ?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
            }
          >
            {String(t + 1).padStart(2, '0')}
            {' / '}
            {e.title}
          </button>
        ))}
      </nav>
    )
  if (node.kind === 'svg')
    return (
      <div
        className="vs-original-svg"
        style={{
          aspectRatio: node.ratio,
        }}
        dangerouslySetInnerHTML={{
          __html: node.html,
        }}
      />
    )
  if (node.kind === 'link')
    return (
      <a className="vs-original-link" href={node.href} target="_blank" rel="noopener noreferrer">
        {node.children.map((e, r) => (
          <OriginalNode key={r} node={e} items={items} p={project} />
        ))}
      </a>
    )
  let r = node.kind === 'composition'
  return (
    <div
      className={
        'vs-original-group is-' +
        node.kind +
        (node.name === 'Card 1' ? ' is-content-card' : '') +
        (node.name === 'Review' ? ' is-metric-grid' : '') +
        (node.name
          ? ' group-' +
            node.name
              .trim()
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
          : '') +
        (node.mobileReverse ? ' mobile-reverse' : '') +
        (node.openingTextPair ? ' is-opening-text-pair' : '')
      }
      style={{
        alignItems: node.openingTextPair ? 'center' : void 0,
        gap: Math.max(0, Math.min(node.gap ?? 24, 64)),
        gridTemplateColumns:
          node.kind === 'grid'
            ? node.columnWeights
              ? node.columnWeights.map((e) => 'minmax(0,' + e + 'fr)').join(' ')
              : 'repeat(' + Math.min(node.columns || 2, 4) + ',minmax(0,1fr))'
            : void 0,
        gridTemplateAreas: node.areas || void 0,
        aspectRatio: r ? node.ratio : void 0,
      }}
    >
      {node.children
        ?.filter((e) => project.id !== 'wechat' || e.kind !== 'item' || e.id !== 'n3')
        .map((i, a) => (
          <div
            key={a}
            className="vs-original-cell"
            data-essay-section={i.sectionTitle}
            style={
              r && i.box
                ? {
                    position: 'absolute',
                    left: i.box[0] * 100 + '%',
                    top: i.box[1] * 100 + '%',
                    width: i.box[2] * 100 + '%',
                    height: i.box[3] * 100 + '%',
                  }
                : {
                    flex:
                      node.kind === 'row'
                        ? ((node.weights?.[a] || 1) /
                            node.children.reduce((t, n, r) => t + (node.weights?.[r] || 1), 0)) *
                            node.children.length +
                          ' 1 0'
                        : void 0,
                    gridColumn: i.gridColumn || void 0,
                    gridRow: i.gridRow || void 0,
                  }
            }
          >
            <OriginalNode node={i} items={items} p={project} />
          </div>
        ))}
    </div>
  )
}
function ProjectOpening({ s: section, p: project, items }) {
  let r = {
    wastend: 'n3',
    wechat: 'n2',
    lingo: 'n1',
    voice: 'n1',
    hands: 'n1',
    rules: 'n1',
  }
  let i = {
    wastend: 'n2',
    wechat: 'n1',
    visual: 'n1',
  }
  let a = (e) =>
    e.kind === 'item'
      ? (items[e.id]?.kind || preservedPages[project.id]?.blocks.find((t) => t.key === e.id)?.kind) ===
        'Text'
      : !!e.children?.length && e.children.every(a)
  let o = project.openingMedia || {}
  let d = r[project.id]
  let f = d
    ? {
        kind: 'item',
        id: d,
        eager: true,
      }
    : null
  let m = (e) => {
    if (
      (d && e.id === d) ||
      (project.id === 'hands' && e.id === 'n2') ||
      (project.id === 'diploma' && ['n1', 'n2'].includes(e.id))
    )
      return null
    if (e.children) {
      let t = e.children.map(m).filter(Boolean)
      return t.length
        ? t.length === 1 && ['row', 'column', 'grid'].includes(e.kind)
          ? t[0]
          : {
              ...e,
              children: t,
              openingTextPair: ['row', 'grid'].includes(e.kind) && t.length > 1 && t.every(a),
            }
        : null
    }
    return {
      ...e,
      openingFacts: e.id === i[project.id],
    }
  }
  let h = section.children.map(m).filter(Boolean)
  return project.id === 'diploma' ? (
    <Fragment>
      <header className="vs-project-opening vs-diploma-opening">
        <OriginalNode
          node={{
            kind: 'item',
            id: 'n1',
          }}
          items={items}
          p={project}
        />
        <h1>
          <span>Beyond</span>
          <span>the Diploma:</span>
        </h1>
        {project.subtitle && (
          <p className="vs-opening-deck">
            {project.subtitle.replace(/Hong Kong([’'])s Women/g, 'Hong\xA0Kong$1s\xA0Women')}
          </p>
        )}
      </header>
      <div className="vs-opening-details">
        {h.map((e, r) => (
          <OriginalNode key={r} node={e} items={items} p={project} />
        ))}
      </div>
    </Fragment>
  ) : (
    <Fragment>
      <header className="vs-project-opening">
        <div className="vs-opening-meta">
          <span>{project.type || project.category}</span>
          <span>{project.year}</span>
        </div>
        {o.mode === 'Film' && o.source ? (
          <FilmTitle title={project.title} source={o.source} />
        ) : (
          <h1>{project.subtitle ? project.title : standaloneProjectTitle(project.title)}</h1>
        )}
        {project.subtitle && <p className="vs-opening-deck">{project.subtitle}</p>}
      </header>
      <div
        className={
          'vs-opening-hero' +
          (project.id === 'wastend' && (!o.mode || o.mode === 'Current') ? ' is-phone-hero' : '')
        }
      >
        {o.mode === 'Film' ? (
          <FilmPlayer media={o} title={standaloneProjectTitle(project.title)} />
        ) : o.mode === 'Video' && o.video ? (
          <EditorialVideo priority src={o.video} label={project.title + ' hero'} />
        ) : o.mode === 'Image' && o.image ? (
          <LFReaderImage
            enlarge
            srcSet={o.image?.srcSet}
            src={o.image.src || o.image}
            alt={project.title}
            loading="eager"
          />
        ) : f ? (
          <OriginalNode node={f} items={items} p={project} />
        ) : (
          <LFReaderImage
            enlarge
            srcSet={project.image?.srcSet}
            src={project.image?.src || project.image}
            alt={project.title}
            loading="eager"
          />
        )}
      </div>
      <div className="vs-opening-details">
        {h.map((e, r) => (
          <OriginalNode key={r} node={e} items={items} p={project} />
        ))}
      </div>
    </Fragment>
  )
}
function readerNavigationTarget(section) {
  return section.hasAttribute('data-essay-paragraph')
    ? section
    : section.querySelector('.vs-doc-label:not(.vs-original-anchor)') ||
        Array.from(
          section.querySelectorAll(
            '.vs-original-stack h1,.vs-original-stack h2,.vs-original-stack h3,.benzo-body h1,.benzo-body h2',
          ),
        ).find(
          (e) =>
            !e.closest('details,.vs-art-gallery,.vs-voice-artworks,.vs-spatial-note') &&
            e.getClientRects().length > 0,
        ) ||
        section.querySelector('.vs-original-stack') ||
        section
}
function readerNavigationOffset(reader, section) {
  let height = reader.clientHeight
  if (!height) return 0
  let bounds = reader.getBoundingClientRect()
  let scale = bounds.height / height || 1
  let a =
    (readerNavigationTarget(section).getBoundingClientRect().top - bounds.top) / scale + reader.scrollTop
  let o = Math.max(0, reader.scrollHeight - height)
  let s = height * 0.4
  let u = Math.max(0, o - height)
  let d = a - s
  if (d > u && o > u) {
    let e = (Math.max(s, height - 88) - s) / (o - u)
    d = (a - s + e * u) / (1 + e)
  }
  return Math.max(0, Math.min(o, d))
}
function PushDocument({ loading, project, order, documentRef, onScroll, onClose }) {
  let [pages, setPages] = useState([
    {
      project: project,
      direction: 0,
    },
  ])
  let scrollOffsets = useRef({})
  let track = useRef(null)
  let loadingStates = useRef({})
  loadingStates.current[project.id] = {
    visible: loading.visible,
    pending: loading.pending,
    phase: loading.phase,
  }
  useLayoutEffect(() => {
    if (pages[pages.length - 1].project.id === project.id) return
    let e = pages[pages.length - 1].project
    let r = order.indexOf(project.id) >= order.indexOf(e.id) ? 1 : -1
    e.id === project.id || window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? setPages([
          {
            project: project,
            direction: 0,
          },
        ])
      : setPages([
          {
            project: e,
            direction: 0,
          },
          {
            project: project,
            direction: r,
          },
        ])
  }, [project.id, pages])
  useLayoutEffect(() => {
    let e = pages[pages.length - 1]
    documentRef.current = scrollOffsets.current[e.project.id]
    documentRef.current?.dispatchEvent(
      new Event('vs-content-mounted', {
        bubbles: true,
      }),
    )
  }, [pages, documentRef])
  useLayoutEffect(() => {
    let e = pages[pages.length - 1]
    let n = track.current
    if (pages.length !== 2 || !n || e.project.id !== project.id) return
    let r = false
    let i
    let a = requestAnimationFrame(() => {
      r ||
        ((i = n.animate(
          [
            {
              transform: 'translate3d(0,0,0)',
            },
            {
              transform: 'translate3d(' + -e.direction * 100 + '%,0,0)',
            },
          ],
          {
            duration: 520,
            easing: 'cubic-bezier(.4,0,.2,1)',
            fill: 'forwards',
          },
        )),
        i.finished
          .then(() => {
            r ||
              setPages([
                {
                  project: e.project,
                  direction: 0,
                },
              ])
          })
          .catch(() => {}))
    })
    return () => {
      r = true
      cancelAnimationFrame(a)
      i?.cancel()
    }
  }, [pages, project.id])
  useEffect(
    () => () => {
      documentRef.current = null
    },
    [],
  )
  let m = pages[pages.length - 1].project.id !== project.id
  let h = loading.visible || m
  return (
    <div className="vs-push-stage" aria-busy={h || pages.length === 2}>
      <div className="vs-push-track" ref={track}>
        {pages.map((n, r) => {
          let s = n.project
          let d = r === pages.length - 1 && s.id === project.id
          let m = readerThemes[s.id]
          let h = loadingStates.current[s.id] || {
            visible: false,
            pending: 0,
            phase: 'ready',
          }
          let g = n.direction ? 'translate3d(' + n.direction * 100 + '%,0,0)' : 'none'
          return (
            <Fragment key={s.id}>
              <div
                ref={(e) => {
                  scrollOffsets.current[s.id] = e
                  e?.toggleAttribute('inert', !d || h.visible || pages.length === 2)
                }}
                className={'vs-document vs-push-page' + (m ? ' has-project-theme' : '')}
                data-reader-project={s.id}
                data-reader-navigation="title"
                aria-hidden={!d}
                onScroll={d ? onScroll : void 0}
                style={{
                  '--reader-bg': s.pageStyle?.background || m?.background || 'var(--vs-window)',
                  '--reader-ink': s.pageStyle?.ink || m?.ink || '#242424',
                  transform: g,
                  pointerEvents: d ? 'auto' : 'none',
                }}
              >
                {(s.sections || []).map((e, t) => (
                  <OriginalSection key={s.id + ':' + t} s={e} p={s} i={t} />
                ))}
                <div className="vs-doc-bottom">
                  <button onClick={onClose}>
                    Back to index{' '}
                    <svg
                      width="1em"
                      height="1em"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                      style={{
                        display: 'inline-block',
                        verticalAlign: '-0.125em',
                      }}
                    >
                      <path d="M6 18L18 6M6 6H18V18" />
                    </svg>
                  </button>
                </div>
              </div>
              <div
                className="vs-case-loading-layer"
                data-loading-project={s.id}
                aria-hidden={!d || void 0}
                ref={(e) => {
                  e?.toggleAttribute('inert', !d)
                }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  transform: g,
                  zIndex: 30,
                  pointerEvents: 'none',
                }}
              >
                <PortfolioLoadingStatus
                  visible={h.visible}
                  local
                  pending={h.pending}
                  phase={h.phase}
                  onRetry={d ? loading.retry : void 0}
                  onContinue={d ? loading.continueReading : void 0}
                  background={s.pageStyle?.background || m?.background || 'var(--vs-window)'}
                  ink={s.pageStyle?.ink || m?.ink}
                />
              </div>
            </Fragment>
          )
        })}
      </div>
    </div>
  )
}
const readingMarkupCache = new Map()
const thesisContentsParents = {
  n16: 'n14',
  n18: 'n16',
  n20: 'n16',
  n22: 'n16',
  n24: 'n16',
  n26: 'n14',
  n28: 'n26',
  n30: 'n26',
  n34: 'n32',
  n36: 'n32',
  n38: 'n32',
  n42: 'n40',
  n44: 'n40',
  n46: 'n40',
  n50: 'n48',
  n52: 'n48',
  n54: 'n48',
}
const readerThemes = {
  tethered: {
    background: '#dedcd1',
    ink: '#222529',
  },
  benzo: {
    background: '#F2F2F2',
    ink: '#262626',
  },
  lingo: {
    background: '#262A34',
    ink: '#F1F2F5',
  },
  voice: {
    background: '#000000',
    ink: '#F2F2F2',
  },
  hands: {
    background: '#8A8A8A',
    ink: '#FFFFFF',
  },
  rules: {
    background: '#266B4E',
    ink: '#F5F8E1',
  },
}
const OriginalSection = memo(function ({ s: e, p: t, i: n }) {
  let r = useMemo(
    () => Object.fromEntries((t.layoutContent || []).map((e) => [e.key, e])),
    [t.layoutContent],
  )
  return (
    <section
      className={
        'vs-doc-section vs-original-section' +
        (n === 0 ? ' is-opening' : '') +
        (preservedPages[t.id]?.reading === 'essay' ? ' is-essay' : '')
      }
      data-section={n}
      data-project={t.id}
    >
      <div className="vs-doc-label vs-original-anchor">
        <h3>{e.title}</h3>
      </div>
      <div className="vs-original-stack">
        {n === 0 && preservedPages[t.id]?.reading !== 'essay' ? (
          <ProjectOpening s={e} p={t} items={r} />
        ) : (
          e.children.map((e, n) => <OriginalNode key={n} node={e} items={r} p={t} />)
        )}
      </div>
    </section>
  )
})
export { ContentRail, PushDocument, readerNavigationOffset }
