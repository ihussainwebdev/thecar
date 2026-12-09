(function () {
  'use strict';

  const Native = window.AndroidBridge || null;
  function notifyEvent(type, payload) {
    if (Native && typeof Native.onEngineEvent === 'function') {
      try {
        Native.onEngineEvent(type, payload !== undefined ? String(payload) : '');
      } catch (e) {}
    }
  }
  function notifyTelemetry(score, combo, kmh, gear, rpm, distKm, oncoming, nearMisses) {
    if (Native && typeof Native.onTelemetry === 'function') {
      try {
        Native.onTelemetry(score, combo, kmh, gear, rpm, distKm, oncoming ? 1 : 0, nearMisses);
      } catch (e) {}
    }
  }
  let _lastLoadPct = -1;
  function emitLoadProgress(pct, stage) {
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    if (clamped < _lastLoadPct) return;
    _lastLoadPct = clamped;
    notifyEvent('loadProgress', JSON.stringify({ pct: clamped, stage: stage || 'INITIALIZING ENGINE...' }));
  }
  emitLoadProgress(8, 'INITIALIZING 3D ENGINE...');

  // =========================================================================
  // 1. REALISTIC PROCEDURAL FOLEY AUDIO ENGINE (PURE WEB AUDIO API - OFFLINE)
  // =========================================================================
  const audioMixer = {
    sfxVolume: 0.85,
    sfxMuted: false
  };

  class FoleyAudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.initialized = false;

      this.engineGain = null;
      this.engineFilter = null;
      this.engineOsc1 = null;
      this.engineOsc2 = null;
      this.engineOsc3 = null;
      this.engineOsc4 = null;
      this.osc3Gain = null;
      this.osc4Gain = null;
      this.pulseOsc = null;
      this.pulseDepth = null;
      this.pulseGain = null;
      this.intakeGain = null;
      this.intakeFilter = null;
      this.turboOsc = null;
      this.turboGain = null;
      this.lastThrottle = 0;
      this.lastFlutterTime = 0;
      this._topGearBlend = 0;

      this.tireGain = null;
      this.tireFilter = null;
      this.rainGain = null;
      this.rainFilter = null;

      this.hornOscA = null;
      this.hornOscB = null;
      this.hornGain = null;
      this.hornActive = false;
      this._lastAudioMs = 0;
      this._wasPaused = false;
    }

    init() {
      if (this.initialized) {
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return;
      }

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = audioMixer.sfxMuted ? 0 : audioMixer.sfxVolume;
      this.masterGain.connect(this.ctx.destination);

      const sampleRate = this.ctx.sampleRate;
      const bufferSize = sampleRate * 3;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.055;
        b6 = white * 0.115926;
      }
      this.noiseBuffer = noiseBuffer;
      this.rainFilter = null;
      this.rainGain = null;

      // 1. Wet Road Tire Roar & High-Speed Aero Wind Rush
      const tireSrc = this.ctx.createBufferSource();
      tireSrc.buffer = noiseBuffer;
      tireSrc.loop = true;

      this.tireFilter = this.ctx.createBiquadFilter();
      this.tireFilter.type = 'bandpass';
      this.tireFilter.frequency.value = 620;
      this.tireFilter.Q.value = 0.7;

      this.tireGain = this.ctx.createGain();
      this.tireGain.gain.value = 0.0;

      tireSrc.connect(this.tireFilter);
      this.tireFilter.connect(this.tireGain);
      this.tireGain.connect(this.masterGain);
      tireSrc.start();

      // 2. Twin-Turbo Inline-6 / V8 Combustion + Deep Race Exhaust Synthesizer
      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 200;
      this.engineFilter.Q.value = 1.05;

      this.exhaustGrowlFilter = this.ctx.createBiquadFilter();
      this.exhaustGrowlFilter.type = 'bandpass';
      this.exhaustGrowlFilter.frequency.value = 235;
      this.exhaustGrowlFilter.Q.value = 1.1;
      this.exhaustGrowlGain = this.ctx.createGain();
      this.exhaustGrowlGain.gain.value = 0.42;

      const shaper = this.ctx.createWaveShaper();
      const curve = new Float32Array(256);
      for (let i = 0; i < 256; i++) {
        const x = (i * 2) / 256 - 1;
        curve[i] = Math.tanh(x * 1.95);
      }
      shaper.curve = curve;

      this.pulseGain = this.ctx.createGain();
      this.pulseGain.gain.value = 0.82;

      this.pulseOsc = this.ctx.createOscillator();
      this.pulseOsc.type = 'sine';
      this.pulseOsc.frequency.value = 22;
      this.pulseDepth = this.ctx.createGain();
      this.pulseDepth.gain.value = 0.20;
      this.pulseOsc.connect(this.pulseDepth);
      this.pulseDepth.connect(this.pulseGain.gain);
      this.pulseOsc.start();

      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0.16;

      // 4 balanced race engine orders: Sub (0.5x), Primary Bark (1.0x), Straight-6 Fifth (1.5x), Smooth Octave (2.005x)
      this.engineOsc1 = this.ctx.createOscillator();
      this.engineOsc1.type = 'sawtooth';
      this.engineOsc1.frequency.value = 38;

      this.engineOsc2 = this.ctx.createOscillator();
      this.engineOsc2.type = 'triangle';
      this.engineOsc2.frequency.value = 57;

      this.engineOsc3 = this.ctx.createOscillator();
      this.engineOsc3.type = 'sine';
      this.engineOsc3.frequency.value = 19;

      this.engineOsc4 = this.ctx.createOscillator();
      this.engineOsc4.type = 'triangle';
      this.engineOsc4.frequency.value = 76;

      const osc2Gain = this.ctx.createGain();
      osc2Gain.gain.value = 0.62;
      this.osc3Gain = this.ctx.createGain();
      this.osc3Gain.gain.value = 0.88;
      this.osc4Gain = this.ctx.createGain();
      this.osc4Gain.gain.value = 0.16;

      this.engineOsc1.connect(this.engineFilter);
      this.engineOsc2.connect(osc2Gain);
      osc2Gain.connect(this.engineFilter);
      this.engineOsc3.connect(this.osc3Gain);
      this.osc3Gain.connect(this.engineFilter);
      this.engineOsc4.connect(this.osc4Gain);
      this.osc4Gain.connect(this.engineFilter);

      this.engineFilter.connect(shaper);
      shaper.connect(this.pulseGain);
      shaper.connect(this.exhaustGrowlFilter);
      this.exhaustGrowlFilter.connect(this.exhaustGrowlGain);
      this.exhaustGrowlGain.connect(this.pulseGain);
      this.pulseGain.connect(this.engineGain);
      this.engineGain.connect(this.masterGain);

      this.engineOsc1.start();
      this.engineOsc2.start();
      this.engineOsc3.start();
      this.engineOsc4.start();

      // Deep exhaust idle/throttle rumble + high-speed intake/race roar noise layer
      const intakeSrc = this.ctx.createBufferSource();
      intakeSrc.buffer = noiseBuffer;
      intakeSrc.loop = true;

      this.intakeFilter = this.ctx.createBiquadFilter();
      this.intakeFilter.type = 'bandpass';
      this.intakeFilter.frequency.value = 380;
      this.intakeFilter.Q.value = 0.95;

      this.intakeGain = this.ctx.createGain();
      this.intakeGain.gain.value = 0.0;

      intakeSrc.connect(this.intakeFilter);
      this.intakeFilter.connect(this.intakeGain);
      this.intakeGain.connect(this.masterGain);
      intakeSrc.start();

      // Twin-turbocharger compressor spool (subtle during acceleration, settles cleanly at top speed)
      this.turboOsc = this.ctx.createOscillator();
      this.turboOsc.type = 'sine';
      this.turboOsc.frequency.value = 1450;
      this.turboGain = this.ctx.createGain();
      this.turboGain.gain.value = 0.0;
      this.turboOsc.connect(this.turboGain);
      this.turboGain.connect(this.masterGain);
      this.turboOsc.start();

      // 3. Dual-Tone Automotive Fiamm Horn (415Hz + 520Hz)
      const hornFilter = this.ctx.createBiquadFilter();
      hornFilter.type = 'bandpass';
      hornFilter.frequency.value = 1150;
      hornFilter.Q.value = 1.1;

      const hornShaper = this.ctx.createWaveShaper();
      const hornCurve = new Float32Array(256);
      for (let i = 0; i < 256; i++) {
        const x = (i * 2) / 256 - 1;
        hornCurve[i] = Math.tanh(x * 3.0);
      }
      hornShaper.curve = hornCurve;

      this.hornGain = this.ctx.createGain();
      this.hornGain.gain.value = 0.0;

      this.hornOscA = this.ctx.createOscillator();
      this.hornOscA.type = 'sawtooth';
      this.hornOscA.frequency.value = 415;

      this.hornOscB = this.ctx.createOscillator();
      this.hornOscB.type = 'sawtooth';
      this.hornOscB.frequency.value = 520;

      this.hornOscA.connect(hornFilter);
      this.hornOscB.connect(hornFilter);
      hornFilter.connect(hornShaper);
      hornShaper.connect(this.hornGain);
      this.hornGain.connect(this.masterGain);

      this.hornOscA.start();
      this.hornOscB.start();

      this.lastPopTime = 0;
      this.initialized = true;
    }

    setVolume(vol, muted) {
      audioMixer.sfxVolume = Math.max(0, Math.min(1, vol));
      audioMixer.sfxMuted = !!muted;
      if (this.masterGain && this.ctx) {
        const target = audioMixer.sfxMuted ? 0 : audioMixer.sfxVolume;
        this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.03);
      }
    }

    setHorn(active) {
      if (!this.initialized || !this.ctx || !this.hornGain) return;
      if (this.hornActive === active) return;
      this.hornActive = active;
      const now = this.ctx.currentTime;
      if (active) {
        this.hornOscA.frequency.setValueAtTime(408, now);
        this.hornOscA.frequency.exponentialRampToValueAtTime(416, now + 0.04);
        this.hornOscB.frequency.setValueAtTime(512, now);
        this.hornOscB.frequency.exponentialRampToValueAtTime(522, now + 0.04);
        this.hornGain.gain.setTargetAtTime(0.26, now, 0.015);
      } else {
        this.hornGain.gain.setTargetAtTime(0.0, now, 0.025);
      }
    }

    playExhaustPop(strength) {
      if (!this.initialized || !this.ctx || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;
      if (now - (this.lastPopTime || 0) < 0.09) return;
      this.lastPopTime = now;
      const s = Math.max(0.4, Math.min(1.2, strength || 0.85));

      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(165 + Math.random() * 55, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.075);
      g.gain.setValueAtTime(0.20 * s, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.09);

      const nSrc = this.ctx.createBufferSource();
      nSrc.buffer = this.noiseBuffer;
      const nFilt = this.ctx.createBiquadFilter();
      nFilt.type = 'bandpass';
      nFilt.frequency.value = 520 + Math.random() * 360;
      nFilt.Q.value = 1.6;
      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.32 * s, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      nSrc.connect(nFilt);
      nFilt.connect(nGain);
      nGain.connect(this.masterGain);
      nSrc.start(now, Math.random() * 1.5, 0.07);
    }

    playShiftClunk() {
      if (!this.initialized || !this.ctx) return;
      const now = this.ctx.currentTime;
      // DSG / ZF8 sports gearshift ignition-cut bark + driveline thump
      if (this.engineGain) {
        this.engineGain.gain.setTargetAtTime(0.05, now, 0.008);
        this.engineGain.gain.setTargetAtTime(0.26, now + 0.048, 0.025);
      }
      this.playExhaustPop(0.95);
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115, now);
      osc.frequency.exponentialRampToValueAtTime(34, now + 0.11);
      g.gain.setValueAtTime(0.24, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.13);
    }

    playImpactBump() {
      if (!this.initialized || !this.ctx) return;
      const now = this.ctx.currentTime;
      const sub = this.ctx.createOscillator();
      const subG = this.ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(125, now);
      sub.frequency.exponentialRampToValueAtTime(28, now + 0.22);
      subG.gain.setValueAtTime(0.42, now);
      subG.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      sub.connect(subG);
      subG.connect(this.masterGain);
      sub.start(now);
      sub.stop(now + 0.25);

      if (this.noiseBuffer) {
        const scr = this.ctx.createBufferSource();
        scr.buffer = this.noiseBuffer;
        const filt = this.ctx.createBiquadFilter();
        filt.type = 'bandpass';
        filt.frequency.setValueAtTime(920, now);
        filt.frequency.exponentialRampToValueAtTime(240, now + 0.22);
        filt.Q.value = 1.2;
        const sg = this.ctx.createGain();
        sg.gain.setValueAtTime(0.38, now);
        sg.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        scr.connect(filt);
        filt.connect(sg);
        sg.connect(this.masterGain);
        scr.start(now, Math.random() * 1.2, 0.25);
      }
    }

    playTurboFlutter(rpmNorm) {
      if (!this.initialized || !this.ctx) return;
      const now = this.ctx.currentTime;
      if (now - this.lastFlutterTime < 0.42) return;
      this.lastFlutterTime = now;

      for (let i = 0; i < 3; i++) {
        const t = now + i * 0.064;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(2200 + rpmNorm * 1150 - i * 280, t);
        osc.frequency.exponentialRampToValueAtTime(1050, t + 0.052);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.036 * rpmNorm * (1 - i * 0.25), t + 0.011);
        g.gain.exponentialRampToValueAtTime(0.0008, t + 0.056);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 0.06);
      }
      if (rpmNorm > 0.52) {
        this.playExhaustPop(0.75 * rpmNorm);
      }
    }

    update(speedMps, rpm, throttle, isPaused, nowMs, gear, gearMode) {
      if (!this.initialized || !this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const mutedOrPaused = isPaused || audioMixer.sfxMuted || audioMixer.sfxVolume <= 0.001;
      if (mutedOrPaused) {
        if (!this._wasPaused) {
          this._wasPaused = true;
          const now = this.ctx.currentTime;
          this.engineGain.gain.setTargetAtTime(0.0, now, 0.08);
          this.tireGain.gain.setTargetAtTime(0.0, now, 0.08);
          this.intakeGain.gain.setTargetAtTime(0.0, now, 0.08);
          this.turboGain.gain.setTargetAtTime(0.0, now, 0.08);
        }
        return;
      }
      this._wasPaused = false;

      const tMs = nowMs || performance.now();
      const speedRatio = Math.min(1.0, Math.max(0.0, speedMps / 68.0));
      const rpmNorm = Math.min(1.0, Math.max(0.0, (rpm - 850) / 6400));

      if (this.lastThrottle > 0.55 && throttle < 0.12 && rpmNorm > 0.42) {
        this.playTurboFlutter(rpmNorm);
      } else if (throttle < 0.05 && rpmNorm > 0.56 && Math.random() < 0.05) {
        this.playExhaustPop(0.55 + rpmNorm * 0.35);
      }
      this.lastThrottle = throttle;

      // Throttle continuous AudioParam IPC scheduling to ~26Hz with smooth hardware interpolation
      if (tMs - this._lastAudioMs < 38) return;
      this._lastAudioMs = tMs;

      const now = this.ctx.currentTime;
      const inTopGear = (gear || 1) >= 6;
      const topTarget = inTopGear ? Math.min(1.0, Math.max(0.0, (speedRatio - 0.78) / 0.22)) : 0.0;
      this._topGearBlend += (topTarget - this._topGearBlend) * 0.18;
      const topCalm = this._topGearBlend;
      const isAutoTopCruise = inTopGear && gearMode !== 'manual' && topCalm > 0.2;

      // BMW TwinPower Race Firing Cadence: rich low-end growl (~34 Hz idle) climbing into smooth ~158 Hz top-end roar (never shrill buzzer)
      const baseFreq = 34 + Math.pow(rpmNorm, 1.04) * 124;
      this.engineOsc1.frequency.setTargetAtTime(baseFreq, now, 0.048);
      this.engineOsc2.frequency.setTargetAtTime(baseFreq * 1.5, now, 0.048);
      this.engineOsc3.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.048);
      this.engineOsc4.frequency.setTargetAtTime(baseFreq * 2.005, now, 0.048);

      // Keep cylinder firing chop strictly in low/mid RPM so high RPM & top speed never produce metallic AM buzz
      this.pulseOsc.frequency.setTargetAtTime(Math.min(48, Math.max(12, rpm / 44)), now, 0.055);
      const pulseAmt = Math.max(0.015, 0.20 * (1.0 - Math.max(0.0, rpmNorm - 0.22) * 1.45)) * (1.0 - topCalm * 0.65);
      if (this.pulseDepth) {
        this.pulseDepth.gain.setTargetAtTime(pulseAmt, now, 0.06);
      }

      // Boost deep sub & warm exhaust body at full speed while smoothing upper harmonic edge
      if (this.osc3Gain) {
        this.osc3Gain.gain.setTargetAtTime(0.84 + topCalm * 0.34 + throttle * 0.12, now, 0.065);
      }
      const upperHarmonic = (0.10 + throttle * 0.14 + rpmNorm * 0.08) * (1.0 - topCalm * 0.52);
      this.osc4Gain.gain.setTargetAtTime(upperHarmonic, now, 0.055);

      const filterCeiling = isAutoTopCruise ? (185 + rpmNorm * 440 + throttle * 165) : (180 + rpmNorm * 560 + throttle * 235);
      this.engineFilter.frequency.setTargetAtTime(filterCeiling, now, 0.055);

      this.exhaustGrowlFilter.frequency.setTargetAtTime(195 + rpmNorm * 310 + throttle * 95 - topCalm * 45, now, 0.06);
      this.exhaustGrowlGain.gain.setTargetAtTime(0.32 + throttle * 0.30 + topCalm * 0.14, now, 0.06);
      this.engineGain.gain.setTargetAtTime(0.16 + rpmNorm * 0.14 + throttle * 0.10 + topCalm * 0.03, now, 0.055);

      // Deep induction + aerodynamic race roar swells naturally with speed
      this.intakeFilter.frequency.setTargetAtTime(290 + rpmNorm * 540 + topCalm * 120, now, 0.065);
      this.intakeGain.gain.setTargetAtTime(throttle * (0.04 + rpmNorm * 0.11 + topCalm * 0.05), now, 0.065);

      // Turbo whistle active during lower-gear hard spooling, smoothly fades out once cruising at top speed
      this.turboOsc.frequency.setTargetAtTime(1320 + rpmNorm * 1450, now, 0.075);
      const spoolPresence = Math.max(0, rpmNorm - 0.32) * (1.0 - topCalm * 0.78);
      this.turboGain.gain.setTargetAtTime(spoolPresence * 0.015 * (0.35 + throttle * 0.65), now, 0.08);

      // Speed-based aero wind rush + wet tire hiss
      const tireCutoff = 420 + speedRatio * 1480;
      const tireVol = Math.min(0.28, Math.pow(speedRatio, 1.15) * 0.24);
      this.tireFilter.frequency.setTargetAtTime(tireCutoff, now, 0.08);
      this.tireGain.gain.setTargetAtTime(tireVol, now, 0.08);
    }

    playWiperSweep(fastMode) {
      if (!this.initialized || !this.ctx) return;
      const now = this.ctx.currentTime;
      const dur = fastMode ? 0.18 : 0.26;

      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(88, now + dur);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(320, now);
      filter.Q.value = 3.2;

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + dur * 0.25);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    playDopplerWhoosh(relSpeed, oncoming) {
      if (!this.initialized || !this.ctx) return;
      const now = this.ctx.currentTime;
      const intensity = Math.min(1.0, Math.max(0.28, relSpeed / 52));

      // Realistic engine Doppler hum sweep + aerodynamic air displacement rush
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      const startFreq = oncoming ? (310 + intensity * 220) : (210 + intensity * 160);
      const endFreq = oncoming ? 78 : 62;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.36);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(850 + intensity * 950, now);
      filter.frequency.exponentialRampToValueAtTime(150, now + 0.36);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22 * intensity, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.40);

      if (this.noiseBuffer) {
        const wSrc = this.ctx.createBufferSource();
        wSrc.buffer = this.noiseBuffer;
        const wFilt = this.ctx.createBiquadFilter();
        wFilt.type = 'bandpass';
        wFilt.frequency.setValueAtTime(oncoming ? 1500 : 1050, now);
        wFilt.frequency.exponentialRampToValueAtTime(220, now + 0.34);
        wFilt.Q.value = 1.1;
        const wGain = this.ctx.createGain();
        wGain.gain.setValueAtTime(0.001, now);
        wGain.gain.linearRampToValueAtTime(0.38 * intensity, now + 0.075);
        wGain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
        wSrc.connect(wFilt);
        wFilt.connect(wGain);
        wGain.connect(this.masterGain);
        wSrc.start(now, Math.random() * 1.2, 0.38);
      }
    }

    playCrash() {
      if (!this.initialized || !this.ctx) return;
      const now = this.ctx.currentTime;
      this.setHorn(false);

      const subOsc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(145, now);
      subOsc.frequency.exponentialRampToValueAtTime(24, now + 0.60);
      subGain.gain.setValueAtTime(0.62, now);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      subOsc.connect(subGain);
      subGain.connect(this.masterGain);
      subOsc.start(now);
      subOsc.stop(now + 0.68);

      // Metallic crunch + shattered glass burst
      const bufLen = Math.floor(this.ctx.sampleRate * 0.78);
      const buf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
      const out = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) {
        out[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.19));
      }
      const src = this.ctx.createBufferSource();
      src.buffer = buf;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(780, now);
      filter.frequency.exponentialRampToValueAtTime(220, now + 0.55);
      filter.Q.value = 0.85;
      const cGain = this.ctx.createGain();
      cGain.gain.setValueAtTime(0.56, now);
      cGain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
      src.connect(filter);
      filter.connect(cGain);
      cGain.connect(this.masterGain);
      src.start(now);

      if (this.noiseBuffer) {
        const gSrc = this.ctx.createBufferSource();
        gSrc.buffer = this.noiseBuffer;
        const gFilt = this.ctx.createBiquadFilter();
        gFilt.type = 'highpass';
        gFilt.frequency.value = 2800;
        const gGain = this.ctx.createGain();
        gGain.gain.setValueAtTime(0.34, now + 0.02);
        gGain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        gSrc.connect(gFilt);
        gFilt.connect(gGain);
        gGain.connect(this.masterGain);
        gSrc.start(now + 0.02, 0.2, 0.45);
      }
    }
  }

  const audioEngine = new FoleyAudioEngine();

  // =========================================================================
  // 2. GAME STATE
  // =========================================================================
  const LANE_CENTERS = [-5.4, -1.8, 1.8, 5.4];
  const ONCOMING_LANES = [0, 1];
  const SAME_DIR_LANES = [2, 3];
  const ROAD_WIDTH = 16.4;

  const state = {
    mode: 'START',
    pausedBySettings: false,
    isTouchDevice: true,
    playerX: 1.8,
    playerVx: 0,
    steerAngle: 0,
    analogSteer: null, // null when using digital arrows; -1..1 when using Wheel or Tilt
    speed: 0,
    rpm: 900,
    gear: 1,
    distance: 0,
    score: 0,
    combo: 1.0,
    comboTimer: 0,
    nearMissCount: 0,
    wiperMode: 0,
    wiperPhase: 0,
    lightMode: 1, // 0 = OFF, 1 = LOW BEAM, 2 = HIGH BEAM
    cameraView: 'chase', // 'cockpit' | 'chase' | 'chase_close' (starts outside!)
    chaseCamX: 1.8,
    chaseCamY: 3.30,
    chaseCamZ: 6.75,
    frontSteerAngle: 0,
    wheelRollAngle: 0,
    hornPressed: false,
    dipperFlashTimer: 0,
    exhaustFlashTimer: 0,
    slowMoTimer: 0,
    crashT: 0,
    crashCar: null,
    shake: 0,
    roadScroll: 0,
    studioPreview: false,
    custom: {
      carColor: '#0b1220',
      rainLevel: 0,
      gearMode: 'auto',
      glassTint: 'smoke'
    },
    keys: {
      up: false,
      down: false,
      left: false,
      right: false,
      brake: false
    }
  };

  function showToast(text, kind) {
    notifyEvent('toast', JSON.stringify({ text: text, kind: kind || 'info' }));
  }

  // =========================================================================
  // 3. THREE.JS SCENE, RENDERER & EXPONENTIAL MIDNIGHT FOG
  // =========================================================================
  const container = document.getElementById('canvas-container');
  const crashFlashEl = document.getElementById('crash-flash');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x040814);
  scene.fog = new THREE.FogExp2(0x040814, 0.0022);

  const camera = new THREE.PerspectiveCamera(
    54,
    window.innerWidth / window.innerHeight,
    0.08,
    420
  );
  const CABIN_EYE_Y = 1.32;
  const CABIN_EYE_Z = 0.22;
  camera.position.set(state.chaseCamX, state.chaseCamY, state.chaseCamZ);
  camera.lookAt(state.playerX, -0.76, -13.5);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    stencil: false,
    alpha: false
  });
  renderer.shadowMap.enabled = false;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.10;
  container.appendChild(renderer.domElement);

  const maxGPUAniso = Math.min(
    16,
    (renderer.capabilities && typeof renderer.capabilities.getMaxAnisotropy === 'function')
      ? (renderer.capabilities.getMaxAnisotropy() || 8)
      : 8
  );

  // All presets lock >=1.05 pixelRatio (clamped to native DPR), >=4x anisotropy & normal-mapped tarmac so graphics stay crisp without GPU overload!
  const QUALITY_PRESETS = {
    low:    { pixelRatio: 1.05, aniso: Math.min(4, maxGPUAniso), mirrorEvery: 6, mirrorScale: 0.50, clusterEvery: 5, rainScale: 0.55, roadNormal: true },
    medium: { pixelRatio: 1.18, aniso: Math.min(6, maxGPUAniso), mirrorEvery: 4, mirrorScale: 0.62, clusterEvery: 4, rainScale: 0.80, roadNormal: true },
    high:   { pixelRatio: 1.32, aniso: Math.min(8, maxGPUAniso), mirrorEvery: 3, mirrorScale: 0.72, clusterEvery: 3, rainScale: 1.00, roadNormal: true },
    ultra:  { pixelRatio: 1.65, aniso: maxGPUAniso,              mirrorEvery: 2, mirrorScale: 0.90, clusterEvery: 2, rainScale: 1.00, roadNormal: true }
  };
  let qualityName = 'high';
  let qualityCfg = QUALITY_PRESETS.high;
  let autoQuality = true;

  (function buildNightEnvironment() {
    try {
      if (!THREE.PMREMGenerator) return;
      const envScene = new THREE.Scene();
      const R = 60;
      const dome = new THREE.SphereGeometry(R, 24, 12);
      const pa = dome.attributes.position;
      const cols = new Float32Array(pa.count * 3);
      for (let i = 0; i < pa.count; i++) {
        const h = pa.getY(i) / R;
        let r, g, b;
        if (h >= 0) {
          const t = Math.pow(h, 0.50);
          const horizonSheen = Math.exp(-h * 11.0);
          r = (0.028 + (0.005 - 0.028) * t) + horizonSheen * 0.040;
          g = (0.044 + (0.010 - 0.044) * t) + horizonSheen * 0.038;
          b = (0.092 + (0.024 - 0.092) * t) + horizonSheen * 0.052;
        } else {
          const t = Math.pow(-h, 0.55);
          r = 0.009 + (0.002 - 0.009) * t;
          g = 0.013 + (0.003 - 0.013) * t;
          b = 0.022 + (0.005 - 0.022) * t;
        }
        cols[i * 3] = r;
        cols[i * 3 + 1] = g;
        cols[i * 3 + 2] = b;
      }
      dome.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      envScene.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));

      const panel = (w, h, hex, k, x, y, z) => {
        const m = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h),
          new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), side: THREE.DoubleSide })
        );
        m.position.set(x, y, z);
        m.lookAt(0, 0, 0);
        envScene.add(m);
      };
      // Crisp overhead highway lamp ribbons & cool moonlight key for razor-sharp automotive clearcoat reflections
      for (let k = -2; k <= 2; k++) {
        panel(14, 0.95, 0xffd99e, 1.35, -24, 15.0, k * 14);
        panel(14, 0.95, 0xffd99e, 1.35, 24, 15.0, k * 14);
      }
      panel(32, 2.4, 0xc8deff, 0.82, -8, 28, -42);
      panel(30, 1.8, 0x95bcf5, 0.65, 0, 14, 42);
      panel(16, 1.6, 0xde3b3b, 0.24, 0, 4.5, 48);
      panel(36, 36, 0x0c1933, 0.28, 0, 56, 0);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envRT = pmrem.fromScene(envScene, 0.009);
      scene.environment = envRT.texture;
      pmrem.dispose();
      envScene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
    } catch (e) {}
  })();

  const cabinAmbient = new THREE.AmbientLight(0x1f304d, 0.28);
  scene.add(cabinAmbient);

  const nightSkyHemi = new THREE.HemisphereLight(0x5b82c8, 0x070a12, 0.46);
  scene.add(nightSkyHemi);

  // Moonlight key + subtle grazing rear rim so metallic body curves have crisp depth without flat washout
  const moonKeyLight = new THREE.DirectionalLight(0xb8d4ff, 0.72);
  moonKeyLight.position.set(-14, 24, -14);
  scene.add(moonKeyLight);

  const rearRimLight = new THREE.DirectionalLight(0x8db2f0, 0.34);
  rearRimLight.position.set(15, 18, 22);
  scene.add(rearRimLight);

  // =========================================================================
  // 4. ULTRA-REALISTIC PROCEDURAL ROAD & ENVIRONMENT TEXTURES
  // =========================================================================
  function createHighwayRoadTextures() {
    const w = 1024;
    const h = 1024;

    const mapCanvas = document.createElement('canvas');
    mapCanvas.width = w;
    mapCanvas.height = h;
    const mCtx = mapCanvas.getContext('2d');

    // Readable weathered dark-slate bitumen base (never crushed to pure black under ACES)
    mCtx.fillStyle = '#242934';
    mCtx.fillRect(0, 0, w, h);

    // Seamless tileable 2D value-noise FBM for authentic porous stone-aggregate bitumen
    const nW = 512;
    const nH = 512;
    const heightBuf = new Float32Array(nW * nH);
    let seed = 1337;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const hash2 = (ix, iy, px, py) => {
      const wx = ((ix % px) + px) % px;
      const wy = ((iy % py) + py) % py;
      let h = (wx * 374761393 + wy * 668265263 + 1442695041) | 0;
      h = Math.imul(h ^ (h >>> 13), 1274126177);
      return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
    };
    const tileNoise = (u, v, periodX, periodY) => {
      const fx = u * periodX;
      const fy = v * periodY;
      const ix = Math.floor(fx);
      const iy = Math.floor(fy);
      const tx = fx - ix;
      const ty = fy - iy;
      const sx = tx * tx * (3 - 2 * tx);
      const sy = ty * ty * (3 - 2 * ty);
      const n00 = hash2(ix, iy, periodX, periodY);
      const n10 = hash2(ix + 1, iy, periodX, periodY);
      const n01 = hash2(ix, iy + 1, periodX, periodY);
      const n11 = hash2(ix + 1, iy + 1, periodX, periodY);
      const nx0 = n00 + (n10 - n00) * sx;
      const nx1 = n01 + (n11 - n01) * sx;
      return nx0 + (nx1 - nx0) * sy;
    };

    for (let y = 0; y < nH; y++) {
      const v = y / nH;
      for (let x = 0; x < nW; x++) {
        const u = x / nW;
        // Clean highway tarmac micro-aggregate without lumpy brown/grey blotches
        const subtleVar = tileNoise(u, v, 8, 8) * 0.06 + tileNoise(u + 0.37, v + 0.19, 16, 16) * 0.05;
        const medGrain = tileNoise(u, v, 56, 56) * 0.18 + tileNoise(u, v, 128, 128) * 0.16;
        const grit = (rand() - 0.5) * 0.18;
        const pebble = rand() > 0.94 ? (0.06 + rand() * 0.12) : 0.0;
        heightBuf[y * nW + x] = 0.36 + subtleVar + medGrain + grit + pebble;
      }
    }

    // Pre-baked seamless 256x256 puddle noise texture (replaces 8x per-pixel GLSL hashes for huge GPU speedup!)
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 256;
    pCanvas.height = 256;
    const pCtx = pCanvas.getContext('2d');
    const pImg = pCtx.createImageData(256, 256);
    const pd = pImg.data;
    for (let y = 0; y < 256; y++) {
      const v = y / 256;
      for (let x = 0; x < 256; x++) {
        const u = x / 256;
        const pn = tileNoise(u, v, 6, 6) * 0.65 + tileNoise(u, v, 14, 14) * 0.35;
        const pv = Math.max(0, Math.min(255, Math.round(pn * 255)));
        const pi = (y * 256 + x) * 4;
        pd[pi] = pv;
        pd[pi + 1] = pv;
        pd[pi + 2] = pv;
        pd[pi + 3] = 255;
      }
    }
    pCtx.putImageData(pImg, 0, 0);
    const puddleNoiseTex = new THREE.CanvasTexture(pCanvas);
    puddleNoiseTex.wrapS = THREE.RepeatWrapping;
    puddleNoiseTex.wrapT = THREE.RepeatWrapping;
    puddleNoiseTex.minFilter = THREE.LinearFilter;
    puddleNoiseTex.magFilter = THREE.LinearFilter;

    // Crisp shoulder rumble grooves on outer road margins
    for (let y = 0; y < nH; y++) {
      const groove = Math.sin((y / nH) * Math.PI * 2 * 28) > 0.25 ? -0.32 : 0.10;
      for (let x = 14; x < 24; x++) heightBuf[y * nW + x] += groove;
      for (let x = nW - 24; x < nW - 14; x++) heightBuf[y * nW + x] += groove;
    }

    // Paint clean, cohesive midnight asphalt albedo (sRGB 18..44 with fine mineral flecks, zero blotches)
    const mImg = mCtx.getImageData(0, 0, w, h);
    const md = mImg.data;
    for (let y = 0; y < h; y++) {
      const ny = (y >> 1) & (nH - 1);
      for (let x = 0; x < w; x++) {
        const nx = (x >> 1) & (nW - 1);
        const hVal = heightBuf[ny * nW + nx];
        const micro = (rand() - 0.5) * 6;
        const mineralSpark = hVal > 0.68 ? 6 : 0;
        const base = 26 + (hVal - 0.5) * 14 + micro + mineralSpark;
        const idx = (y * w + x) * 4;
        md[idx] = Math.max(16, Math.min(44, base));
        md[idx + 1] = Math.max(18, Math.min(48, base + 2));
        md[idx + 2] = Math.max(22, Math.min(54, base + 5));
        md[idx + 3] = 255;
      }
    }
    mCtx.putImageData(mImg, 0, 0);

    // Exact alignment with ROAD_WIDTH = 16.4m and LANE_CENTERS = [-5.4, -1.8, 1.8, 5.4] (3.6m lanes)
    const laneCentersPx = [175, 400, 624, 849];
    laneCentersPx.forEach((lx) => {
      [-34, 34].forEach((wheelOff) => {
        const wx = lx + wheelOff;
        const grad = mCtx.createLinearGradient(wx - 28, 0, wx + 28, 0);
        grad.addColorStop(0.0, 'rgba(16,20,27,0)');
        grad.addColorStop(0.5, 'rgba(14,17,24,0.42)');
        grad.addColorStop(1.0, 'rgba(16,20,27,0)');
        mCtx.fillStyle = grad;
        mCtx.fillRect(wx - 28, 0, 56, h);
      });
    });

    // Subtle longitudinal asphalt paving seam & transverse bitumen expansion joints
    mCtx.strokeStyle = 'rgba(14, 17, 23, 0.68)';
    mCtx.lineWidth = 3;
    [287, 512, 737].forEach((sx) => {
      mCtx.beginPath();
      mCtx.moveTo(sx, 0);
      mCtx.lineTo(sx, h);
      mCtx.stroke();
    });
    mCtx.lineWidth = 2;
    [180, 690].forEach((jy) => {
      mCtx.beginPath();
      mCtx.moveTo(40, jy);
      for (let x = 80; x <= w - 40; x += 64) {
        mCtx.lineTo(x, jy + (rand() - 0.5) * 6);
      }
      mCtx.stroke();
    });

    // Helper for weathered thermoplastic highway paint (with subtle aggregate grit)
    function drawRoadStripe(x, y, sw, sh, color) {
      mCtx.fillStyle = color;
      mCtx.fillRect(x, y, sw, sh);
      mCtx.fillStyle = 'rgba(28, 34, 45, 0.24)';
      const count = Math.floor((sw * sh) / 28);
      for (let i = 0; i < count; i++) {
        mCtx.fillRect(x + rand() * sw, y + rand() * sh, 2, 2);
      }
    }

    // Outer shoulder solid lines (Amber left, Crisp White right)
    drawRoadStripe(56, 0, 12, h, 'rgba(245, 168, 28, 0.92)');
    drawRoadStripe(w - 68, 0, 12, h, 'rgba(235, 240, 248, 0.92)');

    // Center double yellow highway divider
    drawRoadStripe(w * 0.5 - 14, 0, 9, h, 'rgba(250, 185, 25, 0.95)');
    drawRoadStripe(w * 0.5 + 5, 0, 9, h, 'rgba(250, 185, 25, 0.95)');

    // Dashed lane dividers at -3.6m (287px) and +3.6m (737px)
    for (let y = 32; y < h; y += 256) {
      drawRoadStripe(287 - 5, y, 10, 132, 'rgba(234, 240, 248, 0.90)');
      drawRoadStripe(737 - 5, y, 10, 132, 'rgba(234, 240, 248, 0.90)');
    }

    // Roughness map: glossy wet tire tracks vs gritty grainy road crown
    const roughCanvas = document.createElement('canvas');
    roughCanvas.width = 512;
    roughCanvas.height = 512;
    const rCtx = roughCanvas.getContext('2d');
    rCtx.fillStyle = '#929292';
    rCtx.fillRect(0, 0, 512, 512);

    [87, 200, 312, 425].forEach((lx) => {
      [-17, 17].forEach((off) => {
        const gx = lx + off;
        const g = rCtx.createLinearGradient(gx - 22, 0, gx + 22, 0);
        g.addColorStop(0.0, 'rgba(146,146,146,0)');
        g.addColorStop(0.5, 'rgba(48,48,48,0.88)');
        g.addColorStop(1.0, 'rgba(146,146,146,0)');
        rCtx.fillStyle = g;
        rCtx.fillRect(gx - 22, 0, 44, 512);
      });
    });

    for (let i = 0; i < 28; i++) {
      const px = rand() * 512;
      const py = rand() * 512;
      const rx = 20 + rand() * 44;
      const ry = 48 + rand() * 110;
      const pGrad = rCtx.createRadialGradient(px, py, 2, px, py, Math.max(rx, ry));
      pGrad.addColorStop(0.0, 'rgba(34, 34, 34, 0.66)');
      pGrad.addColorStop(0.6, 'rgba(74, 74, 74, 0.32)');
      pGrad.addColorStop(1.0, 'rgba(146, 146, 146, 0)');
      rCtx.fillStyle = pGrad;
      rCtx.beginPath();
      rCtx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2);
      rCtx.fill();
    }

    // Single crisp 3x3 pass so porous stone facets remain sharp up close!
    const smoothBuf = new Float32Array(nW * nH);
    for (let y = 0; y < nH; y++) {
      const ym = (y - 1 + nH) % nH;
      const yp = (y + 1) % nH;
      for (let x = 0; x < nW; x++) {
        const xm = (x - 1 + nW) % nW;
        const xp = (x + 1) % nW;
        smoothBuf[y * nW + x] = (
          heightBuf[ym * nW + xm] + heightBuf[ym * nW + x] + heightBuf[ym * nW + xp] +
          heightBuf[y * nW + xm]  + heightBuf[y * nW + x] * 3.0 + heightBuf[y * nW + xp] +
          heightBuf[yp * nW + xm] + heightBuf[yp * nW + x] + heightBuf[yp * nW + xp]
        ) * 0.0909;
      }
    }

    // Crisp Sobel Normal Map tiled tightly (4, 72) for razor-sharp close-up tarmac texture
    const normCanvas = document.createElement('canvas');
    normCanvas.width = nW;
    normCanvas.height = nH;
    const nCtx = normCanvas.getContext('2d');
    const nImg = nCtx.createImageData(nW, nH);
    const nd = nImg.data;
    const strength = 1.05;
    for (let y = 0; y < nH; y++) {
      const ym = (y - 1 + nH) % nH;
      const yp = (y + 1) % nH;
      for (let x = 0; x < nW; x++) {
        const xm = (x - 1 + nW) % nW;
        const xp = (x + 1) % nW;
        const dx = (smoothBuf[y * nW + xp] - smoothBuf[y * nW + xm]) * strength;
        const dy = (smoothBuf[yp * nW + x] - smoothBuf[ym * nW + x]) * strength;
        const invLen = 1.0 / Math.sqrt(dx * dx + dy * dy + 1.0);
        const idx = (y * nW + x) * 4;
        nd[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
        nd[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
        nd[idx + 2] = Math.round((invLen * 0.5 + 0.5) * 255);
        nd[idx + 3] = 255;
      }
    }
    nCtx.putImageData(nImg, 0, 0);

    const wrapTex = (canvas, rx, ry, isColor) => {
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(rx, ry);
      tex.anisotropy = maxGPUAniso;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      if (isColor) tex.encoding = THREE.sRGBEncoding;
      return tex;
    };

    return {
      map: wrapTex(mapCanvas, 1, 18, true),
      roughnessMap: wrapTex(roughCanvas, 1, 18, false),
      normalMap: wrapTex(normCanvas, 4, 72, false),
      puddleTex: puddleNoiseTex
    };
  }

  function createShoulderTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(256, 256);
    const d = img.data;
    let s = 4242;
    for (let y = 0; y < 256; y++) {
      for (let x = 0; x < 256; x++) {
        const edge = Math.abs(x - 128) / 128; // 0 center .. 1 near road
        const base = 3 + edge * edge * 10;
        s = (s * 1664525 + 1013904223) >>> 0;
        const grit = ((s >>> 24) / 255 - 0.5) * (edge > 0.65 ? 7 : 3);
        const v = Math.max(2, Math.min(24, (base + grit) | 0));
        const i = (y * 256 + x) * 4;
        d[i] = v;
        d[i + 1] = v + 2;
        d[i + 2] = v + 5;
        d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, 24);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = maxGPUAniso;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  }

  function createRadialGlowTexture(innerRgba, midRgba) {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0.0, innerRgba);
    g.addColorStop(0.38, midRgba);
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  function createReflectionStreakTexture(coreRgba, edgeRgba) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 256;
    const ctx = c.getContext('2d');
    const vGrad = ctx.createLinearGradient(0, 0, 0, 256);
    vGrad.addColorStop(0.0, 'rgba(0,0,0,0)');
    vGrad.addColorStop(0.18, coreRgba);
    vGrad.addColorStop(0.55, edgeRgba);
    vGrad.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, 64, 256);

    ctx.globalCompositeOperation = 'destination-in';
    const hGrad = ctx.createLinearGradient(0, 0, 64, 0);
    hGrad.addColorStop(0.0, 'rgba(0,0,0,0)');
    hGrad.addColorStop(0.5, 'rgba(255,255,255,1)');
    hGrad.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = hGrad;
    ctx.fillRect(0, 0, 64, 256);
    return new THREE.CanvasTexture(c);
  }

  const roadTextures = createHighwayRoadTextures();
  const shoulderTex = createShoulderTexture();
  const redGlowTex = createRadialGlowTexture('rgba(255, 85, 85, 1)', 'rgba(255, 20, 20, 0.36)');
  const whiteHeadlightGlowTex = createRadialGlowTexture('rgba(255, 255, 255, 1)', 'rgba(200, 230, 255, 0.42)');
  const redStreakTex = createReflectionStreakTexture('rgba(255, 35, 35, 0.72)', 'rgba(220, 20, 20, 0.18)');
  const whiteStreakTex = createReflectionStreakTexture('rgba(225, 240, 255, 0.85)', 'rgba(180, 215, 255, 0.22)');

  // =========================================================================
  // 5. REALISTIC HIGHWAY SURFACE, W-BEAM GUARDRAILS, GANTRIES & STREETLIGHTS
  // =========================================================================
  const roadGeo = new THREE.PlaneGeometry(ROAD_WIDTH, 380, 1, 1);
  const roadMat = new THREE.MeshStandardMaterial({
    map: roadTextures.map,
    roughnessMap: roadTextures.roughnessMap,
    normalMap: roadTextures.normalMap,
    normalScale: new THREE.Vector2(0.16, 0.16),
    roughness: 0.34,
    metalness: 0.12,
    envMapIntensity: 0.86
  });

  const roadShaderUniforms = {
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uPlayerX: { value: 1.8 },
    uBeamPower: { value: 1.0 },
    uBrakeGlow: { value: 0.18 },
    uWetness: { value: 1.0 },
    uPuddleTex: { value: roadTextures.puddleTex }
  };

  roadMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = roadShaderUniforms.uTime;
    shader.uniforms.uScroll = roadShaderUniforms.uScroll;
    shader.uniforms.uPlayerX = roadShaderUniforms.uPlayerX;
    shader.uniforms.uBeamPower = roadShaderUniforms.uBeamPower;
    shader.uniforms.uBrakeGlow = roadShaderUniforms.uBrakeGlow;
    shader.uniforms.uWetness = roadShaderUniforms.uWetness;
    shader.uniforms.uPuddleTex = roadShaderUniforms.uPuddleTex;

    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWorldPos;`)
      .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>\nvWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`);

    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `
        #include <common>
        varying vec3 vWorldPos;
        uniform float uTime;
        uniform float uScroll;
        uniform float uPlayerX;
        uniform float uBeamPower;
        uniform float uBrakeGlow;
        uniform float uWetness;
        uniform sampler2D uPuddleTex;
      `)
      .replace('#include <dithering_fragment>', `
        float distAhead = max(0.0, -vWorldPos.z);
        float dx = vWorldPos.x - uPlayerX;
        float beamActive = smoothstep(0.01, 0.15, uBeamPower);
        float highMix = clamp(uBeamPower - 1.0, 0.0, 1.0);
        float beamMaxDist = mix(92.0, 165.0, highMix);

        // Crisp dual xenon projector headlight beams on textured tarmac (pow-free ALU for mobile speed)
        float coneHalfW = 1.95 + distAhead * mix(0.23, 0.31, highMix);
        float inBeam = beamActive * smoothstep(coneHalfW + 1.6, coneHalfW - 0.6, abs(dx)) * smoothstep(beamMaxDist, 3.0, distAhead);
        float lp = (dx + 0.68) * 0.72;
        float rp = (dx - 0.68) * 0.72;
        float dualCore = beamActive * max(exp(-(lp * lp)), exp(-(rp * rp))) * smoothstep(mix(72.0, 130.0, highMix), 2.5, distAhead);

        // Fast single-lookup organic wet puddle mask & tire tracks
        float roadZ = vWorldPos.z - uScroll;
        float puddleNoise = texture2D(uPuddleTex, vec2(vWorldPos.x * 0.042, roadZ * 0.011)).r;
        float lt = max(0.0, -cos(vWorldPos.x * 3.49));
        float laneTrack = lt * lt * lt;
        float wetBoost = clamp(uWetness - 0.35, 0.0, 1.4);
        float puddleMask = smoothstep(0.56 - wetBoost * 0.14, 0.78 - wetBoost * 0.10, puddleNoise + laneTrack * 0.14) * clamp(uWetness * 0.60, 0.28, 0.92);

        // Clean streetlamp pools under overhead poles + realistic specular tire sheen
        float lampPhase = fract(roadZ / 36.0 + 0.5) - 0.5;
        float lpz = lampPhase * 4.5;
        float lmz = lampPhase * mix(6.0, 12.0, puddleMask);
        float ulx = (abs(vWorldPos.x) - 5.2) * 0.26;
        float lssx = (vWorldPos.x - uPlayerX * 0.45) * mix(0.40, 0.84, puddleMask);
        float lampPoolZ = exp(-(lpz * lpz));
        float lampMirrorZ = exp(-(lmz * lmz));
        float underLampX = exp(-(ulx * ulx));
        float roadLampGlow = lampPoolZ * (0.28 + 0.72 * underLampX) * smoothstep(235.0, 6.0, distAhead);
        float lampSpecularStreak = lampMirrorZ * exp(-(lssx * lssx)) * (0.30 + 0.70 * puddleMask) * smoothstep(215.0, 8.0, distAhead);

        // Midnight Fresnel sky sheen on damp tire ruts & puddles
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float f0 = clamp(1.0 - max(0.0, viewDir.y), 0.0, 1.0);
        float fresnel = f0 * f0 * f0;
        float wetSkySheen = fresnel * mix(0.22 + 0.44 * laneTrack, 0.95, puddleMask) * smoothstep(255.0, 2.0, distAhead);

        // Crimson taillight bounce directly behind player car
        float rearZ = max(0.0, vWorldPos.z + 2.25);
        float inRear = step(-2.25, vWorldPos.z) * smoothstep(8.2, 0.2, rearZ);
        float tlx = (dx + 0.72) * 1.65;
        float trx = (dx - 0.72) * 1.65;
        float tailRoadPool = inRear * (exp(-(tlx * tlx)) + exp(-(trx * trx))) * mix(0.08, 0.28, uBrakeGlow) * (0.85 + 0.35 * puddleMask);

        gl_FragColor.rgb += vec3(0.92, 0.96, 1.0) * (inBeam * mix(0.08, 0.15, highMix) + dualCore * mix(0.16, 0.30, highMix));
        gl_FragColor.rgb += vec3(0.95, 0.89, 0.78) * (roadLampGlow * 0.105 + lampSpecularStreak * (0.115 + 0.08 * max(0.0, uWetness - 0.8)));
        gl_FragColor.rgb += vec3(0.11, 0.18, 0.34) * wetSkySheen * (0.20 + 0.12 * uWetness);
        gl_FragColor.rgb += vec3(1.0, 0.12, 0.10) * tailRoadPool;
        #include <dithering_fragment>
      `);
  };

  const roadMesh = new THREE.Mesh(roadGeo, roadMat);
  roadMesh.rotation.x = -Math.PI / 2;
  roadMesh.position.set(0, 0, -165);
  roadMesh.updateMatrix();
  roadMesh.matrixAutoUpdate = false;
  scene.add(roadMesh);

  // Textured asphalt-gravel shoulders + concrete edge curbs (open highway horizon)
  const shoulderMat = new THREE.MeshStandardMaterial({
    map: shoulderTex,
    roughness: 0.92,
    metalness: 0.02
  });
  const leftShoulder = new THREE.Mesh(new THREE.PlaneGeometry(34, 380), shoulderMat);
  leftShoulder.rotation.x = -Math.PI / 2;
  leftShoulder.position.set(-ROAD_WIDTH * 0.5 - 17.0, -0.015, -165);
  leftShoulder.updateMatrix();
  leftShoulder.matrixAutoUpdate = false;
  scene.add(leftShoulder);

  const rightShoulder = new THREE.Mesh(new THREE.PlaneGeometry(34, 380), shoulderMat);
  rightShoulder.rotation.x = -Math.PI / 2;
  rightShoulder.position.set(ROAD_WIDTH * 0.5 + 17.0, -0.015, -165);
  rightShoulder.updateMatrix();
  rightShoulder.matrixAutoUpdate = false;
  scene.add(rightShoulder);

  const curbMat = new THREE.MeshStandardMaterial({ color: 0x3b4252, roughness: 0.85, metalness: 0.08 });
  const leftCurb = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 380), curbMat);
  leftCurb.position.set(-ROAD_WIDTH * 0.5 - 0.16, 0.045, -165);
  leftCurb.updateMatrix();
  leftCurb.matrixAutoUpdate = false;
  scene.add(leftCurb);
  const rightCurb = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 380), curbMat);
  rightCurb.position.set(ROAD_WIDTH * 0.5 + 0.16, 0.045, -165);
  rightCurb.updateMatrix();
  rightCurb.matrixAutoUpdate = false;
  scene.add(rightCurb);

  // Brushed Galvanized W-Beam Guardrails (crisp steel grain catching headlight & lamp highlights)
  const railGrainTex = (() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 64;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#525d6e';
    ctx.fillRect(0, 0, 256, 64);
    for (let y = 0; y < 64; y += 2) {
      const v = 74 + Math.floor(Math.random() * 24);
      ctx.fillStyle = `rgb(${v},${v + 8},${v + 18})`;
      ctx.fillRect(0, y, 256, 1);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(32, 1);
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = maxGPUAniso;
    return t;
  })();

  const railMat = new THREE.MeshStandardMaterial({
    color: 0x4b5566,
    map: railGrainTex,
    roughness: 0.36,
    metalness: 0.80,
    envMapIntensity: 0.78
  });
  const railShadowMat = new THREE.MeshStandardMaterial({ color: 0x181e28, roughness: 0.70, metalness: 0.45 });

  [-1, 1].forEach((side) => {
    const rx = side * (ROAD_WIDTH * 0.5 + 0.42);
    const upperRib = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.11, 380), railMat);
    upperRib.position.set(rx, 0.68, -165);
    upperRib.updateMatrix();
    upperRib.matrixAutoUpdate = false;
    scene.add(upperRib);

    const midRecess = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 380), railShadowMat);
    midRecess.position.set(rx + side * 0.02, 0.59, -165);
    midRecess.updateMatrix();
    midRecess.matrixAutoUpdate = false;
    scene.add(midRecess);

    const lowerRib = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.11, 380), railMat);
    lowerRib.position.set(rx, 0.50, -165);
    lowerRib.updateMatrix();
    lowerRib.matrixAutoUpdate = false;
    scene.add(lowerRib);
  });

  // Instanced Highway Posts, Guardrail Reflectors & Cat's-Eyes
  const PROP_COUNT = 34;
  const PROP_SPACING = 11.0;
  const highwayProps = [];

  const postGeo = new THREE.BoxGeometry(0.11, 0.78, 0.14);
  const reflectorGeo = new THREE.BoxGeometry(0.05, 0.09, 0.15);
  const studGeo = new THREE.BoxGeometry(0.11, 0.024, 0.15);

  const lPostInst = new THREE.InstancedMesh(postGeo, railMat, PROP_COUNT);
  const rPostInst = new THREE.InstancedMesh(postGeo, railMat, PROP_COUNT);
  const instRefMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.94 });
  const lRefInst = new THREE.InstancedMesh(reflectorGeo, instRefMat, PROP_COUNT);
  const rRefInst = new THREE.InstancedMesh(reflectorGeo, instRefMat, PROP_COUNT);
  const centerStudInst = new THREE.InstancedMesh(studGeo, instRefMat, PROP_COUNT);
  const laneStudInst = new THREE.InstancedMesh(studGeo, instRefMat, PROP_COUNT * 2);

  [lPostInst, rPostInst, lRefInst, rRefInst, centerStudInst, laneStudInst].forEach((im) => {
    im.frustumCulled = false;
    scene.add(im);
  });

  const _propDummy = new THREE.Object3D();
  const _propColor = new THREE.Color();
  const COLOR_AMBER_REF = new THREE.Color(0xf59e0b);
  const COLOR_RED_REF = new THREE.Color(0xef4444);
  const COLOR_CENTER_STUD = new THREE.Color(0xfbbf24);
  const COLOR_LANE_STUD = new THREE.Color(0xe2e8f0);

  for (let i = 0; i < PROP_COUNT; i++) {
    const z = 12 - i * PROP_SPACING;
    highwayProps.push({ z });
    _propDummy.rotation.set(0, 0, 0);
    _propDummy.scale.set(1, 1, 1);

    _propDummy.position.set(-ROAD_WIDTH * 0.5 - 0.42, 0.39, z);
    _propDummy.updateMatrix();
    lPostInst.setMatrixAt(i, _propDummy.matrix);

    _propDummy.position.set(ROAD_WIDTH * 0.5 + 0.42, 0.39, z);
    _propDummy.updateMatrix();
    rPostInst.setMatrixAt(i, _propDummy.matrix);

    _propDummy.position.set(-ROAD_WIDTH * 0.5 - 0.28, 0.59, z);
    _propDummy.updateMatrix();
    lRefInst.setMatrixAt(i, _propDummy.matrix);

    _propDummy.position.set(ROAD_WIDTH * 0.5 + 0.28, 0.59, z);
    _propDummy.updateMatrix();
    rRefInst.setMatrixAt(i, _propDummy.matrix);

    _propDummy.position.set(0, 0.014, z);
    _propDummy.updateMatrix();
    centerStudInst.setMatrixAt(i, _propDummy.matrix);

    _propDummy.position.set(-3.6, 0.014, z);
    _propDummy.updateMatrix();
    laneStudInst.setMatrixAt(i * 2, _propDummy.matrix);

    _propDummy.position.set(3.6, 0.014, z);
    _propDummy.updateMatrix();
    laneStudInst.setMatrixAt(i * 2 + 1, _propDummy.matrix);

    lRefInst.setColorAt(i, COLOR_AMBER_REF);
    rRefInst.setColorAt(i, COLOR_RED_REF);
    centerStudInst.setColorAt(i, COLOR_CENTER_STUD);
    laneStudInst.setColorAt(i * 2, COLOR_LANE_STUD);
    laneStudInst.setColorAt(i * 2 + 1, COLOR_LANE_STUD);
  }

  // Overhead Highway Streetlights (tapered poles + curved brackets + LED lamps + halos)
  const LAMP_COUNT = 10;
  const LAMP_SPACING = 36.0;
  const lampZ = [];
  for (let i = 0; i < LAMP_COUNT; i++) {
    lampZ.push(10 - i * LAMP_SPACING);
  }
  const poleGeo = new THREE.CylinderGeometry(0.075, 0.13, 7.8, 8);
  const armGeo = new THREE.BoxGeometry(2.8, 0.10, 0.12);
  const lampHeadGeo = new THREE.BoxGeometry(0.76, 0.10, 0.32);
  const lampHaloGeo = new THREE.PlaneGeometry(1.45, 1.45);

  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffe8c2 });
  const lampHaloTex = createRadialGlowTexture('rgba(255, 224, 172, 0.62)', 'rgba(255, 168, 80, 0.10)');
  const lampHaloMat = new THREE.MeshBasicMaterial({
    map: lampHaloTex,
    transparent: true,
    opacity: 0.24,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const lampPoleInst = new THREE.InstancedMesh(poleGeo, railMat, LAMP_COUNT * 2);
  const lampArmInst = new THREE.InstancedMesh(armGeo, railMat, LAMP_COUNT * 2);
  const lampHeadInst = new THREE.InstancedMesh(lampHeadGeo, lampMat, LAMP_COUNT * 2);
  const lampHaloInst = new THREE.InstancedMesh(lampHaloGeo, lampHaloMat, LAMP_COUNT * 2);
  [lampPoleInst, lampArmInst, lampHeadInst, lampHaloInst].forEach((im) => {
    im.frustumCulled = false;
    scene.add(im);
  });
  for (let i = 0; i < LAMP_COUNT; i++) {
    const lz = lampZ[i];
    const lIdx = i * 2;
    const rIdx = lIdx + 1;
    _propDummy.rotation.set(0, 0, 0);
    _propDummy.scale.set(1, 1, 1);

    _propDummy.position.set(-ROAD_WIDTH * 0.5 - 1.15, 3.9, lz);
    _propDummy.updateMatrix();
    lampPoleInst.setMatrixAt(lIdx, _propDummy.matrix);
    _propDummy.position.set(ROAD_WIDTH * 0.5 + 1.15, 3.9, lz);
    _propDummy.updateMatrix();
    lampPoleInst.setMatrixAt(rIdx, _propDummy.matrix);

    _propDummy.position.set(-ROAD_WIDTH * 0.5 + 0.15, 7.65, lz);
    _propDummy.updateMatrix();
    lampArmInst.setMatrixAt(lIdx, _propDummy.matrix);
    _propDummy.position.set(ROAD_WIDTH * 0.5 - 0.15, 7.65, lz);
    _propDummy.updateMatrix();
    lampArmInst.setMatrixAt(rIdx, _propDummy.matrix);

    _propDummy.position.set(-ROAD_WIDTH * 0.5 + 1.25, 7.58, lz);
    _propDummy.updateMatrix();
    lampHeadInst.setMatrixAt(lIdx, _propDummy.matrix);
    _propDummy.position.set(ROAD_WIDTH * 0.5 - 1.25, 7.58, lz);
    _propDummy.updateMatrix();
    lampHeadInst.setMatrixAt(rIdx, _propDummy.matrix);

    _propDummy.position.set(-ROAD_WIDTH * 0.5 + 1.25, 7.42, lz);
    _propDummy.updateMatrix();
    lampHaloInst.setMatrixAt(lIdx, _propDummy.matrix);
    _propDummy.position.set(ROAD_WIDTH * 0.5 - 1.25, 7.42, lz);
    _propDummy.updateMatrix();
    lampHaloInst.setMatrixAt(rIdx, _propDummy.matrix);
  }

  // Overhead Steel Highway Gantry Bridges + Motorway Directional Signboards (2 scrolling gantries!)
  function createHighwaySignTexture(topLine, bottomLine, accentHex) {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 320;
    const ctx = c.getContext('2d');
    ctx.fillStyle = accentHex || '#0b4f2f';
    ctx.fillRect(0, 0, 1024, 320);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 10;
    ctx.strokeRect(14, 14, 996, 292);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 82px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(topLine, 512, 112);
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 58px sans-serif';
    ctx.fillText(bottomLine, 512, 224);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = maxGPUAniso;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  }

  const gantrySpecs = [
    { z: -90, left: createHighwaySignTexture('ISLAMABAD  18 KM', 'KEEP LEFT · FAST LANE', '#073822'), right: createHighwaySignTexture('M-2 MOTORWAY', 'LAHORE  ->  EXIT 2 KM', '#073822') },
    { z: -270, left: createHighwaySignTexture('N-5 EXPRESSWAY', 'MAX SPEED  120 KM/H', '#0c2c57'), right: createHighwaySignTexture('CITY RING ROAD', 'ALL LANES OPEN', '#073822') }
  ];
  const gantryBridges = gantrySpecs.map((spec) => {
    const gg = new THREE.Group();
    [-1, 1].forEach((s) => {
      const footing = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.55, 0.76), curbMat);
      footing.position.set(s * (ROAD_WIDTH * 0.5 + 1.05), 0.27, 0);
      gg.add(footing);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 8.9, 8), railMat);
      col.position.set(s * (ROAD_WIDTH * 0.5 + 1.05), 4.45, 0);
      gg.add(col);
    });
    const upperBeam = new THREE.Mesh(new THREE.BoxGeometry(ROAD_WIDTH + 2.6, 0.30, 0.32), railMat);
    upperBeam.position.set(0, 8.78, 0);
    gg.add(upperBeam);
    const lowerBeam = new THREE.Mesh(new THREE.BoxGeometry(ROAD_WIDTH + 2.6, 0.22, 0.28), railMat);
    lowerBeam.position.set(0, 7.52, 0);
    gg.add(lowerBeam);

    // Steel truss verticals + angled bracing for realistic motorway bridge silhouette
    for (let tx = -7.2; tx <= 7.2; tx += 1.8) {
      const vPost = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.24, 0.10), railMat);
      vPost.position.set(tx, 8.15, -0.06);
      gg.add(vPost);
    }

    const signL = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 1.85),
      new THREE.MeshStandardMaterial({ map: spec.left, roughness: 0.45, metalness: 0.06, emissive: 0x091a11, emissiveMap: spec.left, emissiveIntensity: 0.16 })
    );
    signL.position.set(-3.9, 8.15, 0.22);
    gg.add(signL);

    const signR = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 1.85),
      new THREE.MeshStandardMaterial({ map: spec.right, roughness: 0.45, metalness: 0.06, emissive: 0x091a11, emissiveMap: spec.right, emissiveIntensity: 0.16 })
    );
    signR.position.set(3.9, 8.15, 0.22);
    gg.add(signR);

    // Overhead signboard LED lightbars illuminating the directional gantry panels
    [-3.9, 3.9].forEach((sx) => {
      const hood = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.06, 0.28), railShadowMat);
      hood.position.set(sx, 9.12, 0.34);
      gg.add(hood);
      const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.03, 0.08), lampMat);
      ledStrip.position.set(sx, 9.09, 0.40);
      gg.add(ledStrip);
    });

    gg.children.forEach((child) => {
      child.updateMatrix();
      child.matrixAutoUpdate = false;
    });
    gg.position.set(0, 0, spec.z);
    scene.add(gg);
    return gg;
  });

  // Midnight Sky Dome with Faint Urban Horizon Glow, Moon & Crisp Starfield
  (function buildMidnightSkyDome() {
    const skyR = 345;
    const skyGeo = new THREE.SphereGeometry(skyR, 16, 8);
    const spa = skyGeo.attributes.position;
    const sCols = new Float32Array(spa.count * 3);
    for (let i = 0; i < spa.count; i++) {
      const h = Math.max(0, spa.getY(i) / skyR);
      const t = Math.pow(h, 0.52);
      const cityGlow = Math.exp(-h * 15.0);
      sCols[i * 3]     = (0.007 * (1 - t) + 0.001 * t) + cityGlow * 0.018;
      sCols[i * 3 + 1] = (0.011 * (1 - t) + 0.002 * t) + cityGlow * 0.012;
      sCols[i * 3 + 2] = (0.024 * (1 - t) + 0.005 * t) + cityGlow * 0.014;
    }
    skyGeo.setAttribute('color', new THREE.BufferAttribute(sCols, 3));
    const skyDome = new THREE.Mesh(
      skyGeo,
      new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })
    );
    skyDome.updateMatrix();
    skyDome.matrixAutoUpdate = false;
    scene.add(skyDome);

    // Subtle Midnight Moon + Tight Atmospheric Aura
    const moonDisc = new THREE.Mesh(
      new THREE.CircleGeometry(5.2, 24),
      new THREE.MeshBasicMaterial({ color: 0xdbe6f6, fog: false, depthWrite: false })
    );
    moonDisc.position.set(-46, 68, -280);
    moonDisc.lookAt(0, 2, 0);
    moonDisc.updateMatrix();
    moonDisc.matrixAutoUpdate = false;
    scene.add(moonDisc);

    const moonHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: whiteHeadlightGlowTex, color: 0x7daae6, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, fog: false, depthWrite: false })
    );
    moonHalo.position.set(-46, 68, -282);
    moonHalo.scale.set(22, 22, 1);
    moonHalo.updateMatrix();
    moonHalo.matrixAutoUpdate = false;
    scene.add(moonHalo);

    // Crisp Midnight Starfield (1 static Points draw call)
    const STAR_COUNT = 165;
    const starPos = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(0.18 + Math.random() * 0.78);
      const r = 332;
      starPos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ map: whiteHeadlightGlowTex, color: 0xcbdcf5, size: 1.8, sizeAttenuation: false, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, fog: false, depthWrite: false })
    );
    stars.updateMatrix();
    stars.matrixAutoUpdate = false;
    scene.add(stars);
  })();

  // =========================================================================
  // 6. PLAYER HEADLIGHTS (Single GPU SpotLight + Shader Dual LED Beams!)
  // =========================================================================
  const headlightBeamSpot = new THREE.SpotLight(0xeef6ff, 7.6, 140, Math.PI * 0.25, 0.52, 1.05);
  headlightBeamSpot.position.set(0, 0.76, -1.75);
  const headlightTarget = new THREE.Object3D();
  headlightTarget.position.set(0, 0.15, -40);
  scene.add(headlightTarget);
  headlightBeamSpot.target = headlightTarget;
  scene.add(headlightBeamSpot);

  function createBeamConeTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 256;
    const ctx = c.getContext('2d');
    const vGrad = ctx.createLinearGradient(0, 256, 0, 0);
    vGrad.addColorStop(0.0, 'rgba(215, 236, 255, 0.36)');
    vGrad.addColorStop(0.35, 'rgba(195, 224, 255, 0.14)');
    vGrad.addColorStop(1.0, 'rgba(180, 215, 255, 0.0)');
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, 128, 256);

    ctx.globalCompositeOperation = 'destination-in';
    const hGrad = ctx.createLinearGradient(0, 0, 128, 0);
    hGrad.addColorStop(0.0, 'rgba(0,0,0,0)');
    hGrad.addColorStop(0.5, 'rgba(255,255,255,1)');
    hGrad.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.fillStyle = hGrad;
    ctx.fillRect(0, 0, 128, 256);
    return new THREE.CanvasTexture(c);
  }

  const beamConeTex = createBeamConeTexture();
  const beamConeMat = new THREE.MeshBasicMaterial({
    map: beamConeTex,
    transparent: true,
    opacity: 0.085,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const leftBeamCone = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 24), beamConeMat);
  leftBeamCone.rotation.x = -Math.PI / 2 + 0.03;
  leftBeamCone.position.set(-0.72, 0.28, -14.0);
  scene.add(leftBeamCone);

  const rightBeamCone = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 24), beamConeMat);
  rightBeamCone.rotation.x = -Math.PI / 2 + 0.03;
  rightBeamCone.position.set(0.72, 0.28, -14.0);
  scene.add(rightBeamCone);

  // =========================================================================
  // 7. 3D DRIVER COCKPIT VIEW (LEATHER DASH, N-5 SCREEN, BMW WHEEL, MIRRORS)
  // =========================================================================
  const cockpitGroup = new THREE.Group();
  cockpitGroup.visible = false;
  scene.add(cockpitGroup);

  // Localized subtle interior dome fill light (zero cost in Chase view when cockpitGroup.visible === false)
  const cabinFillLight = new THREE.PointLight(0x9fb8df, 0.42, 2.2);
  cabinFillLight.position.set(0.15, 1.38, 0.15);
  cockpitGroup.add(cabinFillLight);

  const cabRoot = new THREE.Group();
  cabRoot.rotation.y = Math.PI / 2;
  cabRoot.position.set(0.36, 0, 0);
  cabRoot.scale.z = -1;
  cockpitGroup.add(cabRoot);

  const cvs2d = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return [c, c.getContext('2d')];
  };

  const grainTex = (() => {
    const [c, g] = cvs2d(128, 128);
    const img = g.createImageData(128, 128);
    const d = img.data;
    let s = 9001;
    for (let i = 0; i < 128 * 128; i++) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const v = (s & 1) ? 148 : 108;
      const p = i * 4;
      d[p] = v;
      d[p + 1] = v;
      d[p + 2] = v;
      d[p + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(5, 5);
    t.anisotropy = Math.min(4, maxGPUAniso);
    return t;
  })();

  const leatherMat = new THREE.MeshStandardMaterial({ color: 0x17171a, roughness: 0.48, bumpMap: grainTex, bumpScale: 0.004, metalness: 0.15 });
  const fabricMat = new THREE.MeshStandardMaterial({ color: 0x26272b, roughness: 0.92 });
  const headlinerMat = new THREE.MeshStandardMaterial({ color: 0x2b2d32, roughness: 0.95 });
  const carpetMat = new THREE.MeshStandardMaterial({ color: 0x0d0d0f, roughness: 1.0 });
  const pianoMat = new THREE.MeshStandardMaterial({ color: 0x05070b, roughness: 0.12, metalness: 0.75, envMapIntensity: 1.8 });
  const aluMat = new THREE.MeshStandardMaterial({ color: 0xb3b7bd, metalness: 0.92, roughness: 0.22, envMapIntensity: 1.8 });
  const carbonTrimMat = (() => {
    const [c, g] = cvs2d(128, 128);
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        g.fillStyle = (x + y) % 2 ? '#1d1d20' : '#09090a';
        g.fillRect(x * 8, y * 8, 8, 8);
        g.strokeStyle = 'rgba(255,255,255,.08)';
        g.beginPath();
        g.moveTo(x * 8, y * 8 + 8);
        g.lineTo(x * 8 + 8, y * 8);
        g.stroke();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 3);
    t.encoding = THREE.sRGBEncoding;
    return new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 0.004, metalness: 0.55, roughness: 0.24, envMapIntensity: 1.6 });
  })();
  const stitchMat = new THREE.MeshStandardMaterial({ color: 0xc01820, roughness: 0.6 });
  const ambientLedMat = new THREE.MeshStandardMaterial({ color: 0x201000, emissive: 0xff8a1a, emissiveIntensity: 2.5 });
  const carShellMat = new THREE.MeshStandardMaterial({ color: 0x070a12, metalness: 0.88, roughness: 0.14, envMapIntensity: 2.2 });

  const D_OFF = 0.36;
  const putCab = (m, x, y, z, rx, ry, rz) => {
    m.position.set(x, y, z);
    if (rx || ry || rz) m.rotation.set(rx || 0, ry || 0, rz || 0);
    cabRoot.add(m);
    return m;
  };
  function rrShape(w, h, d, r, m) {
    const s = new THREE.Shape();
    r = Math.min(r, w / 2 - 0.001, h / 2 - 0.001);
    s.moveTo(-w / 2 + r, -h / 2);
    s.lineTo(w / 2 - r, -h / 2);
    s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    s.lineTo(w / 2, h / 2 - r);
    s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    s.lineTo(-w / 2 + r, h / 2);
    s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    s.lineTo(-w / 2, -h / 2 + r);
    s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const g = new THREE.ExtrudeGeometry(s, {
      depth: d,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 1,
      curveSegments: 4
    });
    g.translate(0, 0, -d / 2);
    return new THREE.Mesh(g, m);
  }
  const cylCab = (a, b, r, m) => {
    const A = new THREE.Vector3(...a);
    const B = new THREE.Vector3(...b);
    const d = B.clone().sub(A);
    const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 10), m);
    o.position.copy(A).add(B).multiplyScalar(0.5);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    cabRoot.add(o);
    return o;
  };

  (function () {
    const Fk = k => x => {
      if (x <= k[0][0]) return k[0][1];
      for (let i = 0; i < k.length - 1; i++) {
        if (x <= k[i + 1][0]) {
          const p0 = k[Math.max(i - 1, 0)][1], p1 = k[i][1], p2 = k[i + 1][1], p3 = k[Math.min(i + 2, k.length - 1)][1];
          const t = (x - k[i][0]) / (k[i + 1][0] - k[i][0]);
          return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
        }
      }
      return k[k.length - 1][1];
    };
    const sg = v => v < 0 ? -1 : 1;
    const pw = (v, p) => sg(v) * Math.pow(Math.abs(v), p);
    const T = Fk([[-2.3, 0.8], [-2.2, 0.92], [-1.9, 0.99], [-1.2, 1.0], [1.1, 1.02], [1.5, 0.97], [2.1, 0.9], [2.35, 0.76], [2.4, 0.62]]);
    const B = Fk([[-2.3, 0.4], [-2.2, 0.25], [-1.9, 0.2], [2.0, 0.2], [2.35, 0.3], [2.4, 0.4]]);
    const W = Fk([[-2.3, 0.7], [-2.1, 0.88], [-1.3, 0.95], [1.5, 0.95], [2.1, 0.9], [2.35, 0.75], [2.4, 0.6]]);
    const N = 38, M = 22, pos = [], ix = [];
    for (let i = 0; i <= N; i++) {
      const x = -2.3 + 4.7 * (0.5 - 0.5 * Math.cos(Math.PI * i / N));
      const e = Math.max(0, Math.min(1, Math.min(x + 2.3, 2.4 - x) / 0.08));
      const sc = Math.sqrt(Math.max(0, 1 - (1 - e) * (1 - e)));
      const top = T(x), bot = B(x), w = W(x) * sc, mid = (top + bot) / 2, hh = (top - bot) / 2 * sc;
      for (let j = 0; j < M; j++) {
        const a = 2 * Math.PI * j / M;
        pos.push(x, mid + hh * pw(Math.sin(a), 0.476), w * pw(Math.cos(a), 0.476) * (1 - 0.08 * Math.max(0, Math.sin(a))));
      }
    }
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < M; j++) {
        const a = i * M + j, b = i * M + (j + 1) % M, c = (i + 1) * M + j, d = (i + 1) * M + (j + 1) % M;
        const x = (pos[a * 3] + pos[c * 3]) / 2, s = Math.sin(2 * Math.PI * (j + 0.5) / M);
        if (x > -1.15 && x < 1.06 && s > 0.5) continue;
        ix.push(a, c, b, b, c, d);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(ix);
    g.computeVertexNormals();
    cabRoot.add(new THREE.Mesh(g, carShellMat));
  })();

  (function () {
    const s = new THREE.Shape();
    s.moveTo(1.12, 0.4);
    s.lineTo(1.12, 1.0);
    s.quadraticCurveTo(1.0, 1.07, 0.8, 1.06);
    s.lineTo(0.62, 1.045);
    s.quadraticCurveTo(0.52, 1.03, 0.51, 0.95);
    s.lineTo(0.5, 0.62);
    s.quadraticCurveTo(0.5, 0.48, 0.62, 0.4);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 1.46,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
      curveSegments: 14
    });
    g.translate(0, 0, -0.73);
    putCab(new THREE.Mesh(g, leatherMat), 0, 0, 0);
  })();

  putCab(rrShape(0.2, 0.03, 0.62, 0.012, pianoMat), 0.43, 1.05, D_OFF);
  putCab(rrShape(0.012, 0.04, 1.3, 0.01, aluMat), 0.507, 0.72, 0);
  putCab(rrShape(0.012, 0.012, 1.3, 0.005, ambientLedMat), 0.508, 0.68, 0);
  putCab(rrShape(0.014, 0.22, 0.55, 0.02, carbonTrimMat), 0.508, 0.85, -0.38);
  putCab(rrShape(0.03, 0.17, 0.34, 0.02, pianoMat), 0.7, 1.12, 0, 0, 0, -0.35);
  [-0.36, 0, 0.36].forEach(z => putCab(rrShape(0.012, 0.04, 0.2, 0.012, pianoMat), 0.508, 0.93, z));
  [-0.12, 0, 0.12].forEach(z => putCab(rrShape(0.012, 0.045, 0.045, 0.01, aluMat), 0.508, 0.8, z + 0.02));
  putCab(rrShape(0.012, 0.03, 0.4, 0.012, pianoMat), 0.508, 0.76, 0);
  putCab(new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 20).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xd01020, roughness: 0.3 })), 0.505, 0.88, D_OFF + 0.22);

  const [cc, cg] = cvs2d(512, 192);
  const clTex = new THREE.CanvasTexture(cc);
  clTex.encoding = THREE.sRGBEncoding;
  clTex.anisotropy = 4;
  clTex.wrapS = THREE.RepeatWrapping; clTex.repeat.x = -1; clTex.offset.x = 1;
  const clMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.5, 0.185).rotateY(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: clTex, toneMapped: false })
  );
  putCab(clMesh, 0.496, 0.955, D_OFF);

  const [sc, sg2] = cvs2d(512, 256);
  sg2.fillStyle = '#0b1118';
  sg2.fillRect(0, 0, 512, 256);
  sg2.strokeStyle = '#27405c';
  sg2.lineWidth = 3;
  for (let i = 0; i < 14; i++) {
    sg2.beginPath();
    sg2.moveTo(Math.random() * 512, 0);
    sg2.lineTo(Math.random() * 512, 256);
    sg2.stroke();
    sg2.beginPath();
    sg2.moveTo(0, Math.random() * 256);
    sg2.lineTo(512, Math.random() * 256);
    sg2.stroke();
  }
  sg2.strokeStyle = '#2f8cff';
  sg2.lineWidth = 9;
  sg2.beginPath();
  sg2.moveTo(80, 230);
  sg2.lineTo(200, 150);
  sg2.lineTo(330, 160);
  sg2.lineTo(440, 60);
  sg2.stroke();
  sg2.fillStyle = '#fff';
  sg2.beginPath();
  sg2.moveTo(330, 160);
  sg2.lineTo(310, 185);
  sg2.lineTo(350, 185);
  sg2.fill();
  sg2.fillStyle = '#000a';
  sg2.fillRect(0, 0, 512, 40);
  sg2.fillStyle = '#fff';
  sg2.font = 'bold 26px sans-serif';
  sg2.fillText('02:45', 14, 30);
  sg2.textAlign = 'right';
  sg2.fillText('18°C   N-5 Highway', 500, 30);
  const scrT = new THREE.CanvasTexture(sc);
  scrT.encoding = THREE.sRGBEncoding;
  scrT.wrapS = THREE.RepeatWrapping; scrT.repeat.x = -1; scrT.offset.x = 1;
  const scrMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.3, 0.15).rotateY(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: scrT, toneMapped: false })
  );
  putCab(scrMesh, 0.683, 1.118, 0, 0, 0, -0.35);

  let _lastClusterKey = '';
  function drawInstrumentCluster(kmh, rpm, gear, highBeamOn, hornActive) {
    const key = `${kmh}|${gear}|${Math.round(rpm / 150)}|${highBeamOn ? 1 : 0}|${hornActive ? 1 : 0}`;
    if (key === _lastClusterKey) return;
    _lastClusterKey = key;
    const g = cg;
    g.save();
    g.setTransform(0.5, 0, 0, 0.505, 0, 0);
    g.fillStyle = '#04060a';
    g.fillRect(0, 0, 1024, 380);
    const dial = (cx, cy, r, max, step, val, lab, red) => {
      g.lineWidth = 3;
      g.strokeStyle = '#3a4658';
      g.beginPath();
      g.arc(cx, cy, r, 0, 7);
      g.stroke();
      const a0 = Math.PI * 0.75, sw = Math.PI * 1.5;
      for (let v = 0; v <= max; v += step / 2) {
        const a = a0 + sw * v / max, big = (v % step === 0), r1 = r - (big ? 26 : 14);
        g.strokeStyle = (red && v >= red) ? '#e03030' : '#dfe6f0';
        g.lineWidth = big ? 4 : 2;
        g.beginPath();
        g.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        g.lineTo(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6));
        g.stroke();
        if (big) {
          g.fillStyle = '#fff';
          g.font = 'bold 22px sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText(lab(v), cx + Math.cos(a) * (r - 50), cy + Math.sin(a) * (r - 50));
        }
      }
      const a = a0 + sw * Math.min(val, max) / max;
      g.strokeStyle = '#ff5a1a';
      g.lineWidth = 6;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(cx - Math.cos(a) * 20, cy - Math.sin(a) * 20);
      g.lineTo(cx + Math.cos(a) * (r - 18), cy + Math.sin(a) * (r - 18));
      g.stroke();
      g.fillStyle = '#10131a';
      g.beginPath();
      g.arc(cx, cy, 14, 0, 7);
      g.fill();
    };
    dial(215, 195, 165, 280, 20, kmh, v => v % 40 ? '' : v, 0);
    dial(809, 195, 165, 8, 1, rpm / 1000, v => v, 6.5);
    g.fillStyle = '#fff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'bold 84px sans-serif';
    g.fillText(Math.round(kmh), 512, 150);
    g.font = '24px sans-serif';
    g.fillStyle = '#8aa0bb';
    g.fillText('km/h', 512, 205);
    g.font = 'bold 60px sans-serif';
    g.fillStyle = '#4ff0a0';
    g.fillText(kmh < 1 ? 'P' : 'D' + gear, 512, 275);
    g.font = '20px sans-serif';
    g.fillStyle = '#8aa0bb';
    g.fillText('02:45   |   18°C   |   18342 km', 512, 335);

    g.fillStyle = highBeamOn ? '#38bdf8' : '#1e293b';
    g.fillRect(425, 34, 34, 14);
    g.fillStyle = hornActive ? '#fbbf24' : '#1e293b';
    g.fillRect(565, 34, 34, 14);
    g.restore();
    clTex.needsUpdate = true;
  }

  const wheelOuter = new THREE.Group();
  wheelOuter.position.set(0.33, 0.8, D_OFF);
  wheelOuter.rotation.set(0, -Math.PI / 2, 0);
  const tiltGroup = new THREE.Group();
  tiltGroup.rotation.z = -0.35;
  wheelOuter.add(tiltGroup);
  const steeringGroup = new THREE.Group();
  tiltGroup.add(steeringGroup);
  cabRoot.add(wheelOuter);

  steeringGroup.add(new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.018, 16, 48), leatherMat));
  [-1, 1].forEach(s => {
    const st = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.0025, 6, 48), stitchMat);
    st.position.z = s * 0.012;
    steeringGroup.add(st);
  });
  [rrShape(0.3, 0.04, 0.022, 0.015, leatherMat), rrShape(0.05, 0.13, 0.022, 0.02, leatherMat)].forEach((m, i) => {
    m.position.y = i ? -0.09 : 0;
    steeringGroup.add(m);
  });
  const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.03, 28).rotateX(Math.PI / 2), leatherMat);
  wheelHub.position.z = 0.006;
  steeringGroup.add(wheelHub);

  const [rc, rg] = cvs2d(128, 128);
  rg.fillStyle = '#111';
  rg.fillRect(0, 0, 128, 128);
  rg.beginPath();
  rg.arc(64, 64, 58, 0, 7);
  rg.fill();
  [[0, '#1c69d4'], [1, '#fff'], [2, '#1c69d4'], [3, '#fff']].forEach(([i, c]) => {
    rg.fillStyle = c;
    rg.beginPath();
    rg.moveTo(64, 64);
    rg.arc(64, 64, 46, i * Math.PI / 2 - Math.PI / 2, (i + 1) * Math.PI / 2 - Math.PI / 2);
    rg.fill();
  });
  const logoMesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.04, 24),
    new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(rc), roughness: 0.3, metalness: 0.3 })
  );
  logoMesh.position.z = 0.023;
  steeringGroup.add(logoMesh);

  const hornBtnMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.036, 0.014, 0.008),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  hornBtnMesh.position.set(0, -0.032, 0.023);
  steeringGroup.add(hornBtnMesh);

  [-1, 1].forEach(s => {
    steeringGroup.add(rrShape(0.05, 0.035, 0.012, 0.008, pianoMat).translateX(s * 0.12).translateZ(0.014));
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.004, 8).rotateX(Math.PI / 2), aluMat);
      b.position.set(s * (0.1 + i * 0.02), 0, 0.021);
      steeringGroup.add(b);
    }
  });
  const topMarker = rrShape(0.012, 0.03, 0.006, 0.004, new THREE.MeshStandardMaterial({ color: 0xd0d0d0 }));
  topMarker.position.set(0, 0.18, 0.02);
  steeringGroup.add(topMarker);
  cylCab([0.34, 0.78, D_OFF], [0.52, 0.68, D_OFF], 0.04, pianoMat);
  [-1, 1].forEach(s => putCab(rrShape(0.012, 0.11, 0.01, 0.005, aluMat), 0.4, 0.84, D_OFF + s * 0.15, 0, 0, -0.35));

  putCab(rrShape(0.95, 0.3, 0.34, 0.05, leatherMat), 0.05, 0.5, 0);
  putCab(rrShape(0.4, 0.04, 0.3, 0.02, pianoMat), 0.22, 0.665, 0);
  putCab(rrShape(0.34, 0.12, 0.3, 0.04, leatherMat), -0.35, 0.7, 0);
  cylCab([0.22, 0.67, 0], [0.3, 0.82, 0], 0.014, aluMat);
  putCab(new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), leatherMat), 0.3, 0.84, 0);
  putCab(new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.02, 1.5), carpetMat), -0.3, 0.41, 0);

  const cockpitMirrors = [];
  const eyeLocal = new THREE.Vector3(-CABIN_EYE_Z, CABIN_EYE_Y, D_OFF);

  [-1, 1].forEach(s => {
    const z = s * 0.745;
    putCab(rrShape(1.2, 0.56, 0.05, 0.05, leatherMat), 0.15, 0.74, z);
    putCab(rrShape(1.2, 0.07, 0.07, 0.02, pianoMat), 0.15, 1.0, s * 0.735);
    putCab(rrShape(0.55, 0.07, 0.13, 0.03, leatherMat), -0.1, 0.9, s * 0.7);
    putCab(rrShape(0.22, 0.025, 0.03, 0.012, aluMat), 0.05, 0.96, s * 0.72);
    putCab(rrShape(0.9, 0.012, 0.012, 0.005, ambientLedMat), 0.15, 0.83, s * 0.72);
    putCab(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 20).rotateX(Math.PI / 2), pianoMat), 0.5, 0.6, s * 0.72);
    putCab(rrShape(1.2, 0.05, 0.06, 0.02, fabricMat), 0.2, 1.47, s * 0.74);
    putCab(rrShape(0.1, 0.5, 0.07, 0.02, fabricMat), -0.35, 1.22, s * 0.745);
    cylCab([1.12, 1.0, s * 0.78], [0.2, 1.49, s * 0.76], 0.045, fabricMat);

    putCab(rrShape(0.13, 0.1, 0.2, 0.04, carShellMat), 0.93, 1.04, s * 0.97);
    cockpitMirrors.push({
      pos: new THREE.Vector3(0.858, 1.04, s * 0.97),
      w: 0.17,
      h: 0.1,
      rt: [192, 112],
      fov: 24,
      asp: 1.7
    });
  });

  const domeLampMat = new THREE.MeshStandardMaterial({ color: 0x8c9199, roughness: 0.6, emissive: 0x000000, emissiveIntensity: 0 });
  putCab(rrShape(1.45, 0.03, 1.5, 0.04, headlinerMat), -0.5, 1.49, 0);
  putCab(rrShape(0.08, 0.06, 1.5, 0.02, fabricMat), 0.22, 1.48, 0);
  putCab(rrShape(0.2, 0.012, 0.12, 0.01, domeLampMat), -0.1, 1.472, 0);
  [-1, 1].forEach(s => putCab(rrShape(0.3, 0.012, 0.36, 0.02, headlinerMat), 0.17, 1.455, s * 0.35));

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x06101a, metalness: 0.15, roughness: 0.06, transparent: true, opacity: 0.2,
    side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 1.6
  });
  const glassQuad = (pts) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flat(), 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, glassMat);
    cabRoot.add(m);
    return m;
  };

  putCab(rrShape(1.5, 0.03, 1.56, 0.05, carShellMat), -0.5, 1.535, 0);
  putCab(rrShape(0.22, 0.03, 1.56, 0.05, carShellMat), 0.25, 1.525, 0);

  glassQuad([[-1.22, 1.46, -0.74], [-1.22, 1.46, 0.74], [-1.64, 1.02, 0.76], [-1.64, 1.02, -0.76]]);
  [-1, 1].forEach(s => cylCab([-1.22, 1.49, s * 0.77], [-1.64, 1.0, s * 0.79], 0.05, fabricMat));
  cylCab([-1.22, 1.485, -0.77], [-1.22, 1.485, 0.77], 0.03, fabricMat);
  cylCab([-1.64, 1.005, -0.79], [-1.64, 1.005, 0.79], 0.025, pianoMat);
  putCab(rrShape(0.5, 0.02, 1.38, 0.02, fabricMat), -1.4, 1.03, 0);

  [-1, 1].forEach(s => {
    const z = s * 0.77;
    glassQuad([[-0.30, 1.04, z], [1.06, 1.04, z], [0.27, 1.45, z], [-0.30, 1.45, z]]);
    glassQuad([[-1.55, 1.04, z], [-0.42, 1.04, z], [-0.42, 1.45, z], [-1.25, 1.45, z]]);

    putCab(rrShape(0.8, 0.56, 0.05, 0.05, leatherMat), -0.85, 0.74, s * 0.745);
    putCab(rrShape(0.8, 0.07, 0.07, 0.02, pianoMat), -0.85, 1.0, s * 0.735);
    putCab(rrShape(0.4, 0.07, 0.13, 0.03, leatherMat), -0.85, 0.9, s * 0.7);
    putCab(rrShape(0.6, 0.012, 0.012, 0.005, ambientLedMat), -0.85, 0.83, s * 0.72);
    putCab(rrShape(0.8, 0.05, 0.06, 0.02, fabricMat), -0.85, 1.47, s * 0.74);
  });

  [-1, 1].forEach(s => {
    const zs = s * D_OFF;
    putCab(rrShape(0.34, 0.08, 0.3, 0.02, fabricMat), -0.30, 0.43, zs);
    putCab(rrShape(0.5, 0.12, 0.46, 0.05, leatherMat), -0.30, 0.50, zs);
    putCab(rrShape(0.12, 0.64, 0.46, 0.05, leatherMat), -0.52, 0.88, zs, 0, 0, 0.2);
    putCab(rrShape(0.09, 0.2, 0.22, 0.04, leatherMat), -0.585, 1.27, zs, 0, 0, 0.2);
    putCab(rrShape(0.014, 0.5, 0.012, 0.004, stitchMat), -0.455, 0.9, zs, 0, 0, 0.2);
  });

  putCab(rrShape(0.5, 0.14, 1.34, 0.05, leatherMat), -0.98, 0.48, 0);
  putCab(rrShape(0.12, 0.6, 1.34, 0.05, leatherMat), -1.17, 0.86, 0, 0, 0, 0.16);
  [-1, 1].forEach(s => putCab(rrShape(0.09, 0.2, 0.24, 0.04, leatherMat), -1.215, 1.2, s * 0.36, 0, 0, 0.16));

  const aoTex = (() => {
    const [c, g] = cvs2d(128, 128);
    const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    gr.addColorStop(0, 'rgba(0,0,0,0.75)');
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const aoMat = new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, depthWrite: false, fog: false });
  const aoDecal = (x, z, w, d) => putCab(new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), aoMat), x, 0.425, z);
  [-1, 1].forEach(s => { aoDecal(-0.3, s * D_OFF, 0.9, 0.8); aoDecal(0.25, s * D_OFF, 0.7, 0.6); });
  aoDecal(-1.0, 0, 0.9, 1.6);

  cylCab([0.46, 1.42, 0], [0.42, 1.35, 0], 0.008, pianoMat);
  putCab(rrShape(0.03, 0.075, 0.3, 0.03, pianoMat), 0.4, 1.33, 0);
  cockpitMirrors.push({
    pos: new THREE.Vector3(0.383, 1.33, 0),
    w: 0.26,
    h: 0.065,
    rt: [224, 64],
    fov: 11,
    asp: 4
  });

  cockpitMirrors.forEach(m => {
    const rt = new THREE.WebGLRenderTarget(m.rt[0], m.rt[1]);
    rt.texture.encoding = THREE.sRGBEncoding;
    rt.texture.wrapS = THREE.RepeatWrapping;
    rt.texture.repeat.x = 1;
    rt.texture.offset.x = 0;
    m.rtt = rt;
    m.cam = new THREE.PerspectiveCamera(m.fov, m.asp, 0.05, 150);

    const g = new THREE.Mesh(
      new THREE.PlaneGeometry(m.w, m.h).rotateY(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: rt.texture, toneMapped: false })
    );
    const phi = Math.atan2(eyeLocal.z - m.pos.z, m.pos.x - eyeLocal.x);
    g.position.copy(m.pos);
    g.rotation.y = phi;
    cabRoot.add(g);
    m.mesh = g;

    const d = m.pos.clone().sub(eyeLocal).normalize();
    const n = new THREE.Vector3(-Math.cos(phi), 0, Math.sin(phi));
    const r = d.clone().sub(n.multiplyScalar(2 * d.dot(n)));
    r.y += 0.04;
    m.localPos = m.pos.clone();
    m.localLookTarget = m.pos.clone().add(r);
  });

  // Freeze static cockpit geometry transforms so Three.js skips traversing ~90 static cabin meshes per frame
  cabRoot.traverse((o) => {
    if (o === cabRoot || o === steeringGroup) return;
    let p = o.parent;
    while (p) {
      if (p === steeringGroup) return;
      p = p.parent;
    }
    o.updateMatrix();
    o.matrixAutoUpdate = false;
  });

  let mirrorSlot = 0;
  const _mirrorTargetVec = new THREE.Vector3();

  function updateCockpitMirrors() {
    if (!cockpitMirrors.length) return;
    const m = cockpitMirrors[mirrorSlot % cockpitMirrors.length];
    mirrorSlot = (mirrorSlot + 1) % cockpitMirrors.length;
    if (!m || !m.mesh || !m.rtt) return;
    const prevRainVis = rainLines.visible;
    const prevLeftBeam = leftBeamCone.visible;
    const prevRightBeam = rightBeamCone.visible;
    try {
      cockpitGroup.updateMatrixWorld();
      m.mesh.visible = false;
      rainLines.visible = false;
      leftBeamCone.visible = false;
      rightBeamCone.visible = false;
      m.cam.position.copy(m.localPos).applyMatrix4(cabRoot.matrixWorld);
      _mirrorTargetVec.copy(m.localLookTarget).applyMatrix4(cabRoot.matrixWorld);
      m.cam.lookAt(_mirrorTargetVec);
      renderer.setRenderTarget(m.rtt);
      renderer.render(scene, m.cam);
      renderer.setRenderTarget(null);
      m.mesh.visible = true;
      rainLines.visible = prevRainVis;
      leftBeamCone.visible = prevLeftBeam;
      rightBeamCone.visible = prevRightBeam;
    } catch (err) {
      renderer.setRenderTarget(null);
      if (m.mesh) m.mesh.visible = true;
      rainLines.visible = prevRainVis;
      leftBeamCone.visible = prevLeftBeam;
      rightBeamCone.visible = prevRightBeam;
    }
  }

  // =========================================================================
  // 8. ANIMATED 3D WINDSHIELD WIPERS & DYNAMIC RAIN-STREAK GLASS
  // =========================================================================
  const wiperGroup = new THREE.Group();
  cockpitGroup.add(wiperGroup);

  const wiperMat = new THREE.MeshStandardMaterial({
    color: 0x090c12,
    roughness: 0.35,
    metalness: 0.8
  });

  function createWiperBlade(pivotX) {
    const pivot = new THREE.Group();
    pivot.position.set(pivotX, 1.01, -0.58);
    pivot.rotation.x = -0.62;

    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.56, 0.014), wiperMat);
    arm.position.set(0, 0.28, 0);
    pivot.add(arm);

    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.50, 0.022), wiperMat);
    blade.position.set(0.012, 0.32, -0.006);
    pivot.add(blade);

    wiperGroup.add(pivot);
    return pivot;
  }

  const leftWiper = createWiperBlade(-0.18);
  const rightWiper = createWiperBlade(0.32);

  const wsCanvas = document.createElement('canvas');
  wsCanvas.width = 512;
  wsCanvas.height = 256;
  const wsCtx = wsCanvas.getContext('2d');
  const wsTex = new THREE.CanvasTexture(wsCanvas);

  const wsGeo = new THREE.PlaneGeometry(1.42, 0.64, 16, 4);
  const wsPos = wsGeo.attributes.position;
  for (let i = 0; i < wsPos.count; i++) {
    const px = wsPos.getX(i);
    const py = wsPos.getY(i);
    const normX = px / 0.71;
    const normY = (py + 0.32) / 0.64;
    wsPos.setX(i, px * (1.0 - 0.04 * normY));
    wsPos.setZ(i, -0.045 * normX * normX);
  }
  wsGeo.computeVertexNormals();

  const windshieldMesh = new THREE.Mesh(
    wsGeo,
    new THREE.MeshBasicMaterial({
      map: wsTex,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      depthTest: true
    })
  );
  windshieldMesh.position.set(0.36, 1.255, -0.665);
  windshieldMesh.rotation.x = -1.08;
  windshieldMesh.visible = false;
  cockpitGroup.add(windshieldMesh);

  // =========================================================================
  // 9. LIGHTWEIGHT 1-DRAW-CALL RAIN STREAKS (ZERO WHITE SQUARES)
  // =========================================================================
  const MAX_RAIN = 260;
  let rainActive = 0;
  const rainPositions = new Float32Array(MAX_RAIN * 6);
  const rainDrops = [];
  for (let i = 0; i < MAX_RAIN; i++) {
    const x = (Math.random() - 0.5) * 24;
    const y = 0.4 + Math.random() * 11;
    const z = -22 + Math.random() * 28;
    const vy = 15 + Math.random() * 8;
    const len = 0.52 + Math.random() * 0.45;
    rainDrops.push({ x, y, z, vy, len });
    const p = i * 6;
    rainPositions[p] = x;
    rainPositions[p + 1] = y;
    rainPositions[p + 2] = z;
    rainPositions[p + 3] = x - 0.04;
    rainPositions[p + 4] = y + len;
    rainPositions[p + 5] = z - 0.18;
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
  rainGeo.setDrawRange(0, 0);
  const rainMat = new THREE.LineBasicMaterial({
    color: 0xc2e2ff,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const rainLines = new THREE.LineSegments(rainGeo, rainMat);
  rainLines.frustumCulled = false;
  rainLines.visible = false;
  scene.add(rainLines);

  // =========================================================================
  // 10. ULTRA-REALISTIC TRAFFIC VEHICLES & SHARED AUTOMOTIVE MATERIALS
  // =========================================================================
  const trafficPool = [];
  const TRAFFIC_COUNT = 9;

  function createContactShadowTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 128, 256);
    const gx = ctx.createRadialGradient(64, 128, 12, 64, 128, 62);
    gx.addColorStop(0.0, 'rgba(0,0,0,0.92)');
    gx.addColorStop(0.55, 'rgba(0,0,0,0.68)');
    gx.addColorStop(1.0, 'rgba(0,0,0,0)');
    ctx.save();
    ctx.translate(64, 128);
    ctx.scale(1.0, 2.0);
    ctx.translate(-64, -128);
    ctx.fillStyle = gx;
    ctx.fillRect(0, 0, 128, 256);
    ctx.restore();
    return new THREE.CanvasTexture(c);
  }

  function createAlloyWheelTextures() {
    // 1. Alloy rim + tire sidewall face texture (256x256)
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#090b0f';
    ctx.fillRect(0, 0, 256, 256);

    // Rubber tire sidewall shading & subtle radial ribs
    const tireGrad = ctx.createRadialGradient(128, 128, 74, 128, 128, 126);
    tireGrad.addColorStop(0.0, '#121419');
    tireGrad.addColorStop(0.5, '#1b1f27');
    tireGrad.addColorStop(0.9, '#0d0f13');
    tireGrad.addColorStop(1.0, '#06070a');
    ctx.fillStyle = tireGrad;
    ctx.beginPath();
    ctx.arc(128, 128, 126, 0, Math.PI * 2);
    ctx.fill();

    // Inner dark brake rotor backing
    ctx.fillStyle = '#181c24';
    ctx.beginPath();
    ctx.arc(128, 128, 86, 0, Math.PI * 2);
    ctx.fill();

    // Ventilated steel brake disc ring
    const discGrad = ctx.createRadialGradient(128, 128, 32, 128, 128, 76);
    discGrad.addColorStop(0.0, '#2c333f');
    discGrad.addColorStop(0.55, '#64748b');
    discGrad.addColorStop(0.85, '#94a3b8');
    discGrad.addColorStop(1.0, '#334155');
    ctx.fillStyle = discGrad;
    ctx.beginPath();
    ctx.arc(128, 128, 76, 0, Math.PI * 2);
    ctx.fill();

    // Rim outer barrel lip
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(128, 128, 84, 0, Math.PI * 2);
    ctx.stroke();

    // Twin-5-Spoke Forged Alloy Wheel Spokes
    ctx.save();
    ctx.translate(128, 128);
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      [-0.14, 0.14].forEach((off) => {
        ctx.save();
        ctx.rotate(a + off);
        const sg = ctx.createLinearGradient(-6, 18, 6, 82);
        sg.addColorStop(0, '#94a3b8');
        sg.addColorStop(0.5, '#e2e8f0');
        sg.addColorStop(1, '#64748b');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.moveTo(-6, 18);
        ctx.lineTo(-4, 82);
        ctx.lineTo(4, 82);
        ctx.lineTo(6, 18);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
    }
    ctx.restore();

    // Hub center cap + 5 lug bolts
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(128, 128, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#e2e8f0';
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.arc(128 + Math.cos(a) * 14, 128 + Math.sin(a) * 14, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    const faceTex = new THREE.CanvasTexture(c);
    faceTex.encoding = THREE.sRGBEncoding;

    // 2. Tire tread texture (64x128)
    const tc = document.createElement('canvas');
    tc.width = 64;
    tc.height = 128;
    const tg = tc.getContext('2d');
    tg.fillStyle = '#0c0e12';
    tg.fillRect(0, 0, 64, 128);
    tg.fillStyle = '#1b1f27';
    for (let y = 0; y < 128; y += 16) {
      tg.fillRect(4, y + 2, 18, 9);
      tg.fillRect(26, y + 6, 12, 9);
      tg.fillRect(42, y + 2, 18, 9);
    }
    const treadTex = new THREE.CanvasTexture(tc);
    treadTex.wrapS = THREE.RepeatWrapping;
    treadTex.wrapT = THREE.RepeatWrapping;
    treadTex.repeat.set(1, 5);
    treadTex.encoding = THREE.sRGBEncoding;

    return { faceTex, treadTex };
  }

  function createGrilleTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 64;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#05070b';
    ctx.fillRect(0, 0, 128, 64);
    ctx.strokeStyle = '#222a38';
    ctx.lineWidth = 2;
    for (let y = 4; y < 64; y += 8) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(128, y);
      ctx.stroke();
    }
    for (let x = 4; x < 128; x += 10) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 64);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createHeadlightClusterTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 64;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0b111b';
    ctx.fillRect(0, 0, 128, 64);
    // Outer housing bezel
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.strokeRect(3, 3, 122, 58);
    // Dual LED projectors
    [38, 90].forEach((cx) => {
      const g = ctx.createRadialGradient(cx, 28, 2, cx, 28, 20);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.45, '#cfe8ff');
      g.addColorStop(1, 'rgba(30,58,138,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, 28, 20, 0, Math.PI * 2);
      ctx.fill();
    });
    // Signature DRL lightbar along bottom
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(10, 48, 108, 6);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createTaillightClusterTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 64;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#180406';
    ctx.fillRect(0, 0, 128, 64);
    ctx.fillStyle = '#ff1a24';
    ctx.fillRect(8, 14, 112, 12);
    ctx.fillRect(12, 34, 68, 10);
    ctx.fillStyle = '#fb923c';
    ctx.fillRect(86, 34, 30, 10);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(40, 50, 46, 6);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createLicensePlateTexture(text) {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 48;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, 0, 128, 48);
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(0, 0, 18, 48);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, 124, 44);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 72, 25);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  const contactShadowTex = createContactShadowTexture();
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: contactShadowTex,
    transparent: true,
    opacity: 0.90,
    depthWrite: false
  });
  const wheelTextures = createAlloyWheelTextures();
  const tireMat = new THREE.MeshStandardMaterial({ map: wheelTextures.treadTex, color: 0x161920, roughness: 0.88, metalness: 0.05 });
  const wheelFaceMat = new THREE.MeshStandardMaterial({ map: wheelTextures.faceTex, roughness: 0.30, metalness: 0.65, envMapIntensity: 1.25 });
  const tireWheelMats = [tireMat, wheelFaceMat, wheelFaceMat];
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.24, metalness: 0.9, envMapIntensity: 1.45 });
  const windowMat = new THREE.MeshStandardMaterial({
    color: 0x050912,
    roughness: 0.05,
    metalness: 0.24,
    envMapIntensity: 1.65
  });
  const grilleMat = new THREE.MeshStandardMaterial({ map: createGrilleTexture(), roughness: 0.45, metalness: 0.6 });
  const headClusterMat = new THREE.MeshBasicMaterial({ map: createHeadlightClusterTexture() });
  const tailClusterMat = new THREE.MeshBasicMaterial({ map: createTaillightClusterTexture() });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xdbe2ea, roughness: 0.16, metalness: 0.95, envMapIntensity: 1.60 });
  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.34, metalness: 0.48 });
  const matteTrimMat = new THREE.MeshStandardMaterial({ color: 0x101319, roughness: 0.72, metalness: 0.14 });
  const plateMats = ['ICT 482', 'LHR 917', 'KHI 304', 'RWP 771', 'ISB 509'].map(
    (txt) => new THREE.MeshBasicMaterial({ map: createLicensePlateTexture(txt) })
  );
  const plateMat = plateMats[0];

  const busWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f3f5, metalness: 0.26, roughness: 0.28, envMapIntensity: 1.25 });
  const busBlueMat = new THREE.MeshStandardMaterial({ color: 0x0b2d7a, metalness: 0.52, roughness: 0.24, envMapIntensity: 1.40 });
  const busGlassMat = new THREE.MeshStandardMaterial({ color: 0x070a10, transparent: true, opacity: 0.56, roughness: 0.06, metalness: 0.24, envMapIntensity: 1.60 });
  const busBlkMat = new THREE.MeshStandardMaterial({ color: 0x0a0c10, roughness: 0.52, metalness: 0.36 });
  const busSeatMat = new THREE.MeshStandardMaterial({ color: 0x2a3a5c, roughness: 0.8 });
  const busInnerMat = new THREE.MeshStandardMaterial({ color: 0x1b1c1f, roughness: 0.8 });
  const busLampW = new THREE.MeshBasicMaterial({ color: 0xe6f0ff });
  const busLampR = new THREE.MeshBasicMaterial({ color: 0xff1a1a });
  const busLampI = new THREE.MeshBasicMaterial({ color: 0xfff0d0 });

  function createBannerTex(txt, bg, fg, w, h, fs) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = fg;
    g.font = '900 ' + fs + 'px sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(txt, w / 2, h / 2 + 4);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  const busBannerMat = new THREE.MeshBasicMaterial({
    map: createBannerTex('CITY EXPRESS · LUXURY COACH', '#f2f2f0', '#0a2a70', 1024, 128, 58)
  });
  const busLedMat = new THREE.MeshBasicMaterial({
    map: createBannerTex('LAHORE  ➜  KARACHI', '#050505', '#ffae1a', 512, 80, 44)
  });
  const roadKingSignMat = new THREE.MeshBasicMaterial({
    map: createBannerTex('ROAD KING', '#0a0a0c', '#ef4444', 512, 96, 56)
  });

  const truckCabMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.35, roughness: 0.26, envMapIntensity: 1.35 });
  const truckBoxMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.18, roughness: 0.38, envMapIntensity: 1.05 });
  const truckFrameMat = new THREE.MeshStandardMaterial({ color: 0x101319, roughness: 0.70, metalness: 0.35 });
  const semiCabMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, metalness: 0.70, roughness: 0.20, envMapIntensity: 1.50 });
  const semiTrailerMat = new THREE.MeshStandardMaterial({ color: 0xecedf0, metalness: 0.22, roughness: 0.34, envMapIntensity: 1.10 });
  const amberLedMat = new THREE.MeshBasicMaterial({ color: 0xffaa00 });
  const redLedMat = new THREE.MeshBasicMaterial({ color: 0xff1a1a });
  const headLedMat = new THREE.MeshBasicMaterial({ color: 0xe6f0ff });

  const _wheelGeoCache = {};
  function getWheelGeometry(radius, width, axis) {
    const key = `${radius}_${width}_${axis}`;
    if (!_wheelGeoCache[key]) {
      const geo = new THREE.CylinderGeometry(radius, radius, width, 18);
      if (axis === 'z') geo.rotateX(Math.PI / 2);
      else geo.rotateZ(Math.PI / 2);
      _wheelGeoCache[key] = geo;
    }
    return _wheelGeoCache[key];
  }

  function createDetailWheelMesh(radius, width) {
    return new THREE.Mesh(getWheelGeometry(radius, width, 'x'), tireWheelMats);
  }

  function attachHighwayLightsAndShadow(group, width, length, headY, tailY, isOncoming, wheelGroups, wheelRadius) {
    // Ground Ambient-Occlusion Contact Shadow so vehicle sits solidly on asphalt!
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(width * 1.28, length * 1.12),
      contactShadowMat
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, 0.014, 0);
    group.add(shadowPlane);

    const leftTailSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: redGlowTex, color: 0xff2222, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    leftTailSprite.scale.set(0.76, 0.44, 1);
    leftTailSprite.position.set(-width * 0.35, tailY, length * 0.5 + 0.08);
    group.add(leftTailSprite);

    const rightTailSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: redGlowTex, color: 0xff2222, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    rightTailSprite.scale.set(0.76, 0.44, 1);
    rightTailSprite.position.set(width * 0.35, tailY, length * 0.5 + 0.08);
    group.add(rightTailSprite);

    const redStreak = new THREE.Mesh(
      new THREE.PlaneGeometry(width * 0.78, 4.6),
      new THREE.MeshBasicMaterial({ map: redStreakTex, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    redStreak.rotation.x = -Math.PI / 2;
    redStreak.position.set(0, 0.02, length * 0.5 + 2.3);
    group.add(redStreak);

    const leftHeadSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: whiteHeadlightGlowTex, color: 0xe8f3ff, transparent: true, opacity: isOncoming ? 0.48 : 0.24, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    leftHeadSprite.scale.set(isOncoming ? 1.15 : 0.72, isOncoming ? 0.72 : 0.46, 1);
    leftHeadSprite.position.set(-width * 0.35, headY, -length * 0.5 - 0.1);
    group.add(leftHeadSprite);

    const rightHeadSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: whiteHeadlightGlowTex, color: 0xe8f3ff, transparent: true, opacity: isOncoming ? 0.48 : 0.24, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    rightHeadSprite.scale.set(isOncoming ? 1.15 : 0.72, isOncoming ? 0.72 : 0.46, 1);
    rightHeadSprite.position.set(width * 0.35, headY, -length * 0.5 - 0.1);
    group.add(rightHeadSprite);

    const headStreak = new THREE.Mesh(
      new THREE.PlaneGeometry(width * 0.94, isOncoming ? 9.5 : 5.6),
      new THREE.MeshBasicMaterial({
        map: whiteStreakTex,
        transparent: true,
        opacity: isOncoming ? 0.18 : 0.08,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    headStreak.rotation.x = -Math.PI / 2;
    headStreak.position.set(0, 0.022, -length * 0.5 - (isOncoming ? 4.8 : 2.8));
    group.add(headStreak);

    if (isOncoming) {
      group.rotation.y = Math.PI;
    }

    return {
      mesh: group,
      width,
      length,
      isOncoming,
      wheelGroups: wheelGroups || [],
      wheelAxis: 'x',
      wheelRadius: wheelRadius || 0.34,
      leftTailSprite,
      rightTailSprite,
      redStreak,
      leftHeadSprite,
      rightHeadSprite,
      headStreak,
      spraySprites: [],
      brakeFlashTimer: 0,
      headFlashTimer: 0
    };
  }

  // Sculpted Lofted Body Helper along -Z (front) to +Z (rear)
  function buildSculptedShell(sections, segW, mat, archList) {
    const N = sections.length - 1;
    const M = segW || 24;
    const pos = [];
    const idx = [];
    const sg = (v) => (v < 0 ? -1 : 1);
    const pw = (v, p) => sg(v) * Math.pow(Math.abs(v), p);

    for (let i = 0; i <= N; i++) {
      const [z, top, bot, halfW, sq] = sections[i];
      const mid = (top + bot) * 0.5;
      const hh = Math.max(0.01, (top - bot) * 0.5);
      for (let j = 0; j < M; j++) {
        const a = (2 * Math.PI * j) / M;
        const c = Math.cos(a);
        const s = Math.sin(a);
        let x = halfW * pw(c, sq) * (1 - 0.07 * Math.max(0, s));
        let y = mid + hh * pw(s, sq);
        if (archList) {
          for (let k = 0; k < archList.length; k++) {
            const [wz, ar, minX] = archList[k];
            const d = Math.hypot(z - wz, y - (ar * 0.88));
            if (d < ar && Math.abs(x) > minX) {
              const t = Math.min(1, (ar - d) / 0.07);
              x = sg(x) * (Math.abs(x) - t * (Math.abs(x) - minX));
            }
          }
        }
        pos.push(x, y, z);
      }
    }
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < M; j++) {
        const a = i * M + j;
        const b = i * M + ((j + 1) % M);
        const c = (i + 1) * M + j;
        const d = (i + 1) * M + ((j + 1) % M);
        idx.push(a, b, c, b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return new THREE.Mesh(geo, mat);
  }

  function buildRealisticPassengerVehicle(variant, isOncoming) {
    const group = new THREE.Group();
    const isSuv = variant.kind === 'suv';
    const isSport = variant.kind === 'supercar';
    const paintMat = new THREE.MeshStandardMaterial({
      color: variant.color,
      metalness: variant.metalness !== undefined ? variant.metalness : 0.78,
      roughness: variant.roughness !== undefined ? variant.roughness : 0.15,
      envMapIntensity: 1.65
    });

    const wheelRadius = isSuv ? 0.39 : (isSport ? 0.34 : 0.33);
    const wheelWidth = isSuv ? 0.27 : 0.24;
    const frontZ = isSport ? -1.36 : (isSuv ? -1.44 : -1.42);
    const rearZ = isSport ? 1.32 : (isSuv ? 1.42 : 1.38);
    const halfTrack = isSuv ? 0.87 : (isSport ? 0.88 : 0.83);
    const width = isSuv ? 2.02 : (isSport ? 1.98 : 1.90);
    const length = isSuv ? 4.78 : (isSport ? 4.52 : 4.68);
    const archR = wheelRadius + 0.08;

    // Lower body hull (-Z front -> +Z rear)
    const hullSections = isSuv ? [
      [-2.39, 0.56, 0.30, 0.64, 0.35],
      [-2.26, 0.90, 0.24, 0.88, 0.32],
      [-1.88, 1.06, 0.22, 0.96, 0.34],
      [-1.12, 1.12, 0.22, 0.97, 0.35],
      [0.00,  1.13, 0.22, 0.96, 0.35],
      [1.20,  1.16, 0.24, 0.97, 0.35],
      [2.16,  1.14, 0.27, 0.93, 0.34],
      [2.39,  0.96, 0.32, 0.74, 0.36]
    ] : isSport ? [
      [-2.26, 0.38, 0.17, 0.68, 0.38],
      [-2.08, 0.62, 0.14, 0.92, 0.38],
      [-1.55, 0.76, 0.14, 0.98, 0.40],
      [-0.75, 0.82, 0.14, 0.95, 0.40],
      [0.45,  0.86, 0.14, 0.96, 0.40],
      [1.45,  0.92, 0.15, 0.99, 0.38],
      [2.05,  0.88, 0.18, 0.93, 0.38],
      [2.26,  0.70, 0.24, 0.72, 0.40]
    ] : [
      [-2.34, 0.48, 0.20, 0.68, 0.36],
      [-2.18, 0.76, 0.17, 0.89, 0.36],
      [-1.70, 0.90, 0.17, 0.94, 0.36],
      [-0.95, 0.95, 0.17, 0.93, 0.36],
      [0.35,  0.96, 0.17, 0.93, 0.36],
      [1.45,  0.99, 0.18, 0.95, 0.36],
      [2.12,  0.96, 0.21, 0.89, 0.36],
      [2.34,  0.76, 0.26, 0.70, 0.38]
    ];
    group.add(buildSculptedShell(hullSections, 20, paintMat, [[frontZ, archR, 0.64], [rearZ, archR, 0.64]]));

    // Tinted Glass Cabin Greenhouse + Roof Cap + A/B/C Pillars
    const cabSections = isSuv ? [
      [-1.15, 1.15, 1.04, 0.83, 0.36],
      [-0.58, 1.67, 1.04, 0.79, 0.38],
      [0.55,  1.69, 1.05, 0.78, 0.38],
      [1.48,  1.65, 1.07, 0.76, 0.38],
      [2.04,  1.16, 1.06, 0.78, 0.38]
    ] : isSport ? [
      [-1.10, 0.80, 0.72, 0.76, 0.44],
      [-0.48, 1.18, 0.73, 0.71, 0.44],
      [0.25,  1.21, 0.74, 0.70, 0.44],
      [0.95,  1.09, 0.76, 0.67, 0.44],
      [1.56,  0.90, 0.78, 0.64, 0.46]
    ] : [
      [-1.08, 0.95, 0.86, 0.79, 0.40],
      [-0.52, 1.39, 0.86, 0.74, 0.40],
      [0.35,  1.42, 0.87, 0.74, 0.40],
      [1.05,  1.34, 0.88, 0.72, 0.40],
      [1.68,  0.98, 0.90, 0.70, 0.42]
    ];
    const cabWindowMat = variant.isPlayer ? new THREE.MeshStandardMaterial({
      color: 0x050912,
      roughness: 0.05,
      metalness: 0.24,
      transparent: true,
      opacity: 0.50,
      envMapIntensity: 1.65
    }) : windowMat;
    group.add(buildSculptedShell(cabSections, 18, cabWindowMat, null));

    // Painted roof panel over cabin so overhead streetlights glint off body paint
    const roofW = isSuv ? 1.24 : (isSport ? 1.02 : 1.16);
    const roofL = isSuv ? 1.95 : (isSport ? 0.95 : 1.18);
    const roofY = isSuv ? 1.675 : (isSport ? 1.195 : 1.405);
    const roofZ = isSuv ? 0.42 : (isSport ? -0.05 : 0.14);
    const roofMesh = new THREE.Mesh(new THREE.BoxGeometry(roofW, 0.045, roofL), paintMat);
    roofMesh.position.set(0, roofY, roofZ);
    group.add(roofMesh);

    // Shark-fin roof antenna
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.07, 0.16), matteTrimMat);
    fin.position.set(0, roofY + 0.05, roofZ + roofL * 0.38);
    group.add(fin);

    // Side B-pillars & Side Mirrors
    [-1, 1].forEach((s) => {
      const bPillar = new THREE.Mesh(new THREE.BoxGeometry(0.03, isSuv ? 0.56 : 0.44, 0.11), matteTrimMat);
      bPillar.position.set(s * (isSuv ? 0.78 : 0.73), isSuv ? 1.36 : 1.14, 0.05);
      group.add(bPillar);

      const mirrorArm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.06), matteTrimMat);
      mirrorArm.position.set(s * (width * 0.5 - 0.02), isSuv ? 1.13 : (isSport ? 0.81 : 0.95), -0.68);
      group.add(mirrorArm);

      const mirrorCap = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.12), paintMat);
      mirrorCap.position.set(s * (width * 0.5 + 0.05), isSuv ? 1.15 : (isSport ? 0.83 : 0.97), -0.66);
      group.add(mirrorCap);

      // Lower side skirts
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 2.05), matteTrimMat);
      skirt.position.set(s * (width * 0.48), isSport ? 0.16 : 0.21, 0);
      group.add(skirt);
    });

    // Front Grille, Splitter & Textured Headlight Clusters
    const headY = isSuv ? 0.80 : (isSport ? 0.52 : 0.66);
    const tailY = isSuv ? 0.98 : (isSport ? 0.74 : 0.84);
    const grilleH = isSuv ? 0.34 : (isSport ? 0.18 : 0.22);
    const grilleW = isSuv ? 0.92 : (isSport ? 0.98 : 0.84);
    const grille = new THREE.Mesh(new THREE.BoxGeometry(grilleW, grilleH, 0.06), grilleMat);
    grille.position.set(0, headY - 0.08, -length * 0.485);
    group.add(grille);

    const grilleFrame = new THREE.Mesh(new THREE.BoxGeometry(grilleW + 0.05, grilleH + 0.04, 0.04), chromeMat);
    grilleFrame.position.set(0, headY - 0.08, -length * 0.482);
    group.add(grilleFrame);

    const splitter = new THREE.Mesh(new THREE.BoxGeometry(width * 0.86, 0.04, 0.22), carbonMat);
    splitter.position.set(0, isSport ? 0.14 : (isSuv ? 0.26 : 0.18), -length * 0.48);
    group.add(splitter);

    const pMat = plateMats[variant.plateIdx % plateMats.length];
    const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.12), pMat);
    frontPlate.rotation.y = Math.PI;
    frontPlate.position.set(0, isSuv ? 0.48 : 0.36, -length * 0.495);
    group.add(frontPlate);

    const rearPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.13), pMat);
    rearPlate.position.set(0, tailY - 0.22, length * 0.495);
    group.add(rearPlate);

    // Rear Diffuser + Quad Exhausts + Spoiler on sporty models
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(width * 0.80, 0.16, 0.12), matteTrimMat);
    diffuser.position.set(0, isSuv ? 0.32 : 0.24, length * 0.488);
    group.add(diffuser);

    [-1, 1].forEach((s) => {
      // Headlight Cluster Plane
      const hl = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.15), headClusterMat);
      hl.rotation.y = Math.PI;
      hl.position.set(s * (width * 0.34), headY, -length * 0.488);
      group.add(hl);

      // Taillight Cluster Plane
      const tl = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.14), tailClusterMat);
      tl.position.set(s * (width * 0.34), tailY, length * 0.492);
      group.add(tl);

      // Exhaust tips
      for (let e = 0; e < 2; e++) {
        const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.14, 10).rotateX(Math.PI / 2), chromeMat);
        ex.position.set(s * (0.46 + e * 0.11), isSuv ? 0.30 : 0.23, length * 0.495);
        group.add(ex);
      }
    });

    // Center LED brake strip (full-width bar on SUV / rear lip spoiler on sport)
    if (isSuv) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(width * 0.56, 0.035, 0.04), busLampR);
      bar.position.set(0, tailY + 0.02, length * 0.492);
      group.add(bar);
    } else if (isSport) {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(width * 0.84, 0.035, 0.24), carbonMat);
      wing.position.set(0, 1.00, length * 0.44);
      group.add(wing);
      [-0.45, 0.45].forEach((wx) => {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.13, 0.14), carbonMat);
        strut.position.set(wx, 0.93, length * 0.44);
        group.add(strut);
      });
    }

    // 4 Spinning Multi-Spoke Alloy Wheels + Tires
    const wheelGroups = [];
    [-1, 1].forEach((s) => {
      [frontZ, rearZ].forEach((wz) => {
        const wMesh = createDetailWheelMesh(wheelRadius, wheelWidth);
        wMesh.position.set(s * halfTrack, wheelRadius, wz);
        group.add(wMesh);
        wheelGroups.push(wMesh);
      });
    });

    const built = attachHighwayLightsAndShadow(group, width, length, headY, tailY, isOncoming, wheelGroups, wheelRadius);
    built.paintMat = paintMat;
    built.windowMat = cabWindowMat;
    return built;
  }

  function buildBoxCargoTruckMesh(isOncoming) {
    const group = new THREE.Group();
    const width = 2.38;
    const length = 7.4;

    const cabPaint = truckCabMat;
    const boxMat = truckBoxMat;
    const frameMat = truckFrameMat;
    const amberLed = amberLedMat;

    // Steel chassis rails
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.24, 6.8), frameMat);
    chassis.position.set(0, 0.62, 0.1);
    group.add(chassis);

    // Cab-over-engine front truck cab (-Z front)
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2.20, 1.72, 1.95), cabPaint);
    cab.position.set(0, 1.56, -2.55);
    group.add(cab);

    const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.72, 0.08), windowMat);
    windshield.position.set(0, 1.88, -3.52);
    windshield.rotation.x = -0.14;
    group.add(windshield);

    const frontGrille = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.46, 0.06), grilleMat);
    frontGrille.position.set(0, 1.15, -3.53);
    group.add(frontGrille);

    const bumper = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.28, 0.22), frameMat);
    bumper.position.set(0, 0.68, -3.54);
    group.add(bumper);

    // Corrugated insulated cargo container
    const box = new THREE.Mesh(new THREE.BoxGeometry(2.36, 2.36, 5.05), boxMat);
    box.position.set(0, 2.12, 1.05);
    group.add(box);

    // Aluminum corner trim & vertical side ribs
    [-1, 1].forEach((s) => {
      const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 5.10), chromeMat);
      topTrim.position.set(s * 1.18, 3.28, 1.05);
      group.add(topTrim);
      const botTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.10, 5.10), chromeMat);
      botTrim.position.set(s * 1.18, 0.95, 1.05);
      group.add(botTrim);
      const marker = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.14), amberLed);
      marker.position.set(s * 1.19, 3.20, -1.25);
      group.add(marker);
      const rearMarker = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.14), busLampR);
      rearMarker.position.set(s * 1.19, 3.20, 3.45);
      group.add(rearMarker);

      // Side mirrors + Headlights + Taillights
      const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.10), frameMat);
      mirror.position.set(s * 1.24, 1.85, -3.30);
      group.add(mirror);

      const hl = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.18), headClusterMat);
      hl.rotation.y = Math.PI;
      hl.position.set(s * 0.78, 0.92, -3.55);
      group.add(hl);

      const tl = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.16), tailClusterMat);
      tl.position.set(s * 0.76, 0.76, 3.62);
      group.add(tl);
    });

    // Rear bumper underride guard + license plate + roll-door latches
    const underride = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.14, 0.14), frameMat);
    underride.position.set(0, 0.48, 3.60);
    group.add(underride);

    [-0.36, 0.36].forEach((lx) => {
      const latch = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.22, 6), chromeMat);
      latch.position.set(lx, 2.12, 3.59);
      group.add(latch);
    });

    const wheelGroups = [];
    const wheelR = 0.46;
    [-1, 1].forEach((s) => {
      const fw = createDetailWheelMesh(wheelR, 0.28);
      fw.position.set(s * 0.98, wheelR, -2.55);
      group.add(fw);
      wheelGroups.push(fw);

      [0.72, 1.05].forEach((rx) => {
        const rw = createDetailWheelMesh(wheelR, 0.24);
        rw.position.set(s * rx, wheelR, 2.10);
        group.add(rw);
        wheelGroups.push(rw);
      });
    });

    return attachHighwayLightsAndShadow(group, width, length, 0.92, 0.78, isOncoming, wheelGroups, wheelR);
  }

  function buildLuxuryCoachBusMesh(isOncoming) {
    const group = new THREE.Group();
    const busBody = new THREE.Group();
    busBody.rotation.y = Math.PI / 2;
    group.add(busBody);

    const width = 2.55;
    const length = 12.0;

    const addB = (o, x, y, z) => { o.position.set(x, y, z); busBody.add(o); return o; };
    const boxB = (w, h, d, m, x, y, z) => addB(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), x, y, z);
    const cylZB = (r, l, m, x, y, z) => addB(new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 18).rotateX(Math.PI / 2), m), x, y, z);

    const F = k => x => {
      if (x <= k[0][0]) return k[0][1];
      for (let i = 0; i < k.length - 1; i++) {
        if (x <= k[i + 1][0]) {
          const p0 = k[Math.max(i - 1, 0)][1], p1 = k[i][1], p2 = k[i + 1][1], p3 = k[Math.min(i + 2, k.length - 1)][1];
          const t = (x - k[i][0]) / (k[i + 1][0] - k[i][0]);
          return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
        }
      }
      return k[k.length - 1][1];
    };
    const sg = v => v < 0 ? -1 : 1;
    const pw = (v, p) => sg(v) * Math.pow(Math.abs(v), p);
    const ARCH = [[3.6, 0.82], [-3.4, 0.6]];
    const T = F([[-6, 2.9], [-5.8, 3.3], [-5.2, 3.55], [5.0, 3.55], [5.6, 3.45], [5.9, 3.2], [6, 2.9]]);
    const B = F([[-6, 0.75], [-5.6, 0.55], [5.6, 0.55], [6, 0.7]]);
    const W = F([[-6, 1.1], [-5.5, 1.26], [0, 1.275], [5.5, 1.26], [6, 1.1]]);
    const N = 52, M = 22, pos = [], G = [[], [], []];

    for (let i = 0; i <= N; i++) {
      const x = -6 + 12 * (0.5 - 0.5 * Math.cos(Math.PI * i / N));
      const e = Math.min(1, Math.min(x + 6, 6 - x) / 0.35);
      const sc = Math.sqrt(1 - (1 - e) * (1 - e));
      const top = T(x), bot = B(x), w = W(x) * sc, mid = (top + bot) / 2, hh = (top - bot) / 2 * sc;
      for (let j = 0; j < M; j++) {
        const a = 2 * Math.PI * j / M, c = Math.cos(a), s = Math.sin(a);
        let z = w * pw(c, 0.33) * (1 - 0.07 * Math.max(0, s));
        let y = mid + hh * pw(s, 0.33);
        for (const [wx, zr] of ARCH) {
          const d = Math.hypot(x - wx, y - 0.5);
          if (d < 0.7 && Math.abs(z) > zr) {
            const t = Math.min(1, (0.7 - d) / 0.08);
            z = sg(z) * (Math.abs(z) - t * (Math.abs(z) - zr));
          }
        }
        pos.push(x, y, z);
      }
    }
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < M; j++) {
        const a = i * M + j, b = i * M + (j + 1) % M, c = (i + 1) * M + j, d = (i + 1) * M + (j + 1) % M;
        const x = (pos[a * 3] + pos[c * 3]) / 2, s = Math.sin(2 * Math.PI * (j + 0.5) / M);
        let k = 1;
        if ((s > 0.02 && s < 0.36 && x > -5.35 && x < 5.3) || (x > 5.38 && s > -0.12 && s < 0.75) || (x < -5.5 && s > 0 && s < 0.5)) k = 0;
        else if (s < -0.2) k = 2;
        G[k].push(a, c, b, b, c, d);
      }
    }
    const shellGeo = new THREE.BufferGeometry();
    shellGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    shellGeo.setIndex([...G[0], ...G[1], ...G[2]]);
    let offset = 0;
    G.forEach((arr, idx) => {
      shellGeo.addGroup(offset, arr.length, idx);
      offset += arr.length;
    });
    shellGeo.computeVertexNormals();
    busBody.add(new THREE.Mesh(shellGeo, [busGlassMat, busWhiteMat, busBlueMat]));

    boxB(11.2, 0.45, 2.1, busBlkMat, 0, 0.5, 0);

    [-1, 1].forEach(s => {
      for (let i = 0; i < 10; i++) boxB(0.07, 1.15, 0.04, busBlkMat, -4.6 + i * 1.0, 2.52, s * 1.285);
      boxB(11.0, 0.04, 0.04, busBlkMat, 0, 3.1, s * 1.28);
      boxB(11.0, 0.04, 0.04, busBlkMat, 0, 1.95, s * 1.28);

      const p = new THREE.Mesh(new THREE.PlaneGeometry(8, 0.75), busBannerMat);
      p.position.set(-1.0, 1.5, s * 1.282);
      if (s < 0) p.rotation.y = Math.PI;
      busBody.add(p);

      boxB(0.12, 0.5, 0.3, busBlkMat, 5.35, 2.6, s * 1.55);
      addB(new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.4, 8).rotateX(Math.PI / 2), chromeMat), 5.35, 2.6, s * 1.38);

      boxB(0.03, 0.04, 0.6, busLampW, 5.9, 1.18, s * 0.82);
      boxB(0.1, 0.1, 0.1, busLampW, 5.95, 0.62, s * 0.95);
      boxB(0.04, 0.7, 0.18, busLampR, -5.9, 1.5, s * 0.9);
      boxB(0.04, 0.2, 0.4, busLampR, -5.9, 0.9, s * 0.55);
      boxB(0.03, 0.5, 0.5, busBlkMat, -2.6, 0.55, s * 1.1);
    });

    boxB(2.4, 0.28, 1.6, busWhiteMat, -1.2, 3.68, 0);
    boxB(0.5, 0.04, 0.5, chromeMat, 2.5, 3.57, 0);
    boxB(0.02, 0.4, 0.02, busBlkMat, -4.6, 3.75, 0.7);
    boxB(0.04, 0.45, 1.2, busBlkMat, 5.97, 1.0, 0);
    for (let i = 0; i < 7; i++) boxB(0.045, 0.03, 1.1, chromeMat, 5.98, 0.82 + i * 0.06, 0);
    boxB(0.2, 0.28, 2.3, busBlkMat, 5.9, 0.58, 0);

    const led = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.26), busLedMat);
    led.rotation.y = Math.PI / 2;
    addB(led, 5.93, 2.82, 0);

    boxB(0.04, 0.42, 0.9, busLampI, -5.95, 1.0, 0);
    boxB(0.01, 0.12, 0.45, plateMat, -5.99, 0.95, 0);

    const rows = [];
    for (let i = 0; i < 10; i++) rows.push(-4.9 + i * 0.85);
    const sb = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 0.75, 0.42), busSeatMat, rows.length * 4);
    const sh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.2, 0.3), busSeatMat, rows.length * 4);
    const sc2 = new THREE.InstancedMesh(new THREE.BoxGeometry(0.5, 0.12, 0.42), busSeatMat, rows.length * 4);
    const mt = new THREE.Matrix4();
    let n = 0;
    rows.forEach(x => [-0.95, -0.45, 0.45, 0.95].forEach(z => {
      mt.makeTranslation(x, 1.72, z); sb.setMatrixAt(n, mt);
      mt.makeTranslation(x, 2.25, z); sh.setMatrixAt(n, mt);
      mt.makeTranslation(x + 0.2, 1.28, z); sc2.setMatrixAt(n, mt);
      n++;
    }));
    busBody.add(sb, sh, sc2);
    [-1, 1].forEach(s => {
      boxB(9.6, 0.025, 0.12, busLampI, -0.3, 3.22, s * 0.55);
    });

    const wheelGroups = [];
    const makeBusWheel = (x, z, w) => {
      const geo = new THREE.CylinderGeometry(0.52, 0.52, w, 18);
      geo.rotateX(Math.PI / 2);
      const wg = new THREE.Mesh(geo, tireWheelMats);
      wg.position.set(x, 0.52, z);
      busBody.add(wg);
      wheelGroups.push(wg);
    };
    cylZB(0.07, 2.1, busBlkMat, 3.6, 0.52, 0);
    cylZB(0.07, 2.1, busBlkMat, -3.4, 0.52, 0);
    [-1, 1].forEach(s => {
      makeBusWheel(3.6, s * 1.02, 0.34);
      makeBusWheel(-3.4, s * 0.78, 0.27);
      makeBusWheel(-3.4, s * 1.1, 0.27);
    });

    const builtBus = attachHighwayLightsAndShadow(group, width, length, 1.15, 1.5, isOncoming, wheelGroups, 0.52);
    builtBus.wheelAxis = 'z';
    return builtBus;
  }

  function buildRoadKingSemiTruckMesh(isOncoming) {
    const group = new THREE.Group();
    const truckBody = new THREE.Group();
    const scale = 0.85;
    truckBody.scale.set(scale, scale, scale);
    truckBody.rotation.y = Math.PI / 2;
    group.add(truckBody);

    const cabPaint = semiCabMat;
    const trailerMat = semiTrailerMat;
    const frameMat = truckFrameMat;
    const amberLed = amberLedMat;
    const redLed = redLedMat;
    const headLed = headLedMat;

    const addT = (o, x, y, z) => { o.position.set(x, y, z); truckBody.add(o); return o; };
    const boxT = (w, h, d, m, x, y, z) => addT(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), x, y, z);
    const cylXT = (r, l, m, x, y, z) => addT(new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 14).rotateZ(Math.PI / 2), m), x, y, z);

    boxT(13.2, 0.25, 0.9, frameMat, -1.6, 0.72, 0);
    boxT(9.8, 2.75, 2.55, trailerMat, -3.5, 2.55, 0);
    boxT(9.9, 0.12, 2.60, chromeMat, -3.5, 3.92, 0);
    boxT(9.9, 0.15, 2.60, chromeMat, -3.5, 1.18, 0);
    boxT(0.15, 0.18, 2.4, frameMat, -8.35, 0.55, 0);

    const F = k => x => {
      if (x <= k[0][0]) return k[0][1];
      for (let i = 0; i < k.length - 1; i++) {
        if (x <= k[i + 1][0]) {
          const p0 = k[Math.max(i - 1, 0)][1], p1 = k[i][1], p2 = k[i + 1][1], p3 = k[Math.min(i + 2, k.length - 1)][1];
          const t = (x - k[i][0]) / (k[i + 1][0] - k[i][0]);
          return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
        }
      }
      return k[k.length - 1][1];
    };
    const sg = v => v < 0 ? -1 : 1;
    const pw = (v, p) => sg(v) * Math.pow(Math.abs(v), p);
    const CT = F([[1.45, 2.95], [1.7, 3.35], [2.4, 3.45], [3.15, 3.05], [3.55, 2.3], [3.85, 1.92], [4.95, 1.78], [5.15, 1.45]]);
    const CB = F([[1.45, 0.9], [5.15, 0.85]]);
    const CW = F([[1.45, 1.24], [3.2, 1.24], [4.8, 1.12], [5.15, 0.95]]);
    const N = 36, M = 20, pos = [], G = [[], []];

    for (let i = 0; i <= N; i++) {
      const x = 1.45 + 3.7 * (0.5 - 0.5 * Math.cos(Math.PI * i / N));
      const e = Math.min(1, Math.min(x - 1.45, 5.15 - x) / 0.15);
      const sc = Math.sqrt(1 - (1 - e) * (1 - e));
      const top = CT(x), bot = CB(x), w = CW(x) * sc, mid = (top + bot) / 2, hh = (top - bot) / 2 * sc;
      for (let j = 0; j < M; j++) {
        const a = 2 * Math.PI * j / M, c = Math.cos(a), s = Math.sin(a);
        let z = w * pw(c, 0.25) * (1 - 0.08 * Math.max(0, s));
        let y = mid + hh * pw(s, 0.25);
        if (x > 3.6) {
          const d = Math.hypot(x - 4.3, y - 0.55);
          if (d < 0.72 && Math.abs(z) > 0.78) {
            const t = Math.min(1, (0.72 - d) / 0.08);
            z = sg(z) * (Math.abs(z) - t * (Math.abs(z) - 0.78));
          }
        }
        pos.push(x, y, z);
      }
    }
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < M; j++) {
        const a = i * M + j, b = i * M + (j + 1) % M, c = (i + 1) * M + j, d = (i + 1) * M + (j + 1) % M;
        const x = (pos[a * 3] + pos[c * 3]) / 2, s = Math.sin(2 * Math.PI * (j + 0.5) / M);
        G[(s > 0.12 && s < 0.65 && x > 2.75 && x < 3.68) ? 0 : 1].push(a, c, b, b, c, d);
      }
    }
    const cabGeo = new THREE.BufferGeometry();
    cabGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    cabGeo.setIndex([...G[0], ...G[1]]);
    cabGeo.addGroup(0, G[0].length, 0);
    cabGeo.addGroup(G[0].length, G[1].length, 1);
    cabGeo.computeVertexNormals();
    truckBody.add(new THREE.Mesh(cabGeo, [windowMat, cabPaint]));

    boxT(0.08, 0.85, 1.25, chromeMat, 5.14, 1.32, 0);
    boxT(0.09, 0.78, 1.15, frameMat, 5.15, 1.32, 0);
    for (let i = 0; i < 8; i++) boxT(0.1, 0.025, 1.12, chromeMat, 5.16, 0.98 + i * 0.095, 0);
    boxT(0.28, 0.38, 2.48, chromeMat, 5.12, 0.62, 0);

    const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.30), roadKingSignMat);
    signMesh.rotation.y = Math.PI / 2;
    addT(signMesh, 3.38, 3.12, 0);

    for (let i = -2; i <= 2; i++) boxT(0.08, 0.06, 0.1, amberLed, 3.35, 3.38, i * 0.42);
    for (let i = -1; i <= 1; i++) boxT(0.06, 0.08, 0.12, redLed, -8.42, 3.85, i * 0.85);

    [-1, 1].forEach(s => {
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 2.95, 12), chromeMat);
      addT(stack, 1.48, 2.45, s * 1.22);
      cylXT(0.32, 1.45, chromeMat, 2.35, 0.72, s * 0.98);
      boxT(0.16, 0.45, 0.25, chromeMat, 3.25, 2.45, s * 1.42);
      boxT(0.1, 0.18, 0.42, headLed, 5.12, 0.92, s * 0.92);
      boxT(0.06, 0.18, 0.65, redLed, -8.42, 0.95, s * 0.78);
    });

    const truckWheels = [];
    const makeTruckWheel = (x, z) => {
      const wg = new THREE.Mesh(getWheelGeometry(0.55, 0.30, 'z'), tireWheelMats);
      wg.position.set(x, 0.55, z);
      truckBody.add(wg);
      truckWheels.push(wg);
    };
    [-1, 1].forEach(s => {
      makeTruckWheel(4.3, s * 1.05);
      for (const x of [0.95, -0.35, -6.5, -7.75]) {
        makeTruckWheel(x, s * 0.82);
        makeTruckWheel(x, s * 1.16);
      }
    });

    const builtTruck = attachHighwayLightsAndShadow(group, 2.45, 11.4, 0.85, 0.88, isOncoming, truckWheels, 0.55);
    builtTruck.wheelAxis = 'z';
    return builtTruck;
  }

  const TRAFFIC_VARIANTS = {
    sedan_white:  { kind: 'sedan',    color: 0xeaf0f8, metalness: 0.42, roughness: 0.15, plateIdx: 0 },
    sedan_grey:   { kind: 'sedan',    color: 0x525c6b, metalness: 0.78, roughness: 0.14, plateIdx: 1 },
    sedan_blue:   { kind: 'sedan',    color: 0x0e2a5c, metalness: 0.84, roughness: 0.13, plateIdx: 2 },
    suv_black:    { kind: 'suv',      color: 0x10141c, metalness: 0.82, roughness: 0.14, plateIdx: 3 },
    suv_silver:   { kind: 'suv',      color: 0x94a3b8, metalness: 0.86, roughness: 0.14, plateIdx: 4 },
    sport_red:    { kind: 'supercar', color: 0xb91c1c, metalness: 0.70, roughness: 0.13, plateIdx: 0 },
    sport_yellow: { kind: 'supercar', color: 0xeab308, metalness: 0.45, roughness: 0.14, plateIdx: 1 }
  };

  function createVehicleMesh(type, isOncoming) {
    if (type === 'bus') return buildLuxuryCoachBusMesh(isOncoming);
    if (type === 'truck') return buildRoadKingSemiTruckMesh(isOncoming);
    if (type === 'box_truck') return buildBoxCargoTruckMesh(isOncoming);
    const variant = TRAFFIC_VARIANTS[type] || TRAFFIC_VARIANTS.sedan_grey;
    return buildRealisticPassengerVehicle(variant, isOncoming);
  }

  const vehicleCache = {};
  function getOrBuildVehicle(type, isOncoming) {
    const key = `${type}_${isOncoming ? 'on' : 'same'}`;
    if (!vehicleCache[key]) vehicleCache[key] = [];
    const freeItem = vehicleCache[key].find(item => !item.inUse);
    if (freeItem) {
      freeItem.inUse = true;
      return freeItem;
    }
    const built = createVehicleMesh(type, isOncoming);
    // Freeze static child transforms inside traffic vehicle (skip root mesh, wheelGroups, and glow sprites)
    if (built && built.mesh) {
      const dynamicNodes = new Set([built.mesh]);
      if (built.wheelGroups) {
        built.wheelGroups.forEach((wg) => {
          dynamicNodes.add(wg);
          wg.traverse((ch) => dynamicNodes.add(ch));
        });
      }
      built.mesh.traverse((ch) => {
        if (!dynamicNodes.has(ch) && !ch.isSprite) {
          ch.updateMatrix();
          ch.matrixAutoUpdate = false;
        }
      });
    }
    built.inUse = true;
    vehicleCache[key].push(built);
    return built;
  }

  function prewarmTrafficFleet() {
    const prewarmTypes = [
      'sedan_white', 'sedan_grey', 'sedan_blue',
      'suv_black', 'suv_silver',
      'sport_red', 'sport_yellow',
      'box_truck', 'bus', 'truck'
    ];
    for (let i = 0; i < prewarmTypes.length; i++) {
      const item = getOrBuildVehicle(prewarmTypes[i], i % 2 === 0);
      item.inUse = false;
    }
  }

  function spawnTrafficCar(carObj, initialZ) {
    if (carObj.builtRef) carObj.builtRef.inUse = false;
    if (carObj.mesh) scene.remove(carObj.mesh);

    const isOncoming = Math.random() < 0.42;
    const lanePool = isOncoming ? ONCOMING_LANES : SAME_DIR_LANES;
    const laneIdx = lanePool[Math.floor(Math.random() * lanePool.length)];
    const types = [
      'sedan_white', 'sedan_grey', 'sedan_blue',
      'suv_black', 'suv_silver',
      'sport_red', 'sport_yellow',
      'box_truck', 'bus', 'truck'
    ];
    const type = types[Math.floor(Math.random() * types.length)];
    const built = getOrBuildVehicle(type, isOncoming);

    let z = initialZ !== undefined ? initialZ : (-145 - Math.random() * 140);
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < trafficPool.length; i++) {
        const other = trafficPool[i];
        if (other !== carObj && other.mesh && Math.abs(other.mesh.position.x - LANE_CENTERS[laneIdx]) < 2.1) {
          const minGap = (built.length + (other.length || 5)) * 0.5 + 18;
          if (Math.abs(other.mesh.position.z - z) < minGap) {
            z = other.mesh.position.z - minGap - 14 - Math.random() * 20;
          }
        }
      }
    }

    built.mesh.rotation.set(0, isOncoming ? Math.PI : 0, 0);
    built.mesh.position.set(LANE_CENTERS[laneIdx], 0, z);
    scene.add(built.mesh);

    carObj.builtRef = built;
    carObj.mesh = built.mesh;
    carObj.width = built.width;
    carObj.length = built.length;
    carObj.isOncoming = isOncoming;
    carObj.lane = laneIdx;
    carObj.targetX = LANE_CENTERS[laneIdx];
    carObj.wheelGroups = built.wheelGroups;
    carObj.wheelAxis = built.wheelAxis || 'x';
    carObj.wheelRadius = built.wheelRadius;
    carObj.leftTailSprite = built.leftTailSprite;
    carObj.rightTailSprite = built.rightTailSprite;
    carObj.redStreak = built.redStreak;
    carObj.leftHeadSprite = built.leftHeadSprite;
    carObj.rightHeadSprite = built.rightHeadSprite;
    carObj.headStreak = built.headStreak;
    carObj.spraySprites = built.spraySprites;
    carObj.brakeFlashTimer = 0;
    carObj.headFlashTimer = 0;
    const isHeavy = (type === 'bus' || type === 'truck' || type === 'box_truck');
    const isSport = (type === 'sport_red' || type === 'sport_yellow');
    carObj.speed = isOncoming
      ? -(18 + Math.random() * 11)
      : (isSport ? (23 + Math.random() * 10) : (isHeavy ? (14 + Math.random() * 7) : (18 + Math.random() * 9)));
    carObj.baseSpeed = carObj.speed;
    carObj.crashVx = 0;
    carObj.crashSpinVel = 0;
    carObj.steerVisual = 0;
    carObj.crashed = false;
    carObj.passed = false;
    carObj.bumpCd = 0;
  }

  // =========================================================================
  // PLAYER EXTERIOR VEHICLE (REALISTIC BMW X5/M4 + OFFLINE GLB 2019-bm5.glb)
  // =========================================================================
  const playerCarExterior = new THREE.Group();
  scene.add(playerCarExterior);
  playerCarExterior.visible = true;

  // Ground AO Contact Shadow & Taillight Glow attached to player exterior rig
  const playerContactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.55, 5.15),
    contactShadowMat
  );
  playerContactShadow.rotation.x = -Math.PI / 2;
  playerContactShadow.position.set(0, 0.015, 0);
  playerCarExterior.add(playerContactShadow);

  const playerTailStreak = new THREE.Mesh(
    new THREE.PlaneGeometry(1.65, 3.8),
    new THREE.MeshBasicMaterial({ map: redStreakTex, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  playerTailStreak.rotation.x = -Math.PI / 2;
  playerTailStreak.position.set(0, 0.02, 4.3);
  playerCarExterior.add(playerTailStreak);

  const playerBrakeGlowSprites = [-0.74, 0.74].map((bx) => {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: redGlowTex, color: 0xff2222, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    sp.scale.set(0.48, 0.28, 1);
    sp.position.set(bx, 1.08, 2.38);
    playerCarExterior.add(sp);
    return sp;
  });

  const exhaustFlameTex = createRadialGlowTexture('rgba(255, 225, 145, 0.95)', 'rgba(255, 110, 30, 0.38)');
  const playerExhaustFlames = [-0.62, 0.62].map((ex) => {
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: exhaustFlameTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    sp.scale.set(0.32, 0.32, 1);
    sp.position.set(ex, 0.34, 2.38);
    sp.visible = false;
    playerCarExterior.add(sp);
    return sp;
  });

  const playerWheels = {
    frontPivots: [],
    frontRolling: [],
    rearRolling: []
  };
  const playerBrakeLights = [];
  const playerHeadLights = [];
  let _lastAppliedBMWLightMode = -1;
  let playerRoofY = 1.76;
  let playerBodyMaterials = [];
  let playerGlassMaterials = [];
  const STOCK_PAINT_HEX = '#0b1220';
  const GLASS_PRESETS = {
    light: { color: 0x1e2c42, opacity: 0.24, roughness: 0.06, metalness: 0.16 },
    smoke: { color: 0x050912, opacity: 0.50, roughness: 0.03, metalness: 0.28 },
    limo:  { color: 0x020306, opacity: 0.88, roughness: 0.02, metalness: 0.42 }
  };
  const DEFAULT_CAR_CAM_CFG = {
    camDistChase: 6.75,
    camDistClose: 6.28,
    camYChase: 1.26,
    camYClose: 1.08,
    studioRadiusWide: 5.15,
    studioRadiusNarrow: 5.55
  };
  const CAR_CATALOG = {
    bmw_m5: {
      id: 'bmw_m5',
      name: 'BMW M5',
      file: '2019-bm5.glb',
      targetLength: 4.92,
      wheelRadius: 0.35,
      exhaustSpread: 0.58,
      flipHeadingY: true,
      camDistChase: 6.75,
      camDistClose: 6.28,
      camYChase: 1.26,
      camYClose: 1.08,
      studioRadiusWide: 5.15,
      studioRadiusNarrow: 5.55
    }
  };
  let activeWheelRadius = 0.35;
  let activeCarCamCfg = DEFAULT_CAR_CAM_CFG;
  const carModelCache = {};
  const carModelPromises = {};

  function applyPaintAndGlassAndRain() {
    const paintHex = state.custom.carColor || STOCK_PAINT_HEX;
    const isStockPaint = paintHex === STOCK_PAINT_HEX;
    for (let i = 0; i < playerBodyMaterials.length; i++) {
      const entry = playerBodyMaterials[i];
      if (!entry || !entry.mat) continue;
      if (isStockPaint && entry.origColor) {
        entry.mat.color.copy(entry.origColor);
        entry.mat.map = entry.origMap || null;
        entry.mat.metalness = entry.origMetalness !== undefined ? entry.origMetalness : 0.44;
        entry.mat.roughness = entry.origRoughness !== undefined ? entry.origRoughness : 0.11;
      } else {
        entry.mat.map = null;
        entry.mat.color.set(paintHex);
        const lum = entry.mat.color.r * 0.299 + entry.mat.color.g * 0.587 + entry.mat.color.b * 0.114;
        // Authentic multi-stage automotive lacquer: dielectric pearl on bright colors, deep metallic flake on darks
        entry.mat.metalness = lum > 0.52 ? 0.36 : 0.68;
        entry.mat.roughness = lum > 0.52 ? 0.10 : 0.13;
      }
      if ('clearcoat' in entry.mat) {
        entry.mat.clearcoat = 1.0;
        entry.mat.clearcoatRoughness = 0.025;
      }
      entry.mat.envMapIntensity = 1.85;
      entry.mat.needsUpdate = true;
    }

    const gp = GLASS_PRESETS[state.custom.glassTint] || GLASS_PRESETS.smoke;
    for (let i = 0; i < playerGlassMaterials.length; i++) {
      const entry = playerGlassMaterials[i];
      if (!entry || !entry.mat) continue;
      if (entry.isHeadCover) {
        entry.mat.color.setHex(0x050912);
        entry.mat.opacity = 0.18;
        entry.mat.roughness = 0.025;
        entry.mat.metalness = 0.24;
      } else {
        entry.mat.color.setHex(gp.color);
        entry.mat.opacity = gp.opacity;
        entry.mat.roughness = gp.roughness;
        entry.mat.metalness = gp.metalness;
      }
      entry.mat.transparent = true;
      entry.mat.needsUpdate = true;
    }

    const rl = state.custom.rainLevel;
    const baseRain = rl === 2 ? MAX_RAIN : (rl === 1 ? 120 : 0);
    rainActive = Math.round(baseRain * (qualityCfg ? qualityCfg.rainScale : 1.0));
    rainLines.visible = rainActive > 0;
    rainGeo.setDrawRange(0, rainActive * 2);
    rainMat.opacity = rl === 2 ? 0.52 : 0.36;
    roadShaderUniforms.uWetness.value = rl === 2 ? 1.85 : (rl === 1 ? 1.40 : 1.0);
    roadMat.roughness = rl === 2 ? 0.22 : (rl === 1 ? 0.30 : 0.34);
  }

  function activateCarRecord(rec) {
    if (!rec || !rec.wrapper) return;
    if (currentCarMesh && currentCarMesh.parent === playerCarExterior) {
      playerCarExterior.remove(currentCarMesh);
    }
    playerCarExterior.add(rec.wrapper);
    currentCarMesh = rec.wrapper;
    activeWheelRadius = rec.wheelRadius || 0.35;
    playerRoofY = rec.roofY || 1.55;
    activeCarCamCfg = rec.camCfg || DEFAULT_CAR_CAM_CFG;

    playerWheels.frontPivots = rec.wheels.frontPivots;
    playerWheels.frontRolling = rec.wheels.frontRolling;
    playerWheels.rearRolling = rec.wheels.rearRolling;

    playerBrakeLights.length = 0;
    if (rec.brakeLights && rec.brakeLights.length > 0) {
      rec.brakeLights.forEach((l) => playerBrakeLights.push(l));
    }
    playerHeadLights.length = 0;
    if (rec.headLights && rec.headLights.length > 0) {
      rec.headLights.forEach((l) => playerHeadLights.push(l));
    }
    _lastAppliedBMWLightMode = -1;

    playerBodyMaterials = rec.bodyMats || [];
    playerGlassMaterials = rec.glassMats || [];

    if (rec.boundsSize) {
      const sz = rec.boundsSize;
      const rearZ = rec.rearZ;
      const halfW = sz.x * 0.5;
      playerContactShadow.scale.set(sz.x * 1.24 / 2.55, sz.z * 1.06 / 5.15, 1);
      playerTailStreak.position.set(0, 0.02, rearZ + 2.25);
      const tailSpread = 0.72;
      playerBrakeGlowSprites[0].position.set(-halfW * tailSpread, sz.y * 0.54, rearZ + 0.06);
      playerBrakeGlowSprites[1].position.set(halfW * tailSpread, sz.y * 0.54, rearZ + 0.06);
      const exSpread = rec.exhaustSpread !== undefined ? rec.exhaustSpread : 0.58;
      playerExhaustFlames[0].position.set(-halfW * exSpread, Math.max(0.24, sz.y * 0.21), rearZ + 0.04);
      playerExhaustFlames[1].position.set(halfW * exSpread, Math.max(0.24, sz.y * 0.21), rearZ + 0.04);
    }

    applyPaintAndGlassAndRain();
  }

  function applyCustomization(cfg) {
    if (cfg && typeof cfg === 'object') {
      if (typeof cfg.carColor === 'string' && cfg.carColor) {
        state.custom.carColor = cfg.carColor.toLowerCase();
      }
      if (cfg.rainLevel !== undefined) {
        state.custom.rainLevel = Math.max(0, Math.min(2, Number(cfg.rainLevel) || 0));
      }
      if (cfg.gearMode === 'manual' || cfg.gearMode === 'auto') {
        state.custom.gearMode = cfg.gearMode;
      }
      if (cfg.glassTint && GLASS_PRESETS[cfg.glassTint]) {
        state.custom.glassTint = cfg.glassTint;
      }
    }

    applyPaintAndGlassAndRain();
    notifyEvent('custom', JSON.stringify(state.custom));
  }

  function buildProceduralPlayerM4() {
    const carGroup = new THREE.Group();
    const built = buildRealisticPassengerVehicle(
      { kind: 'suv', color: 0x3b475c, metalness: 0.78, roughness: 0.12, plateIdx: 0, isPlayer: true },
      false
    );
    // Remove duplicate traffic streaks so player exterior uses dedicated player shadow/tail rig
    if (built.leftHeadSprite) built.leftHeadSprite.visible = false;
    if (built.rightHeadSprite) built.rightHeadSprite.visible = false;
    if (built.headStreak) built.headStreak.visible = false;
    if (built.redStreak) built.redStreak.visible = false;
    if (built.leftTailSprite) built.leftTailSprite.visible = false;
    if (built.rightTailSprite) built.rightTailSprite.visible = false;

    const procBodyMats = built.paintMat ? [{
      mat: built.paintMat,
      origColor: built.paintMat.color.clone(),
      origMap: null,
      origMetalness: 0.78,
      origRoughness: 0.12
    }] : [];
    const procGlassMats = built.windowMat ? [{
      mat: built.windowMat,
      isHeadCover: false
    }] : [];
    const frontPivots = [];
    const frontRolling = [];
    const rearRolling = [];

    carGroup.add(built.mesh);
    // Reparent wheels cleanly into front steer pivots / rear rolling pivots around X axis
    built.wheelGroups.forEach((wg, idx) => {
      const isFront = (idx === 0 || idx === 2);
      const pos = wg.position.clone();
      const steerPivot = new THREE.Group();
      steerPivot.position.copy(pos);
      carGroup.add(steerPivot);
      wg.position.set(0, 0, 0);
      steerPivot.add(wg);
      if (isFront) {
        frontPivots.push(steerPivot);
        frontRolling.push(wg);
      } else {
        rearRolling.push(wg);
      }
    });
    return {
      id: 'procedural',
      wrapper: carGroup,
      roofY: 1.68,
      wheelRadius: 0.34,
      exhaustSpread: 0.58,
      boundsSize: new THREE.Vector3(2.05, 1.68, 4.90),
      rearZ: 2.45,
      wheels: { frontPivots, frontRolling, rearRolling },
      brakeLights: [],
      bodyMats: procBodyMats,
      glassMats: procGlassMats
    };
  }

  let currentCarMesh = null;
  const proceduralCarRecord = buildProceduralPlayerM4();
  activateCarRecord(proceduralCarRecord);
  applyCustomization(state.custom);

  function extractTrianglesToCorners(wrapper, meshes, buckets, preserveBoxFromMeshes, outCornerMeshes) {
    wrapper.updateMatrixWorld(true);
    const invWrapper = new THREE.Matrix4().copy(wrapper.matrixWorld).invert();
    const relMat = new THREE.Matrix4();
    const nMat = new THREE.Matrix3();
    const vA = new THREE.Vector3(), vB = new THREE.Vector3(), vC = new THREE.Vector3();
    const nVec = new THREE.Vector3();

    meshes.forEach((mesh) => {
      const geo = mesh.geometry;
      if (!geo || !geo.attributes || !geo.attributes.position) return;
      relMat.multiplyMatrices(invWrapper, mesh.matrixWorld);
      const isFlipped = relMat.determinant() < 0;
      nMat.getNormalMatrix(relMat);
      const posAttr = geo.attributes.position;
      const normAttr = geo.attributes.normal || null;
      const uvAttr = geo.attributes.uv || null;
      const indexAttr = geo.index;
      const triCount = indexAttr ? (indexAttr.count / 3) : (posAttr.count / 3);
      if (triCount < 4) return;

      const perCorner = { fl: [], fr: [], rl: [], rr: [] };
      for (let t = 0; t < triCount; t++) {
        const i0 = indexAttr ? indexAttr.getX(t * 3) : t * 3;
        const i1 = indexAttr ? indexAttr.getX(t * 3 + 1) : t * 3 + 1;
        const i2 = indexAttr ? indexAttr.getX(t * 3 + 2) : t * 3 + 2;
        vA.fromBufferAttribute(posAttr, i0).applyMatrix4(relMat);
        vB.fromBufferAttribute(posAttr, i1).applyMatrix4(relMat);
        vC.fromBufferAttribute(posAttr, i2).applyMatrix4(relMat);
        const cx = (vA.x + vB.x + vC.x) / 3;
        const cz = (vA.z + vB.z + vC.z) / 3;
        const key = (cz < 0 ? 'f' : 'r') + (cx < 0 ? 'l' : 'r');
        if (isFlipped) {
          perCorner[key].push(i0, i2, i1);
        } else {
          perCorner[key].push(i0, i1, i2);
        }
        if (preserveBoxFromMeshes) {
          buckets[key].box.expandByPoint(vA);
          buckets[key].box.expandByPoint(vB);
          buckets[key].box.expandByPoint(vC);
        }
      }

      Object.keys(perCorner).forEach((key) => {
        const list = perCorner[key];
        if (!list.length) return;
        const newPos = new Float32Array(list.length * 3);
        const newNorm = normAttr ? new Float32Array(list.length * 3) : null;
        const newUv = uvAttr ? new Float32Array(list.length * 2) : null;
        for (let k = 0; k < list.length; k++) {
          const vi = list[k];
          vA.fromBufferAttribute(posAttr, vi).applyMatrix4(relMat);
          newPos[k * 3] = vA.x;
          newPos[k * 3 + 1] = vA.y;
          newPos[k * 3 + 2] = vA.z;
          if (newNorm) {
            nVec.fromBufferAttribute(normAttr, vi).applyMatrix3(nMat).normalize();
            newNorm[k * 3] = nVec.x;
            newNorm[k * 3 + 1] = nVec.y;
            newNorm[k * 3 + 2] = nVec.z;
          }
          if (newUv) {
            newUv[k * 2] = uvAttr.getX(vi);
            newUv[k * 2 + 1] = uvAttr.getY(vi);
          }
        }
        const subGeo = new THREE.BufferGeometry();
        subGeo.setAttribute('position', new THREE.BufferAttribute(newPos, 3));
        if (newNorm) subGeo.setAttribute('normal', new THREE.BufferAttribute(newNorm, 3));
        if (newUv) subGeo.setAttribute('uv', new THREE.BufferAttribute(newUv, 2));
        outCornerMeshes[key].push({ geo: subGeo, mat: mesh.material });
      });
    });
  }

  function splitMergedWheelMeshesByCorner(m4Wrapper, meshesToSplit, caliperMeshes) {
    if (!meshesToSplit.length) return null;

    const buckets = {
      fl: { isFront: true, box: new THREE.Box3() },
      fr: { isFront: true, box: new THREE.Box3() },
      rl: { isFront: false, box: new THREE.Box3() },
      rr: { isFront: false, box: new THREE.Box3() }
    };
    const wheelCornerItems = { fl: [], fr: [], rl: [], rr: [] };
    const caliperCornerItems = { fl: [], fr: [], rl: [], rr: [] };

    extractTrianglesToCorners(m4Wrapper, meshesToSplit, buckets, true, wheelCornerItems);
    if (caliperMeshes && caliperMeshes.length) {
      extractTrianglesToCorners(m4Wrapper, caliperMeshes, buckets, false, caliperCornerItems);
    }

    const keys = Object.keys(buckets);
    const validKeys = keys.filter((k) => wheelCornerItems[k].length > 0 && !buckets[k].box.isEmpty());
    if (validKeys.length < 4) return null;

    const newFrontPivots = [];
    const newFrontRolling = [];
    const newRearRolling = [];

    validKeys.forEach((key) => {
      const b = buckets[key];
      const c = b.box.getCenter(new THREE.Vector3());
      const steerPivot = new THREE.Group();
      steerPivot.position.copy(c);
      m4Wrapper.add(steerPivot);

      const rollPivot = new THREE.Group();
      steerPivot.add(rollPivot);

      wheelCornerItems[key].forEach((it) => {
        it.geo.translate(-c.x, -c.y, -c.z);
        rollPivot.add(new THREE.Mesh(it.geo, it.mat));
      });

      // Keep brake calipers attached to steerPivot (steers on front axle without spinning with tire)
      caliperCornerItems[key].forEach((it) => {
        it.geo.translate(-c.x, -c.y, -c.z);
        steerPivot.add(new THREE.Mesh(it.geo, it.mat));
      });

      if (b.isFront) {
        newFrontPivots.push(steerPivot);
        newFrontRolling.push(rollPivot);
      } else {
        newRearRolling.push(rollPivot);
      }
    });

    meshesToSplit.forEach((m) => { m.visible = false; });
    if (caliperMeshes && caliperMeshes.length) {
      caliperMeshes.forEach((m) => { m.visible = false; });
    }
    return {
      frontPivots: newFrontPivots,
      frontRolling: newFrontRolling,
      rearRolling: newRearRolling
    };
  }

  function loadCarModelAsync(carId, onProgress) {
    const carDef = CAR_CATALOG[carId] || CAR_CATALOG.bmw_m5;
    if (carModelCache[carDef.id]) {
      if (onProgress) onProgress(1.0);
      return Promise.resolve(carModelCache[carDef.id]);
    }
    if (carModelPromises[carDef.id]) {
      return carModelPromises[carDef.id];
    }

    const p = new Promise((resolve) => {
      if (typeof THREE.GLTFLoader === 'undefined') {
        resolve(null);
        return;
      }
      const hasGlb = Native && typeof Native.hasAsset === 'function' ? Native.hasAsset(carDef.file) : false;
      const hasBase64Js = carDef.id === 'bmw_m5' && Native && typeof Native.hasAsset === 'function'
        ? Native.hasAsset('car_model_data.js')
        : false;
      if (!hasGlb && !hasBase64Js) {
        resolve(null);
        return;
      }

      let finished = false;
      const finish = (rec) => {
        if (finished) return;
        finished = true;
        delete carModelPromises[carDef.id];
        if (rec) carModelCache[carDef.id] = rec;
        resolve(rec || null);
      };
      const failsafeTimer = setTimeout(() => finish(null), 22000);

      const loader = new THREE.GLTFLoader();
      if (typeof THREE.DRACOLoader !== 'undefined') {
        const dracoLoader = new THREE.DRACOLoader();
        dracoLoader.setDecoderPath('vendor/draco/');
        loader.setDRACOLoader(dracoLoader);
      }

      function setupCarScene(m4) {
        try {
          m4.scale.set(1, 1, 1);
          m4.position.set(0, 0, 0);
          m4.rotation.set(0, 0, 0);
          m4.updateMatrixWorld(true);

          let box = new THREE.Box3().setFromObject(m4);
          let size = box.getSize(new THREE.Vector3());
          if (size.x > size.z * 1.4) {
            m4.rotation.y = Math.PI / 2;
            m4.updateMatrixWorld(true);
            box = new THREE.Box3().setFromObject(m4);
            size = box.getSize(new THREE.Vector3());
          }
          // Muscular highway presence: noticeably broader width & taller roof while preserving real proportions
          const fixScale = carDef.targetLength / Math.max(0.01, size.z);
          m4.scale.set(fixScale * 1.24, fixScale * 1.15, fixScale * 0.92);
          m4.updateMatrixWorld(true);

          if (carDef.flipHeadingY) {
            m4.rotation.y += Math.PI;
          }

          m4.updateMatrixWorld(true);
          box = new THREE.Box3().setFromObject(m4);
          const center = box.getCenter(new THREE.Vector3());
          m4.position.x -= center.x;
          m4.position.y -= box.min.y;
          m4.position.z -= center.z;
          m4.updateMatrixWorld(true);
          box = new THREE.Box3().setFromObject(m4);
          const finalSize = box.getSize(new THREE.Vector3());
          const rearZ = box.max.z;

          const m4Wrapper = new THREE.Group();
          m4Wrapper.add(m4);

          const glbBrakeLights = [];
          const glbHeadLights = [];
          const mergedWheelParts = [];
          const glbBodyMats = [];
          const glbGlassMats = [];
          const PhysMatCtor = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
          const staticBmwMeshes = [];
          const sharedBmwMats = {};
          const getSharedMat = (key, factory) => {
            if (!sharedBmwMats[key]) sharedBmwMats[key] = factory();
            return sharedBmwMats[key];
          };

          m4.traverse(function (child) {
            if (!child.isMesh || !child.material) return;
            child.castShadow = false;
            child.receiveShadow = false;
            const name = (child.name || '').toLowerCase();
            const mat = child.material;
            const matName = (mat.name || '').toLowerCase();
            const isWheelMesh = name.includes('tire') || name.includes('rim_') || name.includes('disk_') || name.includes('wheel');

            // Prevent palette-atlas mip bleeding & maximize crispness on art textures (emblems/tires/interior)
            if (mat.map) {
              const imgW = mat.map.image ? (mat.map.image.width || 0) : 0;
              if (matName.includes('palettematerial') || (imgW > 0 && imgW <= 32)) {
                mat.map.minFilter = THREE.NearestFilter;
                mat.map.magFilter = THREE.NearestFilter;
                mat.map.generateMipmaps = false;
              } else {
                mat.map.minFilter = THREE.LinearMipmapLinearFilter;
                mat.map.magFilter = THREE.LinearFilter;
                mat.map.anisotropy = maxGPUAniso;
              }
              mat.map.needsUpdate = true;
            }
            if (mat.normalMap) {
              mat.normalMap.minFilter = THREE.LinearMipmapLinearFilter;
              mat.normalMap.magFilter = THREE.LinearFilter;
              mat.normalMap.anisotropy = maxGPUAniso;
              mat.normalMap.needsUpdate = true;
            }

            if (isWheelMesh) {
              mergedWheelParts.push(child);
            } else {
              staticBmwMeshes.push(child);
            }

            if (name.includes('red_glass') || matName.includes('glass_red') || name.includes('taillight') || name.includes('led_r_red') || name.includes('led_l_red')) {
              child.material = getSharedMat('red_glass', () => new THREE.MeshStandardMaterial({
                color: 0x560308,
                emissive: 0xd90c14,
                emissiveIntensity: 0.88,
                roughness: 0.03,
                metalness: 0.16,
                transparent: true,
                opacity: 0.86,
                envMapIntensity: 1.95
              }));
              glbBrakeLights.push(child);
              return;
            }

            if (name.includes('light_emiss') || name.includes('light_mat')) {
              child.material = getSharedMat('head_emiss', () => new THREE.MeshStandardMaterial({
                color: 0xf8fbff,
                emissive: 0xdff0ff,
                emissiveIntensity: 1.75,
                roughness: 0.05,
                metalness: 0.12,
                envMapIntensity: 1.4
              }));
              glbHeadLights.push(child);
              return;
            }

            const isGlass = name.includes('glass') || name.includes('top_glass') || name.includes('l_glass') || matName.includes('glass') || matName.includes('window') || (mat.transmission && mat.transmission > 0.1);
            if (isGlass) {
              const isHeadCover = name.includes('l_glass');
              const gMat = getSharedMat(isHeadCover ? 'glass_head' : 'glass_cabin', () => {
                const gm = new THREE.MeshStandardMaterial({
                  color: 0x050912,
                  roughness: 0.025,
                  metalness: 0.24,
                  transparent: true,
                  opacity: isHeadCover ? 0.18 : 0.50,
                  envMapIntensity: 2.05
                });
                glbGlassMats.push({ mat: gm, isHeadCover: isHeadCover });
                return gm;
              });
              child.material = gMat;
              return;
            }

            const isBodyShell = name.includes('colorm08') || name.includes('color_m08') || name.includes('paint') || name.includes('body') || matName === 'palettematerial001';
            const isEmblem = name.includes('emblem');
            const isRimBlack = name.includes('rim_black');
            const isDiskRotor = name.includes('disk_1');
            const isDiskCaliper = name.includes('disk_2');
            const isInnerBlackout = name.includes('inner_plastic') || name.includes('chassis');
            const isRoughCladding = name.includes('roigh') || name.includes('plastic');
            const isDarkMetal = name.includes('dark_metal');
            const isHeadReflector = name.includes('metal_light');
            const isChromeAlloy = name.includes('rim_chrome') || name.includes('metal') || matName.includes('chrome') || matName.includes('metal');
            const isTire = name.includes('tire') || matName === 'tire';

            if (isBodyShell) {
              let origColor = mat.color ? mat.color.clone() : new THREE.Color(0x3a4659);
              if ((origColor.r + origColor.g + origColor.b) < 0.22 && !mat.map) {
                origColor.lerp(new THREE.Color(0x3b485c), 0.38);
              }
              const origMap = mat.map || null;
              const bodyOpts = {
                color: origColor.clone(),
                map: origMap,
                normalMap: mat.normalMap || null,
                metalness: 0.44,
                roughness: 0.11,
                envMapIntensity: 1.85
              };
              if (THREE.MeshPhysicalMaterial) {
                bodyOpts.clearcoat = 1.0;
                bodyOpts.clearcoatRoughness = 0.025;
              }
              const bMat = new PhysMatCtor(bodyOpts);
              child.material = bMat;
              glbBodyMats.push({
                mat: bMat,
                origColor: origColor,
                origMap: origMap,
                origMetalness: 0.44,
                origRoughness: 0.11
              });
            } else if (isEmblem) {
              const mapId = mat.map ? mat.map.uuid : (mat.color ? mat.color.getHexString() : 'def');
              child.material = getSharedMat('emblem_' + mapId, () => new THREE.MeshStandardMaterial({
                color: mat.color ? mat.color.clone() : new THREE.Color(0xffffff),
                map: mat.map || null,
                metalness: 0.48,
                roughness: 0.08,
                envMapIntensity: 1.80
              }));
            } else if (isRimBlack) {
              child.material = getSharedMat('rim_black', () => new THREE.MeshStandardMaterial({
                color: new THREE.Color(0x0b0e14),
                metalness: 0.86,
                roughness: 0.11,
                envMapIntensity: 1.75
              }));
            } else if (isDiskRotor) {
              child.material = getSharedMat('disk_rotor', () => new THREE.MeshStandardMaterial({
                color: new THREE.Color(0x9ca3af),
                metalness: 0.88,
                roughness: 0.22,
                envMapIntensity: 1.42
              }));
            } else if (isDiskCaliper) {
              child.material = getSharedMat('disk_caliper', () => new THREE.MeshStandardMaterial({
                color: new THREE.Color(0x164182),
                metalness: 0.65,
                roughness: 0.22,
                envMapIntensity: 1.38
              }));
            } else if (isHeadReflector) {
              child.material = getSharedMat('head_refl', () => new THREE.MeshStandardMaterial({
                color: new THREE.Color(0xe5e7eb),
                metalness: 0.96,
                roughness: 0.07,
                envMapIntensity: 2.0
              }));
            } else if (isDarkMetal) {
              const mapId = mat.map ? mat.map.uuid : 'nomap';
              child.material = getSharedMat('dark_metal_' + mapId, () => new THREE.MeshStandardMaterial({
                color: mat.color ? mat.color.clone() : new THREE.Color(0x2a313d),
                map: mat.map || null,
                metalness: 0.90,
                roughness: 0.16,
                envMapIntensity: 1.75
              }));
            } else if (isChromeAlloy) {
              const mapId = mat.map ? mat.map.uuid : 'nomap';
              child.material = getSharedMat('chrome_' + mapId, () => new THREE.MeshStandardMaterial({
                color: mat.color ? mat.color.clone() : new THREE.Color(0xdbe2ea),
                map: mat.map || null,
                metalness: 0.95,
                roughness: 0.09,
                envMapIntensity: 1.88
              }));
            } else if (isTire) {
              const mapId = mat.map ? mat.map.uuid : 'nomap';
              child.material = getSharedMat('tire_' + mapId, () => new THREE.MeshStandardMaterial({
                color: new THREE.Color(0x161920),
                map: mat.map || null,
                metalness: 0.04,
                roughness: 0.82,
                envMapIntensity: 0.42
              }));
            } else if (isInnerBlackout) {
              child.material = getSharedMat('inner_black', () => new THREE.MeshStandardMaterial({
                color: new THREE.Color(0x050609),
                metalness: 0.04,
                roughness: 0.90,
                envMapIntensity: 0.20
              }));
            } else if (isRoughCladding) {
              const mapId = mat.map ? mat.map.uuid : 'nomap';
              child.material = getSharedMat('rough_clad_' + mapId, () => new THREE.MeshStandardMaterial({
                color: mat.color ? mat.color.clone() : new THREE.Color(0x12161d),
                map: mat.map || null,
                metalness: 0.12,
                roughness: 0.56,
                envMapIntensity: 0.65
              }));
            } else {
              const mapId = mat.map ? mat.map.uuid : (mat.color ? mat.color.getHexString() : 'def');
              child.material = getSharedMat('misc_' + mapId, () => new THREE.MeshStandardMaterial({
                color: mat.color ? mat.color.clone() : new THREE.Color(0x646e80),
                map: mat.map || null,
                normalMap: mat.normalMap || null,
                metalness: Math.min(0.65, mat.metalness || 0.36),
                roughness: Math.max(0.16, Math.min(0.52, mat.roughness || 0.34)),
                envMapIntensity: 1.25
              }));
            }
          });

          const splitWheels = splitMergedWheelMeshesByCorner(m4Wrapper, mergedWheelParts, null);
          staticBmwMeshes.forEach((ch) => {
            ch.updateMatrix();
            ch.matrixAutoUpdate = false;
          });

          clearTimeout(failsafeTimer);
          finish({
            id: carDef.id,
            wrapper: m4Wrapper,
            roofY: Math.max(1.32, finalSize.y),
            wheelRadius: carDef.wheelRadius || 0.35,
            exhaustSpread: carDef.exhaustSpread,
            camCfg: {
              camDistChase: carDef.camDistChase,
              camDistClose: carDef.camDistClose,
              camYChase: carDef.camYChase,
              camYClose: carDef.camYClose,
              studioRadiusWide: carDef.studioRadiusWide,
              studioRadiusNarrow: carDef.studioRadiusNarrow
            },
            boundsSize: finalSize,
            rearZ: rearZ,
            wheels: splitWheels || { frontPivots: [], frontRolling: [], rearRolling: [] },
            brakeLights: glbBrakeLights,
            headLights: glbHeadLights,
            bodyMats: glbBodyMats,
            glassMats: glbGlassMats
          });
        } catch (err) {
          clearTimeout(failsafeTimer);
          finish(null);
        }
      }

      if (hasGlb) {
        loader.load(
          carDef.file,
          function (gltf) {
            if (onProgress) onProgress(1.0);
            setupCarScene(gltf.scene);
          },
          function (xhr) {
            if (onProgress && xhr && xhr.lengthComputable && xhr.total > 0) {
              onProgress(Math.min(0.95, xhr.loaded / xhr.total));
            }
          },
          function (err) {
            console.warn('GLB fallback active:', err);
            clearTimeout(failsafeTimer);
            finish(null);
          }
        );
      } else if (hasBase64Js) {
        const s = document.createElement('script');
        s.src = 'car_model_data.js';
        s.async = true;
        s.onload = function () {
          if (onProgress) onProgress(0.85);
          if (window.BMW_2024_MODEL_BASE64 && window.BMW_2024_MODEL_BASE64.length > 1000) {
            const bin = atob(window.BMW_2024_MODEL_BASE64);
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            loader.parse(bytes.buffer, '', function (gltf) {
              if (onProgress) onProgress(1.0);
              setupCarScene(gltf.scene);
            });
          } else {
            clearTimeout(failsafeTimer);
            finish(null);
          }
        };
        s.onerror = function () {
          clearTimeout(failsafeTimer);
          finish(null);
        };
        document.head.appendChild(s);
      } else {
        clearTimeout(failsafeTimer);
        finish(null);
      }
    });

    carModelPromises[carDef.id] = p;
    return p;
  }

  function updateCarWheels(steerAngle, rollAngle) {
    for (let i = 0; i < playerWheels.frontPivots.length; i++) {
      playerWheels.frontPivots[i].rotation.y = steerAngle;
    }
    for (let i = 0; i < playerWheels.frontRolling.length; i++) {
      playerWheels.frontRolling[i].rotation.x = -rollAngle;
    }
    for (let i = 0; i < playerWheels.rearRolling.length; i++) {
      playerWheels.rearRolling[i].rotation.x = -rollAngle;
    }
  }

  function updateCarBrakeLights(isBraking) {
    for (let i = 0; i < playerBrakeLights.length; i++) {
      const m = playerBrakeLights[i];
      if (m && m.material) {
        if (isBraking) {
          if (m.material.color) m.material.color.setHex(0xd90d14);
          if (m.material.emissive) {
            m.material.emissive.setHex(0xff161c);
            m.material.emissiveIntensity = 2.35;
          }
        } else {
          if (m.material.color) m.material.color.setHex(0x560308);
          if (m.material.emissive) {
            m.material.emissive.setHex(0xd90c14);
            m.material.emissiveIntensity = 0.88;
          }
        }
      }
    }
    for (let i = 0; i < playerBrakeGlowSprites.length; i++) {
      const sp = playerBrakeGlowSprites[i];
      sp.material.opacity = isBraking ? 0.56 : 0.16;
      sp.scale.set(isBraking ? 0.82 : 0.48, isBraking ? 0.46 : 0.28, 1);
    }
    playerTailStreak.material.opacity = isBraking ? 0.18 : 0.05;
  }

  // =========================================================================
  // 11. QUALITY PRESETS, FREE-LOOK DRAG, BRIDGE ACTIONS
  // =========================================================================
  function setQuality(name, fromAuto) {
    if (!QUALITY_PRESETS[name]) name = 'high';
    qualityName = name;
    qualityCfg = QUALITY_PRESETS[name];
    const p = qualityCfg;
    const dpr = window.devicePixelRatio || 1;
    renderer.setPixelRatio(Math.max(Math.min(dpr, 1.0), Math.min(dpr, p.pixelRatio)));
    renderer.setSize(window.innerWidth, window.innerHeight);
    [roadTextures.map, roadTextures.roughnessMap, roadTextures.normalMap, shoulderTex, railGrainTex].forEach((tx) => {
      if (tx && tx.anisotropy !== p.aniso) {
        tx.anisotropy = p.aniso;
        tx.needsUpdate = true;
      }
    });
    const wantNormal = p.roadNormal ? roadTextures.normalMap : null;
    if (roadMat.normalMap !== wantNormal) {
      roadMat.normalMap = wantNormal;
      roadMat.needsUpdate = true;
    }
    cabinFillLight.visible = true;
    cockpitMirrors.forEach((m) => {
      if (m.rtt) m.rtt.setSize(Math.max(64, Math.round(m.rt[0] * p.mirrorScale)), Math.max(32, Math.round(m.rt[1] * p.mirrorScale)));
      if (m.mesh && m.mesh.material) {
        if (p.mirrorEvery === 0) {
          m.mesh.material.map = null;
          m.mesh.material.color.setHex(0x0d1828);
        } else {
          m.mesh.material.map = m.rtt.texture;
          m.mesh.material.color.setHex(0xffffff);
        }
        m.mesh.material.needsUpdate = true;
      }
    });
    const rl = state.custom.rainLevel;
    const baseRain = rl === 2 ? MAX_RAIN : (rl === 1 ? 120 : 0);
    rainActive = Math.round(baseRain * p.rainScale);
    rainLines.visible = rainActive > 0;
    rainGeo.setDrawRange(0, rainActive * 2);

    if (!fromAuto) autoQuality = false;
    notifyEvent('quality', qualityName);
  }
  setQuality('high', true);

  const perfMon = { last: 0, frames: 0, time: 0, low: 0, grace: 3.5 };
  function monitorPerformance(now, active) {
    const delta = perfMon.last ? (now - perfMon.last) / 1000 : 0;
    perfMon.last = now;
    if (!active || delta > 0.5) { perfMon.frames = 0; perfMon.time = 0; return; }
    if (perfMon.grace > 0) { perfMon.grace -= delta; return; }
    perfMon.frames++;
    perfMon.time += delta;
    if (perfMon.time >= 1.4) {
      const fps = perfMon.frames / perfMon.time;
      perfMon.frames = 0;
      perfMon.time = 0;
      perfMon.low = (autoQuality && fps < 26) ? perfMon.low + 1 : 0;
      if (perfMon.low >= 2 && qualityName !== 'low') {
        perfMon.low = 0;
        perfMon.grace = 3.5;
        const next = qualityName === 'ultra' ? 'high' : qualityName === 'high' ? 'medium' : 'low';
        setQuality(next, true);
      }
    }
  }

  let lookYaw = 0;
  let lookPitch = -0.06;
  const DEFAULT_LOOK_YAW = 0;
  const DEFAULT_LOOK_PITCH = -0.06;
  let isDraggingLook = false;
  let lastLookX = 0;
  let lastLookY = 0;

  container.addEventListener('pointerdown', (e) => {
    isDraggingLook = true;
    lastLookX = e.clientX;
    lastLookY = e.clientY;
  });
  window.addEventListener('pointermove', (e) => {
    if (!isDraggingLook) return;
    const dx = e.clientX - lastLookX;
    const dy = e.clientY - lastLookY;
    lastLookX = e.clientX;
    lastLookY = e.clientY;
    if (state.studioPreview) {
      lookYaw -= dx * 0.0065;
      lookPitch = Math.max(-0.22, Math.min(0.32, lookPitch - dy * 0.0038));
    } else if (state.cameraView !== 'cockpit') {
      // Safe rear-quarter panoramic orbit: prevents spinning 180deg or flipping upside-down!
      lookYaw = Math.max(-1.05, Math.min(1.05, lookYaw - dx * 0.0052));
      lookPitch = Math.max(-0.28, Math.min(0.24, lookPitch - dy * 0.0038));
    } else {
      lookYaw = Math.max(-2.2, Math.min(2.2, lookYaw - dx * 0.0038));
      lookPitch = Math.max(-0.65, Math.min(0.85, lookPitch - dy * 0.0035));
    }
  });
  const releaseDragLook = () => { isDraggingLook = false; };
  window.addEventListener('pointerup', releaseDragLook);
  window.addEventListener('pointercancel', releaseDragLook);

  function triggerHorn(active) {
    audioEngine.init();
    if (state.hornPressed === active) return;
    state.hornPressed = active;
    audioEngine.setHorn(active);
    if (active) {
      state.dipperFlashTimer = Math.max(state.dipperFlashTimer, 0.25);
      for (let i = 0; i < trafficPool.length; i++) {
        const car = trafficPool[i];
        if (!car.mesh) continue;
        const dz = -car.mesh.position.z;
        const dx = Math.abs(car.mesh.position.x - state.playerX);
        if (dz > 2 && dz < 75 && dx < 3.4) {
          if (car.isOncoming) car.headFlashTimer = 0.65;
          else car.brakeFlashTimer = 0.55;
        }
      }
    }
  }

  function cycleHeadlights() {
    state.lightMode = (state.lightMode + 1) % 3;
    notifyEvent('lightMode', state.lightMode);
  }

  function setCameraView(mode) {
    state.cameraView = mode;
    const isChase = (mode === 'chase' || mode === 'chase_close');
    cockpitGroup.visible = !isChase;
    playerCarExterior.visible = isChase;
    if (isChase) {
      const isClose = mode === 'chase_close';
      const isPortrait = camera.aspect < 1.0;
      const cfg = activeCarCamCfg || DEFAULT_CAR_CAM_CFG;
      state.chaseCamX = state.playerX;
      state.chaseCamY = playerRoofY + (isClose ? cfg.camYClose : cfg.camYChase);
      state.chaseCamZ = (isClose ? cfg.camDistClose : cfg.camDistChase) + (isPortrait ? (isClose ? 0.55 : 0.65) : 0);
    }
    notifyEvent('cameraView', mode);
    const msg = mode === 'chase_close' ? 'CLOSE CHASE CAM' : isChase ? 'CHASE CAM' : 'COCKPIT CAM';
    showToast(msg, 'info');
  }

  function cycleCameraView() {
    const next = state.cameraView === 'cockpit' ? 'chase' : state.cameraView === 'chase' ? 'chase_close' : 'cockpit';
    setCameraView(next);
  }

  function cycleWiperMode() {
    state.wiperMode = (state.wiperMode + 1) % 3;
    notifyEvent('wiperMode', state.wiperMode);
  }

  function startGame() {
    audioEngine.init();
    state.mode = 'PLAYING';
    state.pausedBySettings = false;
    state.studioPreview = false;
    state.playerX = 1.8;
    state.playerVx = 0;
    state.steerAngle = 0;
    state.analogSteer = null;
    state.speed = 18;
    state.rpm = 2400;
    state.gear = 2;
    state.distance = 0;
    state.score = 0;
    state.combo = 1.0;
    state.comboTimer = 0;
    state.nearMissCount = 0;
    state.slowMoTimer = 0;
    state.crashT = 0;
    state.crashCar = null;
    state.shake = 0;
    state.keys.up = false;
    state.keys.down = false;
    state.keys.left = false;
    state.keys.right = false;
    state.keys.brake = false;
    lookYaw = DEFAULT_LOOK_YAW;
    lookPitch = DEFAULT_LOOK_PITCH;
    const isClose = (state.cameraView === 'chase_close');
    const isPortrait = camera.aspect < 1.0;
    const cfgStart = activeCarCamCfg || DEFAULT_CAR_CAM_CFG;
    state.chaseCamX = state.playerX;
    state.chaseCamY = playerRoofY + (isClose ? cfgStart.camYClose : cfgStart.camYChase);
    state.chaseCamZ = (isClose ? cfgStart.camDistClose : cfgStart.camDistChase) + (isPortrait ? (isClose ? 0.55 : 0.65) : 0);

    for (let i = 0; i < trafficPool.length; i++) {
      spawnTrafficCar(trafficPool[i], -48 - i * 34);
    }

    notifyEvent('mode', 'PLAYING');
    notifyEvent('lightMode', state.lightMode);
    notifyEvent('wiperMode', state.wiperMode);
    notifyEvent('cameraView', state.cameraView);
  }

  function triggerCrash(car, impactDirX) {
    if (state.mode === 'CRASHED') return;
    state.mode = 'CRASHED';
    state.crashCar = car;
    state.crashT = 0;
    state.shake = 1.45;
    if (car && car.mesh) {
      const sepX = impactDirX !== undefined ? impactDirX : (state.playerX >= car.mesh.position.x ? 1 : -1);
      car.crashed = true;
      car.crashVx = -sepX * 4.2;
      car.crashSpinVel = sepX * 2.6;
      car.brakeFlashTimer = 2.0;
      if (car.isOncoming) {
        car.speed = Math.max(4, state.speed * 0.28);
        state.speed = Math.max(0, state.speed * 0.14);
      } else {
        car.speed = Math.max(car.speed + 12, state.speed * 0.85);
        state.speed = Math.max(2, state.speed * 0.45);
      }
      state.playerVx = sepX * 5.2;
    }
    triggerHorn(false);
    audioEngine.playCrash();

    crashFlashEl.classList.remove('crash-flash-anim');
    void crashFlashEl.offsetWidth;
    crashFlashEl.classList.add('crash-flash-anim');

    notifyEvent('crash', JSON.stringify({
      score: Math.floor(state.score),
      nearMisses: state.nearMissCount,
      distanceKm: (state.distance / 1000).toFixed(2)
    }));
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Expose Clean Native-to-Engine API
  window.GameBridge = {
    start: () => startGame(),
    setPaused: (p) => {
      state.pausedBySettings = !!p;
      if (state.pausedBySettings) {
        triggerHorn(false);
      } else {
        audioEngine.init();
      }
    },
    setGas: (v) => {
      audioEngine.init();
      state.keys.up = !!v;
    },
    setBrake: (v) => {
      audioEngine.init();
      state.keys.down = !!v;
    },
    setSteerLeft: (v) => {
      state.analogSteer = null;
      state.keys.left = !!v;
    },
    setSteerRight: (v) => {
      state.analogSteer = null;
      state.keys.right = !!v;
    },
    setAnalogSteer: (val) => {
      if (val === null || val === undefined || isNaN(val)) {
        state.analogSteer = null;
      } else {
        state.analogSteer = Math.max(-1, Math.min(1, Number(val)));
      }
    },
    setHorn: (v) => triggerHorn(!!v),
    cycleLights: () => cycleHeadlights(),
    cycleWipers: () => cycleWiperMode(),
    cycleCamera: () => cycleCameraView(),
    setQuality: (q) => setQuality(String(q), false),
    setSfxMixer: (vol, muted) => audioEngine.setVolume(Number(vol), !!muted),
    setCustomization: (cfg) => applyCustomization(cfg),
    setStudioPreview: (on) => {
      const next = !!on;
      if (state.studioPreview === next) return;
      state.studioPreview = next;
      if (next) {
        lookYaw = 0.62;
        lookPitch = -0.02;
        cockpitGroup.visible = false;
        playerCarExterior.visible = true;
      } else {
        lookYaw = DEFAULT_LOOK_YAW;
        lookPitch = DEFAULT_LOOK_PITCH;
        const isChase = (state.cameraView === 'chase' || state.cameraView === 'chase_close');
        cockpitGroup.visible = !isChase;
        playerCarExterior.visible = isChase;
      }
    },
    shiftGear: (delta) => {
      if (state.custom.gearMode !== 'manual') return;
      const nextGear = Math.max(1, Math.min(6, state.gear + (delta > 0 ? 1 : -1)));
      if (nextGear !== state.gear) {
        if (nextGear > state.gear && state.keys.up) {
          state.exhaustFlashTimer = 0.13;
        }
        state.gear = nextGear;
        audioEngine.playShiftClunk();
      }
    }
  };

  // =========================================================================
  // 12. MAIN SIMULATION & RENDER LOOP
  // =========================================================================
  let lastFrameTime = performance.now();
  let lastTelemetryTime = 0;
  let frameCounter = 0;
  let lastWiperHalfCycle = -1;

  function animate(now) {
    requestAnimationFrame(animate);
    try {
      frameCounter++;
      const rawDt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      const isPaused = state.pausedBySettings;
      monitorPerformance(now, state.mode === 'PLAYING' && !isPaused);

      if (state.slowMoTimer > 0) {
        state.slowMoTimer = Math.max(0, state.slowMoTimer - rawDt);
      }
      const timeScale = isPaused ? 0 : (state.slowMoTimer > 0 ? 0.58 : 1.0);
      const dt = rawDt * timeScale;

      // 1. Vehicle Longitudinal & Lateral Physics
      let throttle = 0;
      if (state.mode === 'PLAYING' && !isPaused) {
        throttle = state.keys.up ? 1 : 0;
        const brakeInput = (state.keys.down || state.keys.brake) ? 1 : 0;
        const maxSpeed = 68.0;
        const gearThresholds = [0, 12, 23, 34, 45, 56, 69];

        if (state.custom.gearMode === 'manual') {
          const gCap = Math.min(maxSpeed, gearThresholds[state.gear]);
          const gTorqueScale = 1.32 - (state.gear - 1) * 0.11;
          if (throttle > 0) {
            if (state.speed < gCap) {
              const accel = 18.5 * gTorqueScale * (1 - (state.speed / maxSpeed) * 0.44);
              state.speed = Math.min(gCap, state.speed + accel * dt);
            } else {
              state.speed = Math.max(gCap, state.speed - 6.0 * dt);
            }
          } else {
            state.speed = Math.max(0, state.speed - (3.4 + state.speed * 0.045) * dt);
          }
          if (brakeInput > 0) {
            state.speed = Math.max(0, state.speed - 36.0 * dt);
          }
          const gMin = gearThresholds[state.gear - 1];
          const gearRatio = Math.min(1, Math.max(0, (state.speed - gMin * 0.65) / Math.max(1, gCap - gMin * 0.65)));
          const targetRpm = state.speed < 0.5
            ? 950
            : (state.gear === 6
              ? (4100 + gearRatio * 1750 + throttle * 240)
              : (2050 + gearRatio * 4850 + throttle * 380));
          state.rpm = THREE.MathUtils.lerp(state.rpm, targetRpm, Math.min(1, dt * 10));
        } else {
          if (throttle > 0) {
            const accel = 18.5 * (1 - (state.speed / maxSpeed) * 0.52);
            state.speed = Math.min(maxSpeed, state.speed + accel * dt);
          } else {
            state.speed = Math.max(0, state.speed - (3.4 + state.speed * 0.045) * dt);
          }

          if (brakeInput > 0) {
            state.speed = Math.max(0, state.speed - 36.0 * dt);
          }

          let newGear = 1;
          for (let g = 1; g <= 6; g++) {
            if (state.speed >= gearThresholds[g - 1]) newGear = g;
          }
          if (newGear !== state.gear) {
            if (newGear > state.gear && throttle > 0.5) {
              state.exhaustFlashTimer = 0.13;
            }
            state.gear = newGear;
            audioEngine.playShiftClunk();
          }
          const gMin = gearThresholds[state.gear - 1];
          const gMax = Math.min(68, gearThresholds[state.gear]);
          const gearRatio = Math.min(1, Math.max(0, (state.speed - gMin) / Math.max(1, gMax - gMin)));
          const targetRpm = state.speed < 0.5
            ? 900
            : (state.gear === 6
              ? (4050 + gearRatio * 1550 + throttle * 210)
              : (2150 + gearRatio * 4350 + throttle * 320));
          state.rpm = THREE.MathUtils.lerp(state.rpm, targetRpm, Math.min(1, dt * 9));
        }

        const steerInput = state.analogSteer !== null
          ? state.analogSteer
          : ((state.keys.right ? 1 : 0) - (state.keys.left ? 1 : 0));
        const steerResp = Math.abs(steerInput) > 0.05 ? 16.0 : 20.0;
        state.steerAngle = THREE.MathUtils.lerp(state.steerAngle, steerInput, Math.min(1, dt * steerResp));

        // Straight-highway lateral lane-shift handling (Racing Limits / Traffic Racer style):
        // Instant, planted left/right lane movement with tight stop-on-release and zero drift overshoot.
        const minMoveFactor = Math.min(1, state.speed / 4.0);
        const speedAgility = 0.86 + 0.18 * Math.min(1, state.speed / 35.0);
        const targetVx = state.steerAngle * 9.8 * minMoveFactor * speedAgility;
        const vxResp = Math.abs(steerInput) > 0.05 ? 14.5 : 18.0;
        state.playerVx = THREE.MathUtils.lerp(state.playerVx, targetVx, Math.min(1, dt * vxResp));
        if (Math.abs(steerInput) < 0.02 && Math.abs(state.playerVx) < 0.04) {
          state.playerVx = 0;
        }
        state.playerX += state.playerVx * dt;

        const maxBound = ROAD_WIDTH * 0.5 - 1.05;
        if (Math.abs(state.playerX) > maxBound) {
          state.playerX = Math.sign(state.playerX) * maxBound;
          state.playerVx *= -0.25;
          state.speed *= 0.96;
          state.shake = Math.max(state.shake, 0.25);
        }

        state.distance += state.speed * dt;
        if (state.comboTimer > 0) {
          state.comboTimer -= dt;
          if (state.comboTimer <= 0) state.combo = 1.0;
        }
        const oncomingBonus = state.playerX < -0.2 ? 1.5 : 1.0;
        state.score += state.speed * dt * 1.4 * state.combo * oncomingBonus;
      } else if (state.mode === 'START') {
        state.speed = 16;
        state.rpm = 2200;
        state.gear = 2;
        state.playerX = 1.8 + Math.sin(now * 0.0008) * 0.16;
        state.playerVx = Math.cos(now * 0.0008) * 0.14;
        state.steerAngle = Math.cos(now * 0.0008) * 0.02;
      } else if (state.mode === 'CRASHED') {
        state.speed = Math.max(0, state.speed - 22 * dt);
        state.playerVx *= Math.exp(-4.2 * dt);
        state.playerX += state.playerVx * dt;
        const maxBoundCrash = ROAD_WIDTH * 0.5 - 1.05;
        if (Math.abs(state.playerX) > maxBoundCrash) {
          state.playerX = Math.sign(state.playerX) * maxBoundCrash;
          state.playerVx *= -0.4;
        }
        state.rpm = 0;
      }

      audioEngine.update(state.speed, state.rpm, throttle, isPaused || state.mode !== 'PLAYING', now, state.gear, state.custom.gearMode);

      // 2. Scroll Highway Asphalt, Shoulders, Reflectors, Streetlights & Gantries (Direct Float32 writes!)
      const scrollDelta = state.speed * dt;
      state.roadScroll += scrollDelta;
      roadTextures.map.offset.y -= scrollDelta * 0.047368;
      roadTextures.roughnessMap.offset.y -= scrollDelta * 0.047368;
      roadTextures.normalMap.offset.y -= scrollDelta * 0.18947;
      shoulderTex.offset.y -= scrollDelta * 0.063158;

      if (state.dipperFlashTimer > 0) {
        state.dipperFlashTimer = Math.max(0, state.dipperFlashTimer - rawDt);
      }
      const effectiveLightMode = (state.hornPressed || state.dipperFlashTimer > 0) ? 2 : state.lightMode;
      const beamPower = effectiveLightMode === 2 ? 2.0 : (effectiveLightMode === 1 ? 1.0 : 0.0);

      roadShaderUniforms.uTime.value = now * 0.001;
      roadShaderUniforms.uScroll.value = state.roadScroll;
      roadShaderUniforms.uPlayerX.value = state.playerX;
      roadShaderUniforms.uBeamPower.value = beamPower;
      const isPlayerBraking = (state.keys.down || state.keys.brake) && state.mode === 'PLAYING';
      roadShaderUniforms.uBrakeGlow.value = THREE.MathUtils.lerp(
        roadShaderUniforms.uBrakeGlow.value,
        isPlayerBraking ? 1.0 : 0.25,
        Math.min(1, rawDt * 12)
      );

      const totalPropSpan = PROP_COUNT * PROP_SPACING;
      const studBeamDist = effectiveLightMode === 2 ? 128 : (effectiveLightMode === 1 ? 66 : 0);
      const lPostArr = lPostInst.instanceMatrix.array;
      const rPostArr = rPostInst.instanceMatrix.array;
      const lRefArr = lRefInst.instanceMatrix.array;
      const rRefArr = rRefInst.instanceMatrix.array;
      const cStudArr = centerStudInst.instanceMatrix.array;
      const lStudArr = laneStudInst.instanceMatrix.array;
      const lRefCol = lRefInst.instanceColor ? lRefInst.instanceColor.array : null;
      const rRefCol = rRefInst.instanceColor ? rRefInst.instanceColor.array : null;
      const cStudCol = centerStudInst.instanceColor ? centerStudInst.instanceColor.array : null;
      const lStudCol = laneStudInst.instanceColor ? laneStudInst.instanceColor.array : null;

      for (let i = 0; i < PROP_COUNT; i++) {
        const p = highwayProps[i];
        p.z += scrollDelta;
        if (p.z > 14) p.z -= totalPropSpan;
        const pz = p.z;
        const zOff = i * 16 + 14;
        const zOff2 = i * 32 + 14;
        lPostArr[zOff] = pz;
        rPostArr[zOff] = pz;
        lRefArr[zOff] = pz;
        rRefArr[zOff] = pz;
        cStudArr[zOff] = pz;
        lStudArr[zOff2] = pz;
        lStudArr[zOff2 + 16] = pz;

        const distAhead = pz < 0 ? -pz : 0;
        const litAlpha = (studBeamDist > 0 && distAhead < studBeamDist)
          ? Math.pow(1 - distAhead / studBeamDist, 1.3) * 0.98
          : Math.max(0.12, 0.30 * (1 - Math.min(1, distAhead / 110)));

        const cOff = i * 3;
        const cOff2 = i * 6;
        if (lRefCol) {
          lRefCol[cOff] = COLOR_AMBER_REF.r * litAlpha;
          lRefCol[cOff + 1] = COLOR_AMBER_REF.g * litAlpha;
          lRefCol[cOff + 2] = COLOR_AMBER_REF.b * litAlpha;
        }
        if (rRefCol) {
          rRefCol[cOff] = COLOR_RED_REF.r * litAlpha;
          rRefCol[cOff + 1] = COLOR_RED_REF.g * litAlpha;
          rRefCol[cOff + 2] = COLOR_RED_REF.b * litAlpha;
        }
        if (cStudCol) {
          cStudCol[cOff] = COLOR_CENTER_STUD.r * litAlpha;
          cStudCol[cOff + 1] = COLOR_CENTER_STUD.g * litAlpha;
          cStudCol[cOff + 2] = COLOR_CENTER_STUD.b * litAlpha;
        }
        if (lStudCol) {
          const lr = COLOR_LANE_STUD.r * litAlpha;
          const lg = COLOR_LANE_STUD.g * litAlpha;
          const lb = COLOR_LANE_STUD.b * litAlpha;
          lStudCol[cOff2] = lr; lStudCol[cOff2 + 1] = lg; lStudCol[cOff2 + 2] = lb;
          lStudCol[cOff2 + 3] = lr; lStudCol[cOff2 + 4] = lg; lStudCol[cOff2 + 5] = lb;
        }
      }
      lPostInst.instanceMatrix.needsUpdate = true;
      rPostInst.instanceMatrix.needsUpdate = true;
      lRefInst.instanceMatrix.needsUpdate = true;
      rRefInst.instanceMatrix.needsUpdate = true;
      centerStudInst.instanceMatrix.needsUpdate = true;
      laneStudInst.instanceMatrix.needsUpdate = true;
      if (lRefInst.instanceColor) lRefInst.instanceColor.needsUpdate = true;
      if (rRefInst.instanceColor) rRefInst.instanceColor.needsUpdate = true;
      if (centerStudInst.instanceColor) centerStudInst.instanceColor.needsUpdate = true;
      if (laneStudInst.instanceColor) laneStudInst.instanceColor.needsUpdate = true;

      // Scroll Overhead Highway Streetlights
      const totalLampSpan = LAMP_COUNT * LAMP_SPACING;
      const lPoleArr = lampPoleInst.instanceMatrix.array;
      const lArmArr = lampArmInst.instanceMatrix.array;
      const lHeadArr = lampHeadInst.instanceMatrix.array;
      const lHaloArr = lampHaloInst.instanceMatrix.array;
      for (let i = 0; i < LAMP_COUNT; i++) {
        lampZ[i] += scrollDelta;
        if (lampZ[i] > 16) lampZ[i] -= totalLampSpan;
        const lz = lampZ[i];
        const zL = i * 32 + 14;
        const zR = zL + 16;
        lPoleArr[zL] = lz; lPoleArr[zR] = lz;
        lArmArr[zL] = lz;  lArmArr[zR] = lz;
        lHeadArr[zL] = lz; lHeadArr[zR] = lz;
        lHaloArr[zL] = lz; lHaloArr[zR] = lz;
      }
      lampPoleInst.instanceMatrix.needsUpdate = true;
      lampArmInst.instanceMatrix.needsUpdate = true;
      lampHeadInst.instanceMatrix.needsUpdate = true;
      lampHaloInst.instanceMatrix.needsUpdate = true;

      // Scroll Overhead Highway Gantry Bridges
      for (let i = 0; i < gantryBridges.length; i++) {
        gantryBridges[i].position.z += scrollDelta;
        if (gantryBridges[i].position.z > 22) {
          gantryBridges[i].position.z -= 360;
        }
      }

      // 3. Player Headlights, Cockpit Transform, Camera
      if (_lastAppliedBMWLightMode !== effectiveLightMode) {
        _lastAppliedBMWLightMode = effectiveLightMode;
        const headEm = effectiveLightMode === 2 ? 2.85 : (effectiveLightMode === 1 ? 1.75 : 0.25);
        for (let hi = 0; hi < playerHeadLights.length; hi++) {
          const hm = playerHeadLights[hi];
          if (hm && hm.material && hm.material.emissiveIntensity !== undefined) {
            hm.material.emissiveIntensity = headEm;
          }
        }
      }
      headlightBeamSpot.position.x = state.playerX;
      headlightTarget.position.x = state.playerX + state.playerVx * 0.06;
      leftBeamCone.position.x = state.playerX - 0.72 + state.playerVx * 0.02;
      rightBeamCone.position.x = state.playerX + 0.72 + state.playerVx * 0.02;

      if (effectiveLightMode === 0) {
        headlightBeamSpot.visible = false;
        headlightBeamSpot.intensity = 0.0;
        beamConeMat.opacity = 0.0;
        leftBeamCone.visible = false;
        rightBeamCone.visible = false;
      } else if (effectiveLightMode === 1) {
        headlightBeamSpot.visible = true;
        headlightBeamSpot.intensity = 7.6;
        headlightBeamSpot.distance = 140;
        headlightBeamSpot.angle = Math.PI * 0.25;
        beamConeMat.opacity = 0.085;
        leftBeamCone.visible = true;
        rightBeamCone.visible = true;
      } else {
        headlightBeamSpot.visible = true;
        headlightBeamSpot.intensity = 13.2;
        headlightBeamSpot.distance = 195;
        headlightBeamSpot.angle = Math.PI * 0.30;
        beamConeMat.opacity = 0.145;
        leftBeamCone.visible = true;
        rightBeamCone.visible = true;
      }

      if (state.shake > 0) {
        state.shake = Math.max(0, state.shake - rawDt * 2.6);
      }
      if (state.exhaustFlashTimer > 0) {
        state.exhaustFlashTimer = Math.max(0, state.exhaustFlashTimer - rawDt);
      }
      const speedShake = state.speed > 37 ? ((state.speed - 37) / 31) * 0.07 : 0;
      const totalShake = state.shake + speedShake;
      const shX = (Math.random() - 0.5) * 0.055 * totalShake;
      const shY = (Math.random() - 0.5) * 0.045 * totalShake;
      const shR = (Math.random() - 0.5) * 0.04 * totalShake;

      if (!isDraggingLook && !state.studioPreview) {
        const recenterSpeed = state.cameraView === 'cockpit' ? 7.5 : (state.keys.up ? 6.5 : 4.2);
        const blend = 1 - Math.exp(-recenterSpeed * rawDt);
        lookYaw += (DEFAULT_LOOK_YAW - lookYaw) * blend;
        lookPitch += (DEFAULT_LOOK_PITCH - lookPitch) * blend;
        if (Math.abs(lookYaw - DEFAULT_LOOK_YAW) < 0.0005) lookYaw = DEFAULT_LOOK_YAW;
        if (Math.abs(lookPitch - DEFAULT_LOOK_PITCH) < 0.0005) lookPitch = DEFAULT_LOOK_PITCH;
      }

      const camDt = isPaused ? rawDt : dt;

      if (state.studioPreview) {
        cockpitGroup.visible = false;
        cabinFillLight.visible = false;
        playerCarExterior.visible = true;

        playerCarExterior.position.set(state.playerX, 0, 0);
        playerCarExterior.rotation.set(0, 0, 0);
        updateCarWheels(0.22, state.wheelRollAngle);
        updateCarBrakeLights(false);

        const isWide = window.innerWidth >= 760;
        const camCfgStudio = activeCarCamCfg || DEFAULT_CAR_CAM_CFG;
        const orbitYaw = lookYaw;
        const orbitPitch = THREE.MathUtils.clamp(-lookPitch, -0.10, 0.34);
        const orbitRadius = isWide ? camCfgStudio.studioRadiusWide : camCfgStudio.studioRadiusNarrow;
        const targetCamX = state.playerX + Math.sin(orbitYaw) * Math.cos(orbitPitch) * orbitRadius;
        const targetCamY = Math.max(1.05, (playerRoofY * 0.96) + Math.sin(orbitPitch) * 2.8);
        const targetCamZ = Math.cos(orbitYaw) * Math.cos(orbitPitch) * orbitRadius;

        state.chaseCamX += (targetCamX - state.chaseCamX) * Math.min(1, 10.0 * rawDt);
        state.chaseCamY += (targetCamY - state.chaseCamY) * Math.min(1, 10.0 * rawDt);
        state.chaseCamZ += (targetCamZ - state.chaseCamZ) * Math.min(1, 10.0 * rawDt);

        camera.position.set(state.chaseCamX, state.chaseCamY, state.chaseCamZ);
        camera.up.set(0, 1, 0);

        // Offset camera target subtly so the open left/bottom customize card doesn't cover the BMW
        const camForwardX = Math.sin(orbitYaw);
        const camForwardZ = Math.cos(orbitYaw);
        const rightX = camForwardZ;
        const rightZ = -camForwardX;
        const sideOffset = isWide ? -0.95 : 0;
        const vertOffset = isWide ? 0 : -0.45;
        camera.lookAt(
          state.playerX + rightX * sideOffset,
          playerRoofY * 0.46 + vertOffset,
          rightZ * sideOffset
        );

        if (Math.abs(camera.fov - 50) > 0.1) {
          camera.fov += (50 - camera.fov) * Math.min(1, 6.0 * rawDt);
          camera.updateProjectionMatrix();
        }
      } else if (state.cameraView !== 'cockpit') {
        cockpitGroup.visible = false;
        cabinFillLight.visible = false;
        playerCarExterior.visible = true;

        // Subtle asphalt micro-suspension ripple scaled by vehicle speed
        const suspRipple = Math.sin(state.roadScroll * 0.58) * 0.0040 * Math.min(1, state.speed / 26);
        playerCarExterior.position.x = state.playerX + shX;
        playerCarExterior.position.y = Math.max(0, shY + suspRipple);
        playerCarExterior.position.z = 0;

        // Straight-highway lane-shift suspension feel: keeps nose aligned straight down highway (zero sideways turning)
        const headingAngle = THREE.MathUtils.clamp(-state.playerVx * 0.0028, -0.028, 0.028);
        const targetRoll = THREE.MathUtils.clamp(state.playerVx * 0.0032, -0.030, 0.030);
        const targetPitch = (state.keys.up ? 0.016 : 0) - ((state.keys.down || state.keys.brake) ? 0.024 : 0);

        playerCarExterior.rotation.z += (targetRoll - playerCarExterior.rotation.z) * Math.min(1, 16.0 * dt);
        playerCarExterior.rotation.y += (headingAngle - playerCarExterior.rotation.y) * Math.min(1, 18.0 * dt);
        playerCarExterior.rotation.x += (targetPitch - playerCarExterior.rotation.x) * Math.min(1, 14.0 * dt);

        const maxVisualSteer = 0.14;
        const targetSteer = -state.steerAngle * maxVisualSteer;
        state.frontSteerAngle += (targetSteer - state.frontSteerAngle) * Math.min(1, 18.0 * dt);
        state.wheelRollAngle += (state.speed * dt) / (activeWheelRadius || 0.34);

        updateCarWheels(state.frontSteerAngle, state.wheelRollAngle);
        updateCarBrakeLights(state.keys.down || state.keys.brake);

        const exVisible = state.exhaustFlashTimer > 0;
        const exPulse = exVisible ? (state.exhaustFlashTimer / 0.13) : 0;
        for (let i = 0; i < playerExhaustFlames.length; i++) {
          const fl = playerExhaustFlames[i];
          fl.visible = exVisible;
          if (exVisible) {
            fl.material.opacity = 0.85 * exPulse;
            const s = 0.28 + 0.36 * exPulse;
            fl.scale.set(s, s * 0.85, 1);
          }
        }

        // Racing Limits elevated chase framing: full car anchored low with wide, upward-rising highway ahead
        const isClose = (state.cameraView === 'chase_close');
        const isPortrait = camera.aspect < 1.0;
        const camCfgDrive = activeCarCamCfg || DEFAULT_CAR_CAM_CFG;
        const orbitYaw = THREE.MathUtils.clamp(lookYaw - DEFAULT_LOOK_YAW, -1.05, 1.05);
        const orbitPitch = THREE.MathUtils.clamp(-(lookPitch - DEFAULT_LOOK_PITCH), -0.18, 0.34);
        const accelPull = (state.keys.up ? 0.18 : 0) - ((state.keys.down || state.keys.brake) ? 0.05 : 0);
        const orbitRadius = (isClose ? camCfgDrive.camDistClose : camCfgDrive.camDistChase) + (isPortrait ? (isClose ? 2.40 : 2.65) : 0) + accelPull * (state.speed > 8 ? 1 : 0);
        const baseCamY = playerRoofY + (isClose ? camCfgDrive.camYClose : camCfgDrive.camYChase);
        const targetCamX = state.playerX + Math.sin(orbitYaw) * Math.cos(orbitPitch) * orbitRadius + shX;
        const targetCamY = Math.max(playerRoofY + 0.25, baseCamY + Math.sin(orbitPitch) * 2.6 + shY);
        const targetCamZ = Math.cos(orbitYaw) * Math.cos(orbitPitch) * orbitRadius;

        state.chaseCamX += (targetCamX - state.chaseCamX) * Math.min(1, 16.0 * camDt);
        state.chaseCamY += (targetCamY - state.chaseCamY) * Math.min(1, 12.0 * camDt);
        state.chaseCamZ += (targetCamZ - state.chaseCamZ) * Math.min(1, 12.0 * camDt);

        camera.position.set(state.chaseCamX, state.chaseCamY, state.chaseCamZ);

        const behindFactor = Math.max(0.25, Math.cos(orbitYaw));
        camera.up.set(0, 1, 0);
        const lookY = isClose ? -0.78 : -0.76;
        const lookZ = isClose ? -13.0 : -13.5;
        camera.lookAt(state.chaseCamX * 0.65 + state.playerX * 0.35, lookY, lookZ * behindFactor);

        const baseFov = (isClose ? 56 : 54) + (isPortrait ? 9 : 0);
        const targetFov = baseFov + Math.min(8.5, (state.speed / 68) * 8.5);
        if (Math.abs(camera.fov - targetFov) > 0.1) {
          camera.fov += (targetFov - camera.fov) * Math.min(1, 5.5 * camDt);
          camera.updateProjectionMatrix();
        }
      } else {
        cockpitGroup.visible = true;
        cabinFillLight.visible = true;
        playerCarExterior.visible = false;
        camera.up.set(0, 1, 0);

        cockpitGroup.position.x = state.playerX + shX;
        cockpitGroup.position.y = shY;
        cockpitGroup.rotation.z = -state.playerVx * 0.0018;
        steeringGroup.rotation.z = state.steerAngle * 0.28;
        hornBtnMesh.material.color.setHex(state.hornPressed ? 0xfbbf24 : 0x38bdf8);

        camera.position.set(
          state.playerX + state.playerVx * 0.002 + shX,
          CABIN_EYE_Y + shY + Math.sin(now * 0.05) * 0.002 * Math.min(1, state.speed / 30),
          CABIN_EYE_Z
        );
        camera.rotation.order = 'YXZ';
        camera.rotation.y = lookYaw;
        camera.rotation.x = lookPitch + shR * 0.04;
        camera.rotation.z = shR * 0.04;

        if (Math.abs(camera.fov - 62) > 0.1) {
          camera.fov += (62 - camera.fov) * Math.min(1, 6.0 * camDt);
          camera.updateProjectionMatrix();
        }
      }

      // 4. Update Windshield Wipers & Falling Midnight Rain Streaks
      let wiperAngle = 0;
      if (state.wiperMode > 0) {
        const wiperSpeed = state.wiperMode === 2 ? 7.2 : 4.2;
        state.wiperPhase += wiperSpeed * dt;
        const halfCycle = Math.floor(state.wiperPhase / Math.PI);
        if (halfCycle !== lastWiperHalfCycle && !isPaused && state.mode === 'PLAYING') {
          lastWiperHalfCycle = halfCycle;
          audioEngine.playWiperSweep(state.wiperMode === 2);
        }
        wiperAngle = (Math.sin(state.wiperPhase) * 0.5 + 0.5) * 1.15 - 0.25;
      }
      leftWiper.rotation.z = -wiperAngle;
      rightWiper.rotation.z = -wiperAngle;

      if (rainActive > 0 && (state.studioPreview || !isPaused)) {
        const rainDt = state.studioPreview ? rawDt : dt;
        const zSpeed = (state.studioPreview ? 9.0 : Math.max(6, state.speed)) * 0.58;
        const slantZ = Math.min(1.6, 0.20 + (state.studioPreview ? 0.18 : state.speed * 0.025));
        for (let i = 0; i < rainActive; i++) {
          const r = rainDrops[i];
          r.y -= r.vy * rainDt;
          r.z += zSpeed * rainDt;
          if (r.y < 0.05 || r.z > 8.5) {
            r.x = state.playerX + (Math.random() - 0.5) * 20;
            r.y = 6.5 + Math.random() * 5.0;
            r.z = -18 + Math.random() * 24;
          }
          const p = i * 6;
          rainPositions[p] = r.x;
          rainPositions[p + 1] = r.y;
          rainPositions[p + 2] = r.z;
          rainPositions[p + 3] = r.x - 0.04;
          rainPositions[p + 4] = r.y + r.len;
          rainPositions[p + 5] = r.z - slantZ * r.len;
        }
        rainGeo.attributes.position.needsUpdate = true;
      }

      // 5. Update Traffic AI Spacing, Solid Inter-Vehicle Physics, Near Misses & Collisions
      const PLAYER_HALF_W = 1.04;
      const PLAYER_HALF_L = 2.26;
      const maxRoadHalf = ROAD_WIDTH * 0.5 - 1.12;

      // 5a. Inter-traffic adaptive braking, lane changing & hard bumper-to-bumper separation (no ghosting!)
      for (let i = 0; i < trafficPool.length; i++) {
        const follower = trafficPool[i];
        if (!follower.mesh || follower.crashed) continue;

        let ahead = null;
        let minGap = 999;
        for (let j = 0; j < trafficPool.length; j++) {
          if (i === j) continue;
          const other = trafficPool[j];
          if (!other.mesh) continue;
          const latClose = Math.abs(other.mesh.position.x - follower.mesh.position.x) < (follower.width + other.width) * 0.45 + 0.35;
          if (!latClose) continue;

          const isAhead = follower.isOncoming
            ? (other.mesh.position.z > follower.mesh.position.z)
            : (other.mesh.position.z < follower.mesh.position.z);
          if (!isAhead) continue;

          const centerDist = Math.abs(other.mesh.position.z - follower.mesh.position.z);
          const gap = centerDist - (follower.length + other.length) * 0.5;
          if (gap < minGap) {
            minGap = gap;
            ahead = other;
          }
        }

        if (ahead && minGap < 26) {
          // Try overtaking into adjacent same-direction lane when closing in safely
          if (!follower.isOncoming && minGap > 5 && minGap < 20 && Math.abs(follower.mesh.position.x - follower.targetX) < 0.2) {
            const altLane = follower.lane === 2 ? 3 : 2;
            const altX = LANE_CENTERS[altLane];
            let laneFree = true;
            for (let k = 0; k < trafficPool.length; k++) {
              const chk = trafficPool[k];
              if (chk === follower || !chk.mesh) continue;
              if (Math.abs(chk.mesh.position.x - altX) < 2.2 && Math.abs(chk.mesh.position.z - follower.mesh.position.z) < 24) {
                laneFree = false;
                break;
              }
            }
            if (laneFree) {
              follower.lane = altLane;
              follower.targetX = altX;
            }
          }

          if (minGap < 18) {
            follower.brakeFlashTimer = Math.max(follower.brakeFlashTimer, 0.22);
            if (follower.isOncoming) {
              const targetNegSpeed = Math.max(follower.baseSpeed, ahead.speed);
              follower.speed = THREE.MathUtils.lerp(follower.speed, targetNegSpeed, Math.min(1, dt * 6));
              if (minGap < 3.6) {
                const maxZ = ahead.mesh.position.z - (follower.length + ahead.length) * 0.5 - 3.6;
                if (follower.mesh.position.z > maxZ) follower.mesh.position.z = maxZ;
                follower.speed = Math.max(follower.speed, ahead.speed);
              }
            } else {
              const targetPosSpeed = Math.min(follower.baseSpeed, ahead.speed);
              follower.speed = THREE.MathUtils.lerp(follower.speed, targetPosSpeed, Math.min(1, dt * 6));
              if (minGap < 3.6) {
                const minZ = ahead.mesh.position.z + (follower.length + ahead.length) * 0.5 + 3.6;
                if (follower.mesh.position.z < minZ) follower.mesh.position.z = minZ;
                follower.speed = Math.min(follower.speed, ahead.speed);
              }
            }
          }
        } else {
          follower.speed = THREE.MathUtils.lerp(follower.speed, follower.baseSpeed, Math.min(1, dt * 1.6));
        }

        // Smooth lane-change steering with physical body yaw + suspension roll (no sideways sliding!)
        const dxTarget = follower.targetX - follower.mesh.position.x;
        let targetSteerVis = 0;
        if (Math.abs(dxTarget) > 0.02) {
          follower.mesh.position.x = THREE.MathUtils.lerp(follower.mesh.position.x, follower.targetX, Math.min(1, dt * 3.2));
          targetSteerVis = THREE.MathUtils.clamp(dxTarget * 0.35, -1, 1);
        }
        follower.steerVisual = THREE.MathUtils.lerp(follower.steerVisual || 0, targetSteerVis, Math.min(1, dt * 8));
        const baseYaw = follower.isOncoming ? Math.PI : 0;
        follower.mesh.rotation.y = baseYaw - follower.steerVisual * 0.16;
        follower.mesh.rotation.z = follower.steerVisual * 0.04;
      }

      // 5b. Move traffic, spin wheels, update lights & resolve solid player collisions
      for (let i = 0; i < trafficPool.length; i++) {
        const car = trafficPool[i];
        if (!car.mesh) continue;

        const relZSpeed = state.speed - car.speed;
        car.mesh.position.z += relZSpeed * dt;

        if (car.crashed || Math.abs(car.crashVx) > 0.05) {
          car.mesh.position.x += car.crashVx * dt;
          car.crashVx *= Math.exp(-3.4 * dt);
          const carMaxX = ROAD_WIDTH * 0.5 - car.width * 0.5 - 0.15;
          if (Math.abs(car.mesh.position.x) > carMaxX) {
            car.mesh.position.x = Math.sign(car.mesh.position.x) * carMaxX;
            car.crashVx *= -0.45;
          }
          if (car.crashed) {
            car.speed = THREE.MathUtils.lerp(car.speed, 0, Math.min(1, dt * 2.5));
            car.mesh.rotation.y += car.crashSpinVel * dt;
            car.crashSpinVel *= Math.exp(-2.8 * dt);
          }
        }

        if (car.brakeFlashTimer > 0) car.brakeFlashTimer = Math.max(0, car.brakeFlashTimer - rawDt);
        if (car.headFlashTimer > 0) car.headFlashTimer = Math.max(0, car.headFlashTimer - rawDt);
        if (car.bumpCd > 0) car.bumpCd -= rawDt;

        const cz = car.mesh.position.z;
        const distToPlayer = Math.max(1.0, Math.abs(cz));
        const behindCam = cz > 8.5;
        const farAway = distToPlayer > 225;
        const showGlow = !behindCam && !farAway;

        // Spin traffic wheels only while clearly visible on-screen
        if (!behindCam && distToPlayer < 145 && car.wheelGroups && car.wheelGroups.length) {
          const wRot = (Math.abs(car.speed) * dt) / (car.wheelRadius || 0.34);
          const axis = car.wheelAxis || 'x';
          for (let w = 0; w < car.wheelGroups.length; w++) {
            car.wheelGroups[w].rotation[axis] -= wRot;
          }
        }
        const distAtten = THREE.MathUtils.clamp(1.12 - distToPlayer / 195, 0.20, 1.0);

        const showTails = showGlow && (!car.isOncoming || cz > -14);
        car.leftTailSprite.visible = showTails;
        car.rightTailSprite.visible = showTails;
        if (showTails) {
          const tailScale = (car.brakeFlashTimer > 0 ? 1.38 : 0.80) * (0.68 + 0.32 * distAtten);
          car.leftTailSprite.scale.set(tailScale, tailScale * 0.60, 1);
          car.rightTailSprite.scale.set(tailScale, tailScale * 0.60, 1);
          const tailOp = (car.brakeFlashTimer > 0 ? 0.78 : 0.44) * distAtten;
          car.leftTailSprite.material.opacity = tailOp;
          car.rightTailSprite.material.opacity = tailOp;
        }
        if (car.redStreak) {
          car.redStreak.visible = showTails && distToPlayer < 165;
          if (car.redStreak.visible) {
            car.redStreak.material.opacity = (car.brakeFlashTimer > 0 ? 0.24 : 0.11) * distAtten;
          }
        }

        const showHeads = showGlow && (car.isOncoming || distToPlayer < 120);
        car.leftHeadSprite.visible = showHeads;
        car.rightHeadSprite.visible = showHeads;
        if (showHeads) {
          const baseHeadScale = car.isOncoming ? 1.25 : 0.78;
          const headScale = (car.headFlashTimer > 0 ? 1.85 : baseHeadScale) * (0.68 + 0.32 * distAtten);
          car.leftHeadSprite.scale.set(headScale, headScale * 0.62, 1);
          car.rightHeadSprite.scale.set(headScale, headScale * 0.62, 1);
          const headBaseOp = car.headFlashTimer > 0 ? 0.78 : (car.isOncoming ? 0.50 : 0.26);
          const headOp = headBaseOp * distAtten;
          car.leftHeadSprite.material.opacity = headOp;
          car.rightHeadSprite.material.opacity = headOp;
        }
        if (car.headStreak) {
          car.headStreak.visible = showGlow && (car.isOncoming || distToPlayer < 110);
          if (car.headStreak.visible) {
            const streakBaseOp = car.headFlashTimer > 0 ? 0.34 : (car.isOncoming ? 0.20 : 0.09);
            car.headStreak.material.opacity = streakBaseOp * distAtten;
          }
        }

        if (car.spraySprites && car.spraySprites.length) {
          const sprayLitBoost = effectiveLightMode === 0 ? 0.18 : 1.0;
          const sprayOp = Math.min(0.42, Math.abs(car.speed) * 0.014) * sprayLitBoost * distAtten;
          for (let s = 0; s < car.spraySprites.length; s++) {
            car.spraySprites[s].material.opacity = sprayOp;
          }
        }

        // Solid AABB overlap checks for both PLAYING and CRASHED so cars never phase through each other
        if ((state.mode === 'PLAYING' || state.mode === 'CRASHED') && !isPaused) {
          const dxSigned = car.mesh.position.x - state.playerX;
          const dzSigned = car.mesh.position.z - 0;
          const hitHalfW = car.width * 0.48 + PLAYER_HALF_W;
          const hitHalfL = car.length * 0.48 + PLAYER_HALF_L;
          const overlapX = hitHalfW - Math.abs(dxSigned);
          const overlapZ = hitHalfL - Math.abs(dzSigned);

          if (state.mode === 'PLAYING' && !car.passed && dzSigned > hitHalfL + 1.2) {
            car.passed = true;
            if (Math.abs(dxSigned) < hitHalfW + 1.55 && state.speed > 24) {
              state.nearMissCount += 1;
              state.combo = Math.min(5.0, +(state.combo + 0.25).toFixed(2));
              state.comboTimer = 4.5;
              const bonus = Math.round((car.isOncoming ? 350 : 200) * state.combo);
              state.score += bonus;
              state.slowMoTimer = 0.22;
              audioEngine.playDopplerWhoosh(Math.abs(relZSpeed), car.isOncoming);
              showToast(
                `${car.isOncoming ? 'ONCOMING ' : ''}NEAR MISS +${bonus}`,
                car.isOncoming ? 'amber' : 'cyan'
              );
            }
          }

          if (overlapX > 0 && overlapZ > 0) {
            const pushPlayerSignX = dxSigned >= 0 ? -1 : 1; // push player away from car X
            const isSideHit = overlapX < overlapZ * 0.72;

            if (isSideHit) {
              // Separate laterally along X so turning into a car NEVER clips inside it
              state.playerX = Math.max(-maxRoadHalf, Math.min(maxRoadHalf, car.mesh.position.x + pushPlayerSignX * (hitHalfW + 0.04)));
              // If player was pinned against guardrail, also nudge traffic car away
              const remOverlapX = hitHalfW - Math.abs(car.mesh.position.x - state.playerX);
              if (remOverlapX > 0) {
                car.mesh.position.x -= pushPlayerSignX * (remOverlapX + 0.04);
              }

              if (state.mode === 'PLAYING') {
                const latImpact = Math.abs(state.playerVx);
                const closingSpeed = Math.abs(state.speed - car.speed);
                if (car.isOncoming && closingSpeed > 28 && overlapX > 0.35) {
                  triggerCrash(car, pushPlayerSignX);
                } else {
                  state.playerVx = pushPlayerSignX * Math.max(4.8, latImpact * 0.75);
                  car.crashVx = -pushPlayerSignX * 2.2;
                  car.brakeFlashTimer = 0.65;
                  if (!(car.bumpCd > 0)) {
                    car.bumpCd = 0.45;
                    state.speed = Math.max(4, state.speed * 0.86);
                    state.shake = Math.max(state.shake, 0.72);
                    audioEngine.playImpactBump();
                    showToast('SIDE IMPACT!', 'amber');
                  }
                }
              } else {
                state.playerVx = pushPlayerSignX * 3.0;
              }
            } else {
              // Separate longitudinally along Z so bumpers NEVER clip inside each other
              const zSign = dzSigned >= 0 ? 1 : -1;
              car.mesh.position.z = zSign * (hitHalfL + 0.06);

              if (state.mode === 'PLAYING') {
                const hitFromBehind = !car.isOncoming && dzSigned > 0;
                const rearEndAhead = !car.isOncoming && dzSigned <= 0;
                const closing = state.speed - car.speed;

                if (hitFromBehind) {
                  if (!(car.bumpCd > 0)) {
                    const bumpRel = Math.max(0, car.speed - state.speed);
                    state.speed = Math.min(68, state.speed + bumpRel * 0.6 + 2.5);
                    car.speed = Math.max(4, state.speed * 0.78);
                    car.brakeFlashTimer = 0.7;
                    car.bumpCd = 0.6;
                    state.shake = Math.max(state.shake, 0.55);
                    audioEngine.playImpactBump();
                    showToast('REAR-ENDED!', 'amber');
                  }
                } else if (rearEndAhead && closing < 21) {
                  if (!(car.bumpCd > 0)) {
                    car.speed = Math.min(58, Math.max(car.speed + 4, state.speed * 0.92));
                    state.speed = Math.max(3, car.speed - 4.5);
                    car.brakeFlashTimer = 0.9;
                    car.bumpCd = 0.55;
                    state.shake = Math.max(state.shake, 0.85);
                    audioEngine.playImpactBump();
                    showToast('BUMP IMPACT!', 'amber');
                  }
                } else {
                  triggerCrash(car, pushPlayerSignX);
                }
              } else {
                // Keep crashed vehicles physically separated while skidding to a halt
                car.speed = Math.max(car.speed, state.speed + 2);
              }
            }
          }
        }

        if (car.mesh.position.z > 24 || car.mesh.position.z < -320) {
          spawnTrafficCar(car, -165 - Math.random() * 110);
        }
      }

      // 6. Update Digital Dashboard Cluster & Native Telemetry Push (~14Hz)
      const kmhDisplay = Math.round(state.speed * 3.6);
      if (state.cameraView === 'cockpit' && (frameCounter % qualityCfg.clusterEvery === 0)) {
        drawInstrumentCluster(
          kmhDisplay,
          state.rpm,
          state.gear,
          effectiveLightMode === 2,
          state.hornPressed
        );
      }

      if (now - lastTelemetryTime > 70) {
        lastTelemetryTime = now;
        const isOncomingLane = state.playerX < -0.2 && state.mode === 'PLAYING';
        notifyTelemetry(
          Math.floor(state.score),
          state.combo,
          kmhDisplay,
          state.gear,
          Math.round(state.rpm),
          state.distance / 1000,
          isOncomingLane,
          state.nearMissCount
        );
      }

      // 7. Render Live Cockpit Mirrors & Main Scene
      if (state.cameraView === 'cockpit' && qualityCfg.mirrorEvery > 0 && (frameCounter % qualityCfg.mirrorEvery === 0)) {
        updateCockpitMirrors();
      }
      renderer.render(scene, camera);
    } catch (err) {}
  }

  function nextTick() {
    return new Promise((resolve) => setTimeout(resolve, 16));
  }

  async function bootEngine() {
    try {
      emitLoadProgress(22, 'LIGHTING & REFLECTIONS...');
      await nextTick();

      emitLoadProgress(40, 'PREPARING TRAFFIC FLEET...');
      prewarmTrafficFleet();
      for (let i = 0; i < TRAFFIC_COUNT; i++) {
        const carObj = {};
        trafficPool.push(carObj);
        spawnTrafficCar(carObj, -44 - i * 34);
      }
      await nextTick();

      emitLoadProgress(56, 'LOADING 3D BMW M5 MODEL...');
      const bootRec = await loadCarModelAsync('bmw_m5', (frac) => {
        emitLoadProgress(56 + frac * 34, 'LOADING 3D BMW M5 MODEL...');
      });
      if (bootRec) {
        activateCarRecord(bootRec);
        if (proceduralCarRecord && proceduralCarRecord.wrapper) {
          proceduralCarRecord.wrapper.traverse((o) => {
            if (o.geometry && o.geometry.dispose) o.geometry.dispose();
          });
        }
      }

      emitLoadProgress(93, 'COMPILING GPU SHADERS...');
      await nextTick();
      try {
        const prevCockpit = cockpitGroup.visible;
        const prevExt = playerCarExterior.visible;
        cockpitGroup.visible = true;
        playerCarExterior.visible = true;
        if (typeof renderer.compile === 'function') {
          renderer.compile(scene, camera);
        }
        updateCockpitMirrors();
        cockpitGroup.visible = prevCockpit;
        playerCarExterior.visible = prevExt;
        renderer.render(scene, camera);
      } catch (e) {}

      emitLoadProgress(100, 'READY FOR IGNITION');
      notifyEvent('cameraView', state.cameraView);
      notifyEvent('ready', '1');
      lastFrameTime = performance.now();
      requestAnimationFrame(animate);
    } catch (e) {
      notifyEvent('cameraView', state.cameraView);
      notifyEvent('ready', '1');
      lastFrameTime = performance.now();
      requestAnimationFrame(animate);
    }
  }

  if (document.readyState === 'complete') {
    bootEngine();
  } else {
    window.addEventListener('load', bootEngine, { once: true });
  }
})();
