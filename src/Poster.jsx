import styles from './Poster.module.css'
import texture1 from './assets/texture.png'
import texture2 from './assets/texture_2.png'
import texture3 from './assets/texture_3.png'
import texture4 from './assets/texture_4.png'
import texture5 from './assets/texture_5.png'
import texture6 from './assets/texture_6.png'
import texture7 from './assets/texture_7.png'
import smokeTexture from './assets/smoke_texture.jpg'
// Builds a single radial-gradient CSS string for one light source.
function gradientCSS({ x, y, r, inner, mid1, mid2, outer }) {
  return `radial-gradient(circle ${r}vh at ${x}% ${y}%, ${inner} 0%, ${mid1} 25%, ${mid2} 55%, ${outer} 80%, transparent 100%)`
}

// Deterministic per-layer twinkle timing so no two lights pulse in sync.
// duration: 2 – 5.5 s, delay: negative (starts mid-animation at a unique phase).
function twinkleTiming(stripIdx, gradIdx) {
  const duration = +(2 + (stripIdx * 1.7 + gradIdx * 1.3) % 3.5).toFixed(2)
  const delay    = +(-(stripIdx * 2.1 + gradIdx * 0.9 + 0.5) % duration).toFixed(2)
  return { duration, delay }
}

// ── Strip configuration ────────────────────────────────────────────────
// heightFrac : flex weight — controls relative height of each strip
// offset     : translateX shift applied to the strip itself
// gradients  : array of radial light sources rendered inside the strip
//   x, y     : position as % within the strip
//   r        : radius in vh
//   inner    : hottest / brightest centre colour
//   mid1     : first falloff colour
//   mid2     : second falloff colour
//   outer    : dark rim before transparent edge
// ──────────────────────────────────────────────────────────────────────
const STRIPS = [
  {
    heightFrac: 2.1,
    offset: '-3%',
    texture: texture3,
    gradients: [
      { x: 40, y:  5, r: 24, inner: '#ffffff', mid1: '#ffe066', mid2: '#f0a500', outer: '#a85000' },
      { x: 62, y: 95, r: 15, inner: '#fff5c0', mid1: '#ffc830', mid2: '#e08000', outer: '#7a3800' },
      { x: 20, y: 50, r:  9, inner: '#ffaa00', mid1: '#e86200', mid2: '#b8001f', outer: '#5c0010' },
    ],
  },
  {
    heightFrac: 0.7,
    offset: '-33%',
    texture: smokeTexture,
    textureOpacity: 0.375,
    gradients: [
      { x: 55, y: 20, r: 18, inner: '#fde8c8', mid1: '#ffaa00', mid2: '#d93a00', outer: '#5c0010' },
      { x: 30, y: 80, r: 11, inner: '#ffe066', mid1: '#f0a500', mid2: '#a85000', outer: '#3a1500' },
    ],
  },
  {
    heightFrac: 1.1,
    offset: '42%',
    texture: texture1,
    gradients: [
      { x: 25, y: 15, r: 16, inner: '#ffffff', mid1: '#ffe066', mid2: '#ffaa00', outer: '#a85000' },
      { x: 70, y: 30, r: 12, inner: '#fff5c0', mid1: '#f0a500', mid2: '#d93a00', outer: '#5c0010' },
      { x: 45, y: 75, r: 20, inner: '#ffaa00', mid1: '#e86200', mid2: '#b8001f', outer: '#3a0008' },
      { x: 85, y: 85, r:  8, inner: '#ffc830', mid1: '#e08000', mid2: '#7a3800', outer: '#1a0000' },
    ],
  },
  {
    heightFrac: 1.8,
    offset: '12%',
    width: '70%',
    texture: texture7,
    textureOpacity: 0.35,
    gradients: [
      { x: 50, y: 40, r: 28, inner: '#ffffff', mid1: '#ffe066', mid2: '#f0a500', outer: '#6b2800' },
    ],
  },
  {
    heightFrac: 0.6,
    offset: '60%',
    texture: texture3,
    gradients: [
      { x: 15, y: 50, r: 13, inner: '#fde8c8', mid1: '#ffc830', mid2: '#e86200', outer: '#5c0010' },
      { x: 55, y: 10, r: 10, inner: '#ffe066', mid1: '#f0a500', mid2: '#d93a00', outer: '#4a0010' },
      { x: 80, y: 70, r: 15, inner: '#fff5c0', mid1: '#ffaa00', mid2: '#a85000', outer: '#2d0800' },
    ],
  },
  {
    heightFrac: 1.2,
    offset: '-15%',
    texture: texture5,
    gradients: [
      { x: 35, y: 25, r: 19, inner: '#ffffff', mid1: '#ffe066', mid2: '#e08000', outer: '#7a3800' },
      { x: 65, y: 75, r: 13, inner: '#ffaa00', mid1: '#d93a00', mid2: '#b8001f', outer: '#3a0008' },
    ],
  },
  {
    heightFrac: 1.3,
    offset: '22%',
    texture: texture6,
    gradients: [
      { x: 48, y:  8, r: 17, inner: '#fff5c0', mid1: '#ffc830', mid2: '#e86200', outer: '#5c0010' },
      { x: 20, y: 60, r: 11, inner: '#ffe066', mid1: '#f0a500', mid2: '#a85000', outer: '#3a1500' },
      { x: 78, y: 45, r: 14, inner: '#ffffff', mid1: '#ffaa00', mid2: '#d93a00', outer: '#4a0010' },
    ],
  },
]

export default function Poster() {
  return (
    <article className={styles.poster} aria-label="Abstract gradient poster">
      <div className={styles.heroText} aria-label="Permu Bar">
        <p className={styles.heroEyebrow}>— est. 2025 —</p>
        <h1 className={styles.heroTitle}>Permu</h1>
        <p className={styles.heroSub}>Bar</p>
        <div className={styles.heroDivider} />
        <button className={styles.heroMenuBtn}>
          View Menu
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <polyline points="1,3.5 6,8.5 11,3.5" />
          </svg>
        </button>
      </div>
      <div className={styles.stripsContainer} style={{ left: '244px', top: '0' }}>
        {STRIPS.map((strip, i) => (
          <div
            key={i}
            className={styles.strip}
            style={{
              flex: strip.heightFrac,
              transform: `translateX(${strip.offset})`,
              ...(strip.width && { width: strip.width }),
            }}
          >
            <div className={styles.stripBase} />
            {strip.gradients.map((g, j) => {
              const { duration, delay } = twinkleTiming(i, j)
              return (
                <div
                  key={j}
                  className={styles.stripGradientLayer}
                  style={{
                    backgroundImage: gradientCSS(g),
                    animationDuration: `${duration}s`,
                    animationDelay: `${delay}s`,
                  }}
                />
              )
            })}
            <div
              className={styles.stripTextureOverlay}
              style={{
                backgroundImage: `url(${strip.texture})`,
                opacity: strip.textureOpacity ?? 0.75,
              }}
            />
            {strip.extraOverlays?.map((overlay, j) => (
              <div
                key={j}
                className={styles.stripTextureOverlayRotated}
                style={{
                  backgroundImage: `url(${overlay.texture})`,
                  transform: `rotate(${overlay.rotation}deg)`,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </article>
  )
}
