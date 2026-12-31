// Pure Web Audio API tactical sound synthesizer (100% offline, zero external assets)

class TacticalSoundEngine {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /** Crisp 14ms mechanical tactile click transient */
  private playTactileClick(startOffset = 0, peakGain = 0.085) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1750, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.014);

    gain.gain.setValueAtTime(peakGain, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.018);
  }

  private playTone(
    freq: number,
    startOffset: number,
    duration: number,
    type: OscillatorType = 'sine',
    peakGain = 0.12
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** Universal crisp task completion: tactile click + clean emerald harmonic chime */
  playTaskComplete(muted: boolean) {
    if (muted) return;
    this.playTactileClick(0, 0.09);
    this.playTone(659.25, 0.012, 0.16, 'sine', 0.11);    // E5
    this.playTone(987.77, 0.068, 0.24, 'sine', 0.13);    // B5
    this.playTone(1318.51, 0.085, 0.28, 'triangle', 0.055); // E6 subtle shimmer
  }

  /** Subtle tactile uncheck click */
  playTaskUncheck(muted: boolean) {
    if (muted) return;
    this.playTactileClick(0, 0.05);
  }

  /** +30 XP: Conquistado solo — Tactile click + ascending major triad + octave */
  playConqueredSolo(muted: boolean) {
    if (muted) return;
    this.playTactileClick(0, 0.09);
    this.playTone(523.25, 0.012, 0.18, 'triangle', 0.12); // C5
    this.playTone(659.25, 0.075, 0.2, 'triangle', 0.12);  // E5
    this.playTone(783.99, 0.14, 0.24, 'sine', 0.13);      // G5
    this.playTone(1046.5, 0.21, 0.38, 'sine', 0.14);      // C6
  }

  /** +15 XP: Conquistado con pista — Tactile click + warm dual-note confirmation */
  playConqueredWithHint(muted: boolean) {
    if (muted) return;
    this.playTactileClick(0, 0.08);
    this.playTone(523.25, 0.012, 0.16, 'sine', 0.11); // C5
    this.playTone(783.99, 0.08, 0.28, 'sine', 0.13);  // G5
  }

  /** +5 XP: Bloqueado / Revisado — Disciplined tactical lock-in */
  playBlockedLogged(muted: boolean) {
    if (muted) return;
    this.playTactileClick(0, 0.07);
    this.playTone(329.63, 0.012, 0.15, 'sine', 0.1);     // E4
    this.playTone(392.0, 0.09, 0.24, 'triangle', 0.095); // G4
  }

  /** Modo Chill / Capítulo de Libro progresado — Tactile click + serene emerald chime */
  playChillProgress(muted: boolean) {
    if (muted) return;
    this.playTaskComplete(muted);
  }

  /** Minuto 5-7: Subtle radar ping */
  playMinute5Warning(muted: boolean) {
    if (muted) return;
    this.playTone(880.0, 0.0, 0.22, 'sine', 0.06);
    this.playTone(880.0, 0.28, 0.18, 'sine', 0.04);
  }

  /** Minuto 15 (límite agotado): Soft crimson dual-pulse cut-losses chime */
  playTimeLimitAlert(muted: boolean) {
    if (muted) return;
    this.playTone(349.23, 0.0, 0.22, 'triangle', 0.11); // F4
    this.playTone(293.66, 0.18, 0.32, 'triangle', 0.11); // D4
    this.playTone(349.23, 0.42, 0.35, 'sine', 0.095);    // F4
  }

  /** Bloque de 2 Horas cerrado: Tactile click + victory chord fanfare */
  playMissionBlockComplete(muted: boolean) {
    if (muted) return;
    this.playTactileClick(0, 0.095);
    this.playTone(392.0, 0.012, 0.2, 'triangle', 0.12); // G4
    this.playTone(523.25, 0.09, 0.22, 'triangle', 0.13); // C5
    this.playTone(659.25, 0.17, 0.26, 'sine', 0.13);     // E5
    this.playTone(783.99, 0.25, 0.4, 'sine', 0.14);      // G5
    this.playTone(1046.5, 0.25, 0.48, 'sine', 0.11);     // C6
  }

  /** Recompensa de Ajedrez desbloqueada (4/4 bloques completados): Royal Grandmaster Fanfare */
  playChessRewardUnlocked(muted: boolean) {
    if (muted) return;
    this.playTactileClick(0, 0.1);
    this.playTone(440.0, 0.012, 0.2, 'triangle', 0.12);   // A4
    this.playTone(554.37, 0.09, 0.22, 'triangle', 0.13);  // C#5
    this.playTone(659.25, 0.18, 0.25, 'sine', 0.14);      // E5
    this.playTone(880.0, 0.27, 0.42, 'sine', 0.15);       // A5
    this.playTone(1108.73, 0.35, 0.58, 'sine', 0.12);     // C#6
  }
}

export const soundEngine = new TacticalSoundEngine();
