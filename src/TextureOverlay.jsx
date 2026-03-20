import styles from './TextureOverlay.module.css'

/**
 * TextureOverlay — Step 3
 *
 * Five stacked absolute layers, each simulating a different film artefact.
 * All opacity/intensity knobs live as CSS variables in TextureOverlay.module.css.
 *
 * Layer map (bottom → top):
 *   1. grain       — feTurbulence fractalNoise tiled at 180 px → film grain + fine dust
 *   2. scratches   — directional feTurbulence, thresholded → sparse bright streaks
 *   3. vignette    — radial gradient → uneven light / burned edges
 *   4. hotspot     — warm off-centre radial glow → film-burn bright area
 *   5. imageTexture — inactive by default; set --texture-url to swap in a real image
 */
export default function TextureOverlay() {
  return (
    <div className={styles.overlay} aria-hidden="true">
      <div className={styles.coarseGrain}  />  {/* Type 1 — medium-scale film grain   */}
      <div className={styles.dustSpecks}   />  {/* Type 2 — tiny sparse white specks  */}
      <div className={styles.scratches}    />  {/* Type 3 — long vertical streaks     */}
      <div className={styles.lightLeak}    />  {/* Type 4 — warm horizontal bands     */}
      <div className={styles.halation}     />  {/* Type 5 — blurred organic bloom     */}
      <div className={styles.vignette}     />  {/* edge burn / uneven exposure        */}
      <div className={styles.imageTexture} />  {/* swap slot — off by default         */}
    </div>
  )
}
