/**
 * HYPERFOCUS ARCADE hook. When this game is served inside the arcade, the
 * arcade injects window.HFZArcade (shared ⚡ Arcade Coins + trophies). Every
 * call here is a no-op when the bridge is absent, so standalone play is unchanged.
 */
type MotionPref = 'auto' | 'on' | 'off'

interface ArcadeSettings {
  reducedMotion: MotionPref
  sound: boolean
  highContrast: boolean
}

declare global {
  interface Window {
    HFZArcade?: {
      isArcade: boolean
      earn(game: 'vault' | 'brain' | 'superpower', amount: number, reason: string): number
      unlockTrophy(id: string): boolean
      getSettings(): ArcadeSettings
    }
  }
}

const bridge = () => (typeof window !== 'undefined' ? window.HFZArcade : undefined)

/** Crystals map 1:1 to Arcade Coins. */
export function arcadeEarn(amount: number, reason: string): void {
  try { bridge()?.earn('vault', amount, reason) } catch { /* never break the game */ }
}

export function arcadeTrophy(id: string): void {
  try { bridge()?.unlockTrophy(`vault:${id}`) } catch { /* never break the game */ }
}

/** Lobby settings, used only to seed a brand-new save. */
export function arcadeSettings(): ArcadeSettings | null {
  try { return bridge()?.getSettings() ?? null } catch { return null }
}
