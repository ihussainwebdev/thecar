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
    notifyEvent('loadProgress', JSON.stringify({ pct: clamped, stage: stage || 'LOADING ASSETS...' }));
  }
  emitLoadProgress(6, 'LOADING ASSETS...');

  // =========================================================================
  // 1. REALISTIC PROCEDURAL FOLEY AUDIO ENGINE (PURE WEB AUDIO API - OFFLINE)
  // =========================================================================
  const audioMixer = {
    sfxVolume: 0.85,
    sfxMuted: false,
    rainVolume: 0.72,
    rainMuted: false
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

      // Dedicated Rain & Highway Ambience Master Bus
      this.rainMasterGain = this.ctx.createGain();
      this.rainMasterGain.gain.value = audioMixer.rainMuted ? 0 : audioMixer.rainVolume;
      this.rainMasterGain.connect(this.ctx.destination);

      const rainBedSrc = this.ctx.createBufferSource();
      rainBedSrc.buffer = noiseBuffer;
      rainBedSrc.loop = true;

      this.rainFilter = this.ctx.createBiquadFilter();
      this.rainFilter.type = 'lowpass';
      this.rainFilter.frequency.value = 1150;
      this.rainFilter.Q.value = 0.45;

      const rainDropFilter = this.ctx.createBiquadFilter();
      rainDropFilter.type = 'bandpass';
      rainDropFilter.frequency.value = 3200;
      rainDropFilter.Q.value = 0.75;
      const rainDropGain = this.ctx.createGain();
      rainDropGain.gain.value = 0.42;

      this.rainGain = this.ctx.createGain();
      this.rainGain.gain.value = 0.0;

      rainBedSrc.connect(this.rainFilter);
      rainBedSrc.connect(rainDropFilter);
      this.rainFilter.connect(this.rainGain);
      rainDropFilter.connect(rainDropGain);
      rainDropGain.connect(this.rainGain);
      this.rainGain.connect(this.rainMasterGain);
      rainBedSrc.start();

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

    setRainVolume(vol, muted) {
      audioMixer.rainVolume = Math.max(0, Math.min(1, vol));
      audioMixer.rainMuted = !!muted;
      if (this.rainMasterGain && this.ctx) {
        const target = audioMixer.rainMuted ? 0 : audioMixer.rainVolume;
        this.rainMasterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.04);
      }
    }

    setSuspended(suspended) {
      if (!this.initialized || !this.ctx) return;
      if (suspended) {
        this.setHorn(false);
        if (this.ctx.state === 'running' && typeof this.ctx.suspend === 'function') {
          this.ctx.suspend().catch(() => {});
        }
      } else {
        if (this.ctx.state === 'suspended' && typeof this.ctx.resume === 'function') {
          this.ctx.resume().catch(() => {});
        }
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

    update(speedMps, rpm, throttle, isPaused, nowMs, gear, gearMode, rainLevel, atmosphereMode) {
      if (!this.initialized || !this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const now = this.ctx.currentTime;
      const tMs = nowMs || performance.now();
      const speedRatio = Math.min(1.0, Math.max(0.0, speedMps / 68.0));

      // Continuous Rain & Highway Ambience channel (independent from SFX mixer)
      if (this.rainGain) {
        if (isPaused || audioMixer.rainMuted || audioMixer.rainVolume <= 0.001) {
          this.rainGain.gain.setTargetAtTime(0.0, now, 0.08);
        } else {
          const rl = rainLevel || 0;
          const rainBase = rl === 2 ? 0.56 : (rl === 1 ? 0.30 : (atmosphereMode === 'night' ? 0.16 : 0.08));
          const targetRain = Math.min(0.68, rainBase + speedRatio * 0.14);
          this.rainGain.gain.setTargetAtTime(targetRain, now, 0.12);
          if (this.rainFilter) {
            this.rainFilter.frequency.setTargetAtTime(850 + rl * 420 + speedRatio * 340, now, 0.12);
          }
        }
      }

      const mutedOrPaused = isPaused || audioMixer.sfxMuted || audioMixer.sfxVolume <= 0.001;
      if (mutedOrPaused) {
        if (!this._wasPaused) {
          this._wasPaused = true;
          this.engineGain.gain.setTargetAtTime(0.0, now, 0.08);
          this.tireGain.gain.setTargetAtTime(0.0, now, 0.08);
          this.intakeGain.gain.setTargetAtTime(0.0, now, 0.08);
          this.turboGain.gain.setTargetAtTime(0.0, now, 0.08);
        }
        return;
      }
      this._wasPaused = false;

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
    lightMode: 0, // 0 = OFF; flashes HIGH only while horn is pressed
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
    atmosphere: 'night', // 'night' | 'day' | 'sunset'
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
  const SKY_HORIZON_HEX = 0x05080f;
  scene.background = new THREE.Color(SKY_HORIZON_HEX);
  scene.fog = new THREE.FogExp2(SKY_HORIZON_HEX, 0.0082);

  // Subtle motorway climb ahead (applies cleanly ONLY to static motorway/env materials via onBeforeCompile — zero Sprite distortion)
  const CLIMB_START = 72.0;
  const CLIMB_K = 0.000145;
  function getClimbY(z) {
    const d = Math.max(0, -z - CLIMB_START);
    return d * d * CLIMB_K;
  }
  function getClimbSlope(z) {
    const d = Math.max(0, -z - CLIMB_START);
    return d * 2.0 * CLIMB_K;
  }
  function applyClimbCurve(mat, extraOnBeforeCompile, cacheTag) {
    if (!mat) return mat;
    const prevKey = typeof mat.customProgramCacheKey === 'function' ? mat.customProgramCacheKey() : '';
    const extraKey = extraOnBeforeCompile ? ('|' + (cacheTag || 'custom_extra_v2')) : '';
    mat.customProgramCacheKey = () => prevKey + '|motorway_climb_v1' + extraKey;
    mat.onBeforeCompile = (shader, rendererRef) => {
      if (extraOnBeforeCompile) extraOnBeforeCompile(shader, rendererRef);
      shader.vertexShader = shader.vertexShader.replace(
        '#include <project_vertex>',
        `vec4 mvPosition = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
        #endif
        vec4 bwpClimb = modelMatrix * mvPosition;
        float bClimbD = max( 0.0, -bwpClimb.z - ${CLIMB_START.toFixed(1)} );
        bwpClimb.y += bClimbD * bClimbD * ${CLIMB_K.toFixed(6)};
        mvPosition = viewMatrix * bwpClimb;
        gl_Position = projectionMatrix * mvPosition;`
      );
    };
    return mat;
  }

  const camera = new THREE.PerspectiveCamera(
    54,
    window.innerWidth / window.innerHeight,
    0.08,
    490
  );
  camera.position.set(state.chaseCamX, state.chaseCamY, state.chaseCamZ);
  camera.lookAt(state.playerX, -0.66, -13.5);

  function setTextureSRGB(tex) {
    if (!tex) return tex;
    if ('colorSpace' in tex && THREE.SRGBColorSpace) {
      tex.colorSpace = THREE.SRGBColorSpace;
    } else {
      tex.encoding = THREE.sRGBEncoding;
    }
    return tex;
  }

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    stencil: false,
    alpha: false
  });
  renderer.shadowMap.enabled = false;
  if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  } else {
    renderer.outputEncoding = THREE.sRGBEncoding;
  }
  const _isTouchMobile = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const MAX_DPR = _isTouchMobile ? 1.5 : 1.75;
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MAX_DPR));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  const maxGPUAniso = Math.min(
    4,
    (renderer.capabilities && typeof renderer.capabilities.getMaxAnisotropy === 'function')
      ? (renderer.capabilities.getMaxAnisotropy() || 4)
      : 4
  );

  // Balanced DPR & anisotropy presets: sharp textures without GPU fill-rate stalls on mobile/mid-range devices
  const QUALITY_PRESETS = {
    low:    { pixelRatio: 1.00, aniso: Math.min(2, maxGPUAniso), rainScale: 0.45, roadNormal: false },
    medium: { pixelRatio: 1.25, aniso: Math.min(4, maxGPUAniso), rainScale: 0.75, roadNormal: false },
    high:   { pixelRatio: Math.min(MAX_DPR, _isTouchMobile ? 1.50 : 1.65), aniso: maxGPUAniso, rainScale: 1.00, roadNormal: true },
    ultra:  { pixelRatio: MAX_DPR, aniso: maxGPUAniso, rainScale: 1.00, roadNormal: true }
  };
  let qualityName = 'high';
  let qualityCfg = QUALITY_PRESETS.high;
  let autoQuality = true;
  let dynamicDprCap = null;
  const anisoTextures = [];

  const envTextures = { night: null, day: null, sunset: null };
  function getOrBuildEnvTexture(mode) {
    if (envTextures[mode]) return envTextures[mode];
    try {
      if (!THREE.PMREMGenerator) return null;
      const envScene = new THREE.Scene();
      const R = 60;
      const dome = new THREE.SphereGeometry(R, 24, 12);
      const pa = dome.attributes.position;
      const cols = new Float32Array(pa.count * 3);
      for (let i = 0; i < pa.count; i++) {
        const h = pa.getY(i) / R;
        let r, g, b;
        if (mode === 'day') {
          if (h >= 0) {
            const t = Math.pow(h, 0.55);
            const hz = Math.exp(-h * 7.5);
            r = (0.56 + (0.16 - 0.56) * t) + hz * 0.22;
            g = (0.76 + (0.44 - 0.76) * t) + hz * 0.18;
            b = (0.96 + (0.86 - 0.96) * t) + hz * 0.08;
          } else {
            const t = Math.pow(-h, 0.55);
            r = 0.28 + (0.14 - 0.28) * t;
            g = 0.31 + (0.16 - 0.31) * t;
            b = 0.36 + (0.19 - 0.36) * t;
          }
        } else if (mode === 'sunset') {
          if (h >= 0) {
            const t = Math.pow(h, 0.52);
            const hz = Math.exp(-h * 8.0);
            r = (0.88 + (0.14 - 0.88) * t) + hz * 0.24;
            g = (0.45 + (0.12 - 0.45) * t) + hz * 0.15;
            b = (0.24 + (0.30 - 0.24) * t) + hz * 0.06;
          } else {
            const t = Math.pow(-h, 0.55);
            r = 0.22 + (0.09 - 0.22) * t;
            g = 0.14 + (0.06 - 0.14) * t;
            b = 0.16 + (0.08 - 0.16) * t;
          }
        } else {
          if (h >= 0) {
            const t = Math.pow(h, 0.52);
            const horizonSheen = Math.exp(-h * 13.0);
            r = (0.014 + (0.004 - 0.014) * t) + horizonSheen * 0.016;
            g = (0.022 + (0.007 - 0.022) * t) + horizonSheen * 0.015;
            b = (0.048 + (0.016 - 0.048) * t) + horizonSheen * 0.020;
          } else {
            const t = Math.pow(-h, 0.55);
            r = 0.005 + (0.002 - 0.005) * t;
            g = 0.008 + (0.003 - 0.008) * t;
            b = 0.014 + (0.004 - 0.014) * t;
          }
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

      if (mode === 'day') {
        panel(26, 20, 0xffffff, 1.35, -18, 34, -28);
        panel(42, 16, 0xe0f2fe, 0.85, 0, 48, 0);
        panel(36, 12, 0xf1f5f9, 0.72, 24, 18, 16);
        panel(40, 8, 0xbae6fd, 0.62, -38, 8, -8);
        panel(40, 8, 0xcbd5e1, 0.55, 38, 8, 8);
      } else if (mode === 'sunset') {
        panel(24, 16, 0xff8a3d, 1.45, -24, 12, -36);
        panel(38, 10, 0xffb878, 0.92, -10, 14, -40);
        panel(34, 12, 0x7c5ca8, 0.65, 18, 28, 22);
        panel(28, 6, 0xff7b47, 0.58, -40, 5, -10);
        panel(28, 6, 0xc084fc, 0.44, 40, 6, 12);
      } else {
        // Controlled HDR strips: crisp clearcoat highlights on BMW body without blowing out wet road reflections
        for (let k = -3; k <= 3; k++) {
          panel(14, 0.85, 0xffd79e, 0.72, -24, 15.5, k * 12);
          panel(14, 0.85, 0xffd79e, 0.72, 24, 15.5, k * 12);
        }
        panel(30, 1.0, 0xd8e8ff, 0.68, 0, 26, -26);
        panel(28, 1.0, 0xa8c8f5, 0.58, 0, 22, 28);
        panel(12, 12, 0xc8defa, 0.85, -28, 34, -38);
        panel(24, 1.1, 0xffc680, 0.34, -46, 3.2, -12);
        panel(24, 1.1, 0x7ab8ff, 0.32, 46, 3.2, -10);
        panel(18, 1.0, 0x9ec5ff, 0.30, -42, 3.8, 18);
        panel(18, 1.0, 0xffd092, 0.28, 42, 3.8, 18);
        panel(16, 1.6, 0xe83b3b, 0.20, 0, 3.5, 48);
        panel(40, 40, 0x0b162d, 0.24, 0, 56, 0);
      }

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envRT = pmrem.fromScene(envScene, 0.014);
      envTextures[mode] = envRT.texture;
      pmrem.dispose();
      envScene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
      return envTextures[mode];
    } catch (e) {
      return null;
    }
  }
  scene.environment = getOrBuildEnvTexture('night');

  const cabinAmbient = new THREE.AmbientLight(0x18253d, 0.25);
  scene.add(cabinAmbient);

  const nightSkyHemi = new THREE.HemisphereLight(0x4f76ba, 0x05080f, 0.36);
  scene.add(nightSkyHemi);

  const moonKeyLight = new THREE.DirectionalLight(0xb6d0f5, 0.62);
  moonKeyLight.position.set(45, 85, -60);
  scene.add(moonKeyLight);

  const rearRimLight = new THREE.DirectionalLight(0x88aae0, 0.32);
  rearRimLight.position.set(16, 18, 22);
  scene.add(rearRimLight);

  // =========================================================================
  // 4. NIGHT MOTORWAY PROCEDURAL ROAD, PAVER & ARCHITECTURE TEXTURES
  // =========================================================================
  function createHighwayRoadTextures() {
    // Optimized 512x768 wet tyre-rut asphalt textures (<60ms startup on low-end mobile, sharp with anisotropy)
    const w = 512;
    const h = 768;

    const cA = document.createElement('canvas'); cA.width = w; cA.height = h;
    const cR = document.createElement('canvas'); cR.width = w; cR.height = h;
    const cB = document.createElement('canvas'); cB.width = w; cB.height = h;
    const cE = document.createElement('canvas'); cE.width = w; cE.height = h;
    const gA = cA.getContext('2d');
    const gR = cR.getContext('2d');
    const gB = cB.getContext('2d');
    const gE = cE.getContext('2d');
    const dA = gA.createImageData(w, h);
    const dR = gR.createImageData(w, h);
    const dB = gB.createImageData(w, h);
    const dE = gE.createImageData(w, h);

    let seed = 1337;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const hash2 = (ix, iy, px, py, sOff) => {
      const wx = ((ix % px) + px) % px;
      const wy = ((iy % py) + py) % py;
      let hh = (wx * 374761393 + wy * 668265263 + sOff * 1442695041) | 0;
      hh = Math.imul(hh ^ (hh >>> 13), 1274126177);
      return ((hh ^ (hh >>> 16)) >>> 0) / 4294967296;
    };
    const tileNoise = (u, v, px, py, sOff) => {
      const fx = u * px;
      const fy = v * py;
      const ix = Math.floor(fx);
      const iy = Math.floor(fy);
      const tx = fx - ix;
      const ty = fy - iy;
      const sx = tx * tx * (3 - 2 * tx);
      const sy = ty * ty * (3 - 2 * ty);
      const n00 = hash2(ix, iy, px, py, sOff);
      const n10 = hash2(ix + 1, iy, px, py, sOff);
      const n01 = hash2(ix, iy + 1, px, py, sOff);
      const n11 = hash2(ix + 1, iy + 1, px, py, sOff);
      return (n00 + (n10 - n00) * sx) + ((n01 + (n11 - n01) * sx) - (n00 + (n10 - n00) * sx)) * sy;
    };

    // Exact tyre ruts aligned with 4 lanes LANE_CENTERS = [-5.4, -1.8, 1.8, 5.4] across ROAD_WIDTH = 16.4m
    const rut = new Float32Array(w);
    for (let x = 0; x < w; x++) {
      const m = (x / w - 0.5) * ROAD_WIDTH; // -8.2m .. +8.2m
      let r = 0;
      for (let li = 0; li < LANE_CENTERS.length; li++) {
        const lc = LANE_CENTERS[li];
        r = Math.max(r, Math.exp(-((m - (lc - 0.80)) * (m - (lc - 0.80))) / 0.17));
        r = Math.max(r, Math.exp(-((m - (lc + 0.80)) * (m - (lc + 0.80))) / 0.17));
      }
      rut[x] = r;
    }

    // Road tile covers 24.0 meters along Z (2 dash cycles of 12.0m each -> clean repeatY = 18 on 432m road!)
    const DA = dA.data, DR = dR.data, DB = dB.data, DE = dE.data;
    for (let y = 0; y < h; y++) {
      const v = y / h;
      const ph = (v * 24.0) % 12.0; // 0..12m phase along tile
      for (let x = 0; x < w; x++) {
        const u = x / w;
        const m = (u - 0.5) * ROAD_WIDTH;
        const f = (
          0.50 * tileNoise(u, v, 8, 12, 1) +
          0.25 * tileNoise(u, v, 16, 24, 2) +
          0.125 * tileNoise(u, v, 32, 48, 3)
        ) / 0.875;
        const gr = rand();
        const st = gr > 0.984;
        const wear = tileNoise(u, v, 48, 288, 5) > 0.20;
        const rVal = rut[x];

        // Deep wet midnight asphalt with fine natural mineral grain (no washed-out silver glare)
        const baseC = (15 + 13 * f + 12 * gr) * (1.0 - 0.24 * rVal) + (st ? 20 : 0);
        let cr = baseC;
        let cg = baseC * 1.02;
        let cb = baseC * 1.06;
        let ro = (0.94 + (0.54 - 0.94) * rVal) - gr * 0.08;
        let bp = 0.50 + (gr - 0.5) * 0.54 + (st ? 0.22 : 0);
        let er = 0, eg = 0, eb = 0;

        // Markings in world meters: outer edges (±7.35m), double yellow center (±0.15m), dashed white dividers (±3.6m)
        const edge = Math.abs(Math.abs(m) - 7.35) < 0.095;
        const yel = Math.abs(Math.abs(m) - 0.15) < 0.075;
        const wht = Math.abs(Math.abs(m) - 3.60) < 0.075 && ph < 4.4;
        if ((edge || wht) && wear) {
          const wCol = 190 + gr * 24;
          cr = wCol; cg = wCol * 1.01; cb = wCol * 1.02;
          ro = 0.54;
          bp += 0.10;
        }
        if (yel && wear) {
          cr = 210; cg = 156; cb = 32;
          ro = 0.54;
          bp += 0.10;
        }
        // Flush reflective road cat-eye studs at center & edge margins
        if (ph < 0.18 && (Math.abs(m) < 0.08 || Math.abs(Math.abs(m) - 7.62) < 0.08)) {
          const isAmber = Math.abs(m) < 0.08;
          cr = 240; cg = isAmber ? 182 : 240; cb = isAmber ? 58 : 240;
          er = isAmber ? 185 : 155; eg = isAmber ? 105 : 26;  eb = isAmber ? 16 : 26;
          bp = 0.95;
          ro = 0.32;
        }

        const i = (y * w + x) * 4;
        DA[i] = cr; DA[i + 1] = cg; DA[i + 2] = cb; DA[i + 3] = 255;
        const rByte = Math.max(25, Math.min(245, (ro * 255) | 0));
        DR[i] = rByte; DR[i + 1] = rByte; DR[i + 2] = rByte; DR[i + 3] = 255;
        const bByte = Math.max(0, Math.min(255, (bp * 255) | 0));
        DB[i] = bByte; DB[i + 1] = bByte; DB[i + 2] = bByte; DB[i + 3] = 255;
        DE[i] = er; DE[i + 1] = eg; DE[i + 2] = eb; DE[i + 3] = 255;
      }
    }
    gA.putImageData(dA, 0, 0);
    gR.putImageData(dR, 0, 0);
    gB.putImageData(dB, 0, 0);
    gE.putImageData(dE, 0, 0);

    // Pre-baked seamless 256x256 multi-channel puddle noise (R: macro drainage pools, G: micro wet breakup)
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
        const pMacro = tileNoise(u, v, 4, 4, 7) * 0.62 + tileNoise(u + 0.17, v + 0.43, 9, 9, 8) * 0.38;
        const pMicro = tileNoise(u + 0.53, v + 0.29, 14, 14, 9) * 0.60 + tileNoise(u + 0.71, v + 0.83, 28, 28, 10) * 0.40;
        const pi = (y * 256 + x) * 4;
        pd[pi] = Math.max(0, Math.min(255, Math.round(pMacro * 255)));
        pd[pi + 1] = Math.max(0, Math.min(255, Math.round(pMicro * 255)));
        pd[pi + 2] = 128;
        pd[pi + 3] = 255;
      }
    }
    pCtx.putImageData(pImg, 0, 0);
    const puddleNoiseTex = new THREE.CanvasTexture(pCanvas);
    puddleNoiseTex.wrapS = THREE.RepeatWrapping;
    puddleNoiseTex.wrapT = THREE.RepeatWrapping;
    puddleNoiseTex.minFilter = THREE.LinearMipmapLinearFilter;
    puddleNoiseTex.magFilter = THREE.LinearFilter;
    puddleNoiseTex.anisotropy = maxGPUAniso;
    anisoTextures.push(puddleNoiseTex);

    const wrapTex = (canvas, rx, ry, isColor) => {
      const t = new THREE.CanvasTexture(canvas);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(rx, ry);
      t.anisotropy = maxGPUAniso;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.magFilter = THREE.LinearFilter;
      if (isColor) setTextureSRGB(t);
      return t;
    };

    // Road length = 432m with repeat.y = 18 -> 24.0m per tile exact!
    return {
      map: wrapTex(cA, 1, 18, true),
      roughnessMap: wrapTex(cR, 1, 18, false),
      bumpMap: wrapTex(cB, 1, 18, false),
      emissiveMap: wrapTex(cE, 1, 18, true),
      puddleTex: puddleNoiseTex
    };
  }

  function createPaverSidewalkTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#181d26';
    ctx.fillRect(0, 0, 256, 256);

    const cols = 4, rows = 8;
    const bw = 256 / cols, bh = 256 / rows;
    let s = 8191;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (bw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const px = col * bw + off + 2;
        const py = r * bh + 2;
        const v = 30 + Math.floor(rnd() * 14);
        const warm = rnd() > 0.65 ? 6 : 0;
        ctx.fillStyle = `rgb(${v + warm},${v + 2},${v + 7})`;
        ctx.fillRect(px, py, bw - 4, bh - 4);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 108); // 432m / 108 = 4.0m per tile exact!
    setTextureSRGB(t);
    t.anisotropy = maxGPUAniso;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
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

  let resolveAssetsLoaded = null;
  const assetsLoadedPromise = new Promise((resolve) => {
    resolveAssetsLoaded = resolve;
  });
  const assetLoadingManager = new THREE.LoadingManager(
    () => {
      emitLoadProgress(54, 'LOADING ASSETS...');
      if (resolveAssetsLoaded) resolveAssetsLoaded();
    },
    (url, itemsLoaded, itemsTotal) => {
      const frac = itemsTotal > 0 ? itemsLoaded / itemsTotal : 1;
      emitLoadProgress(8 + frac * 46, 'LOADING ASSETS...');
    },
    (url) => {
      console.warn('Asset load fallback triggered for:', url);
    }
  );
  const managedTexLoader = new THREE.TextureLoader(assetLoadingManager);

  const roadTextures = createHighwayRoadTextures();
  const paverFallbackTex = createPaverSidewalkTexture();
  let leftSidewalkTex = paverFallbackTex;
  let rightSidewalkTex = paverFallbackTex;
  const redGlowTex = createRadialGlowTexture('rgba(255, 85, 85, 1)', 'rgba(255, 20, 20, 0.36)');
  const whiteHeadlightGlowTex = createRadialGlowTexture('rgba(255, 255, 255, 1)', 'rgba(200, 230, 255, 0.42)');
  const amberGlowTex = createRadialGlowTexture('rgba(255, 210, 60, 1)', 'rgba(255, 140, 0, 0.48)');
  const redStreakTex = createReflectionStreakTexture('rgba(255, 35, 35, 0.48)', 'rgba(220, 20, 20, 0.10)');
  const whiteStreakTex = createReflectionStreakTexture('rgba(220, 236, 255, 0.54)', 'rgba(180, 215, 255, 0.12)');

  // =========================================================================
  // 5. NIGHT MOTORWAY: ROAD, PAVERS, GUARDRAILS, LAMPS, GANTRIES & BUILDINGS
  // =========================================================================
  const ROAD_LENGTH = 432;
  const ROAD_CENTER_Z = -194;
  // Subdivided along Z (64 segs) so the gentle climb curve ahead bends smoothly without any polygonal facets
  const roadGeo = new THREE.PlaneGeometry(ROAD_WIDTH, ROAD_LENGTH, 1, 64);
  const RoadMatCtor = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
  const roadMat = new RoadMatCtor({
    map: roadTextures.map,
    roughnessMap: roadTextures.roughnessMap,
    bumpMap: roadTextures.bumpMap,
    bumpScale: 0.024,
    roughness: 0.22,
    metalness: 0.10,
    emissiveMap: roadTextures.emissiveMap,
    emissive: 0xffffff,
    emissiveIntensity: 0.72,
    envMapIntensity: 0.30,
    ...(THREE.MeshPhysicalMaterial ? { clearcoat: 0.40, clearcoatRoughness: 0.22 } : {})
  });

  const roadShaderUniforms = {
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uPlayerX: { value: 1.8 },
    uBeamPower: { value: 1.0 },
    uBrakeGlow: { value: 0.18 },
    uWetness: { value: 1.0 },
    uDayMix: { value: 0.0 },
    uLampRoadScale: { value: 1.0 },
    uHeadRoadScale: { value: 1.0 },
    uSkySheenColor: { value: new THREE.Color(0.06, 0.11, 0.24) },
    uSunRoadColor: { value: new THREE.Color(0.32, 0.46, 0.72) },
    uPuddleTex: { value: roadTextures.puddleTex }
  };

  applyClimbCurve(roadMat, (shader) => {
    shader.uniforms.uTime = roadShaderUniforms.uTime;
    shader.uniforms.uScroll = roadShaderUniforms.uScroll;
    shader.uniforms.uPlayerX = roadShaderUniforms.uPlayerX;
    shader.uniforms.uBeamPower = roadShaderUniforms.uBeamPower;
    shader.uniforms.uBrakeGlow = roadShaderUniforms.uBrakeGlow;
    shader.uniforms.uWetness = roadShaderUniforms.uWetness;
    shader.uniforms.uDayMix = roadShaderUniforms.uDayMix;
    shader.uniforms.uLampRoadScale = roadShaderUniforms.uLampRoadScale;
    shader.uniforms.uHeadRoadScale = roadShaderUniforms.uHeadRoadScale;
    shader.uniforms.uSkySheenColor = roadShaderUniforms.uSkySheenColor;
    shader.uniforms.uSunRoadColor = roadShaderUniforms.uSunRoadColor;
    shader.uniforms.uPuddleTex = roadShaderUniforms.uPuddleTex;

    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWorldPos;`)
      .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>\nvWorldPos = bwpClimb.xyz;`);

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
        uniform float uDayMix;
        uniform float uLampRoadScale;
        uniform float uHeadRoadScale;
        uniform vec3 uSkySheenColor;
        uniform vec3 uSunRoadColor;
        uniform sampler2D uPuddleTex;
      `)
      .replace('#include <map_fragment>', `
        #include <map_fragment>
        float roadZ = vWorldPos.z - uScroll;
        vec2 uvMacro = vec2(vWorldPos.x * 0.044 + 0.13, roadZ * 0.011);
        vec2 uvMicro = vec2(vWorldPos.x * 0.078 + roadZ * 0.004 + 0.37, roadZ * 0.023 - vWorldPos.x * 0.014);
        float pMacro = texture2D(uPuddleTex, uvMacro).r;
        float pMicro = texture2D(uPuddleTex, uvMicro).g;
        float lt = max(0.0, -cos(vWorldPos.x * 3.49));
        float laneTrack = lt * lt * lt;
        float shoulderDrain = smoothstep(5.4, 7.9, abs(vWorldPos.x)) * 0.14;
        float wetNoise = pMacro * 0.66 + pMicro * 0.34 + laneTrack * 0.18 + shoulderDrain;
        float wetBoost = clamp(uWetness - 0.35, 0.0, 1.4);
        float wetMask = smoothstep(0.46 - wetBoost * 0.13, 0.72 - wetBoost * 0.08, wetNoise) * clamp(uWetness * 0.68, 0.34, 0.96);
        float puddleCore = smoothstep(0.56 - wetBoost * 0.12, 0.78 - wetBoost * 0.07, wetNoise) * clamp(uWetness * 0.72, 0.25, 1.0);
        float dayDry = smoothstep(0.65, 1.0, uDayMix);
        float activeWet = wetMask * mix(1.0, 0.16, uDayMix);
        float activePuddle = puddleCore * mix(1.0, 0.10, uDayMix);

        float dx = vWorldPos.x - uPlayerX;
        float carShadowX = dx * 0.88;
        float carShadowZ = vWorldPos.z * 0.44;
        float underCarAO = exp(-(carShadowX * carShadowX + carShadowZ * carShadowZ) * 1.45);
        diffuseColor.rgb *= mix(1.0, 1.56, uDayMix * 0.86);
        diffuseColor.rgb *= mix(1.0, 0.56, activeWet * 0.82) * (1.0 - mix(0.58, 0.72, uDayMix) * underCarAO);
      `)
      .replace('#include <roughnessmap_fragment>', `
        #include <roughnessmap_fragment>
        roughnessFactor = clamp(mix(roughnessFactor, mix(0.32, 0.14, activePuddle), activeWet), 0.14, 0.94);
      `)
      .replace('#include <normal_fragment_maps>', `
        #include <normal_fragment_maps>
        normal = normalize(mix(normal, geometryNormal, activePuddle * 0.85));
      `)
      .replace('#include <output_fragment>', `
        float distAhead = max(0.0, -vWorldPos.z);
        float beamActive = smoothstep(0.01, 0.15, uBeamPower) * uHeadRoadScale;
        float highMix = clamp(uBeamPower - 1.0, 0.0, 1.0);
        float beamMaxDist = mix(94.0, 168.0, highMix);

        float coneHalfW = 1.95 + distAhead * mix(0.22, 0.29, highMix);
        float inBeam = beamActive * smoothstep(coneHalfW + 1.5, coneHalfW - 0.5, abs(dx)) * smoothstep(beamMaxDist, 3.0, distAhead);
        float lp = (dx + 0.80) * 0.74;
        float rp = (dx - 0.80) * 0.74;
        float dualCore = beamActive * max(exp(-(lp * lp)), exp(-(rp * rp))) * smoothstep(mix(74.0, 132.0, highMix), 2.5, distAhead);

        // Warm sodium/LED pools & subtle wet puddle streaks synced to 30m lamp poles (scaled cleanly per time-of-day)
        float lampPhase = fract((roadZ - 10.0) / 30.0 + 0.5) - 0.5;
        float lpz = lampPhase * 4.4;
        float lmz = lampPhase * mix(5.5, 11.2, activePuddle);
        float ulx = (abs(vWorldPos.x) - 6.2) * 0.30;
        float lssx = (vWorldPos.x - uPlayerX * 0.38) * mix(0.48, 0.95, activePuddle);
        float lampPoolZ = exp(-(lpz * lpz));
        float lampMirrorZ = exp(-(lmz * lmz));
        float underLampX = exp(-(ulx * ulx));
        float roadLampGlow = lampPoolZ * (0.24 + 0.76 * underLampX) * smoothstep(250.0, 6.0, distAhead) * uLampRoadScale;
        float lampSpecularStreak = lampMirrorZ * exp(-(lssx * lssx)) * (0.28 + 0.72 * activeWet) * smoothstep(235.0, 8.0, distAhead) * uLampRoadScale;

        vec3 viewDirRoad = normalize(cameraPosition - vWorldPos);
        float f0Road = clamp(1.0 - max(0.0, viewDirRoad.y), 0.0, 1.0);
        float fresnelRoad = f0Road * f0Road * f0Road;
        float wetSkySheen = fresnelRoad * mix(0.10 + 0.20 * laneTrack, 0.56, activeWet) * smoothstep(280.0, 4.0, distAhead) * mix(1.0, 0.10, dayDry);
        float moonX = (vWorldPos.x + 2.4) * 0.38;
        float moonRibbon = exp(-(moonX * moonX)) * fresnelRoad * activePuddle * mix(0.22, 0.06, uDayMix) * (1.0 - dayDry) * smoothstep(260.0, 16.0, distAhead);

        float rearZ = max(0.0, vWorldPos.z + 2.35);
        float inRear = step(-2.35, vWorldPos.z) * smoothstep(7.5, 0.2, rearZ);
        float tlx = (dx + 0.86) * 1.55;
        float trx = (dx - 0.86) * 1.55;
        float tailRoadPool = inRear * (exp(-(tlx * tlx)) + exp(-(trx * trx))) * mix(0.06, 0.22, uBrakeGlow) * (0.85 + 0.45 * activeWet) * mix(1.0, 0.30, uDayMix);

        outgoingLight += vec3(0.88, 0.94, 1.0) * (inBeam * mix(0.036, 0.068, highMix) + dualCore * mix(0.072, 0.135, highMix));
        outgoingLight += vec3(1.0, 0.78, 0.50) * (roadLampGlow * 0.048 + lampSpecularStreak * (0.068 + 0.042 * max(0.0, uWetness - 0.8)));
        outgoingLight += uSkySheenColor * wetSkySheen * (0.055 + 0.032 * uWetness) + uSunRoadColor * moonRibbon;
        outgoingLight += vec3(0.95, 0.08, 0.07) * tailRoadPool;
        #include <output_fragment>
      `);
  });

  const roadMesh = new THREE.Mesh(roadGeo, roadMat);
  roadMesh.rotation.x = -Math.PI / 2;
  roadMesh.position.set(0, 0, ROAD_CENTER_Z);
  roadMesh.updateMatrix();
  roadMesh.matrixAutoUpdate = false;
  scene.add(roadMesh);

  // Wet Concrete Sidewalks + Yellow-Black Hazard Curbs + Dark Fog-Matched Terrain Skirt
  const leftPaverMat = applyClimbCurve(new THREE.MeshStandardMaterial({
    map: leftSidewalkTex,
    roughness: 0.35,
    metalness: 0.10,
    envMapIntensity: 0.72
  }));
  const rightPaverMat = applyClimbCurve(new THREE.MeshStandardMaterial({
    map: rightSidewalkTex,
    roughness: 0.35,
    metalness: 0.10,
    envMapIntensity: 0.72
  }));
  const paverGeo = new THREE.PlaneGeometry(5.6, ROAD_LENGTH, 1, 64);
  const leftPaver = new THREE.Mesh(paverGeo, leftPaverMat);
  leftPaver.rotation.x = -Math.PI / 2;
  leftPaver.position.set(-ROAD_WIDTH * 0.5 - 2.8, 0.025, ROAD_CENTER_Z);
  leftPaver.updateMatrix();
  leftPaver.matrixAutoUpdate = false;
  scene.add(leftPaver);

  const rightPaver = new THREE.Mesh(paverGeo, rightPaverMat);
  rightPaver.rotation.x = -Math.PI / 2;
  rightPaver.position.set(ROAD_WIDTH * 0.5 + 2.8, 0.025, ROAD_CENTER_Z);
  rightPaver.updateMatrix();
  rightPaver.matrixAutoUpdate = false;
  scene.add(rightPaver);

  managedTexLoader.load(
    './textures/sidewalk_concrete.jpg',
    (loadedTex) => {
      setTextureSRGB(loadedTex);
      loadedTex.wrapS = THREE.ClampToEdgeWrapping;
      loadedTex.wrapT = THREE.RepeatWrapping;
      loadedTex.repeat.set(1, ROAD_LENGTH / 6);
      loadedTex.offset.set(0, 0);
      loadedTex.anisotropy = qualityCfg ? qualityCfg.aniso : maxGPUAniso;
      loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
      loadedTex.magFilter = THREE.LinearFilter;
      loadedTex.needsUpdate = true;
      anisoTextures.push(loadedTex);
      leftSidewalkTex = loadedTex;

      // Mirror horizontal UVs on right-side sidewalk so yellow-black hazard curb always borders the asphalt
      const rightTex = loadedTex.clone();
      setTextureSRGB(rightTex);
      rightTex.wrapS = THREE.ClampToEdgeWrapping;
      rightTex.wrapT = THREE.RepeatWrapping;
      rightTex.repeat.set(-1, ROAD_LENGTH / 6);
      rightTex.offset.set(1, 0);
      rightTex.anisotropy = qualityCfg ? qualityCfg.aniso : maxGPUAniso;
      rightTex.minFilter = THREE.LinearMipmapLinearFilter;
      rightTex.magFilter = THREE.LinearFilter;
      rightTex.needsUpdate = true;
      anisoTextures.push(rightTex);
      rightSidewalkTex = rightTex;

      leftPaverMat.map = leftSidewalkTex;
      leftPaverMat.needsUpdate = true;
      rightPaverMat.map = rightSidewalkTex;
      rightPaverMat.needsUpdate = true;

      if (paverFallbackTex && typeof paverFallbackTex.dispose === 'function') {
        paverFallbackTex.dispose();
      }
    },
    undefined,
    (err) => {
      console.warn('Sidewalk concrete texture fallback active:', err);
    }
  );

  const outerTerrainMat = applyClimbCurve(new THREE.MeshStandardMaterial({
    color: 0x05080f,
    roughness: 0.96,
    metalness: 0.0,
    envMapIntensity: 0.10
  }));
  const outerTerrainSkirt = new THREE.Mesh(
    new THREE.PlaneGeometry(340, ROAD_LENGTH + 40, 1, 64),
    outerTerrainMat
  );
  outerTerrainSkirt.rotation.x = -Math.PI / 2;
  outerTerrainSkirt.position.set(0, -0.05, ROAD_CENTER_Z);
  outerTerrainSkirt.updateMatrix();
  outerTerrainSkirt.matrixAutoUpdate = false;
  scene.add(outerTerrainSkirt);

  const curbMat = applyClimbCurve(new THREE.MeshStandardMaterial({ color: 0x353c4a, roughness: 0.78, metalness: 0.10 }));

  // Brushed Galvanized W-Beam Guardrails (512x128 steel grain)
  const railGrainTex = (() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#586477';
    ctx.fillRect(0, 0, 512, 128);
    for (let y = 0; y < 128; y += 2) {
      const v = 76 + Math.floor(Math.random() * 28);
      ctx.fillStyle = `rgb(${v},${v + 8},${v + 18})`;
      ctx.fillRect(0, y, 512, 1);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(36, 1); // 432m / 36 = 12.0m per tile exact!
    setTextureSRGB(t);
    t.anisotropy = maxGPUAniso;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  })();

  const railMat = applyClimbCurve(new THREE.MeshStandardMaterial({
    color: 0x525e72,
    map: railGrainTex,
    roughness: 0.28,
    metalness: 0.84,
    envMapIntensity: 1.15
  }));
  const railShadowMat = applyClimbCurve(new THREE.MeshStandardMaterial({ color: 0x181e28, roughness: 0.70, metalness: 0.45 }));

  const railRibGeo = new THREE.BoxGeometry(0.09, 0.11, ROAD_LENGTH, 1, 1, 64);
  const railRecessGeo = new THREE.BoxGeometry(0.05, 0.08, ROAD_LENGTH, 1, 1, 64);
  [-1, 1].forEach((side) => {
    const rx = side * (ROAD_WIDTH * 0.5 + 0.42);
    const upperRib = new THREE.Mesh(railRibGeo, railMat);
    upperRib.position.set(rx, 0.68, ROAD_CENTER_Z);
    upperRib.updateMatrix();
    upperRib.matrixAutoUpdate = false;
    scene.add(upperRib);

    const midRecess = new THREE.Mesh(railRecessGeo, railShadowMat);
    midRecess.position.set(rx + side * 0.02, 0.59, ROAD_CENTER_Z);
    midRecess.updateMatrix();
    midRecess.matrixAutoUpdate = false;
    scene.add(midRecess);

    const lowerRib = new THREE.Mesh(railRibGeo, railMat);
    lowerRib.position.set(rx, 0.50, ROAD_CENTER_Z);
    lowerRib.updateMatrix();
    lowerRib.matrixAutoUpdate = false;
    scene.add(lowerRib);
  });

  // Instanced Highway Posts, Guardrail Reflectors & Cat's-Eyes
  const PROP_COUNT = 39;
  const PROP_SPACING = 11.0;
  const highwayProps = [];

  const postGeo = new THREE.BoxGeometry(0.11, 0.78, 0.14);
  const reflectorGeo = new THREE.BoxGeometry(0.05, 0.09, 0.15);
  const studGeo = new THREE.BoxGeometry(0.11, 0.024, 0.15);

  const lPostInst = new THREE.InstancedMesh(postGeo, railMat, PROP_COUNT);
  const rPostInst = new THREE.InstancedMesh(postGeo, railMat, PROP_COUNT);
  const instRefMat = applyClimbCurve(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.94 }));
  const lRefInst = new THREE.InstancedMesh(reflectorGeo, instRefMat, PROP_COUNT);
  const rRefInst = new THREE.InstancedMesh(reflectorGeo, instRefMat, PROP_COUNT);
  const centerStudInst = new THREE.InstancedMesh(studGeo, instRefMat, PROP_COUNT);
  const laneStudInst = new THREE.InstancedMesh(studGeo, instRefMat, PROP_COUNT * 2);

  [lPostInst, rPostInst, lRefInst, rRefInst, centerStudInst, laneStudInst].forEach((im) => {
    im.frustumCulled = false;
    scene.add(im);
  });

  const _propDummy = new THREE.Object3D();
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

  // Overhead Highway Streetlights (4 InstancedMeshes = 4 Draw Calls; ground pools rendered natively in road shader)
  const LAMP_COUNT = 14;
  const LAMP_SPACING = 30.0;
  const lampZ = [];
  for (let i = 0; i < LAMP_COUNT; i++) {
    lampZ.push(10 - i * LAMP_SPACING);
  }
  const poleGeo = new THREE.CylinderGeometry(0.075, 0.14, 8.4, 8);
  const armGeo = new THREE.BoxGeometry(3.0, 0.10, 0.12);
  const lampHeadGeo = new THREE.BoxGeometry(0.84, 0.11, 0.34);
  const lampHaloGeo = new THREE.PlaneGeometry(1.45, 1.45);

  const lampMat = applyClimbCurve(new THREE.MeshBasicMaterial({ color: 0xffdea6 }));
  const lampHaloTex = createRadialGlowTexture('rgba(255, 210, 140, 0.54)', 'rgba(255, 152, 62, 0.10)');
  const lampHaloMat = applyClimbCurve(new THREE.MeshBasicMaterial({
    map: lampHaloTex,
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  }));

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

    const poleX = ROAD_WIDTH * 0.5 + 1.95; // Mounted cleanly on paver footpath!
    _propDummy.position.set(-poleX, 4.2, lz);
    _propDummy.updateMatrix();
    lampPoleInst.setMatrixAt(lIdx, _propDummy.matrix);
    _propDummy.position.set(poleX, 4.2, lz);
    _propDummy.updateMatrix();
    lampPoleInst.setMatrixAt(rIdx, _propDummy.matrix);

    const armX = ROAD_WIDTH * 0.5 + 0.55;
    _propDummy.position.set(-armX, 8.26, lz);
    _propDummy.updateMatrix();
    lampArmInst.setMatrixAt(lIdx, _propDummy.matrix);
    _propDummy.position.set(armX, 8.26, lz);
    _propDummy.updateMatrix();
    lampArmInst.setMatrixAt(rIdx, _propDummy.matrix);

    const headX = ROAD_WIDTH * 0.5 - 0.72;
    _propDummy.position.set(-headX, 8.18, lz);
    _propDummy.updateMatrix();
    lampHeadInst.setMatrixAt(lIdx, _propDummy.matrix);
    _propDummy.position.set(headX, 8.18, lz);
    _propDummy.updateMatrix();
    lampHeadInst.setMatrixAt(rIdx, _propDummy.matrix);

    _propDummy.position.set(-headX, 8.00, lz);
    _propDummy.updateMatrix();
    lampHaloInst.setMatrixAt(lIdx, _propDummy.matrix);
    _propDummy.position.set(headX, 8.00, lz);
    _propDummy.updateMatrix();
    lampHaloInst.setMatrixAt(rIdx, _propDummy.matrix);
  }

  // Overhead Steel Highway Gantry Bridges + Directional Signboards (./textures/gantry_sign.png)
  function createHighwaySignFallbackTexture() {
    const c = document.createElement('canvas');
    c.width = 1496;
    c.height = 640;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 1496, 640);
    ctx.fillStyle = '#0b4f2f';
    ctx.fillRect(60, 120, 420, 400);
    ctx.fillStyle = '#0c3b6e';
    ctx.fillRect(538, 120, 420, 400);
    ctx.fillStyle = '#0b4f2f';
    ctx.fillRect(1016, 120, 420, 400);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 8;
    ctx.strokeRect(72, 132, 396, 376);
    ctx.strokeRect(550, 132, 396, 376);
    ctx.strokeRect(1028, 132, 396, 376);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 46px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('DOWNTOWN', 270, 280);
    ctx.fillText('AIRPORT HWY', 748, 280);
    ctx.fillText('EAST BLVD', 1226, 280);
    const t = new THREE.CanvasTexture(c);
    setTextureSRGB(t);
    t.anisotropy = maxGPUAniso;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  }

  let gantrySignTex = createHighwaySignFallbackTexture();
  const gantrySignGeo = new THREE.PlaneGeometry(17.8, 7.62);
  const gantrySignMats = [];
  const gantrySpecs = [{ z: -90 }, { z: -300 }];

  const gantryBridges = gantrySpecs.map((spec) => {
    const gg = new THREE.Group();
    [-1, 1].forEach((s) => {
      const footing = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.55, 0.76), curbMat);
      footing.position.set(s * (ROAD_WIDTH * 0.5 + 1.05), 0.27, 0);
      gg.add(footing);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 10.2, 8), railMat);
      col.position.set(s * (ROAD_WIDTH * 0.5 + 1.05), 5.1, 0);
      gg.add(col);
    });
    const upperBeam = new THREE.Mesh(new THREE.BoxGeometry(ROAD_WIDTH + 2.5, 0.28, 0.30), railMat);
    upperBeam.position.set(0, 9.15, -0.10);
    gg.add(upperBeam);
    const lowerBeam = new THREE.Mesh(new THREE.BoxGeometry(ROAD_WIDTH + 2.5, 0.22, 0.28), railMat);
    lowerBeam.position.set(0, 7.15, -0.10);
    gg.add(lowerBeam);

    const signMat = applyClimbCurve(new THREE.MeshStandardMaterial({
      map: gantrySignTex,
      transparent: true,
      alphaTest: 0.38,
      roughness: 0.44,
      metalness: 0.08,
      emissive: 0xffffff,
      emissiveMap: gantrySignTex,
      emissiveIntensity: 0.18,
      envMapIntensity: 0.78
    }));
    gantrySignMats.push(signMat);

    const signBoard = new THREE.Mesh(gantrySignGeo, signMat);
    signBoard.position.set(0, 8.15, 0.18);
    gg.add(signBoard);

    [-4.8, 0, 4.8].forEach((sx) => {
      const hood = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.06, 0.26), railShadowMat);
      hood.position.set(sx, 10.62, 0.32);
      gg.add(hood);
      const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.03, 0.08), lampMat);
      ledStrip.position.set(sx, 10.59, 0.38);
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

  managedTexLoader.load(
    './textures/gantry_sign.png',
    (loadedTex) => {
      const prevFallback = gantrySignTex;
      setTextureSRGB(loadedTex);
      loadedTex.anisotropy = qualityCfg ? qualityCfg.aniso : maxGPUAniso;
      loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
      loadedTex.magFilter = THREE.LinearFilter;
      loadedTex.needsUpdate = true;
      anisoTextures.push(loadedTex);
      gantrySignTex = loadedTex;
      gantrySignMats.forEach((mat) => {
        mat.map = loadedTex;
        mat.emissiveMap = loadedTex;
        mat.needsUpdate = true;
      });
      if (prevFallback && typeof prevFallback.dispose === 'function') {
        prevFallback.dispose();
      }
    },
    undefined,
    (err) => {
      console.warn('Gantry sign texture fallback active:', err);
    }
  );

  // Batched Photorealistic Night Skyscrapers (facade1/2/3 PBR textures, dark lobbies, columns, trims & stepped roofs)
  function mergeBoxSpecs(specs) {
    if (!specs || !specs.length) return null;
    const count = specs.length;
    const posArr = new Float32Array(count * 24 * 3);
    const normArr = new Float32Array(count * 24 * 3);
    const uvArr = new Float32Array(count * 24 * 2);
    const idxArr = new Uint32Array(count * 36);
    const baseBox = new THREE.BoxGeometry(1, 1, 1);
    const bPos = baseBox.attributes.position.array;
    const bNorm = baseBox.attributes.normal.array;
    const bUv = baseBox.attributes.uv.array;
    const bIdx = baseBox.index.array;

    for (let s = 0; s < count; s++) {
      const sp = specs[s];
      const vOff = s * 24;
      const iOff = s * 36;
      const uW = sp.uScaleX !== undefined ? sp.uScaleX : (sp.w / 18.0);
      const uD = sp.uScaleZ !== undefined ? sp.uScaleZ : (sp.d / 18.0);
      const vH = sp.vScaleY !== undefined ? sp.vScaleY : (sp.h / 12.0);
      const uOff = sp.uOffset || 0;
      const vOffUv = sp.vOffset || 0;

      for (let v = 0; v < 24; v++) {
        const vp = v * 3;
        const op = (vOff + v) * 3;
        posArr[op]     = bPos[vp] * sp.w + sp.x;
        posArr[op + 1] = bPos[vp + 1] * sp.h + sp.y;
        posArr[op + 2] = bPos[vp + 2] * sp.d + sp.z;
        normArr[op]     = bNorm[vp];
        normArr[op + 1] = bNorm[vp + 1];
        normArr[op + 2] = bNorm[vp + 2];

        const face = (v / 4) | 0; // 0:+X, 1:-X, 2:+Y, 3:-Y, 4:+Z, 5:-Z
        const uvBase = v * 2;
        const uvOut = (vOff + v) * 2;
        if (face === 0 || face === 1) {
          uvArr[uvOut] = bUv[uvBase] * uD + uOff;
          uvArr[uvOut + 1] = bUv[uvBase + 1] * vH + vOffUv;
        } else if (face === 4 || face === 5) {
          uvArr[uvOut] = bUv[uvBase] * uW + uOff;
          uvArr[uvOut + 1] = bUv[uvBase + 1] * vH + vOffUv;
        } else {
          // Dark unlit structural corner UV so roofs & bottoms never emit window glow
          uvArr[uvOut] = 0.015 + bUv[uvBase] * 0.02;
          uvArr[uvOut + 1] = 0.015 + bUv[uvBase + 1] * 0.02;
        }
      }
      for (let k = 0; k < 36; k++) {
        idxArr[iOff + k] = bIdx[k] + vOff;
      }
    }
    baseBox.dispose();
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
    geo.setIndex(new THREE.BufferAttribute(idxArr, 1));
    geo.computeBoundingSphere();
    return geo;
  }

  function createNightFacadeFallbackTexture(variant, seedInit) {
    const w = 512, h = 512;
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    const g = cv.getContext('2d');
    let s = seedInit;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

    g.fillStyle = variant === 1 ? '#12151a' : '#0d1016';
    g.fillRect(0, 0, w, h);

    const cols = variant === 1 ? 10 : 12;
    const rows = variant === 0 ? 8 : 9;
    const cw = w / cols;
    const ch = h / rows;

    for (let r = 0; r < rows; r++) {
      g.fillStyle = '#191d24';
      g.fillRect(0, r * ch, w, variant === 0 ? 12 : 7);
      for (let col = 0; col < cols; col++) {
        const px = col * cw + (variant === 1 ? 7 : 3);
        const py = r * ch + (variant === 0 ? 13 : 8);
        const ww = cw - (variant === 1 ? 14 : 6);
        const wh = ch - (variant === 0 ? 15 : 10);
        if (rnd() < (variant === 1 ? 0.14 : 0.22)) {
          const br = 0.65 + rnd() * 0.35;
          g.fillStyle = `rgb(${(238 * br) | 0}, ${(182 * br) | 0}, ${(108 * br) | 0})`;
          g.fillRect(px, py, ww, wh);
        } else {
          g.fillStyle = '#070b12';
          g.fillRect(px, py, ww, wh);
        }
      }
    }
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    setTextureSRGB(t);
    t.anisotropy = maxGPUAniso;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  }

  function createDarkLobbyTexture() {
    const w = 512, h = 128;
    const cDiff = document.createElement('canvas'); cDiff.width = w; cDiff.height = h;
    const cEmit = document.createElement('canvas'); cEmit.width = w; cEmit.height = h;
    const gd = cDiff.getContext('2d');
    const ge = cEmit.getContext('2d');
    gd.fillStyle = '#0d1016';
    gd.fillRect(0, 0, w, h);
    ge.fillStyle = '#000000';
    ge.fillRect(0, 0, w, h);

    for (let i = 0; i < 6; i++) {
      const bx = i * (w / 6) + 8;
      const bw = (w / 6) - 16;
      // Dark architectural glass bay with faint interior reception warmth (never bright neon boxes)
      const bayGrad = gd.createLinearGradient(0, 12, 0, h - 8);
      bayGrad.addColorStop(0.0, '#0a0f17');
      bayGrad.addColorStop(0.65, i % 3 === 1 ? '#261e14' : '#0f1622');
      bayGrad.addColorStop(1.0, '#080b10');
      gd.fillStyle = bayGrad;
      gd.fillRect(bx, 12, bw, h - 18);

      if (i % 2 === 0) {
        const emGrad = ge.createLinearGradient(0, 16, 0, h - 10);
        emGrad.addColorStop(0.0, '#120d07');
        emGrad.addColorStop(0.55, '#473018');
        emGrad.addColorStop(1.0, '#140e08');
        ge.fillStyle = emGrad;
        ge.fillRect(bx + 4, 18, bw - 8, h - 26);
      }
      // Slender dark metallic mullions
      gd.fillStyle = '#181e28';
      gd.fillRect(bx + bw * 0.5 - 2, 10, 4, h - 14);
    }

    const wrapLobby = (cv) => {
      const t = new THREE.CanvasTexture(cv);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      setTextureSRGB(t);
      t.anisotropy = maxGPUAniso;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.magFilter = THREE.LinearFilter;
      anisoTextures.push(t);
      return t;
    };
    return { map: wrapLobby(cDiff), emissiveMap: wrapLobby(cEmit) };
  }

  const bldgAtmosUniforms = {
    uBaseAoMin: { value: 0.38 },
    uEmitAoMin: { value: 0.52 }
  };

  function applyBuildingAtmosphereShader(mat) {
    return applyClimbCurve(mat, (shader) => {
      shader.uniforms.uBaseAoMin = bldgAtmosUniforms.uBaseAoMin;
      shader.uniforms.uEmitAoMin = bldgAtmosUniforms.uEmitAoMin;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying float vBldgH;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBldgH = position.y;');
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vBldgH;\nuniform float uBaseAoMin;\nuniform float uEmitAoMin;')
        .replace('#include <map_fragment>', `
          #include <map_fragment>
          float baseAO = mix(uBaseAoMin, 1.0, smoothstep(0.0, 5.8, vBldgH));
          diffuseColor.rgb *= baseAO;
        `)
        .replace('#include <emissivemap_fragment>', `
          #include <emissivemap_fragment>
          totalEmissiveRadiance *= mix(uEmitAoMin, 1.0, smoothstep(0.0, 4.4, vBldgH));
        `);
    }, 'bldg_atmos_v2');
  }

  function createDayFacadeFallbackTexture(variant) {
    const w = 512, h = 512;
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    const g = cv.getContext('2d');
    const bgCols = ['#5f7588', '#a8a6a1', '#5c6670'];
    g.fillStyle = bgCols[variant % 3];
    g.fillRect(0, 0, w, h);
    const cols = variant === 1 ? 6 : 8;
    const rows = 6;
    const cw = w / cols;
    const ch = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        g.fillStyle = variant === 2 ? '#a88c72' : (variant === 1 ? '#293038' : '#7192ae');
        g.fillRect(c * cw + (variant === 1 ? 9 : 4), r * ch + 6, cw - (variant === 1 ? 18 : 8), ch - 12);
      }
    }
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    setTextureSRGB(t);
    t.anisotropy = maxGPUAniso;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  }

  const facadeTexLoader = managedTexLoader;
  const NIGHT_FACADE_URLS = ['./textures/facade1.jpg', './textures/facade2.jpg', './textures/facade3.jpg'];
  const DAY_FACADE_URLS = ['./textures/day_facade1.jpg', './textures/day_facade2.jpg', './textures/day_facade3.jpg'];

  const nightFacadeTextures = NIGHT_FACADE_URLS.map((_, idx) => createNightFacadeFallbackTexture(idx, 107 + idx * 131));
  const dayFacadeTextures = DAY_FACADE_URLS.map((_, idx) => createDayFacadeFallbackTexture(idx));

  // Share exactly 3 reusable MeshStandardMaterial instances across all roadside skyscraper meshes
  const bldgFacadeMats = NIGHT_FACADE_URLS.map((url, idx) => {
    const fallbackTex = nightFacadeTextures[idx];
    const mat = applyBuildingAtmosphereShader(new THREE.MeshStandardMaterial({
      map: fallbackTex,
      emissiveMap: fallbackTex,
      emissive: new THREE.Color(0xffdfa8),
      emissiveIntensity: 0.65,
      roughness: 0.28,
      metalness: 0.45,
      envMapIntensity: 1.1
    }));

    facadeTexLoader.load(
      url,
      (loadedTex) => {
        setTextureSRGB(loadedTex);
        loadedTex.wrapS = THREE.RepeatWrapping;
        loadedTex.wrapT = THREE.RepeatWrapping;
        loadedTex.anisotropy = qualityCfg ? qualityCfg.aniso : maxGPUAniso;
        loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
        loadedTex.magFilter = THREE.LinearFilter;
        loadedTex.repeat.set(1, 1);
        loadedTex.needsUpdate = true;
        anisoTextures.push(loadedTex);
        nightFacadeTextures[idx] = loadedTex;
        if (state.atmosphere === 'night') {
          mat.map = loadedTex;
          mat.emissiveMap = loadedTex;
          mat.needsUpdate = true;
        }
        if (fallbackTex && typeof fallbackTex.dispose === 'function') {
          fallbackTex.dispose();
        }
      },
      undefined,
      (err) => {
        console.warn('Night facade texture fallback active for', url, err);
      }
    );

    const dayFallback = dayFacadeTextures[idx];
    facadeTexLoader.load(
      DAY_FACADE_URLS[idx],
      (loadedTex) => {
        setTextureSRGB(loadedTex);
        loadedTex.wrapS = THREE.RepeatWrapping;
        loadedTex.wrapT = THREE.RepeatWrapping;
        loadedTex.anisotropy = qualityCfg ? qualityCfg.aniso : maxGPUAniso;
        loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
        loadedTex.magFilter = THREE.LinearFilter;
        loadedTex.repeat.set(1, 1);
        loadedTex.needsUpdate = true;
        anisoTextures.push(loadedTex);
        dayFacadeTextures[idx] = loadedTex;
        if (state.atmosphere === 'day' || state.atmosphere === 'sunset') {
          mat.map = loadedTex;
          mat.emissiveMap = loadedTex;
          mat.needsUpdate = true;
        }
        if (dayFallback && typeof dayFallback.dispose === 'function') {
          dayFallback.dispose();
        }
      },
      undefined,
      (err) => {
        console.warn('Day facade texture fallback active for', DAY_FACADE_URLS[idx], err);
      }
    );

    return mat;
  });

  const lobbyPair = createDarkLobbyTexture();
  const bldgLobbyMat = applyBuildingAtmosphereShader(new THREE.MeshStandardMaterial({
    map: lobbyPair.map,
    emissiveMap: lobbyPair.emissiveMap,
    emissive: new THREE.Color(0xffdfa8),
    emissiveIntensity: 0.34,
    roughness: 0.26,
    metalness: 0.50,
    envMapIntensity: 0.95
  }));
  const bldgTrimMat = applyBuildingAtmosphereShader(new THREE.MeshStandardMaterial({
    color: 0x171c24,
    roughness: 0.80,
    metalness: 0.14,
    envMapIntensity: 0.45
  }));
  const bldgRoofMat = applyClimbCurve(new THREE.MeshStandardMaterial({
    color: 0x11151d,
    roughness: 0.86,
    metalness: 0.16,
    envMapIntensity: 0.42
  }));
  const bldgBeaconMat = applyClimbCurve(new THREE.MeshBasicMaterial({ color: 0xff2626 }));

  // Dark concrete lot curbs behind paver sidewalks grounding skyscrapers along both sides
  const lotCurbGeo = new THREE.BoxGeometry(0.45, 0.20, ROAD_LENGTH, 1, 1, 64);
  [-1, 1].forEach((side) => {
    const lotCurb = new THREE.Mesh(lotCurbGeo, bldgTrimMat);
    lotCurb.position.set(side * (ROAD_WIDTH * 0.5 + 5.92), 0.10, ROAD_CENTER_Z);
    lotCurb.updateMatrix();
    lotCurb.matrixAutoUpdate = false;
    scene.add(lotCurb);
  });

  const CHUNK_COUNT = 4;
  const CHUNK_SPAN = 105.0; // 4 * 105 = 420m seamless city motorway cycle
  const buildingChunks = [];
  let bSeed = 918273;
  const bRand = () => { bSeed = (bSeed * 1664525 + 1013904223) >>> 0; return bSeed / 4294967296; };

  for (let c = 0; c < CHUNK_COUNT; c++) {
    const cg = new THREE.Group();
    const facadeSpecs = [[], [], []];
    const lobbySpecs = [];
    const trimSpecs = [];
    const roofSpecs = [];
    const beaconSpecs = [];

    for (let side of [-1, 1]) {
      let curZ = 0;
      for (let b = 0; b < 5; b++) {
        const d = 14.0 + bRand() * 6.5;
        const alleyGap = 2.6 + bRand() * 4.2;
        const w = 12.0 + bRand() * 9.5;
        const h = 17.5 + bRand() * 34.0;
        const setback = ROAD_WIDTH * 0.5 + 6.4 + w * 0.5 + bRand() * 4.2;
        const x = side * setback;
        const zCenter = -curZ - d * 0.5;
        curZ += d + alleyGap;
        if (curZ > CHUNK_SPAN - 1.5) break;

        const styleIdx = Math.floor(bRand() * 3) % 3;
        const lobbyH = 3.8 + bRand() * 0.9;
        const towerBaseY = lobbyH + 0.36;
        const towerH = Math.max(8.0, h - towerBaseY);
        const uOff = Math.floor(bRand() * 8) * 0.125;
        const vOff = Math.floor(bRand() * 6) * 0.16;

        // 1. Dark stone/concrete base plinth + recessed architectural lobby + fascia band
        trimSpecs.push({ x, y: 0.22, z: zCenter, w: w + 0.50, h: 0.44, d: d + 0.50, uScaleX: 1, uScaleZ: 1, vScaleY: 1 });
        lobbySpecs.push({
          x,
          y: 0.44 + (lobbyH - 0.44) * 0.5,
          z: zCenter,
          w: w - 0.55,
          h: lobbyH - 0.44,
          d: d - 0.55,
          uScaleX: Math.max(1, Math.round(w / 7.5)),
          uScaleZ: Math.max(1, Math.round(d / 7.5)),
          vScaleY: 1
        });
        trimSpecs.push({ x, y: lobbyH + 0.18, z: zCenter, w: w + 0.36, h: 0.36, d: d + 0.36, uScaleX: 1, uScaleZ: 1, vScaleY: 1 });

        // Highway-facing structural lobby columns + corners
        const colH = lobbyH - 0.44;
        const colY = 0.44 + colH * 0.5;
        const roadFaceX = x - side * (w * 0.5 - 0.18);
        const bayCount = Math.max(2, Math.round(d / 4.6));
        for (let ci = 0; ci <= bayCount; ci++) {
          const cz = zCenter - d * 0.5 + 0.28 + (ci / bayCount) * (d - 0.56);
          trimSpecs.push({ x: roadFaceX, y: colY, z: cz, w: 0.54, h: colH, d: 0.54, uScaleX: 1, uScaleZ: 1, vScaleY: 1 });
        }
        [-1, 1].forEach((czSign) => {
          trimSpecs.push({
            x: x + side * (w * 0.5 - 0.18),
            y: colY,
            z: zCenter + czSign * (d * 0.5 - 0.28),
            w: 0.54,
            h: colH,
            d: 0.54,
            uScaleX: 1,
            uScaleZ: 1,
            vScaleY: 1
          });
        });

        // 2. Main Skyscraper Tower (automatic proportional UV repeat across 4 vertical side faces)
        facadeSpecs[styleIdx].push({
          x,
          y: towerBaseY + towerH * 0.5,
          z: zCenter,
          w,
          h: towerH,
          d,
          uScaleX: Math.max(1, Math.round(w / 12)),
          uScaleZ: Math.max(1, Math.round(d / 12)),
          vScaleY: Math.max(1, Math.round(towerH / 16)),
          uOffset: uOff,
          vOffset: vOff
        });

        // Rooftop parapet trim around main roof
        trimSpecs.push({ x, y: h + 0.24, z: zCenter, w: w + 0.34, h: 0.48, d: d + 0.34, uScaleX: 1, uScaleZ: 1, vScaleY: 1 });

        let topCrownY = h + 0.48;
        // Stepped upper architectural setback on taller towers for authentic skyline variety
        if (h > 29.0 && bRand() > 0.38) {
          const stepH = 7.5 + bRand() * 11.5;
          const stepW = w * (0.68 + bRand() * 0.12);
          const stepD = d * (0.68 + bRand() * 0.12);
          facadeSpecs[styleIdx].push({
            x: x + side * (w - stepW) * 0.16,
            y: topCrownY + stepH * 0.5,
            z: zCenter,
            w: stepW,
            h: stepH,
            d: stepD,
            uScaleX: Math.max(1, Math.round(stepW / 12)),
            uScaleZ: Math.max(1, Math.round(stepD / 12)),
            vScaleY: Math.max(1, Math.round(stepH / 16)),
            uOffset: (uOff + 0.25) % 1.0,
            vOffset: vOff
          });
          trimSpecs.push({
            x: x + side * (w - stepW) * 0.16,
            y: topCrownY + stepH + 0.22,
            z: zCenter,
            w: stepW + 0.28,
            h: 0.44,
            d: stepD + 0.28,
            uScaleX: 1,
            uScaleZ: 1,
            vScaleY: 1
          });
          topCrownY += stepH + 0.44;

          // Mechanical penthouse & HVAC units on upper setback
          roofSpecs.push({
            x: x + side * (w - stepW) * 0.16,
            y: topCrownY + 1.05,
            z: zCenter - stepD * 0.10,
            w: stepW * 0.44,
            h: 2.1,
            d: stepD * 0.42
          });
          roofSpecs.push({
            x: x + side * (w - stepW) * 0.16 + 1.4,
            y: topCrownY + 0.55,
            z: zCenter + stepD * 0.22,
            w: 2.0,
            h: 1.1,
            d: 1.8
          });
        } else {
          // Rooftop mechanical penthouse & dual AC chillers
          roofSpecs.push({
            x,
            y: topCrownY + 0.95,
            z: zCenter - d * 0.12,
            w: Math.min(4.8, w * 0.36),
            h: 1.9,
            d: Math.min(4.8, d * 0.36)
          });
          roofSpecs.push({
            x: x - side * (w * 0.18),
            y: topCrownY + 0.55,
            z: zCenter + d * 0.20,
            w: 2.2,
            h: 1.1,
            d: 2.0
          });
        }

        // Subtle red aviation beacons on tall skyscrapers
        if (topCrownY > 33.0) {
          beaconSpecs.push({ x: x - side * (w * 0.34), y: topCrownY + 0.45, z: zCenter, w: 0.34, h: 0.34, d: 0.34 });
        }
      }
    }

    const addPart = (specs, mat) => {
      const geo = mergeBoxSpecs(specs);
      if (!geo) return;
      const m = new THREE.Mesh(geo, mat);
      m.updateMatrix();
      m.matrixAutoUpdate = false;
      cg.add(m);
    };
    addPart(facadeSpecs[0], bldgFacadeMats[0]);
    addPart(facadeSpecs[1], bldgFacadeMats[1]);
    addPart(facadeSpecs[2], bldgFacadeMats[2]);
    addPart(lobbySpecs, bldgLobbyMat);
    addPart(trimSpecs, bldgTrimMat);
    addPart(roofSpecs, bldgRoofMat);
    addPart(beaconSpecs, bldgBeaconMat);

    cg.position.set(0, 0, 12 - c * CHUNK_SPAN);
    scene.add(cg);
    buildingChunks.push(cg);
  }

  // Dynamic Tone-Mapped Sky Dome + Distant City Skyline Ring + Sun/Moon/Starfield (Night / Day / Sunset)
  const skyUniforms = {
    uZenith: { value: new THREE.Color(0.004, 0.008, 0.022) },
    uHorizon: { value: new THREE.Color(0.024, 0.036, 0.064) },
    uCityGlow: { value: new THREE.Color(0.038, 0.028, 0.022) },
    uBelow: { value: new THREE.Color(0.012, 0.018, 0.032) },
    uSunDir: { value: new THREE.Vector3(-0.32, 0.16, -0.93).normalize() },
    uSunColor: { value: new THREE.Color(1.0, 0.62, 0.32) },
    uSunIntensity: { value: 0.0 }
  };
  let skyTowerMat = null;
  let skyWinMat = null;
  let moonDisc = null;
  let moonHalo = null;
  let stars = null;
  let atmosphereHeadScale = 1.0;
  let trafficGlowScale = 1.0;

  (function buildMidnightSkyDome() {
    const skyColorSpaceInclude = THREE.ShaderChunk.colorspace_fragment
      ? '#include <colorspace_fragment>'
      : '#include <encodings_fragment>';

    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(420, 24, 14),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        fog: false,
        depthWrite: false,
        uniforms: skyUniforms,
        vertexShader: `
          varying vec3 vSkyDir;
          void main() {
            vSkyDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vSkyDir;
          uniform vec3 uZenith;
          uniform vec3 uHorizon;
          uniform vec3 uCityGlow;
          uniform vec3 uBelow;
          uniform vec3 uSunDir;
          uniform vec3 uSunColor;
          uniform float uSunIntensity;
          void main() {
            vec3 dir = normalize(vSkyDir);
            float h = clamp(dir.y, 0.0, 1.0);
            float below = clamp(-dir.y * 4.0, 0.0, 1.0);
            vec3 col = mix(uHorizon, uZenith, pow(h, 0.52)) + uCityGlow * exp(-h * 11.0);
            float sunCos = max(dot(dir, normalize(uSunDir)), 0.0);
            float sunCorona = pow(sunCos, 10.0) * 0.42 + pow(sunCos, 48.0) * 0.55;
            float sunDisc = smoothstep(0.9990, 0.9996, sunCos) * 2.2;
            col += uSunColor * (sunCorona + sunDisc) * uSunIntensity;
            col = mix(col, uBelow, below);
            gl_FragColor = vec4(col, 1.0);
            #include <tonemapping_fragment>
            ${skyColorSpaceInclude}
          }
        `
      })
    );
    skyDome.updateMatrix();
    skyDome.matrixAutoUpdate = false;
    scene.add(skyDome);

    // Distant Horizon City Skyline Silhouettes + Lit Window Specks (2 draw calls total, aligned with distant crest)
    const skyClimbY = getClimbY(-340);
    const skyTowers = [];
    const skyWinPos = [];
    const skyWinCol = [];
    for (let i = 0; i < 42; i++) {
      const tx = -210 + i * 10.2 + (Math.sin(i * 4.7) * 2.5);
      if (Math.abs(tx) < 11.5) continue;
      const th = 14 + Math.abs(Math.sin(i * 2.31)) * 34;
      const tw = 6.5 + Math.abs(Math.cos(i * 1.93)) * 6.5;
      const tz = -332 - (i % 4) * 9;
      skyTowers.push({ x: tx, y: skyClimbY + th * 0.5 - 3.5, z: tz, w: tw, h: th, d: 8, uScaleX: 1, uScaleZ: 1, vScaleY: 1 });
      const winCount = 5 + (i % 5);
      for (let wIdx = 0; wIdx < winCount; wIdx++) {
        skyWinPos.push(tx + (Math.sin(wIdx * 3.1 + i) * 0.35) * tw, skyClimbY + 2 + ((wIdx + 1) / (winCount + 1)) * (th - 6), tz + 4.3);
        const warm = (i + wIdx) % 3 !== 0;
        skyWinCol.push(warm ? 1.0 : 0.72, warm ? 0.74 : 0.86, warm ? 0.38 : 1.0);
      }
    }
    const skyTowerGeo = mergeBoxSpecs(skyTowers);
    if (skyTowerGeo) {
      skyTowerMat = new THREE.MeshBasicMaterial({ color: 0x090e1a, fog: false });
      const skyTowerMesh = new THREE.Mesh(skyTowerGeo, skyTowerMat);
      skyTowerMesh.updateMatrix();
      skyTowerMesh.matrixAutoUpdate = false;
      scene.add(skyTowerMesh);
    }
    if (skyWinPos.length > 0) {
      const swGeo = new THREE.BufferGeometry();
      swGeo.setAttribute('position', new THREE.Float32BufferAttribute(skyWinPos, 3));
      swGeo.setAttribute('color', new THREE.Float32BufferAttribute(skyWinCol, 3));
      skyWinMat = new THREE.PointsMaterial({
        map: whiteHeadlightGlowTex,
        vertexColors: true,
        size: 3.1,
        sizeAttenuation: false,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        fog: false,
        depthWrite: false
      });
      const swPoints = new THREE.Points(swGeo, skyWinMat);
      swPoints.updateMatrix();
      swPoints.matrixAutoUpdate = false;
      scene.add(swPoints);
    }

    // Photorealistic Lunar Moon Disc + Atmospheric Corona
    const moonTex = (() => {
      const mc = document.createElement('canvas');
      mc.width = 256;
      mc.height = 256;
      const mg = mc.getContext('2d');
      mg.clearRect(0, 0, 256, 256);
      mg.save();
      mg.beginPath();
      mg.arc(128, 128, 120, 0, Math.PI * 2);
      mg.clip();
      const baseG = mg.createRadialGradient(112, 108, 14, 128, 128, 122);
      baseG.addColorStop(0.0, '#f8fbff');
      baseG.addColorStop(0.62, '#dbe6f7');
      baseG.addColorStop(0.92, '#a8b8d0');
      baseG.addColorStop(1.0, '#72839e');
      mg.fillStyle = baseG;
      mg.fillRect(0, 0, 256, 256);
      const maria = [
        [92, 92, 34, 24, 0.22], [148, 86, 26, 22, 0.18], [134, 138, 42, 28, 0.20],
        [82, 146, 24, 18, 0.16], [166, 126, 22, 26, 0.17], [116, 68, 22, 16, 0.14]
      ];
      maria.forEach(([cx, cy, rx, ry, a]) => {
        const g = mg.createRadialGradient(cx, cy, 4, cx, cy, Math.max(rx, ry));
        g.addColorStop(0, `rgba(92,108,134,${a})`);
        g.addColorStop(1, 'rgba(92,108,134,0)');
        mg.fillStyle = g;
        mg.beginPath();
        mg.ellipse(cx, cy, rx, ry, 0.4, 0, Math.PI * 2);
        mg.fill();
      });
      mg.restore();
      const t = new THREE.CanvasTexture(mc);
      setTextureSRGB(t);
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.magFilter = THREE.LinearFilter;
      return t;
    })();
    moonDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(13.2, 13.2),
      new THREE.MeshBasicMaterial({ map: moonTex, transparent: true, fog: false, depthWrite: false })
    );
    moonDisc.position.set(-48, 76, -310);
    moonDisc.lookAt(0, 2, 0);
    moonDisc.updateMatrix();
    moonDisc.matrixAutoUpdate = false;
    scene.add(moonDisc);

    moonHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: whiteHeadlightGlowTex, color: 0x86b3ee, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, fog: false, depthWrite: false })
    );
    moonHalo.position.set(-48, 76, -312);
    moonHalo.scale.set(30, 30, 1);
    moonHalo.updateMatrix();
    moonHalo.matrixAutoUpdate = false;
    scene.add(moonHalo);

    // Crisp Midnight Starfield (1 static Points draw call)
    const STAR_COUNT = 165;
    const starPos = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(0.18 + Math.random() * 0.78);
      const r = 382;
      starPos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ map: whiteHeadlightGlowTex, color: 0xcbdcf5, size: 1.8, sizeAttenuation: false, transparent: true, opacity: 0.44, blending: THREE.AdditiveBlending, fog: false, depthWrite: false })
    );
    stars.updateMatrix();
    stars.matrixAutoUpdate = false;
    scene.add(stars);
  })();

  function applyRoadPbrForAtmosphere() {
    const mode = state.atmosphere;
    const rl = state.custom ? state.custom.rainLevel : 0;
    if (mode === 'day') {
      roadMat.roughness = rl === 2 ? 0.56 : 0.65;
      roadMat.metalness = 0.05;
      if ('clearcoat' in roadMat) {
        roadMat.clearcoat = 0.06;
        roadMat.clearcoatRoughness = 0.34;
      }
      roadMat.envMapIntensity = 0.22;
    } else if (mode === 'sunset') {
      roadMat.roughness = rl === 2 ? 0.40 : 0.48;
      roadMat.metalness = 0.08;
      if ('clearcoat' in roadMat) {
        roadMat.clearcoat = 0.14;
        roadMat.clearcoatRoughness = 0.26;
      }
      roadMat.envMapIntensity = 0.28;
    } else {
      roadMat.roughness = rl === 2 ? 0.18 : (rl === 1 ? 0.20 : 0.22);
      roadMat.metalness = 0.10;
      if ('clearcoat' in roadMat) {
        roadMat.clearcoat = 0.40;
        roadMat.clearcoatRoughness = 0.18;
      }
      roadMat.envMapIntensity = 0.30;
    }
    roadMat.needsUpdate = true;
  }

  function applyAtmosphere(mode) {
    const valid = (mode === 'day' || mode === 'sunset' || mode === 'night') ? mode : 'night';
    state.atmosphere = valid;
    const envTex = getOrBuildEnvTexture(valid);
    if (envTex) scene.environment = envTex;

    if (valid === 'day') {
      const fogColor = 0xb8cde0;
      scene.background.setHex(fogColor);
      scene.fog.color.setHex(fogColor);
      scene.fog.density = 0.0038;
      renderer.toneMappingExposure = 0.98;

      skyUniforms.uZenith.value.setHex(0x3b7dd8);
      skyUniforms.uHorizon.value.setHex(0xb8cde0);
      skyUniforms.uCityGlow.value.setRGB(0.14, 0.18, 0.22);
      skyUniforms.uBelow.value.setHex(0x7c93aa);
      skyUniforms.uSunDir.value.set(0.45, 0.78, -0.58).normalize();
      skyUniforms.uSunColor.value.setHex(0xfff5e6);
      skyUniforms.uSunIntensity.value = 0.55;

      cabinAmbient.color.setHex(0xdbeafe);
      cabinAmbient.intensity = 0.48;
      nightSkyHemi.color.setHex(0xdbeeff);
      nightSkyHemi.groundColor.setHex(0x454a52);
      nightSkyHemi.intensity = 0.95;
      moonKeyLight.color.setHex(0xfff5e6);
      moonKeyLight.intensity = 1.35;
      moonKeyLight.position.set(45, 85, -60);
      rearRimLight.color.setHex(0xcbe2ff);
      rearRimLight.intensity = 0.38;

      bldgAtmosUniforms.uBaseAoMin.value = 0.78;
      bldgAtmosUniforms.uEmitAoMin.value = 0.82;
      bldgFacadeMats.forEach((mat, idx) => {
        const tex = dayFacadeTextures[idx];
        if (mat.map !== tex) {
          mat.map = tex;
          mat.emissiveMap = tex;
          mat.needsUpdate = true;
        }
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
        mat.roughness = 0.35;
        mat.metalness = 0.25;
        mat.envMapIntensity = 0.95;
      });
      bldgLobbyMat.emissiveIntensity = 0.0;
      bldgTrimMat.color.setHex(0x4b5563);
      bldgRoofMat.color.setHex(0x28303d);
      bldgBeaconMat.color.setHex(0x991b1b);
      outerTerrainMat.color.setHex(0x445364);
      curbMat.color.setHex(0x6e7b8e);
      leftPaverMat.color.setHex(0xeef2f6);
      rightPaverMat.color.setHex(0xeef2f6);

      lampHaloInst.visible = false;
      lampMat.color.setHex(0x28303b);
      gantrySignMats.forEach((m) => { m.emissiveIntensity = 0.0; });

      roadShaderUniforms.uDayMix.value = 1.0;
      roadShaderUniforms.uLampRoadScale.value = 0.0;
      roadShaderUniforms.uHeadRoadScale.value = 0.0;
      roadShaderUniforms.uSkySheenColor.value.setRGB(0.28, 0.42, 0.58);
      roadShaderUniforms.uSunRoadColor.value.setRGB(0.0, 0.0, 0.0);
      roadMat.emissiveIntensity = 0.14;
      applyRoadPbrForAtmosphere();

      if (moonDisc) moonDisc.visible = false;
      if (moonHalo) moonHalo.visible = false;
      if (stars) stars.visible = false;
      if (skyTowerMat) skyTowerMat.color.setHex(0x6d8aa8);
      if (skyWinMat) skyWinMat.opacity = 0.0;

      atmosphereHeadScale = 0.0;
      trafficGlowScale = 0.22;
    } else if (valid === 'sunset') {
      const fogColor = 0xd97b54;
      scene.background.setHex(fogColor);
      scene.fog.color.setHex(fogColor);
      scene.fog.density = 0.0052;
      renderer.toneMappingExposure = 0.95;

      skyUniforms.uZenith.value.setRGB(0.14, 0.13, 0.30);
      skyUniforms.uHorizon.value.setHex(0xd97b54);
      skyUniforms.uCityGlow.value.setRGB(0.30, 0.14, 0.08);
      skyUniforms.uBelow.value.setRGB(0.26, 0.14, 0.15);
      skyUniforms.uSunDir.value.set(0.45, 0.34, -0.82).normalize();
      skyUniforms.uSunColor.value.setHex(0xff8c42);
      skyUniforms.uSunIntensity.value = 1.05;

      cabinAmbient.color.setHex(0x3b2a3a);
      cabinAmbient.intensity = 0.46;
      nightSkyHemi.color.setHex(0xff9e6d);
      nightSkyHemi.groundColor.setHex(0x2c2238);
      nightSkyHemi.intensity = 0.80;
      moonKeyLight.color.setHex(0xff8c42);
      moonKeyLight.intensity = 1.25;
      moonKeyLight.position.set(45, 42, -60);
      rearRimLight.color.setHex(0x8b6bb1);
      rearRimLight.intensity = 0.40;

      bldgAtmosUniforms.uBaseAoMin.value = 0.64;
      bldgAtmosUniforms.uEmitAoMin.value = 0.72;
      bldgFacadeMats.forEach((mat, idx) => {
        const tex = dayFacadeTextures[idx];
        if (mat.map !== tex) {
          mat.map = tex;
          mat.emissiveMap = tex;
          mat.needsUpdate = true;
        }
        mat.emissive.setHex(0xffb478);
        mat.emissiveIntensity = 0.15;
        mat.roughness = 0.35;
        mat.metalness = 0.25;
        mat.envMapIntensity = 0.95;
      });
      bldgLobbyMat.emissiveIntensity = 0.18;
      bldgTrimMat.color.setHex(0x332b34);
      bldgRoofMat.color.setHex(0x1f1922);
      bldgBeaconMat.color.setHex(0xff2e2e);
      outerTerrainMat.color.setHex(0x2d232b);
      curbMat.color.setHex(0x524854);
      leftPaverMat.color.setHex(0xecd4cb);
      rightPaverMat.color.setHex(0xecd4cb);

      lampHaloInst.visible = true;
      lampHaloMat.opacity = 0.12;
      lampMat.color.setHex(0xffc98a);
      gantrySignMats.forEach((m) => { m.emissiveIntensity = 0.10; });

      roadShaderUniforms.uDayMix.value = 0.58;
      roadShaderUniforms.uLampRoadScale.value = 0.30;
      roadShaderUniforms.uHeadRoadScale.value = 0.38;
      roadShaderUniforms.uSkySheenColor.value.setRGB(0.64, 0.36, 0.20);
      roadShaderUniforms.uSunRoadColor.value.setRGB(0.55, 0.30, 0.12);
      roadMat.emissiveIntensity = 0.42;
      applyRoadPbrForAtmosphere();

      if (moonDisc) moonDisc.visible = false;
      if (moonHalo) moonHalo.visible = false;
      if (stars) {
        stars.visible = true;
        stars.material.opacity = 0.12;
      }
      if (skyTowerMat) skyTowerMat.color.setHex(0x3f2733);
      if (skyWinMat) skyWinMat.opacity = 0.16;

      atmosphereHeadScale = 0.45;
      trafficGlowScale = 0.62;
    } else {
      scene.background.setHex(SKY_HORIZON_HEX);
      scene.fog.color.setHex(SKY_HORIZON_HEX);
      scene.fog.density = 0.0082;
      renderer.toneMappingExposure = 1.15;

      skyUniforms.uZenith.value.setRGB(0.004, 0.008, 0.022);
      skyUniforms.uHorizon.value.setRGB(0.024, 0.036, 0.064);
      skyUniforms.uCityGlow.value.setRGB(0.038, 0.028, 0.022);
      skyUniforms.uBelow.value.setRGB(0.012, 0.018, 0.032);
      skyUniforms.uSunIntensity.value = 0.0;

      cabinAmbient.color.setHex(0x18253d);
      cabinAmbient.intensity = 0.25;
      nightSkyHemi.color.setHex(0x4f76ba);
      nightSkyHemi.groundColor.setHex(0x05080f);
      nightSkyHemi.intensity = 0.36;
      moonKeyLight.color.setHex(0xb6d0f5);
      moonKeyLight.intensity = 0.62;
      moonKeyLight.position.set(45, 85, -60);
      rearRimLight.color.setHex(0x88aae0);
      rearRimLight.intensity = 0.32;

      bldgAtmosUniforms.uBaseAoMin.value = 0.38;
      bldgAtmosUniforms.uEmitAoMin.value = 0.52;
      bldgFacadeMats.forEach((mat, idx) => {
        const tex = nightFacadeTextures[idx];
        if (mat.map !== tex) {
          mat.map = tex;
          mat.emissiveMap = tex;
          mat.needsUpdate = true;
        }
        mat.emissive.setHex(0xffdfa8);
        mat.emissiveIntensity = 0.65;
        mat.roughness = 0.28;
        mat.metalness = 0.45;
        mat.envMapIntensity = 1.1;
      });
      bldgLobbyMat.emissiveIntensity = 0.34;
      bldgTrimMat.color.setHex(0x171c24);
      bldgRoofMat.color.setHex(0x11151d);
      bldgBeaconMat.color.setHex(0xff2626);
      outerTerrainMat.color.setHex(0x05080f);
      curbMat.color.setHex(0x353c4a);
      leftPaverMat.color.setHex(0xb8c2d0);
      rightPaverMat.color.setHex(0xb8c2d0);

      lampHaloInst.visible = true;
      lampHaloMat.opacity = 0.22;
      lampMat.color.setHex(0xffdea6);
      gantrySignMats.forEach((m) => { m.emissiveIntensity = 0.18; });

      roadShaderUniforms.uDayMix.value = 0.0;
      roadShaderUniforms.uLampRoadScale.value = 1.0;
      roadShaderUniforms.uHeadRoadScale.value = 1.0;
      roadShaderUniforms.uSkySheenColor.value.setRGB(0.06, 0.11, 0.24);
      roadShaderUniforms.uSunRoadColor.value.setRGB(0.32, 0.46, 0.72);
      roadMat.emissiveIntensity = 0.72;
      applyRoadPbrForAtmosphere();

      if (moonDisc) moonDisc.visible = true;
      if (moonHalo) moonHalo.visible = true;
      if (stars) {
        stars.visible = true;
        stars.material.opacity = 0.44;
      }
      if (skyTowerMat) skyTowerMat.color.setHex(0x090e1a);
      if (skyWinMat) skyWinMat.opacity = 0.42;

      atmosphereHeadScale = 1.0;
      trafficGlowScale = 1.0;
    }

    notifyEvent('atmosphere', valid);
  }

  // =========================================================================
  // 6. PLAYER HEADLIGHTS (Single GPU SpotLight decay=2 + Shader Dual LED Beams!)
  // =========================================================================
  const headlightBeamSpot = new THREE.SpotLight(0xeef6ff, 4.2, 145, Math.PI * 0.24, 0.58, 2);
  headlightBeamSpot.position.set(0, 0.92, -2.75);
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
    vGrad.addColorStop(0.0, 'rgba(215, 236, 255, 0.24)');
    vGrad.addColorStop(0.35, 'rgba(195, 224, 255, 0.09)');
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
    opacity: 0.028,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const leftBeamCone = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 21), beamConeMat);
  leftBeamCone.rotation.x = -Math.PI / 2 + 0.03;
  leftBeamCone.position.set(-0.82, 0.28, -13.6);
  scene.add(leftBeamCone);

  const rightBeamCone = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 21), beamConeMat);
  rightBeamCone.rotation.x = -Math.PI / 2 + 0.03;
  rightBeamCone.position.set(0.82, 0.28, -13.6);
  scene.add(rightBeamCone);

  // =========================================================================
  // 7. WINDSHIELD WIPERS (ZERO POINT-LIGHT SHADER STALL IN COCKPIT VIEW)
  // =========================================================================
  const wiperGroup = new THREE.Group();
  wiperGroup.visible = false;

  const wiperMat = new THREE.MeshStandardMaterial({
    color: 0x090c12,
    roughness: 0.35,
    metalness: 0.8
  });

  function createWiperBlade(pivotX) {
    const pivot = new THREE.Group();
    pivot.position.set(pivotX, 1.46, -1.30);
    pivot.rotation.x = 1.18;
    pivot.rotation.z = -1.52;

    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.50, 0.013), wiperMat);
    arm.position.set(0, 0.25, 0);
    pivot.add(arm);

    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.013, 0.46, 0.018), wiperMat);
    blade.position.set(0.011, 0.28, -0.005);
    pivot.add(blade);

    wiperGroup.add(pivot);
    return pivot;
  }

  const leftWiper = createWiperBlade(-0.68);
  const rightWiper = createWiperBlade(-0.04);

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
    // 1. High-res Forged Alloy rim + tire sidewall face texture (512x512)
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.scale(2, 2);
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

    // Cross-drilled ventilated steel brake disc ring
    const discGrad = ctx.createRadialGradient(128, 128, 32, 128, 128, 76);
    discGrad.addColorStop(0.0, '#2c333f');
    discGrad.addColorStop(0.55, '#718096');
    discGrad.addColorStop(0.85, '#cbd5e1');
    discGrad.addColorStop(1.0, '#334155');
    ctx.fillStyle = discGrad;
    ctx.beginPath();
    ctx.arc(128, 128, 76, 0, Math.PI * 2);
    ctx.fill();

    // Rim outer machined barrel lip
    ctx.strokeStyle = '#e2e8f0';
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
        sg.addColorStop(0.5, '#f1f5f9');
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
    setTextureSRGB(faceTex);

    // 2. High-res Tire tread texture (128x256)
    const tc = document.createElement('canvas');
    tc.width = 128;
    tc.height = 256;
    const tg = tc.getContext('2d');
    tg.scale(2, 2);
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
    setTextureSRGB(treadTex);

    return { faceTex, treadTex };
  }

  function createGrilleTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.scale(2, 2);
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
    setTextureSRGB(tex);
    return tex;
  }

  function createHeadlightClusterTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.scale(2, 2);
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
    setTextureSRGB(tex);
    return tex;
  }

  function createTaillightClusterTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.scale(2, 2);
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
    setTextureSRGB(tex);
    return tex;
  }

  function createLicensePlateTexture(text) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 96;
    const ctx = c.getContext('2d');
    ctx.scale(2, 2);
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
    setTextureSRGB(tex);
    return tex;
  }

  const contactShadowTex = createContactShadowTexture();
  const contactShadowMat = new THREE.MeshBasicMaterial({
    map: contactShadowTex,
    transparent: true,
    opacity: 0.65,
    depthWrite: false
  });
  const wheelTextures = createAlloyWheelTextures();
  wheelTextures.faceTex.anisotropy = maxGPUAniso;
  wheelTextures.treadTex.anisotropy = maxGPUAniso;
  const grilleTex = createGrilleTexture();
  const headClusterTex = createHeadlightClusterTexture();
  const tailClusterTex = createTaillightClusterTexture();
  [wheelTextures.faceTex, wheelTextures.treadTex, grilleTex, headClusterTex, tailClusterTex].forEach((tx) => {
    tx.minFilter = THREE.LinearMipmapLinearFilter;
    tx.magFilter = THREE.LinearFilter;
    tx.anisotropy = maxGPUAniso;
    anisoTextures.push(tx);
  });
  const tireMat = new THREE.MeshStandardMaterial({ map: wheelTextures.treadTex, color: 0x161920, roughness: 0.85, metalness: 0.05 });
  const wheelFaceMat = new THREE.MeshStandardMaterial({ map: wheelTextures.faceTex, roughness: 0.24, metalness: 0.72, envMapIntensity: 1.45 });
  const tireWheelMats = [tireMat, wheelFaceMat, wheelFaceMat];
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.22, metalness: 0.92, envMapIntensity: 1.55 });
  const TrafficGlassCtor = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
  const windowMat = new TrafficGlassCtor({
    color: 0x050912,
    roughness: 0.02,
    metalness: 0.28,
    envMapIntensity: 2.25,
    ...(THREE.MeshPhysicalMaterial ? { clearcoat: 1.0, clearcoatRoughness: 0.018 } : {})
  });
  const grilleMat = new THREE.MeshStandardMaterial({ map: grilleTex, roughness: 0.42, metalness: 0.65 });
  const headClusterMat = new THREE.MeshBasicMaterial({ map: headClusterTex });
  const tailClusterMat = new THREE.MeshBasicMaterial({ map: tailClusterTex });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xdbe2ea, roughness: 0.14, metalness: 0.96, envMapIntensity: 1.85 });
  const carbonMat = new THREE.MeshStandardMaterial({ color: 0x111318, roughness: 0.30, metalness: 0.52 });
  const matteTrimMat = new THREE.MeshStandardMaterial({ color: 0x101319, roughness: 0.70, metalness: 0.14 });
  const plateMats = ['ICT 482', 'LHR 917', 'KHI 304', 'RWP 771', 'ISB 509'].map((txt) => {
    const pt = createLicensePlateTexture(txt);
    pt.minFilter = THREE.LinearMipmapLinearFilter;
    pt.magFilter = THREE.LinearFilter;
    pt.anisotropy = maxGPUAniso;
    anisoTextures.push(pt);
    return new THREE.MeshBasicMaterial({ map: pt });
  });
  const plateMat = plateMats[0];

  const busWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf1f3f5, metalness: 0.28, roughness: 0.24, envMapIntensity: 1.38 });
  const busBlueMat = new THREE.MeshStandardMaterial({ color: 0x0b2d7a, metalness: 0.56, roughness: 0.20, envMapIntensity: 1.52 });
  const busGlassMat = new TrafficGlassCtor({
    color: 0x070a10,
    transparent: true,
    opacity: 0.54,
    roughness: 0.025,
    metalness: 0.28,
    envMapIntensity: 2.15,
    ...(THREE.MeshPhysicalMaterial ? { clearcoat: 1.0, clearcoatRoughness: 0.02 } : {})
  });
  const busBlkMat = new THREE.MeshStandardMaterial({ color: 0x0a0c10, roughness: 0.50, metalness: 0.38 });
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
    setTextureSRGB(tex);
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.anisotropy = maxGPUAniso;
    anisoTextures.push(tex);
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
    shadowPlane.position.set(0, 0.03, 0);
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
      new THREE.PlaneGeometry(width * 0.68, 2.8),
      new THREE.MeshBasicMaterial({ map: redStreakTex, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    redStreak.rotation.x = -Math.PI / 2;
    redStreak.position.set(0, 0.02, length * 0.5 + 1.4);
    group.add(redStreak);

    const leftHeadSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: whiteHeadlightGlowTex, color: 0xe8f3ff, transparent: true, opacity: isOncoming ? 0.42 : 0.20, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    leftHeadSprite.scale.set(isOncoming ? 1.05 : 0.68, isOncoming ? 0.66 : 0.44, 1);
    leftHeadSprite.position.set(-width * 0.35, headY, -length * 0.5 - 0.1);
    group.add(leftHeadSprite);

    const rightHeadSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: whiteHeadlightGlowTex, color: 0xe8f3ff, transparent: true, opacity: isOncoming ? 0.42 : 0.20, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    rightHeadSprite.scale.set(isOncoming ? 1.05 : 0.68, isOncoming ? 0.66 : 0.44, 1);
    rightHeadSprite.position.set(width * 0.35, headY, -length * 0.5 - 0.1);
    group.add(rightHeadSprite);

    const headStreak = new THREE.Mesh(
      new THREE.PlaneGeometry(width * 0.80, isOncoming ? 6.2 : 3.8),
      new THREE.MeshBasicMaterial({
        map: whiteStreakTex,
        transparent: true,
        opacity: isOncoming ? 0.11 : 0.05,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    headStreak.rotation.x = -Math.PI / 2;
    headStreak.position.set(0, 0.022, -length * 0.5 - (isOncoming ? 3.1 : 1.9));
    group.add(headStreak);

    const leftBlinkerMat = new THREE.SpriteMaterial({
      map: amberGlowTex,
      color: 0xffaa00,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const rightBlinkerMat = new THREE.SpriteMaterial({
      map: amberGlowTex,
      color: 0xffaa00,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const leftRearBlinker = new THREE.Sprite(leftBlinkerMat);
    leftRearBlinker.scale.set(0.56, 0.40, 1);
    leftRearBlinker.position.set(-width * 0.44, tailY + 0.04, length * 0.5 + 0.10);
    leftRearBlinker.visible = false;
    group.add(leftRearBlinker);

    const leftFrontBlinker = new THREE.Sprite(leftBlinkerMat);
    leftFrontBlinker.scale.set(0.56, 0.40, 1);
    leftFrontBlinker.position.set(-width * 0.44, headY + 0.04, -length * 0.5 - 0.12);
    leftFrontBlinker.visible = false;
    group.add(leftFrontBlinker);

    const rightRearBlinker = new THREE.Sprite(rightBlinkerMat);
    rightRearBlinker.scale.set(0.56, 0.40, 1);
    rightRearBlinker.position.set(width * 0.44, tailY + 0.04, length * 0.5 + 0.10);
    rightRearBlinker.visible = false;
    group.add(rightRearBlinker);

    const rightFrontBlinker = new THREE.Sprite(rightBlinkerMat);
    rightFrontBlinker.scale.set(0.56, 0.40, 1);
    rightFrontBlinker.position.set(width * 0.44, headY + 0.04, -length * 0.5 - 0.12);
    rightFrontBlinker.visible = false;
    group.add(rightFrontBlinker);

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
      leftRearBlinker,
      leftFrontBlinker,
      rightRearBlinker,
      rightFrontBlinker,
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
    const TrafficPaintCtor = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
    const paintOpts = {
      color: variant.color,
      metalness: variant.metalness !== undefined ? variant.metalness : 0.78,
      roughness: variant.roughness !== undefined ? variant.roughness : 0.13,
      envMapIntensity: 1.95
    };
    if (THREE.MeshPhysicalMaterial) {
      paintOpts.clearcoat = 0.92;
      paintOpts.clearcoatRoughness = 0.035;
    }
    const paintMat = new TrafficPaintCtor(paintOpts);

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

    let z = initialZ !== undefined ? initialZ : (-165 - Math.random() * 115);
    if (state.mode === 'PLAYING' && initialZ === undefined) {
      z = Math.min(-155, z);
    }
    for (let pass = 0; pass < 4; pass++) {
      let wallCount = 0;
      for (let i = 0; i < trafficPool.length; i++) {
        const other = trafficPool[i];
        if (other === carObj || !other.mesh) continue;
        const dzAbs = Math.abs(other.mesh.position.z - z);
        if (dzAbs < 26) wallCount++;
        if (Math.abs(other.mesh.position.x - LANE_CENTERS[laneIdx]) < 2.2) {
          const minGap = (built.length + (other.length || 5)) * 0.5 + 24;
          if (dzAbs < minGap) {
            z = other.mesh.position.z - minGap - 16 - Math.random() * 20;
          }
        }
      }
      // Guarantee at least 1 passable lane gap across waves (never form a 4-lane impassable wall)
      if (wallCount >= 3) {
        z -= 34 + Math.random() * 16;
      }
    }

    built.mesh.rotation.set(0, isOncoming ? Math.PI : 0, 0);
    built.mesh.position.set(LANE_CENTERS[laneIdx], getClimbY(z), z);
    if (built.leftRearBlinker) built.leftRearBlinker.visible = false;
    if (built.leftFrontBlinker) built.leftFrontBlinker.visible = false;
    if (built.rightRearBlinker) built.rightRearBlinker.visible = false;
    if (built.rightFrontBlinker) built.rightFrontBlinker.visible = false;
    scene.add(built.mesh);

    carObj.builtRef = built;
    carObj.mesh = built.mesh;
    carObj.width = built.width;
    carObj.length = built.length;
    carObj.isOncoming = isOncoming;
    carObj.lane = laneIdx;
    carObj.targetX = LANE_CENTERS[laneIdx];
    carObj.laneStartX = LANE_CENTERS[laneIdx];
    carObj.laneTargetIdx = laneIdx;
    carObj.laneChangeState = 'none';
    carObj.laneChangePrepTimer = 0;
    carObj.laneChangeElapsed = 0;
    carObj.laneChangeDuration = 1.40;
    carObj.laneChangeCooldown = 1.2 + Math.random() * 1.8;
    carObj.blinkerDir = 0;
    carObj.wheelGroups = built.wheelGroups;
    carObj.wheelAxis = built.wheelAxis || 'x';
    carObj.wheelRadius = built.wheelRadius;
    carObj.leftTailSprite = built.leftTailSprite;
    carObj.rightTailSprite = built.rightTailSprite;
    carObj.redStreak = built.redStreak;
    carObj.leftHeadSprite = built.leftHeadSprite;
    carObj.rightHeadSprite = built.rightHeadSprite;
    carObj.headStreak = built.headStreak;
    carObj.leftRearBlinker = built.leftRearBlinker;
    carObj.leftFrontBlinker = built.leftFrontBlinker;
    carObj.rightRearBlinker = built.rightRearBlinker;
    carObj.rightFrontBlinker = built.rightFrontBlinker;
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
  playerCarExterior.add(wiperGroup);

  // Ground AO Contact Shadow & Subtle Taillight Reflection attached to player exterior rig
  const playerContactShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.55, 5.15),
    contactShadowMat
  );
  playerContactShadow.rotation.x = -Math.PI / 2;
  playerContactShadow.position.set(0, 0.03, 0);
  playerCarExterior.add(playerContactShadow);

  const playerTailStreak = new THREE.Mesh(
    new THREE.PlaneGeometry(1.50, 2.5),
    new THREE.MeshBasicMaterial({ map: redStreakTex, transparent: true, opacity: 0.03, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  playerTailStreak.rotation.x = -Math.PI / 2;
  playerTailStreak.position.set(0, 0.02, 3.6);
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
  let playerInteriorMaterials = [];
  let playerSeatMeshes = [];
  const STOCK_PAINT_HEX = '#0b1220';
  const GLASS_PRESETS = {
    light: { color: 0x1e2c42, opacity: 0.34, roughness: 0.12, metalness: 0.8 },
    smoke: { color: 0x11161d, opacity: 0.88, roughness: 0.12, metalness: 0.8 },
    limo:  { color: 0x090c11, opacity: 0.94, roughness: 0.12, metalness: 0.8 }
  };
  const DEFAULT_CAR_CAM_CFG = {
    camDistChase: 7.05,
    camDistClose: 6.52,
    camYChase: 1.34,
    camYClose: 1.14,
    studioRadiusWide: 5.35,
    studioRadiusNarrow: 5.75
  };
  const CAR_CATALOG = {
    bmw_m5: {
      id: 'bmw_m5',
      name: 'BMW M5',
      file: '2019-bm5.glb',
      targetLength: 4.92,
      wheelRadius: 0.37,
      exhaustSpread: 0.58,
      flipHeadingY: true,
      camDistChase: 7.50,
      camDistClose: 6.95,
      camYChase: 1.54,
      camYClose: 1.32,
      studioRadiusWide: 5.45,
      studioRadiusNarrow: 5.85
    }
  };
  let activeWheelRadius = 0.37;
  let activePlayerHalfW = 1.22;
  let activePlayerHalfL = 2.40;
  let activeCarCamCfg = DEFAULT_CAR_CAM_CFG;
  let activeSteeringSpinGroup = null;
  let activeCockpitEye = { x: -0.52, y: 1.66, z: -0.14 };
  const carModelCache = {};
  const carModelPromises = {};

  function applyPaintAndGlassAndRain() {
    const paintHex = state.custom.carColor || STOCK_PAINT_HEX;
    const isStockPaint = paintHex === STOCK_PAINT_HEX;
    const inCockpitView = (state.cameraView === 'cockpit' && !state.studioPreview);
    for (let i = 0; i < playerSeatMeshes.length; i++) {
      if (playerSeatMeshes[i]) playerSeatMeshes[i].visible = !inCockpitView;
    }

    for (let i = 0; i < playerBodyMaterials.length; i++) {
      const entry = playerBodyMaterials[i];
      if (!entry || !entry.mat) continue;
      if (isStockPaint && entry.origColor) {
        entry.mat.color.copy(entry.origColor);
        entry.mat.map = entry.origMap || null;
      } else {
        entry.mat.map = null;
        entry.mat.color.set(paintHex);
      }
      entry.mat.metalness = 0.35;
      entry.mat.roughness = 0.38;
      if ('clearcoat' in entry.mat) {
        entry.mat.clearcoat = inCockpitView ? 0.0 : 0.65;
        entry.mat.clearcoatRoughness = 0.22;
      }
      entry.mat.envMapIntensity = inCockpitView ? 0.45 : 0.65;
      if (entry.mat.emissiveIntensity !== undefined) entry.mat.emissiveIntensity = 0;
      entry.mat.needsUpdate = true;
    }

    for (let i = 0; i < playerInteriorMaterials.length; i++) {
      const entry = playerInteriorMaterials[i];
      if (!entry || !entry.mat) continue;
      entry.mat.emissiveIntensity = inCockpitView
        ? (entry.isCluster ? 0.72 : 0.32)
        : 0.14;
      entry.mat.envMapIntensity = inCockpitView ? 0.75 : 0.45;
    }

    const gp = GLASS_PRESETS[state.custom.glassTint] || GLASS_PRESETS.smoke;
    for (let i = 0; i < playerGlassMaterials.length; i++) {
      const entry = playerGlassMaterials[i];
      if (!entry || !entry.mat) continue;
      if (entry.isHeadCover) {
        entry.mat.color.setHex(0x050912);
        entry.mat.opacity = 0.16;
        entry.mat.roughness = 0.08;
        entry.mat.metalness = 0.22;
      } else if (inCockpitView) {
        // Ultra-clear, zero-glare, zero-clearcoat-overdraw cockpit windshield so road ahead is razor-sharp & 60fps
        entry.mat.color.setHex(0x0c1728);
        entry.mat.opacity = 0.025;
        entry.mat.roughness = 0.16;
        entry.mat.metalness = 0.0;
      } else {
        entry.mat.color.setHex(gp.color);
        entry.mat.opacity = gp.opacity;
        entry.mat.roughness = gp.roughness;
        entry.mat.metalness = gp.metalness;
      }
      if ('clearcoat' in entry.mat) {
        entry.mat.clearcoat = (inCockpitView || entry.isHeadCover) ? 0.0 : 0.45;
        entry.mat.clearcoatRoughness = 0.12;
      }
      entry.mat.envMapIntensity = inCockpitView ? 0.0 : 0.85;
      entry.mat.transparent = true;
      entry.mat.side = inCockpitView ? THREE.FrontSide : THREE.DoubleSide;
      entry.mat.depthWrite = false;
      entry.mat.needsUpdate = true;
    }

    const rl = state.custom.rainLevel;
    const baseRain = rl === 2 ? MAX_RAIN : (rl === 1 ? 120 : 0);
    rainActive = Math.round(baseRain * (qualityCfg ? qualityCfg.rainScale : 1.0));
    rainLines.visible = rainActive > 0;
    rainGeo.setDrawRange(0, rainActive * 2);
    rainMat.opacity = rl === 2 ? 0.44 : 0.30;
    roadShaderUniforms.uWetness.value = rl === 2 ? 1.65 : (rl === 1 ? 1.25 : 0.92);
    applyRoadPbrForAtmosphere();
  }

  function activateCarRecord(rec) {
    if (!rec || !rec.wrapper) return;
    if (currentCarMesh && currentCarMesh.parent === playerCarExterior) {
      playerCarExterior.remove(currentCarMesh);
    }
    playerCarExterior.add(rec.wrapper);
    currentCarMesh = rec.wrapper;
    activeWheelRadius = rec.wheelRadius || 0.37;
    playerRoofY = rec.roofY || 1.88;
    activeCarCamCfg = rec.camCfg || DEFAULT_CAR_CAM_CFG;
    activeSteeringSpinGroup = rec.steeringWheelSpin || null;
    activeCockpitEye = rec.cockpitEye || { x: -0.52, y: 1.66, z: -0.14 };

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
    playerInteriorMaterials = rec.interiorMats || [];
    playerSeatMeshes = rec.seatMeshes || [];

    if (rec.boundsSize) {
      const sz = rec.boundsSize;
      const rearZ = rec.rearZ;
      const halfW = sz.x * 0.5;
      // Sync physics/collision bounds & cockpit wiper height accurately to scaled vehicle size
      activePlayerHalfW = Math.max(1.05, Math.min(1.46, sz.x * 0.47));
      activePlayerHalfL = Math.max(2.15, Math.min(2.75, sz.z * 0.47));
      wiperGroup.position.set(0, Math.max(-0.08, (sz.y - 2.20) * 0.65), 0);
      playerContactShadow.scale.set(sz.x * 1.24 / 2.55, sz.z * 1.06 / 5.15, 1);
      playerTailStreak.position.set(0, 0.02, rearZ + 1.45);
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
    built.mesh.scale.set(1.25, 1.17, 1.09);
    // Reparent wheels cleanly into front steer pivots / rear rolling pivots around X axis
    built.wheelGroups.forEach((wg, idx) => {
      const isFront = (idx === 0 || idx === 2);
      const pos = wg.position.clone().multiply(new THREE.Vector3(1.25, 1.17, 1.09));
      const steerPivot = new THREE.Group();
      steerPivot.position.copy(pos);
      steerPivot.scale.set(1.20, 1.16, 1.09);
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
      roofY: 1.97,
      wheelRadius: 0.39,
      exhaustSpread: 0.58,
      boundsSize: new THREE.Vector3(2.48, 1.97, 4.95),
      rearZ: 2.48,
      wheels: { frontPivots, frontRolling, rearRolling },
      brakeLights: [],
      bodyMats: procBodyMats,
      glassMats: procGlassMats,
      cockpitEye: { x: -0.44, y: 1.68, z: -0.08 }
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
    let radiusSum = 0;

    validKeys.forEach((key) => {
      const b = buckets[key];
      const c = b.box.getCenter(new THREE.Vector3());
      const sz = b.box.getSize(new THREE.Vector3());
      // Enforce true 1:1 circular YZ wheel cross-section so rolling never shears into a diagonal oval
      const diam = Math.max(0.1, (sz.y + sz.z) * 0.5);
      const syFix = diam / Math.max(0.01, sz.y);
      const szFix = diam / Math.max(0.01, sz.z);
      const needsCircularFix = Math.abs(syFix - 1.0) > 0.0005 || Math.abs(szFix - 1.0) > 0.0005;
      radiusSum += diam * 0.5;

      const steerPivot = new THREE.Group();
      // Place hub center at exact circular radius height so tire bottom sits flush on road (y = 0)
      steerPivot.position.set(c.x, diam * 0.5, c.z);
      m4Wrapper.add(steerPivot);

      const rollPivot = new THREE.Group();
      steerPivot.add(rollPivot);

      wheelCornerItems[key].forEach((it) => {
        it.geo.translate(-c.x, -c.y, -c.z);
        if (needsCircularFix) it.geo.scale(1, syFix, szFix);
        rollPivot.add(new THREE.Mesh(it.geo, it.mat));
      });

      // Keep brake calipers attached to steerPivot (steers on front axle without spinning with tire)
      caliperCornerItems[key].forEach((it) => {
        it.geo.translate(-c.x, -c.y, -c.z);
        if (needsCircularFix) it.geo.scale(1, syFix, szFix);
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
      rearRolling: newRearRolling,
      wheelRadius: radiusSum / validKeys.length
    };
  }

  // Separate the real 3D BMW steering wheel from the dash/console mesh so it spins live in Cockpit View
  function extractBmwSteeringWheel(m4Wrapper, sourceMesh) {
    if (!sourceMesh || !sourceMesh.geometry || !sourceMesh.geometry.attributes.position) return null;
    m4Wrapper.updateMatrixWorld(true);
    const invWrapper = new THREE.Matrix4().copy(m4Wrapper.matrixWorld).invert();
    const relMat = new THREE.Matrix4().multiplyMatrices(invWrapper, sourceMesh.matrixWorld);
    const isFlipped = relMat.determinant() < 0;
    const nMat = new THREE.Matrix3().getNormalMatrix(relMat);

    const geo = sourceMesh.geometry;
    const posAttr = geo.attributes.position;
    const normAttr = geo.attributes.normal || null;
    const uvAttr = geo.attributes.uv || null;
    const indexAttr = geo.index;
    const vertCount = posAttr.count;
    const triCount = indexAttr ? (indexAttr.count / 3) : (vertCount / 3);
    if (triCount < 80) return null;

    const wPos = new Float32Array(vertCount * 3);
    const wNorm = normAttr ? new Float32Array(vertCount * 3) : null;
    const tv = new THREE.Vector3();
    const tn = new THREE.Vector3();
    for (let i = 0; i < vertCount; i++) {
      tv.fromBufferAttribute(posAttr, i).applyMatrix4(relMat);
      wPos[i * 3] = tv.x;
      wPos[i * 3 + 1] = tv.y;
      wPos[i * 3 + 2] = tv.z;
      if (wNorm) {
        tn.fromBufferAttribute(normAttr, i).applyMatrix3(nMat).normalize();
        wNorm[i * 3] = tn.x;
        wNorm[i * 3 + 1] = tn.y;
        wNorm[i * 3 + 2] = tn.z;
      }
    }

    // Disjoint-set union over triangle connectivity + quantized vertex spatial overlap
    const parent = new Int32Array(vertCount);
    for (let i = 0; i < vertCount; i++) parent[i] = i;
    const find = (x) => {
      while (parent[x] !== x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
      }
      return x;
    };
    const unite = (a, b) => {
      const ra = find(a);
      const rb = find(b);
      if (ra !== rb) parent[rb] = ra;
    };

    const weldMap = new Map();
    for (let i = 0; i < vertCount; i++) {
      const k = Math.round(wPos[i * 3] * 450) + ',' + Math.round(wPos[i * 3 + 1] * 450) + ',' + Math.round(wPos[i * 3 + 2] * 450);
      const prev = weldMap.get(k);
      if (prev === undefined) weldMap.set(k, i);
      else unite(prev, i);
    }

    const triIdx = new Int32Array(triCount * 3);
    for (let t = 0; t < triCount; t++) {
      const i0 = indexAttr ? indexAttr.getX(t * 3) : t * 3;
      const i1 = indexAttr ? indexAttr.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = indexAttr ? indexAttr.getX(t * 3 + 2) : t * 3 + 2;
      triIdx[t * 3] = i0;
      triIdx[t * 3 + 1] = i1;
      triIdx[t * 3 + 2] = i2;
      unite(i0, i1);
      unite(i0, i2);
    }

    const compStats = new Map();
    for (let t = 0; t < triCount; t++) {
      const i0 = triIdx[t * 3];
      const root = find(i0);
      let st = compStats.get(root);
      if (!st) {
        st = { count: 0, minX: 1e9, minY: 1e9, minZ: 1e9, maxX: -1e9, maxY: -1e9, maxZ: -1e9 };
        compStats.set(root, st);
      }
      st.count++;
      for (let c = 0; c < 3; c++) {
        const vi = triIdx[t * 3 + c];
        const x = wPos[vi * 3], y = wPos[vi * 3 + 1], z = wPos[vi * 3 + 2];
        if (x < st.minX) st.minX = x; if (x > st.maxX) st.maxX = x;
        if (y < st.minY) st.minY = y; if (y > st.maxY) st.maxY = y;
        if (z < st.minZ) st.minZ = z; if (z > st.maxZ) st.maxZ = z;
      }
    }

    let bestRoot = -1;
    let bestCount = 0;
    let bestStats = null;
    compStats.forEach((st, root) => {
      const cx = (st.minX + st.maxX) * 0.5;
      const cy = (st.minY + st.maxY) * 0.5;
      const cz = (st.minZ + st.maxZ) * 0.5;
      const spanX = st.maxX - st.minX;
      const spanY = st.maxY - st.minY;
      // Match left-hand-drive steering wheel rim+hub geometry
      if (st.count >= 80 && cx < -0.25 && cx > -0.75 && cy > 1.10 && cy < 1.55 && cz > -0.68 && cz < -0.22 && spanX > 0.25 && spanY > 0.25) {
        if (st.count > bestCount) {
          bestCount = st.count;
          bestRoot = root;
          bestStats = st;
        }
      }
    });
    if (bestRoot === -1 || !bestStats) return null;

    const wx = (bestStats.minX + bestStats.maxX) * 0.5;
    const wy = (bestStats.minY + bestStats.maxY) * 0.5;
    const wz = (bestStats.minZ + bestStats.maxZ) * 0.5;

    // Group the rim, hub, BMW emblem, spokes & shift paddles as one rigid steering wheel assembly
    const wheelRoots = new Set([bestRoot]);
    compStats.forEach((st, root) => {
      const cx = (st.minX + st.maxX) * 0.5;
      const cy = (st.minY + st.maxY) * 0.5;
      const cz = (st.minZ + st.maxZ) * 0.5;
      const spanX = st.maxX - st.minX;
      const spanY = st.maxY - st.minY;
      if (
        Math.hypot(cx - wx, cy - wy) < 0.24 &&
        cz > wz - 0.30 &&
        cz < wz + 0.18 &&
        Math.max(spanX, spanY) < 0.58
      ) {
        wheelRoots.add(root);
      }
    });

    const wheelList = [];
    const staticList = [];
    for (let t = 0; t < triCount; t++) {
      const i0 = triIdx[t * 3], i1 = triIdx[t * 3 + 1], i2 = triIdx[t * 3 + 2];
      const target = wheelRoots.has(find(i0)) ? wheelList : staticList;
      if (isFlipped) target.push(i0, i2, i1);
      else target.push(i0, i1, i2);
    }
    if (!wheelList.length) return null;

    const buildPartGeo = (list) => {
      const pArr = new Float32Array(list.length * 3);
      const nArr = wNorm ? new Float32Array(list.length * 3) : null;
      const uArr = uvAttr ? new Float32Array(list.length * 2) : null;
      for (let k = 0; k < list.length; k++) {
        const vi = list[k];
        pArr[k * 3] = wPos[vi * 3];
        pArr[k * 3 + 1] = wPos[vi * 3 + 1];
        pArr[k * 3 + 2] = wPos[vi * 3 + 2];
        if (nArr) {
          nArr[k * 3] = wNorm[vi * 3];
          nArr[k * 3 + 1] = wNorm[vi * 3 + 1];
          nArr[k * 3 + 2] = wNorm[vi * 3 + 2];
        }
        if (uArr) {
          uArr[k * 2] = uvAttr.getX(vi);
          uArr[k * 2 + 1] = uvAttr.getY(vi);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
      if (nArr) g.setAttribute('normal', new THREE.BufferAttribute(nArr, 3));
      if (uArr) g.setAttribute('uv', new THREE.BufferAttribute(uArr, 2));
      return g;
    };

    // Fit steering column rake angle (dZ / dY) from steering wheel vertices
    let sumNum = 0, sumDen = 0;
    for (let k = 0; k < wheelList.length; k++) {
      const vi = wheelList[k];
      const dy = wPos[vi * 3 + 1] - wy;
      const dz = wPos[vi * 3 + 2] - wz;
      sumNum += dy * dz;
      sumDen += dy * dy;
    }
    const tiltRad = sumDen > 0.0001 ? Math.atan(sumNum / sumDen) : -0.418;

    const wheelGeo = buildPartGeo(wheelList);
    wheelGeo.translate(-wx, -wy, -wz);
    wheelGeo.rotateX(-tiltRad);

    const steerTiltGroup = new THREE.Group();
    steerTiltGroup.position.set(wx, wy, wz);
    steerTiltGroup.rotation.x = tiltRad;
    m4Wrapper.add(steerTiltGroup);

    const steerSpinGroup = new THREE.Group();
    steerTiltGroup.add(steerSpinGroup);
    steerSpinGroup.add(new THREE.Mesh(wheelGeo, sourceMesh.material));

    if (staticList.length) {
      const staticMesh = new THREE.Mesh(buildPartGeo(staticList), sourceMesh.material);
      staticMesh.updateMatrix();
      staticMesh.matrixAutoUpdate = false;
      m4Wrapper.add(staticMesh);
    }

    sourceMesh.visible = false;
    return {
      spinGroup: steerSpinGroup,
      cockpitEye: {
        x: wx + 0.13,
        y: wy + 0.34,
        z: wz + 0.54
      }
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
          // Bold, slightly wider & taller highway presence synced cleanly across Chase & Cockpit views + game logic
          const fixScale = carDef.targetLength / Math.max(0.01, size.z);
          m4.scale.set(fixScale * 1.35, fixScale * 1.24, fixScale * 1.14);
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
          const caliperParts = [];
          let steeringSourceMesh = null;
          const glbBodyMats = [];
          const glbGlassMats = [];
          const glbInteriorMats = [];
          const glbSeatMeshes = [];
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
            const isCaliperPart = name.includes('disk_2');
            const isWheelMesh = !isCaliperPart && (name.includes('tire') || name.includes('rim_') || name.includes('disk_') || name.includes('wheel'));
            if (name.includes('lambert25') || matName.includes('lambert25')) {
              steeringSourceMesh = child;
            }

            // Prevent palette-atlas mip bleeding & enforce crisp sRGB colorSpace on vehicle textures
            if (mat.map) {
              setTextureSRGB(mat.map);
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
            if (mat.emissiveMap) {
              setTextureSRGB(mat.emissiveMap);
              mat.emissiveMap.needsUpdate = true;
            }
            if (mat.normalMap) {
              mat.normalMap.minFilter = THREE.LinearMipmapLinearFilter;
              mat.normalMap.magFilter = THREE.LinearFilter;
              mat.normalMap.anisotropy = maxGPUAniso;
              mat.normalMap.needsUpdate = true;
            }

            if (isCaliperPart) {
              caliperParts.push(child);
            } else if (isWheelMesh) {
              mergedWheelParts.push(child);
            } else {
              staticBmwMeshes.push(child);
            }

            if (name.includes('red_glass') || matName.includes('glass_red') || name.includes('taillight') || name.includes('led_r_red') || name.includes('led_l_red')) {
              child.material = getSharedMat('red_glass', () => new THREE.MeshStandardMaterial({
                color: 0x560308,
                emissive: 0xd90c14,
                emissiveIntensity: 0.85,
                roughness: 0.04,
                metalness: 0.16,
                transparent: true,
                opacity: 0.88,
                envMapIntensity: 1.85
              }));
              glbBrakeLights.push(child);
              return;
            }

            if (name.includes('light_emiss') || name.includes('light_mat')) {
              child.material = getSharedMat('head_emiss', () => new THREE.MeshStandardMaterial({
                color: 0xf8fbff,
                emissive: 0xdff0ff,
                emissiveIntensity: 1.65,
                roughness: 0.05,
                metalness: 0.12,
                envMapIntensity: 1.35
              }));
              glbHeadLights.push(child);
              return;
            }

            const isGlass = name.includes('glass') || name.includes('top_glass') || name.includes('l_glass') || matName.includes('glass') || matName.includes('window') || (mat.transmission && mat.transmission > 0.1);
            if (isGlass) {
              const isHeadCover = name.includes('l_glass');
              const gMat = getSharedMat(isHeadCover ? 'glass_head' : 'glass_cabin', () => {
                const gm = isHeadCover
                  ? new THREE.MeshStandardMaterial({
                      color: 0x050912,
                      roughness: 0.04,
                      metalness: 0.22,
                      transparent: true,
                      opacity: 0.16,
                      side: THREE.DoubleSide,
                      depthWrite: false,
                      envMapIntensity: 1.65
                    })
                  : new PhysMatCtor({
                      color: 0x11161d,
                      roughness: 0.12,
                      metalness: 0.8,
                      transparent: true,
                      opacity: 0.88,
                      side: THREE.DoubleSide,
                      depthWrite: false,
                      envMapIntensity: 0.85,
                      ...(THREE.MeshPhysicalMaterial ? { clearcoat: 0.45, clearcoatRoughness: 0.12 } : {})
                    });
                glbGlassMats.push({ mat: gm, isHeadCover: isHeadCover });
                return gm;
              });
              child.material = gMat;
              return;
            }

            const isBodyShell = name.includes('colorm08') || name.includes('color_m08') || name.includes('paint') || name.includes('body') || matName === 'palettematerial001';
            const isCabinInterior = matName.includes('lambert23') || matName.includes('lambert24') || matName.includes('lambert25') || matName.includes('lambert26') || matName.includes('lambert27') || matName.includes('lambert28') || matName.includes('lambert21');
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
                metalness: 0.35,
                roughness: 0.38,
                envMapIntensity: 0.65,
                emissiveIntensity: 0
              };
              if (THREE.MeshPhysicalMaterial) {
                bodyOpts.clearcoat = 0.65;
                bodyOpts.clearcoatRoughness = 0.22;
              }
              const bMat = new PhysMatCtor(bodyOpts);
              child.material = bMat;
              glbBodyMats.push({
                mat: bMat,
                origColor: origColor,
                origMap: origMap,
                origMetalness: 0.35,
                origRoughness: 0.38
              });
            } else if (isEmblem) {
              const mapId = mat.map ? mat.map.uuid : (mat.color ? mat.color.getHexString() : 'def');
              child.material = getSharedMat('emblem_' + mapId, () => new THREE.MeshStandardMaterial({
                color: mat.color ? mat.color.clone() : new THREE.Color(0xffffff),
                map: mat.map || null,
                metalness: 0.52,
                roughness: 0.06,
                envMapIntensity: 1.95
              }));
            } else if (isRimBlack) {
              child.material = getSharedMat('rim_black', () => new THREE.MeshStandardMaterial({
                color: new THREE.Color(0x11151e),
                metalness: 0.86,
                roughness: 0.14,
                envMapIntensity: 1.95
              }));
            } else if (isDiskRotor) {
              child.material = getSharedMat('disk_rotor', () => new THREE.MeshStandardMaterial({
                color: new THREE.Color(0xc0cad8),
                metalness: 0.92,
                roughness: 0.16,
                envMapIntensity: 1.65
              }));
            } else if (isDiskCaliper) {
              child.material = getSharedMat('disk_caliper', () => new THREE.MeshStandardMaterial({
                color: new THREE.Color(0x1b4fc2),
                metalness: 0.68,
                roughness: 0.18,
                envMapIntensity: 1.52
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
                color: mat.map ? new THREE.Color(0xd8dde6) : new THREE.Color(0x1e222a),
                map: mat.map || null,
                metalness: 0.05,
                roughness: 0.85,
                envMapIntensity: 0.35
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
                envMapIntensity: 0.55
              }));
            } else if (isCabinInterior) {
              if (name.includes('lambert27') || matName.includes('lambert27')) {
                glbSeatMeshes.push(child);
              }
              const isClusterDash = matName.includes('lambert24') || matName.includes('lambert25') || matName.includes('lambert26');
              const mapId = (isClusterDash ? 'dash_' : 'trim_') + (mat.map ? mat.map.uuid : (mat.color ? mat.color.getHexString() : 'def'));
              child.material = getSharedMat('cabin_' + mapId, () => {
                const cm = new THREE.MeshStandardMaterial({
                  color: mat.map ? new THREE.Color(isClusterDash ? 0xffffff : 0xd8e0ec) : (mat.color ? mat.color.clone() : new THREE.Color(0x323946)),
                  map: mat.map || null,
                  normalMap: mat.normalMap || null,
                  emissive: isClusterDash ? new THREE.Color(0xc2dcff) : new THREE.Color(0x162238),
                  emissiveMap: isClusterDash ? (mat.map || null) : null,
                  emissiveIntensity: isClusterDash ? 0.45 : 0.18,
                  metalness: 0.14,
                  roughness: 0.48,
                  envMapIntensity: 0.65,
                  side: THREE.DoubleSide
                });
                glbInteriorMats.push({ mat: cm, isCluster: isClusterDash });
                return cm;
              });
            } else {
              const mapId = mat.map ? mat.map.uuid : (mat.color ? mat.color.getHexString() : 'def');
              child.material = getSharedMat('misc_' + mapId, () => new THREE.MeshStandardMaterial({
                color: mat.color ? mat.color.clone() : new THREE.Color(0x646e80),
                map: mat.map || null,
                normalMap: mat.normalMap || null,
                metalness: Math.min(0.45, mat.metalness || 0.30),
                roughness: Math.max(0.32, Math.min(0.60, mat.roughness || 0.38)),
                envMapIntensity: 0.65
              }));
            }
          });

          const splitWheels = splitMergedWheelMeshesByCorner(m4Wrapper, mergedWheelParts, caliperParts);
          const extractedSteering = extractBmwSteeringWheel(m4Wrapper, steeringSourceMesh);
          staticBmwMeshes.forEach((ch) => {
            ch.updateMatrix();
            ch.matrixAutoUpdate = false;
          });

          clearTimeout(failsafeTimer);
          finish({
            id: carDef.id,
            wrapper: m4Wrapper,
            roofY: Math.max(1.32, finalSize.y),
            wheelRadius: (splitWheels && splitWheels.wheelRadius) ? splitWheels.wheelRadius : (carDef.wheelRadius || 0.37),
            exhaustSpread: carDef.exhaustSpread,
            steeringWheelSpin: extractedSteering ? extractedSteering.spinGroup : null,
            cockpitEye: extractedSteering ? extractedSteering.cockpitEye : { x: -0.40, y: 1.77, z: 0.10 },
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
            glassMats: glbGlassMats,
            interiorMats: glbInteriorMats,
            seatMeshes: glbSeatMeshes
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
            m.material.emissiveIntensity = 2.45;
          }
        } else {
          if (m.material.color) m.material.color.setHex(0x560308);
          if (m.material.emissive) {
            m.material.emissive.setHex(0xd90c14);
            m.material.emissiveIntensity = 0.92;
          }
        }
      }
    }
    for (let i = 0; i < playerBrakeGlowSprites.length; i++) {
      const sp = playerBrakeGlowSprites[i];
      sp.material.opacity = isBraking ? 0.50 : 0.14;
      sp.scale.set(isBraking ? 0.78 : 0.46, isBraking ? 0.44 : 0.28, 1);
    }
    playerTailStreak.material.opacity = isBraking ? 0.10 : 0.03;
  }

  // =========================================================================
  // 11. QUALITY PRESETS, FREE-LOOK DRAG, BRIDGE ACTIONS
  // =========================================================================
  function applyActiveRendererResolution() {
    const dpr = window.devicePixelRatio || 1;
    const baseTarget = Math.min(dpr, MAX_DPR, qualityCfg.pixelRatio);
    const effective = dynamicDprCap !== null ? Math.min(baseTarget, dynamicDprCap) : baseTarget;
    renderer.setPixelRatio(Math.max(Math.min(dpr, 1.0), effective));
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function setQuality(name, fromAuto) {
    if (!QUALITY_PRESETS[name]) name = 'high';
    qualityName = name;
    qualityCfg = QUALITY_PRESETS[name];
    const p = qualityCfg;
    if (!fromAuto) {
      dynamicDprCap = null;
      autoQuality = false;
    }
    applyActiveRendererResolution();
    [roadTextures.map, roadTextures.roughnessMap, roadTextures.bumpMap, roadTextures.emissiveMap, leftSidewalkTex, rightSidewalkTex, gantrySignTex, railGrainTex].concat(anisoTextures).forEach((tx) => {
      if (tx && tx.anisotropy !== p.aniso) {
        tx.anisotropy = p.aniso;
      }
    });
    const wantBump = p.roadNormal ? roadTextures.bumpMap : null;
    if (roadMat.bumpMap !== wantBump) {
      roadMat.bumpMap = wantBump;
      roadMat.needsUpdate = true;
    }
    const rl = state.custom.rainLevel;
    const baseRain = rl === 2 ? MAX_RAIN : (rl === 1 ? 120 : 0);
    const rainMul = dynamicDprCap !== null ? Math.min(p.rainScale, 0.65) : p.rainScale;
    rainActive = Math.round(baseRain * rainMul);
    rainLines.visible = rainActive > 0;
    rainGeo.setDrawRange(0, rainActive * 2);

    notifyEvent('quality', qualityName);
  }
  const _isMobileDefault = _isTouchMobile || window.innerWidth < 960;
  setQuality(_isMobileDefault ? 'medium' : 'high', true);

  const perfMon = { last: 0, frames: 0, time: 0, low: 0, high: 0, grace: 2.0 };
  function monitorPerformance(now, active) {
    const delta = perfMon.last ? (now - perfMon.last) / 1000 : 0;
    perfMon.last = now;
    if (!active || delta > 0.5) { perfMon.frames = 0; perfMon.time = 0; return; }
    if (perfMon.grace > 0) { perfMon.grace -= delta; return; }
    perfMon.frames++;
    perfMon.time += delta;
    if (perfMon.time >= 2.0) {
      const fps = perfMon.frames / perfMon.time;
      perfMon.frames = 0;
      perfMon.time = 0;
      if (fps < 45) {
        perfMon.high = 0;
        perfMon.low++;
        if (dynamicDprCap === null || dynamicDprCap > 1.1) {
          dynamicDprCap = 1.1;
          applyActiveRendererResolution();
          const rl = state.custom.rainLevel;
          const baseRain = rl === 2 ? MAX_RAIN : (rl === 1 ? 120 : 0);
          rainActive = Math.round(baseRain * Math.min(qualityCfg.rainScale, 0.65));
          rainLines.visible = rainActive > 0;
          rainGeo.setDrawRange(0, rainActive * 2);
          perfMon.grace = 2.0;
        } else if (autoQuality && perfMon.low >= 2 && qualityName !== 'low') {
          perfMon.low = 0;
          perfMon.grace = 2.5;
          const next = qualityName === 'ultra' ? 'high' : qualityName === 'high' ? 'medium' : 'low';
          setQuality(next, true);
        }
      } else if (fps >= 54) {
        perfMon.low = 0;
        perfMon.high++;
        if (dynamicDprCap !== null && perfMon.high >= 2) {
          dynamicDprCap = null;
          perfMon.high = 0;
          applyActiveRendererResolution();
          const rl = state.custom.rainLevel;
          const baseRain = rl === 2 ? MAX_RAIN : (rl === 1 ? 120 : 0);
          rainActive = Math.round(baseRain * qualityCfg.rainScale);
          rainLines.visible = rainActive > 0;
          rainGeo.setDrawRange(0, rainActive * 2);
        }
      } else {
        perfMon.low = 0;
        perfMon.high = 0;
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
    state.lightMode = 0;
    notifyEvent('lightMode', 0);
  }

  function setCameraView(mode) {
    state.cameraView = mode;
    const isChase = (mode === 'chase' || mode === 'chase_close');
    const inCockpit = !isChase && !state.studioPreview;
    playerCarExterior.visible = true;
    wiperGroup.visible = inCockpit;
    applyPaintAndGlassAndRain();
    if (isChase) {
      const isClose = mode === 'chase_close';
      const isPortrait = camera.aspect < 1.0;
      const cfg = activeCarCamCfg || DEFAULT_CAR_CAM_CFG;
      state.chaseCamX = state.playerX;
      state.chaseCamY = playerRoofY + (isClose ? cfg.camYClose : cfg.camYChase);
      state.chaseCamZ = (isClose ? cfg.camDistClose : cfg.camDistChase) + (isPortrait ? (isClose ? 0.55 : 0.65) : 0);
    }
    notifyEvent('cameraView', mode);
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
    applyActiveRendererResolution();
  });

  let rafId = 0;
  let appHidden = typeof document !== 'undefined' ? !!document.hidden : false;
  let orientationPaused = false;
  let lastFrameTime = performance.now();
  let lastTelemetryTime = 0;
  let frameCounter = 0;
  let lastWiperHalfCycle = -1;

  function syncLoopThrottle() {
    const shouldSleep = appHidden || orientationPaused;
    if (shouldSleep) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      state.keys.up = false;
      state.keys.down = false;
      state.keys.left = false;
      state.keys.right = false;
      state.keys.brake = false;
      triggerHorn(false);
      audioEngine.setSuspended(true);
    } else {
      audioEngine.setSuspended(false);
      lastFrameTime = performance.now();
      perfMon.last = 0;
      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    }
  }

  document.addEventListener('visibilitychange', () => {
    appHidden = !!document.hidden;
    syncLoopThrottle();
  });
  window.addEventListener('pagehide', () => {
    appHidden = true;
    syncLoopThrottle();
  });
  window.addEventListener('pageshow', () => {
    appHidden = !!document.hidden;
    syncLoopThrottle();
  });

  function disposeSceneResources() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    scene.traverse((obj) => {
      if (obj.geometry && typeof obj.geometry.dispose === 'function') {
        obj.geometry.dispose();
      }
      const mats = Array.isArray(obj.material) ? obj.material : (obj.material ? [obj.material] : []);
      for (let i = 0; i < mats.length; i++) {
        const m = mats[i];
        if (!m) continue;
        ['map', 'roughnessMap', 'bumpMap', 'emissiveMap', 'normalMap'].forEach((k) => {
          if (m[k] && typeof m[k].dispose === 'function') m[k].dispose();
        });
        if (typeof m.dispose === 'function') m.dispose();
      }
    });
    Object.keys(envTextures).forEach((k) => {
      if (envTextures[k] && typeof envTextures[k].dispose === 'function') {
        envTextures[k].dispose();
        envTextures[k] = null;
      }
    });
    if (renderer && typeof renderer.dispose === 'function') {
      renderer.dispose();
    }
  }
  window.addEventListener('unload', disposeSceneResources);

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
    setAppHidden: (h) => {
      appHidden = !!h;
      syncLoopThrottle();
    },
    setOrientationPaused: (p) => {
      orientationPaused = !!p;
      syncLoopThrottle();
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
    setCameraView: (m) => setCameraView(String(m || 'chase')),
    setQuality: (q) => setQuality(String(q), false),
    setAtmosphere: (mode) => applyAtmosphere(String(mode || 'night').toLowerCase()),
    setSfxMixer: (vol, muted) => audioEngine.setVolume(Number(vol), !!muted),
    setRainMixer: (vol, muted) => audioEngine.setRainVolume(Number(vol), !!muted),
    setCustomization: (cfg) => applyCustomization(cfg),
    setStudioPreview: (on) => {
      const next = !!on;
      if (state.studioPreview === next) return;
      state.studioPreview = next;
      playerCarExterior.visible = true;
      if (next) {
        lookYaw = 0.62;
        lookPitch = -0.02;
        wiperGroup.visible = false;
      } else {
        lookYaw = DEFAULT_LOOK_YAW;
        lookPitch = DEFAULT_LOOK_PITCH;
        wiperGroup.visible = (state.cameraView === 'cockpit');
      }
      applyPaintAndGlassAndRain();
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
  function animate(now) {
    if (appHidden || orientationPaused) {
      rafId = 0;
      return;
    }
    rafId = requestAnimationFrame(animate);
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
        const steerAlpha = 1 - Math.exp(-(Math.abs(steerInput) > 0.05 ? 16.5 : 19.5) * dt);
        state.steerAngle += (steerInput - state.steerAngle) * steerAlpha;

        // Smooth frame-rate-independent lateral steering (zero stutter, responsive lane gliding)
        const minMoveFactor = Math.min(1, state.speed / 3.2);
        const speedAgility = 0.90 + 0.16 * Math.min(1, state.speed / 35.0);
        const targetVx = state.steerAngle * 10.6 * minMoveFactor * speedAgility;
        const vxAlpha = 1 - Math.exp(-(Math.abs(steerInput) > 0.05 ? 18.0 : 21.0) * dt);
        state.playerVx += (targetVx - state.playerVx) * vxAlpha;
        if (Math.abs(steerInput) < 0.01 && Math.abs(state.playerVx) < 0.002) {
          state.playerVx = 0;
        }
        state.playerX += state.playerVx * dt;

        const maxBound = ROAD_WIDTH * 0.5 - (activePlayerHalfW + 0.08);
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
        state.speed = 0;
        state.rpm = 900;
        state.gear = 1;
        state.playerX = 1.8;
        state.playerVx = 0;
        state.steerAngle = 0;
      } else if (state.mode === 'CRASHED') {
        state.speed = Math.max(0, state.speed - 22 * dt);
        state.playerVx *= Math.exp(-4.2 * dt);
        state.playerX += state.playerVx * dt;
        const maxBoundCrash = ROAD_WIDTH * 0.5 - (activePlayerHalfW + 0.02);
        if (Math.abs(state.playerX) > maxBoundCrash) {
          state.playerX = Math.sign(state.playerX) * maxBoundCrash;
          state.playerVx *= -0.4;
        }
        state.rpm = 0;
      }

      audioEngine.update(
        state.speed,
        state.rpm,
        throttle,
        isPaused || state.mode !== 'PLAYING',
        now,
        state.gear,
        state.custom.gearMode,
        state.custom.rainLevel,
        state.atmosphere
      );

      // 2. Scroll Highway Asphalt, Sidewalks, Reflectors, Streetlights, Gantries & Buildings (Direct Float32 writes!)
      const scrollDelta = state.speed * dt;
      state.roadScroll += scrollDelta;
      const roadUvStep = scrollDelta * 0.041666667; // 1 / 24.0m per tile (432m / 18 repeats)
      roadTextures.map.offset.y = (roadTextures.map.offset.y + roadUvStep) % 1.0;
      roadTextures.roughnessMap.offset.y = (roadTextures.roughnessMap.offset.y + roadUvStep) % 1.0;
      roadTextures.bumpMap.offset.y = (roadTextures.bumpMap.offset.y + roadUvStep) % 1.0;
      roadTextures.emissiveMap.offset.y = (roadTextures.emissiveMap.offset.y + roadUvStep) % 1.0;
      const sidewalkUvStep = scrollDelta / 6.0;
      if (leftSidewalkTex) {
        leftSidewalkTex.offset.y = (leftSidewalkTex.offset.y + sidewalkUvStep) % 1.0;
      }
      if (rightSidewalkTex && rightSidewalkTex !== leftSidewalkTex) {
        rightSidewalkTex.offset.y = (rightSidewalkTex.offset.y + sidewalkUvStep) % 1.0;
      }

      if (state.dipperFlashTimer > 0) {
        state.dipperFlashTimer = Math.max(0, state.dipperFlashTimer - rawDt);
      }
      const effectiveLightMode = (state.hornPressed || state.dipperFlashTimer > 0) ? 2 : 0;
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
        if (lampZ[i] > 18) lampZ[i] -= totalLampSpan;
        const lz = lampZ[i];
        const zL = i * 32 + 14;
        const zR = zL + 16;
        lPoleArr[zL] = lz;   lPoleArr[zR] = lz;
        lArmArr[zL] = lz;    lArmArr[zR] = lz;
        lHeadArr[zL] = lz;   lHeadArr[zR] = lz;
        lHaloArr[zL] = lz;   lHaloArr[zR] = lz;
      }
      lampPoleInst.instanceMatrix.needsUpdate = true;
      lampArmInst.instanceMatrix.needsUpdate = true;
      lampHeadInst.instanceMatrix.needsUpdate = true;
      lampHaloInst.instanceMatrix.needsUpdate = true;

      // Scroll Overhead Highway Gantry Bridges (210m x 2 = 420m cycle)
      for (let i = 0; i < gantryBridges.length; i++) {
        gantryBridges[i].position.z += scrollDelta;
        if (gantryBridges[i].position.z > 22) {
          gantryBridges[i].position.z -= 420;
        }
      }

      // Scroll Batched Roadside Building Chunks (105m x 4 = 420m cycle)
      const totalBldgSpan = CHUNK_COUNT * CHUNK_SPAN;
      for (let i = 0; i < buildingChunks.length; i++) {
        buildingChunks[i].position.z += scrollDelta;
        if (buildingChunks[i].position.z > 120) {
          buildingChunks[i].position.z -= totalBldgSpan;
        }
      }

      // 3. Player Headlights, Cockpit Transform, Camera
      if (_lastAppliedBMWLightMode !== effectiveLightMode) {
        _lastAppliedBMWLightMode = effectiveLightMode;
        const headEm = effectiveLightMode === 2 ? 2.45 : (effectiveLightMode === 1 ? 1.55 : 0.25);
        for (let hi = 0; hi < playerHeadLights.length; hi++) {
          const hm = playerHeadLights[hi];
          if (hm && hm.material && hm.material.emissiveIntensity !== undefined) {
            hm.material.emissiveIntensity = headEm;
          }
        }
      }
      headlightBeamSpot.position.x = state.playerX;
      headlightTarget.position.x = state.playerX + state.playerVx * 0.06;
      leftBeamCone.position.x = state.playerX - 0.82 + state.playerVx * 0.02;
      rightBeamCone.position.x = state.playerX + 0.82 + state.playerVx * 0.02;

      if (effectiveLightMode === 0 || atmosphereHeadScale <= 0.01) {
        headlightBeamSpot.visible = false;
        headlightBeamSpot.intensity = 0.0;
        beamConeMat.opacity = 0.0;
        leftBeamCone.visible = false;
        rightBeamCone.visible = false;
      } else if (effectiveLightMode === 1) {
        headlightBeamSpot.visible = true;
        headlightBeamSpot.intensity = 4.2 * atmosphereHeadScale;
        headlightBeamSpot.distance = 145;
        headlightBeamSpot.angle = Math.PI * 0.24;
        beamConeMat.opacity = 0.028 * atmosphereHeadScale;
        leftBeamCone.visible = atmosphereHeadScale > 0.2;
        rightBeamCone.visible = atmosphereHeadScale > 0.2;
      } else {
        headlightBeamSpot.visible = true;
        headlightBeamSpot.intensity = 7.4 * atmosphereHeadScale;
        headlightBeamSpot.distance = 195;
        headlightBeamSpot.angle = Math.PI * 0.28;
        beamConeMat.opacity = 0.052 * atmosphereHeadScale;
        leftBeamCone.visible = atmosphereHeadScale > 0.2;
        rightBeamCone.visible = atmosphereHeadScale > 0.2;
      }

      if (state.shake > 0) {
        state.shake = Math.max(0, state.shake - rawDt * 2.6);
      }
      if (state.exhaustFlashTimer > 0) {
        state.exhaustFlashTimer = Math.max(0, state.exhaustFlashTimer - rawDt);
      }
      const speedShake = state.speed > 42 ? ((state.speed - 42) / 26) * 0.022 : 0;
      const shX = state.shake > 0.02 ? (Math.random() - 0.5) * 0.048 * state.shake : 0;
      const shY = (Math.random() - 0.5) * 0.032 * (state.shake + speedShake);
      const shR = state.shake > 0.02 ? (Math.random() - 0.5) * 0.032 * state.shake : 0;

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
        wiperGroup.visible = false;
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
        wiperGroup.visible = false;
        playerCarExterior.visible = true;

        // Subtle asphalt micro-suspension ripple scaled by vehicle speed
        const suspRipple = Math.sin(state.roadScroll * 0.58) * 0.0036 * Math.min(1, state.speed / 26);
        playerCarExterior.position.x = state.playerX + shX;
        playerCarExterior.position.y = Math.max(0, shY + suspRipple);
        playerCarExterior.position.z = 0;

        // Fluid lane-change heading & suspension roll (frame-rate-independent exponential smoothing)
        const headingAngle = THREE.MathUtils.clamp(-state.playerVx * 0.0068, -0.072, 0.072);
        const targetRoll = THREE.MathUtils.clamp(state.playerVx * 0.0040, -0.040, 0.040);
        const targetPitch = (state.keys.up ? 0.015 : 0) - ((state.keys.down || state.keys.brake) ? 0.022 : 0);

        const bodyRotAlpha = 1 - Math.exp(-16.0 * dt);
        playerCarExterior.rotation.z += (targetRoll - playerCarExterior.rotation.z) * bodyRotAlpha;
        playerCarExterior.rotation.y += (headingAngle - playerCarExterior.rotation.y) * (1 - Math.exp(-17.5 * dt));
        playerCarExterior.rotation.x += (targetPitch - playerCarExterior.rotation.x) * (1 - Math.exp(-14.0 * dt));

        const maxVisualSteer = 0.16;
        const targetSteer = -state.steerAngle * maxVisualSteer;
        state.frontSteerAngle += (targetSteer - state.frontSteerAngle) * (1 - Math.exp(-18.0 * dt));
        state.wheelRollAngle += (state.speed * dt) / (activeWheelRadius || 0.37);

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

        const camXAlpha = 1 - Math.exp(-19.5 * camDt);
        const camYZAlpha = 1 - Math.exp(-13.0 * camDt);
        state.chaseCamX += (targetCamX - state.chaseCamX) * camXAlpha;
        state.chaseCamY += (targetCamY - state.chaseCamY) * camYZAlpha;
        state.chaseCamZ += (targetCamZ - state.chaseCamZ) * camYZAlpha;

        camera.position.set(state.chaseCamX, state.chaseCamY, state.chaseCamZ);

        const behindFactor = Math.max(0.25, Math.cos(orbitYaw));
        camera.up.set(0, 1, 0);
        const lookY = isClose ? -0.68 : -0.66;
        const lookZ = isClose ? -13.0 : -13.5;
        camera.lookAt(state.chaseCamX * 0.45 + state.playerX * 0.55, lookY, lookZ * behindFactor);

        const baseFov = (isClose ? 56 : 54) + (isPortrait ? 9 : 0);
        const targetFov = baseFov + Math.min(8.5, (state.speed / 68) * 8.5);
        if (Math.abs(camera.fov - targetFov) > 0.1) {
          camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-6.0 * camDt));
          camera.updateProjectionMatrix();
        }
      } else {
        // Real 3D BMW Interior Cockpit View: Racing Limits framing over wheel, gauges, center console & low hood
        playerCarExterior.visible = true;
        wiperGroup.visible = true;
        camera.up.set(0, 1, 0);

        const suspRipple = Math.sin(state.roadScroll * 0.58) * 0.0018 * Math.min(1, state.speed / 26);
        playerCarExterior.position.x = state.playerX + shX;
        playerCarExterior.position.y = Math.max(0, shY * 0.55 + suspRipple);
        playerCarExterior.position.z = 0;

        const targetYaw = THREE.MathUtils.clamp(-state.playerVx * 0.0024, -0.025, 0.025);
        const targetRoll = THREE.MathUtils.clamp(state.playerVx * 0.0018, -0.018, 0.018);
        const targetPitch = (state.keys.up ? 0.007 : 0) - ((state.keys.down || state.keys.brake) ? 0.011 : 0);
        playerCarExterior.rotation.z += (targetRoll - playerCarExterior.rotation.z) * (1 - Math.exp(-16.0 * dt));
        playerCarExterior.rotation.y += (targetYaw - playerCarExterior.rotation.y) * (1 - Math.exp(-17.0 * dt));
        playerCarExterior.rotation.x += (targetPitch - playerCarExterior.rotation.x) * (1 - Math.exp(-14.0 * dt));

        const maxVisualSteer = 0.16;
        const targetSteer = -state.steerAngle * maxVisualSteer;
        state.frontSteerAngle += (targetSteer - state.frontSteerAngle) * (1 - Math.exp(-18.0 * dt));
        state.wheelRollAngle += (state.speed * dt) / (activeWheelRadius || 0.37);
        updateCarWheels(state.frontSteerAngle, state.wheelRollAngle);
        updateCarBrakeLights(state.keys.down || state.keys.brake);

        if (activeSteeringSpinGroup) {
          activeSteeringSpinGroup.rotation.z = -state.steerAngle * 0.62;
        }

        const eye = activeCockpitEye;
        const isPortraitCockpit = camera.aspect < 1.0;
        const eyeZ = eye.z + (isPortraitCockpit ? 0.05 : 0);
        const rollZ = playerCarExterior.rotation.z;
        const pitchX = playerCarExterior.rotation.x;
        // Direct lateral eye tracking with zero backward roll-kick so turns glide seamlessly
        camera.position.set(
          playerCarExterior.position.x + eye.x,
          playerCarExterior.position.y + eye.y - eyeZ * pitchX,
          eyeZ
        );
        camera.rotation.order = 'YXZ';
        camera.rotation.y = lookYaw + playerCarExterior.rotation.y * 0.35;
        camera.rotation.x = (lookPitch - DEFAULT_LOOK_PITCH) - 0.088 + pitchX * 0.25 + shR * 0.02;
        camera.rotation.z = rollZ * 0.42 + shR * 0.02;

        const targetCockpitFov = (isPortraitCockpit ? 82 : 74) + Math.min(4.0, (state.speed / 68) * 4.0);
        if (Math.abs(camera.fov - targetCockpitFov) > 0.1) {
          camera.fov += (targetCockpitFov - camera.fov) * (1 - Math.exp(-6.0 * camDt));
          camera.updateProjectionMatrix();
        }
      }

      // 4. Update Windshield Wipers & Falling Midnight Rain Streaks
      let wiperAngle = 1.52;
      if (state.wiperMode > 0) {
        const wiperSpeed = state.wiperMode === 2 ? 7.2 : 4.2;
        state.wiperPhase += wiperSpeed * dt;
        const halfCycle = Math.floor(state.wiperPhase / Math.PI);
        if (halfCycle !== lastWiperHalfCycle && !isPaused && state.mode === 'PLAYING') {
          lastWiperHalfCycle = halfCycle;
          audioEngine.playWiperSweep(state.wiperMode === 2);
        }
        wiperAngle = 1.52 - (Math.sin(state.wiperPhase) * 0.5 + 0.5) * 1.24;
      }
      leftWiper.rotation.z = -wiperAngle;
      rightWiper.rotation.z = -wiperAngle;

      if (rainActive > 0 && (state.studioPreview || !isPaused)) {
        const rainDt = state.studioPreview ? rawDt : dt;
        const zSpeed = (state.studioPreview ? 9.0 : Math.max(6, state.speed)) * 0.58;
        const slantZ = Math.min(1.6, 0.20 + (state.studioPreview ? 0.18 : state.speed * 0.025));
        const filterInsideCabin = (state.cameraView === 'cockpit' && !state.studioPreview);
        for (let i = 0; i < rainActive; i++) {
          const r = rainDrops[i];
          r.y -= r.vy * rainDt;
          r.z += zSpeed * rainDt;
          if (r.y < 0.05 || r.z > 8.5) {
            r.x = state.playerX + (Math.random() - 0.5) * 20;
            r.y = 6.5 + Math.random() * 5.0;
            r.z = -18 + Math.random() * 24;
          }
          if (filterInsideCabin && Math.abs(r.x - state.playerX) < 1.35 && r.z > -1.45 && r.z < 1.45) {
            r.z = -1.65 - Math.random() * 14.0;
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
      const PLAYER_HALF_W = activePlayerHalfW;
      const PLAYER_HALF_L = activePlayerHalfL;
      const maxRoadHalf = ROAD_WIDTH * 0.5 - (activePlayerHalfW + 0.06);

      // 5a. Inter-traffic adaptive braking, realistic turn signals, gradual lane merging & bumper separation
      const blinkOn = ((now * 0.0032) % 1) < 0.55;
      for (let i = 0; i < trafficPool.length; i++) {
        const follower = trafficPool[i];
        if (!follower.mesh || follower.crashed) continue;

        if (follower.laneChangeCooldown > 0) {
          follower.laneChangeCooldown = Math.max(0, follower.laneChangeCooldown - dt);
        }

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

        if (ahead && minGap < 28) {
          // Try overtaking only when safely ahead of player, clear of target lane, and with pre-merge turn signaling
          const fz = follower.mesh.position.z;
          if (
            !follower.isOncoming &&
            follower.laneChangeState === 'none' &&
            follower.laneChangeCooldown <= 0 &&
            minGap > 7 && minGap < 23 &&
            fz < -38 && fz > -165
          ) {
            const altLane = follower.lane === 2 ? 3 : 2;
            const altX = LANE_CENTERS[altLane];
            const playerNearTarget = Math.abs(state.playerX - altX) < 2.6 && fz > -55;
            let laneFree = !playerNearTarget;
            if (laneFree) {
              for (let k = 0; k < trafficPool.length; k++) {
                const chk = trafficPool[k];
                if (chk === follower || !chk.mesh) continue;
                const occTarget = Math.abs(chk.mesh.position.x - altX) < 2.2 || Math.abs((chk.targetX || chk.mesh.position.x) - altX) < 2.2;
                if (occTarget && Math.abs(chk.mesh.position.z - fz) < 30) {
                  laneFree = false;
                  break;
                }
              }
            }
            if (laneFree) {
              follower.laneChangeState = 'signaling';
              follower.laneChangePrepTimer = 1.05;
              follower.laneStartX = follower.mesh.position.x;
              follower.laneTargetIdx = altLane;
              follower.targetX = altX;
              follower.blinkerDir = altX < follower.laneStartX ? -1 : 1;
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

        // Pre-merge turn indicator phase -> smooth ease-in-out lane merge
        let targetSteerVis = 0;
        if (follower.laneChangeState === 'signaling') {
          follower.laneChangePrepTimer -= dt;
          const fz = follower.mesh.position.z;
          let stillSafe = !(Math.abs(state.playerX - follower.targetX) < 2.4 && fz > -44);
          if (stillSafe) {
            for (let k = 0; k < trafficPool.length; k++) {
              const chk = trafficPool[k];
              if (chk === follower || !chk.mesh) continue;
              if (Math.abs(chk.mesh.position.x - follower.targetX) < 2.2 && Math.abs(chk.mesh.position.z - fz) < 22) {
                stillSafe = false;
                break;
              }
            }
          }
          if (!stillSafe || fz > -20) {
            follower.laneChangeState = 'none';
            follower.targetX = LANE_CENTERS[follower.lane];
            follower.blinkerDir = 0;
            follower.laneChangeCooldown = 1.6;
          } else if (follower.laneChangePrepTimer <= 0) {
            follower.laneChangeState = 'merging';
            follower.lane = follower.laneTargetIdx;
            follower.laneChangeElapsed = 0;
            follower.laneChangeDuration = 1.40;
          }
        } else if (follower.laneChangeState === 'merging') {
          follower.laneChangeElapsed += dt;
          const u = Math.min(1, follower.laneChangeElapsed / follower.laneChangeDuration);
          const smoothU = u * u * (3 - 2 * u);
          follower.mesh.position.x = follower.laneStartX + (follower.targetX - follower.laneStartX) * smoothU;
          targetSteerVis = -follower.blinkerDir * Math.sin(u * Math.PI) * 0.65;
          if (u >= 1) {
            follower.laneChangeState = 'none';
            follower.blinkerDir = 0;
            follower.laneChangeCooldown = 2.4;
          }
        } else {
          const dxTarget = follower.targetX - follower.mesh.position.x;
          if (Math.abs(dxTarget) > 0.02) {
            follower.mesh.position.x = THREE.MathUtils.lerp(follower.mesh.position.x, follower.targetX, Math.min(1, dt * 2.4));
            targetSteerVis = THREE.MathUtils.clamp(dxTarget * 0.25, -1, 1);
          }
        }

        const showLeftBlink = follower.blinkerDir < 0 && blinkOn && follower.mesh.position.z < 6 && follower.mesh.position.z > -195;
        const showRightBlink = follower.blinkerDir > 0 && blinkOn && follower.mesh.position.z < 6 && follower.mesh.position.z > -195;
        if (follower.leftRearBlinker) follower.leftRearBlinker.visible = showLeftBlink;
        if (follower.leftFrontBlinker) follower.leftFrontBlinker.visible = showLeftBlink;
        if (follower.rightRearBlinker) follower.rightRearBlinker.visible = showRightBlink;
        if (follower.rightFrontBlinker) follower.rightFrontBlinker.visible = showRightBlink;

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
        car.mesh.position.y = getClimbY(cz);
        car.mesh.rotation.x = getClimbSlope(cz) * (car.isOncoming ? -1 : 1);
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
          const tailScale = (car.brakeFlashTimer > 0 ? 1.26 : 0.76) * (0.68 + 0.32 * distAtten);
          car.leftTailSprite.scale.set(tailScale, tailScale * 0.58, 1);
          car.rightTailSprite.scale.set(tailScale, tailScale * 0.58, 1);
          const tailOp = (car.brakeFlashTimer > 0 ? 0.62 : 0.34) * distAtten;
          car.leftTailSprite.material.opacity = tailOp;
          car.rightTailSprite.material.opacity = tailOp;
        }
        if (car.redStreak) {
          car.redStreak.visible = showTails && distToPlayer < 135;
          if (car.redStreak.visible) {
            car.redStreak.material.opacity = (car.brakeFlashTimer > 0 ? 0.13 : 0.06) * distAtten;
          }
        }

        const showHeads = showGlow && (car.isOncoming || distToPlayer < 110);
        car.leftHeadSprite.visible = showHeads;
        car.rightHeadSprite.visible = showHeads;
        if (showHeads) {
          const baseHeadScale = car.isOncoming ? 1.12 : 0.72;
          const headScale = (car.headFlashTimer > 0 ? 1.60 : baseHeadScale) * (0.68 + 0.32 * distAtten);
          car.leftHeadSprite.scale.set(headScale, headScale * 0.60, 1);
          car.rightHeadSprite.scale.set(headScale, headScale * 0.60, 1);
          const headBaseOp = car.headFlashTimer > 0 ? 0.62 : (car.isOncoming ? 0.42 : 0.22);
          const headOp = headBaseOp * distAtten * trafficGlowScale;
          car.leftHeadSprite.material.opacity = headOp;
          car.rightHeadSprite.material.opacity = headOp;
        }
        if (car.headStreak) {
          car.headStreak.visible = showGlow && trafficGlowScale > 0.3 && (car.isOncoming || distToPlayer < 95);
          if (car.headStreak.visible) {
            const streakBaseOp = car.headFlashTimer > 0 ? 0.18 : (car.isOncoming ? 0.10 : 0.045);
            car.headStreak.material.opacity = streakBaseOp * distAtten * trafficGlowScale;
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
              showToast(`+${bonus}`, car.isOncoming ? 'amber' : 'cyan');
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
                  }
                } else if (rearEndAhead && closing < 21) {
                  if (!(car.bumpCd > 0)) {
                    car.speed = Math.min(58, Math.max(car.speed + 4, state.speed * 0.92));
                    state.speed = Math.max(3, car.speed - 4.5);
                    car.brakeFlashTimer = 0.9;
                    car.bumpCd = 0.55;
                    state.shake = Math.max(state.shake, 0.85);
                    audioEngine.playImpactBump();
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

        if (car.mesh.position.z > 24 || car.mesh.position.z < -340) {
          spawnTrafficCar(car);
        }
      }

      // 6. Native Telemetry Push (~14Hz)
      const kmhDisplay = Math.round(state.speed * 3.6);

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

      // 7. Render Main Scene
      renderer.render(scene, camera);
    } catch (err) {}
  }

  function nextTick() {
    return new Promise((resolve) => setTimeout(resolve, 16));
  }

  async function bootEngine() {
    try {
      emitLoadProgress(16, 'LOADING ASSETS...');
      await Promise.race([
        assetsLoadedPromise,
        new Promise((resolve) => setTimeout(resolve, 2600))
      ]);
      await nextTick();

      emitLoadProgress(56, 'LOADING ASSETS...');
      prewarmTrafficFleet();
      for (let i = 0; i < TRAFFIC_COUNT; i++) {
        const carObj = {};
        trafficPool.push(carObj);
        spawnTrafficCar(carObj, -44 - i * 34);
      }
      await nextTick();

      emitLoadProgress(62, 'LOADING ASSETS...');
      const bootRec = await loadCarModelAsync('bmw_m5', (frac) => {
        emitLoadProgress(62 + frac * 30, 'LOADING ASSETS...');
      });
      if (bootRec) {
        activateCarRecord(bootRec);
        if (proceduralCarRecord && proceduralCarRecord.wrapper) {
          proceduralCarRecord.wrapper.traverse((o) => {
            if (o.geometry && o.geometry.dispose) o.geometry.dispose();
          });
        }
      }

      emitLoadProgress(95, 'COMPILING SHADERS...');
      await nextTick();
      try {
        const prevExt = playerCarExterior.visible;
        playerCarExterior.visible = true;
        if (typeof renderer.compile === 'function') {
          renderer.compile(scene, camera);
        }
        playerCarExterior.visible = prevExt;
        renderer.render(scene, camera);
      } catch (e) {}

      emitLoadProgress(100, 'READY');
      notifyEvent('cameraView', state.cameraView);
      notifyEvent('ready', '1');
      syncLoopThrottle();
    } catch (e) {
      notifyEvent('cameraView', state.cameraView);
      notifyEvent('ready', '1');
      syncLoopThrottle();
    }
  }

  if (document.readyState === 'complete') {
    bootEngine();
  } else {
    window.addEventListener('load', bootEngine, { once: true });
  }
})();
