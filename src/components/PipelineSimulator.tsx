import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Flame, 
  Droplet, 
  Wrench, 
  Volume2, 
  VolumeX, 
  RefreshCw, 
  Sparkles, 
  AlertTriangle, 
  Cpu, 
  Layers, 
  Award, 
  Thermometer, 
  CheckCircle2, 
  ShieldCheck,
  BookOpen,
  LineChart,
  Target,
  Trophy,
  Zap,
  RotateCcw
} from "lucide-react";

// Immersive Web Audio synthesizer for genuine sound feedback
class RealPlumbingSoundSynthesizer {
  private ctx: AudioContext | null = null;
  private sprayOscSystem: AudioBufferSourceNode | null = null;
  private torchOsc: OscillatorNode | null = null;
  private torchGain: GainNode | null = null;
  private waterGain: GainNode | null = null;
  private ambientHum: OscillatorNode | null = null;
  private humGain: GainNode | null = null;
  public enabled: boolean = false;

  private initCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public startSpray() {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (this.ctx && !this.sprayOscSystem) {
        // Generate real white noise for high-pressure leaks
        const bufferSize = 2 * this.ctx.sampleRate;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = this.ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(950, this.ctx.currentTime);

        this.waterGain = this.ctx.createGain();
        this.waterGain.gain.setValueAtTime(0.06, this.ctx.currentTime);

        whiteNoise.connect(filter);
        filter.connect(this.waterGain);
        this.waterGain.connect(this.ctx.destination);
        whiteNoise.start();
        this.sprayOscSystem = whiteNoise;

        // Add an extra ambient drone for water flowing inside copper pipes
        this.ambientHum = this.ctx.createOscillator();
        this.ambientHum.type = "sine";
        this.ambientHum.frequency.setValueAtTime(60, this.ctx.currentTime); // 60Hz hum

        this.humGain = this.ctx.createGain();
        this.humGain.gain.setValueAtTime(0.012, this.ctx.currentTime);

        this.ambientHum.connect(this.humGain);
        this.humGain.connect(this.ctx.destination);
        this.ambientHum.start();
      }
    } catch (e) {
      console.warn("Audio Context blocked or unsupported:", e);
    }
  }

  public updateSprayVolume(pressure: number, leaking: boolean) {
    if (!this.enabled || !this.ctx || !this.waterGain || !this.humGain) return;
    const targetWater = leaking ? (pressure / 100) * 0.14 : 0;
    const targetHum = pressure > 0 ? (pressure / 100) * 0.02 : 0;
    this.waterGain.gain.setTargetAtTime(targetWater, this.ctx.currentTime, 0.15);
    this.humGain.gain.setTargetAtTime(targetHum, this.ctx.currentTime, 0.2);
  }

  public stopSpray() {
    if (this.sprayOscSystem) {
      try {
        (this.sprayOscSystem as any).stop();
      } catch (e) {}
      this.sprayOscSystem = null;
    }
    if (this.ambientHum) {
      try {
        this.ambientHum.stop();
      } catch (e) {}
      this.ambientHum = null;
    }
  }

  public startTorch() {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (this.ctx) {
        this.torchOsc = this.ctx.createOscillator();
        this.torchOsc.type = "sawtooth";
        this.torchOsc.frequency.setValueAtTime(85, this.ctx.currentTime); // base roar

        const filter = this.ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(220, this.ctx.currentTime);
        filter.Q.setValueAtTime(1.5, this.ctx.currentTime);

        this.torchGain = this.ctx.createGain();
        this.torchGain.gain.setValueAtTime(0.24, this.ctx.currentTime);

        // Sub oscillator for deep rumble
        const lowOsc = this.ctx.createOscillator();
        lowOsc.type = "triangle";
        lowOsc.frequency.setValueAtTime(32, this.ctx.currentTime);
        const lowGain = this.ctx.createGain();
        lowGain.gain.setValueAtTime(0.15, this.ctx.currentTime);
        lowOsc.connect(lowGain);
        lowGain.connect(this.ctx.destination);

        this.torchOsc.connect(filter);
        filter.connect(this.torchGain);
        this.torchGain.connect(this.ctx.destination);
        
        this.torchOsc.start();
        lowOsc.start();

        setTimeout(() => {
          try { lowOsc.stop(); } catch(e) {}
        }, 3000);
      }
    } catch (e) {}
  }

  public stopTorch() {
    if (this.torchOsc) {
      try {
        this.torchOsc.stop();
      } catch (e) {}
      this.torchOsc = null;
    }
  }

  public playClank() {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (this.ctx) {
        const now = this.ctx.currentTime;
        const metalOsc = this.ctx.createOscillator();
        const pitchOsc = this.ctx.createOscillator();
        const clankGain = this.ctx.createGain();

        metalOsc.type = "sawtooth";
        metalOsc.frequency.setValueAtTime(1200, now);
        metalOsc.frequency.exponentialRampToValueAtTime(80, now + 0.14);

        pitchOsc.type = "triangle";
        pitchOsc.frequency.setValueAtTime(150, now);
        pitchOsc.frequency.linearRampToValueAtTime(40, now + 0.18);

        clankGain.gain.setValueAtTime(0.25, now);
        clankGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

        metalOsc.connect(clankGain);
        pitchOsc.connect(clankGain);
        clankGain.connect(this.ctx.destination);

        metalOsc.start(now);
        metalOsc.stop(now + 0.2);
        pitchOsc.start(now);
        pitchOsc.stop(now + 0.2);
      }
    } catch (e) {}
  }

  public playSizzle() {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (this.ctx) {
        const now = this.ctx.currentTime;
        const noiseBufferSize = this.ctx.sampleRate * 0.3; // 300ms scissor sizzle
        const buffer = this.ctx.createBuffer(1, noiseBufferSize, this.ctx.sampleRate);
        const output = buffer.getChannelData(0);
        for (let i = 0; i < noiseBufferSize; i++) {
          output[i] = (Math.random() * 2 - 1) * 0.7;
        }

        const source = this.ctx.createBufferSource();
        source.buffer = buffer;

        const sizzleFilter = this.ctx.createBiquadFilter();
        sizzleFilter.type = "highpass";
        sizzleFilter.frequency.setValueAtTime(2800, now);

        const gainNode = this.ctx.createGain();
        gainNode.gain.setValueAtTime(0.12, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.28);

        source.connect(sizzleFilter);
        sizzleFilter.connect(gainNode);
        gainNode.connect(this.ctx.destination);

        source.start(now);
        source.stop(now + 0.3);
      }
    } catch (e) {}
  }

  public playLevelUp() {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (this.ctx) {
        const now = this.ctx.currentTime;
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 1046.50]; // Beautiful C major arpeggio
        notes.forEach((freq, index) => {
          const osc = this.ctx!.createOscillator();
          const gain = this.ctx!.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + index * 0.1);
          gain.gain.setValueAtTime(0.18, now + index * 0.1);
          gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.1 + 0.4);
          osc.connect(gain);
          gain.connect(this.ctx!.destination);
          osc.start(now + index * 0.1);
          osc.stop(now + index * 0.1 + 0.5);
        });
      }
    } catch(e) {}
  }

  public playSuccess() {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (this.ctx) {
        const now = this.ctx.currentTime;
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const successGain = this.ctx.createGain();

        osc1.type = "triangle";
        osc1.frequency.setValueAtTime(523.25, now); // C5
        osc1.frequency.setValueAtTime(659.25, now + 0.12); // E5
        osc1.frequency.setValueAtTime(783.99, now + 0.24); // G5
        osc1.frequency.setValueAtTime(1046.50, now + 0.36); // C6

        osc2.type = "sine";
        osc2.frequency.setValueAtTime(1046.50, now + 0.36);

        successGain.gain.setValueAtTime(0.2, now);
        successGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

        osc1.connect(successGain);
        osc2.connect(successGain);
        successGain.connect(this.ctx.destination);

        osc1.start(now);
        osc1.stop(now + 1.2);
        osc2.start(now + 0.36);
        osc2.stop(now + 1.2);
      }
    } catch (e) {}
  }
}

const synthInstance = new RealPlumbingSoundSynthesizer();

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  bounceCount: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  gravity?: number;
}

interface SteamCloud {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
}

export default function PipelineSimulator() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Layout tabs
  const [activeTab, setActiveTab] = useState<"simulator" | "manual" | "statistici">("simulator");

  // Core Simulation Parameter states
  const [activeTool, setActiveTool] = useState<"hand" | "torch" | "tape" | "wrench">("hand");
  const [mainValve, setMainValve] = useState(true);
  const [isLeaking, setIsLeaking] = useState(true);
  
  // Interactive gamified tasks
  const [boltTightnessLeft, setBoltTightnessLeft] = useState(25); // Starts loose at 25%
  const [boltTightnessRight, setBoltTightnessRight] = useState(10); // Starts loose at 10%
  const [tempSolderProgress, setTempSolderProgress] = useState(0); // 0 to 100%
  const [tapeWraps, setTapeWraps] = useState(0); // 0 to 5 bandaging steps
  const [repaired, setRepaired] = useState(false);
  const [pressure, setPressure] = useState(55); // Real hydraulic pressure variable
  const [pressureLogs, setPressureLogs] = useState<number[]>([55, 55, 55, 55, 55, 55, 55, 55, 55, 55]);

  // Thermic mechanics
  const [hotGlowAmount, setHotGlowAmount] = useState(0); // glowing orange/red
  const [carbonSoot, setCarbonSoot] = useState(0.1); // burnt soot markings from extreme soldering!

  // Experiential Mastery progression system
  const [xp, setXp] = useState(150);
  const [lastXpGain, setLastXpGain] = useState<{ amount: number; text: string } | null>(null);
  const [levelUpMessage, setLevelUpMessage] = useState<string | null>(null);

  const [audioEnabled, setAudioEnabled] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [alertWarning, setAlertWarning] = useState<string | null>(null);

  // Cursor coordinates
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isMouseDown, setIsMouseDown] = useState(false);

  // Simulation references (bypassing state renders)
  const particlesRef = useRef<Particle[]>([]);
  const sparksRef = useRef<Spark[]>([]);
  const steamRef = useRef<SteamCloud[]>([]);
  const leakPos = { x: 236, y: 110 }; // Joint Coordinates

  // Setup sound synthesizer state
  useEffect(() => {
    synthInstance.enabled = audioEnabled;
    if (audioEnabled) {
      synthInstance.startSpray();
      synthInstance.updateSprayVolume(pressure, isLeaking && !repaired);
    } else {
      synthInstance.stopSpray();
      synthInstance.stopTorch();
    }
  }, [audioEnabled]);

  // Adjust pressure physics according to valve, leak, and bolt tightness!
  useEffect(() => {
    let rawPressure = 0;
    if (mainValve) {
      if (repaired) {
        rawPressure = 85; // Solid pipe holds brilliant design pressure
      } else {
        // Bolt tightness keeps some pressure
        const averageBoltTightness = (boltTightnessLeft + boltTightnessRight) / 200; // 0 to 1
        rawPressure = Math.round(35 + averageBoltTightness * 20); // 35 to 55 PSI based on tightness
      }
    } else {
      rawPressure = 0;
    }
    setPressure(rawPressure);
    synthInstance.updateSprayVolume(rawPressure, isLeaking && !repaired);
  }, [mainValve, repaired, isLeaking, boltTightnessLeft, boltTightnessRight]);

  const awardXp = (amount: number, reason: string) => {
    setXp(prev => {
      const oldXp = prev;
      const newXp = prev + amount;
      
      // Check for level boundary milestones
      const oldLevel = getPlumberRank(oldXp);
      const newLevel = getPlumberRank(newXp);
      
      if (oldLevel !== newLevel) {
        synthInstance.playLevelUp();
        setLevelUpMessage(`FELICITĂRI! Ai fost promovat la gradul de "${newLevel.toUpperCase()}"! Atitudine de lieder!`);
        setTimeout(() => setLevelUpMessage(null), 5500);
      }
      return newXp;
    });

    setLastXpGain({ amount, text: reason });
    setTimeout(() => {
      setLastXpGain(null);
    }, 2800);
  };

  const getPlumberRank = (points: number) => {
    if (points < 250) return "Ucenic Instalator 🛠";
    if (points < 500) return "Tehnician Calificat 🚰";
    if (points < 800) return "Inginer Sisteme Presiune ⭐";
    return "Maestru Autorizat Faraz 👑";
  };

  // Keep a periodic sliding log of hydraulic pressure levels for the live diagnostics graph
  useEffect(() => {
    const tracker = setInterval(() => {
      setPressureLogs(prev => {
        const next = [...prev.slice(1), pressure];
        return next;
      });
    }, 900);
    return () => clearInterval(tracker);
  }, [pressure]);

  // Primary Canvas Fluid, Steam, Soot Render loops
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;

    const render = () => {
      // Background base mesh grid
      ctx.fillStyle = "#0c111a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "rgba(249, 115, 22, 0.03)";
      ctx.lineWidth = 1;
      const grid = 16;
      for (let x = 0; x < canvas.width; x += grid) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += grid) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      const pipeY = 110;
      const pipeHeight = 30;

      // Pipe shadows
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(0, pipeY - 2, canvas.width, pipeHeight + 4);

      // --- BRASS/COPPER MAIN INGRESS PIPE ---
      const copperGrad = ctx.createLinearGradient(0, pipeY, 0, pipeY + pipeHeight);
      copperGrad.addColorStop(0, "#9a3412"); // deep orange burnt copper
      copperGrad.addColorStop(0.35, "#f97316"); // copper highlight
      copperGrad.addColorStop(0.7, "#ea580c");
      copperGrad.addColorStop(1, "#431407"); // deep shadowed underside
      ctx.fillStyle = copperGrad;
      ctx.fillRect(0, pipeY, leakPos.x, pipeHeight);

      // --- ACTIVE JOINT COUPLING (BRONZE FITTING) ---
      const junctionWidth = 38;
      const jx = leakPos.x;
      const brassGrad = ctx.createLinearGradient(jx - 4, pipeY - 6, jx + junctionWidth + 4, pipeY + pipeHeight + 6);
      brassGrad.addColorStop(0, "#854d0e");
      brassGrad.addColorStop(0.4, "#eab308"); // golden metallic joint sleeve
      brassGrad.addColorStop(0.7, "#ca8a04");
      brassGrad.addColorStop(1, "#422006");
      ctx.fillStyle = brassGrad;
      ctx.beginPath();
      ctx.roundRect(jx - 4, pipeY - 7, junctionWidth + 8, pipeHeight + 14, 5);
      ctx.fill();

      // Splitting copper outlet pipe facing down
      const outletX = jx + (junctionWidth / 2) - 9;
      const outletW = 18;
      const outletGrad = ctx.createLinearGradient(outletX, pipeY + pipeHeight, outletX + outletW, pipeY + pipeHeight);
      outletGrad.addColorStop(0, "#c2410c");
      outletGrad.addColorStop(0.5, "#fdba74");
      outletGrad.addColorStop(1, "#7c2d12");
      ctx.fillStyle = outletGrad;
      ctx.fillRect(outletX, pipeY + pipeHeight, outletW, canvas.height - (pipeY + pipeHeight));

      // --- CAST IRON EGRESS PIPE RIGHT ---
      const metalGrad = ctx.createLinearGradient(jx + junctionWidth, pipeY, canvas.width, pipeY + pipeHeight);
      metalGrad.addColorStop(0, "#475569"); // slate gunmetal
      metalGrad.addColorStop(0.3, "#cbd5e1"); // strong highlight
      metalGrad.addColorStop(0.8, "#1e293b"); // body shadow
      metalGrad.addColorStop(1, "#0f172a");
      ctx.fillStyle = metalGrad;
      ctx.fillRect(jx + junctionWidth, pipeY, canvas.width - (jx + junctionWidth), pipeHeight);

      // --- MECHANICAL HEX CONNECTION BOLTS (Tighten elements) ---
      // Left Bolt
      const leftBoltX = jx - 12;
      const boltY = pipeY - 4;
      const boltH = pipeHeight + 8;
      ctx.fillStyle = "#cbd5e1";
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(leftBoltX, boltY, 8, boltH, 2);
      ctx.fill();
      ctx.stroke();

      // Thread lines on bolt left
      ctx.strokeStyle = "rgba(0,0,0,0.5)";
      ctx.lineWidth = 1;
      for (let ty = boltY + 4; ty < boltY + boltH; ty += 5) {
        ctx.beginPath();
        ctx.moveTo(leftBoltX, ty);
        ctx.lineTo(leftBoltX + 8, ty);
        ctx.stroke();
      }

      // Live Interactive Progress Halo for Wrench over LEFT bolt
      if (activeTool === "wrench" && boltTightnessLeft < 100) {
        ctx.strokeStyle = "#eab308";
        ctx.lineWidth = 1.5 + Math.sin(Date.now() / 150) * 0.5;
        ctx.beginPath();
        ctx.arc(leftBoltX + 4, boltY + boltH / 2, 14, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.fillStyle = "#eab308";
        ctx.font = "8px monospace";
        ctx.fillText(`${boltTightnessLeft}%`, leftBoltX - 10, boltY - 4);
      }

      // Right Bolt
      const rightBoltX = jx + junctionWidth + 4;
      ctx.fillStyle = "#cbd5e1";
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(rightBoltX, boltY, 8, boltH, 2);
      ctx.fill();
      ctx.stroke();

      for (let ty = boltY + 4; ty < boltY + boltH; ty += 5) {
        ctx.beginPath();
        ctx.moveTo(rightBoltX, ty);
        ctx.lineTo(rightBoltX + 8, ty);
        ctx.stroke();
      }

      // Live interactive progress halo for Wrench over RIGHT bolt
      if (activeTool === "wrench" && boltTightnessRight < 100) {
        ctx.strokeStyle = "#eab308";
        ctx.lineWidth = 1.5 + Math.sin(Date.now() / 150) * 0.5;
        ctx.beginPath();
        ctx.arc(rightBoltX + 4, boltY + boltH / 2, 14, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "#eab308";
        ctx.font = "8px monospace";
        ctx.fillText(`${boltTightnessRight}%`, rightBoltX - 6, boltY - 4);
      }

      // --- COAGULATED CARBON SOOT DEPOSIT (Torch fire marks) ---
      if (carbonSoot > 0) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
        ctx.globalAlpha = Math.min(0.85, carbonSoot);
        ctx.beginPath();
        // Burnt circular pattern precisely over joint
        ctx.arc(jx + junctionWidth / 2, pipeY + pipeHeight / 2, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }

      // --- INTERNAL HYDRAULIC ACTIVE PARTICLES ---
      if (mainValve && pressure > 0) {
        if (Math.random() < 0.65) {
          particlesRef.current.push({
            x: 0,
            y: pipeY + 4 + Math.random() * (pipeHeight - 8),
            vx: 3 + (pressure / 24),
            vy: 0,
            size: 1 + Math.random() * 2,
            color: "#60a5fa",
            alpha: 0.5,
            life: 0,
            maxLife: 150,
            bounceCount: 0
          });
        }
      }

      // --- WATER SPRAY LEAK RATE CALCULATED BY PSI & BOLT TIGHTNESS ---
      const activeLeakY = pipeY + (pipeHeight / 2);
      const averageBoltLooseFactor = ( (100 - boltTightnessLeft) + (100 - boltTightnessRight) ) / 200; // 0 to 1
      const isSprayEnabled = mainValve && isLeaking && !repaired;

      if (isSprayEnabled) {
        // More loose bolts + more PSI = massive spraying geyser!
        const intensityFactor = (pressure / 55) * averageBoltLooseFactor;
        const dripSpawnCount = Math.ceil(intensityFactor * 4.5);
        
        for (let i = 0; i < dripSpawnCount; i++) {
          particlesRef.current.push({
            x: jx + 18,
            y: activeLeakY,
            // Splattering steep upward parabolic stream coordinates
            vx: (Math.random() - 0.45) * 2 + 0.3,
            vy: -3.5 * intensityFactor - Math.random() * 4.5 * intensityFactor,
            size: 1.5 + Math.random() * 3.5,
            color: Math.random() < 0.3 ? "#e0f2fe" : (Math.random() < 0.75 ? "#38bdf8" : "#0284c7"),
            alpha: 0.9,
            life: 0,
            maxLife: 85 + Math.random() * 35,
            bounceCount: 0
          });
        }
      }

      // Draw and integrate water fluid dynamics
      const activeWd = particlesRef.current;
      for (let i = activeWd.length - 1; i >= 0; i--) {
        const p = activeWd[i];
        p.life++;

        // Free streaming sprayed particles gravity
        const isFreeSpraying = p.y < pipeY || p.y > pipeY + pipeHeight;
        if (isFreeSpraying) {
          p.vy += 0.13; // pull of terrestrial physics
        }

        p.x += p.vx;
        p.y += p.vy;

        // Interaction with the HAND water shield - deflects flow beautifully in high velocity ripples
        const distanceToCursor = Math.hypot(p.x - mousePosition.x, p.y - mousePosition.y);
        if (distanceToCursor < 34) {
          const deltaX = p.x - mousePosition.x;
          const deltaY = p.y - mousePosition.y;
          const theta = Math.atan2(deltaY, deltaX);
          const impactShieldForce = (34 - distanceToCursor) * 0.18;
          
          p.vx += Math.cos(theta) * impactShieldForce;
          p.vy += Math.sin(theta) * impactShieldForce;
          p.color = "#93c5fd"; // foam up into bright white blue

          if (Math.random() < 0.22) {
            // Give XP points for holding dynamic cursor shield over the leaks when pressure is high
            // Max reward throttling to avoid grinding XP infintely!
            if (xp < 1200 && Math.random() < 0.05) {
              awardXp(8, "Scutul Cursorului Activ: Ai deviat jetul de apă presat!");
            }
          }

          // Emit small splash droplets
          if (Math.random() < 0.2) {
            sparksRef.current.push({
              x: p.x,
              y: p.y,
              vx: Math.cos(theta) * 2.5 + (Math.random() - 0.5) * 1.5,
              vy: Math.sin(theta) * 2.5 + (Math.random() - 0.5) * 1.5,
              color: "#f0f9ff",
              size: 1.5,
              alpha: 0.8
            });
          }
        }

        // Vaporization when water hits Red Glow Hot joints
        const distanceToHotCoupling = Math.hypot(p.x - (jx + 18), p.y - activeLeakY);
        if (distanceToHotCoupling < 26 && hotGlowAmount > 0.15) {
          // Instant boiling of water droplets
          if (Math.random() < 0.45) {
            // Push high volume of steam clouds
            steamRef.current.push({
              x: p.x,
              y: p.y,
              vx: (Math.random() - 0.5) * 1.5,
              vy: -1.5 - Math.random() * 2,
              size: 8 + Math.random() * 12,
              alpha: 0.7,
              life: 0,
              maxLife: 45 + Math.random() * 25
            });

            // Sizzle hiss trigger
            if (Math.random() < 0.04) {
              synthInstance.playSizzle();
            }
          }
          // Delete droplet
          activeWd.splice(i, 1);
          continue;
        }

        // Splatter bounce limits
        if (p.y > canvas.height - 10 && p.vy > 0) {
          p.vy = -p.vy * 0.42;
          p.y = canvas.height - 10;
          p.bounceCount++;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * (1 - p.life / p.maxLife);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.life >= p.maxLife || p.bounceCount > 2 || p.x > canvas.width) {
          activeWd.splice(i, 1);
        }
      }
      ctx.globalAlpha = 1.0;

      // --- PROCESS STEAM GENERATION ---
      const activeSteam = steamRef.current;
      for (let k = activeSteam.length - 1; k >= 0; k--) {
        const s = activeSteam[k];
        s.life++;
        
        // Steam buoy up + subtle side turbulence
        s.x += s.vx + Math.sin(s.life * 0.1) * 0.25;
        s.y += s.vy;
        s.size += 0.25; // puffs expand as they rise Upwards
        
        const opacityRatio = 1 - s.life / s.maxLife;
        ctx.fillStyle = "rgba(224, 242, 254, 0.45)"; // Soft sky white blue steam
        ctx.globalAlpha = s.alpha * opacityRatio;
        
        // Draw fluffy soft clouds using radial blends
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();

        if (s.life >= s.maxLife) {
          activeSteam.splice(k, 1);
        }
      }
      ctx.globalAlpha = 1.0;

      // --- TEFLON BANDAGE SEALS ---
      if (tapeWraps > 0) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
        ctx.shadowColor = "#f1f5f9";
        ctx.shadowBlur = 4;
        for (let t = 0; t < tapeWraps; t++) {
          ctx.fillRect(jx + 6 - t, pipeY - 1, 23 + t * 2.5, pipeHeight + 2);
        }
        ctx.shadowBlur = 0;
      }

      // --- THERMAL GLOW RED ACCENTS (INCANDESCENT COLORMAP) ---
      if (hotGlowAmount > 0) {
        ctx.fillStyle = `rgba(239, 68, 68, ${hotGlowAmount * 0.55})`;
        ctx.shadowColor = "#f97316";
        ctx.shadowBlur = 12 * hotGlowAmount;
        ctx.beginPath();
        ctx.arc(jx + 18, activeLeakY, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // --- SPARKS DISCHARGE ---
      const activeSparks = sparksRef.current;
      for (let j = activeSparks.length - 1; j >= 0; j--) {
        const sp = activeSparks[j];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += sp.gravity !== undefined ? sp.gravity : 0.08; // pull down
        sp.alpha -= 0.022;

        ctx.fillStyle = sp.color;
        ctx.globalAlpha = Math.max(0, sp.alpha);
        ctx.shadowColor = sp.color;
        ctx.shadowBlur = 3;
        ctx.fillRect(sp.x, sp.y, sp.size, sp.size);

        if (sp.alpha <= 0) {
          activeSparks.splice(j, 1);
        }
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1.0;

      // Cursor tools tip drawing indicator
      const inGrid = mousePosition.x >= 0 && mousePosition.x <= canvas.width && mousePosition.y >= 0 && mousePosition.y <= canvas.height;
      if (inGrid) {
        if (activeTool === "torch" && isMouseDown) {
          // Dynamic gas flame tip
          const flameRad = ctx.createRadialGradient(mousePosition.x, mousePosition.y, 1, mousePosition.x, mousePosition.y, 20);
          flameRad.addColorStop(0, "#ffffff");
          flameRad.addColorStop(0.2, "rgba(56, 189, 248, 0.95)"); // super-hot neon plasma blue root
          flameRad.addColorStop(0.55, "rgba(249, 115, 22, 0.75)"); // hot outer orange ring
          flameRad.addColorStop(1, "rgba(239, 68, 68, 0)");
          ctx.fillStyle = flameRad;
          ctx.beginPath();
          ctx.arc(mousePosition.x, mousePosition.y, 20, 0, Math.PI * 2);
          ctx.fill();
        } else if (activeTool === "wrench") {
          // Steel ring helper locator
          ctx.strokeStyle = "#eab308";
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.arc(mousePosition.x, mousePosition.y, 14, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          // Standard deflector targeting rings
          ctx.strokeStyle = activeTool === "hand" ? "rgba(96, 165, 250, 0.5)" : "rgba(16, 185, 129, 0.5)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(mousePosition.x, mousePosition.y, 10, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      animFrame = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animFrame);
    };
  }, [mousePosition, activeTool, isMouseDown, isLeaking, mainValve, repaired, pressure, tapeWraps, hotGlowAmount, carbonSoot, boltTightnessLeft, boltTightnessRight]);

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = (e.clientX - rect.left) * (canvas.width / (rect.width || 1));
    const cy = (e.clientY - rect.top) * (canvas.height / (rect.height || 1));
    setMousePosition({ x: cx, y: cy });

    if (isMouseDown) {
      applyCurrentClickEffect(cx, cy);
    }
  };

  const handleCanvasMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsMouseDown(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = (e.clientX - rect.left) * (canvas.width / (rect.width || 1));
    const cy = (e.clientY - rect.top) * (canvas.height / (rect.height || 1));
    setMousePosition({ x: cx, y: cy });

    if (activeTool === "torch" && audioEnabled) {
      synthInstance.startTorch();
    }

    applyCurrentClickEffect(cx, cy);
  };

  const handleCanvasTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.cancelable) e.preventDefault();
    setIsMouseDown(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    if (!touch) return;
    const cx = (touch.clientX - rect.left) * (canvas.width / (rect.width || 1));
    const cy = (touch.clientY - rect.top) * (canvas.height / (rect.height || 1));
    setMousePosition({ x: cx, y: cy });

    if (activeTool === "torch" && audioEnabled) {
      synthInstance.startTorch();
    }

    applyCurrentClickEffect(cx, cy);
  };

  const handleCanvasTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.cancelable) e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    if (!touch) return;
    const cx = (touch.clientX - rect.left) * (canvas.width / (rect.width || 1));
    const cy = (touch.clientY - rect.top) * (canvas.height / (rect.height || 1));
    setMousePosition({ x: cx, y: cy });

    if (isMouseDown) {
      applyCurrentClickEffect(cx, cy);
    }
  };

  const handleCanvasTouchEnd = (e: React.TouchEvent<HTMLCanvasElement>) => {
    setIsMouseDown(false);
    synthInstance.stopTorch();
    setMousePosition({ x: -100, y: -100 });
  };

  const applyCurrentClickEffect = (x: number, y: number) => {
    const activeLeakY = 124;

    // --- WRENCH BOLT INTERACTION ENGINE ---
    if (activeTool === "wrench") {
      const distanceToLeftBolt = Math.hypot(x - 228, y - activeLeakY);
      const distanceToRightBolt = Math.hypot(x - 278, y - activeLeakY);

      if (distanceToLeftBolt < 24 && boltTightnessLeft < 100) {
        // Tighten left bolt incrementally
        setBoltTightnessLeft(prev => {
          const next = Math.min(100, prev + 12);
          if (next === 100) {
            awardXp(80, "Piulița Stângă Strânsă Complet! Presiunea s-a stabilizat un pic.");
          }
          return next;
        });
        synthInstance.playClank();
        
        // Spawn shiny metallic particles
        for (let i = 0; i < 5; i++) {
          sparksRef.current.push({
            x: 228 + (Math.random() - 0.5) * 6,
            y: activeLeakY + (Math.random() - 0.5) * 12,
            vx: (Math.random() - 0.5) * 3,
            vy: (Math.random() - 0.5) * 3 - 1.5,
            color: "#e2e8f0",
            size: 1.5,
            alpha: 1.0
          });
        }
      }

      if (distanceToRightBolt < 24 && boltTightnessRight < 100) {
        // Tighten right bolt
        setBoltTightnessRight(prev => {
          const next = Math.min(100, prev + 12);
          if (next === 100) {
            awardXp(80, "Piulița Dreaptă Strânsă Complet! Scurgerea este acum înfrânată.");
          }
          return next;
        });
        synthInstance.playClank();

        for (let i = 0; i < 5; i++) {
          sparksRef.current.push({
            x: 278 + (Math.random() - 0.5) * 6,
            y: activeLeakY + (Math.random() - 0.5) * 12,
            vx: (Math.random() - 0.5) * 3,
            vy: (Math.random() - 0.5) * 3 - 1.5,
            color: "#e2e8f0",
            size: 1.5,
            alpha: 1.0
          });
        }
      }
      return;
    }

    // --- JOINT SOLDERING / SEALING THERMODYNAMICS ---
    const distanceToLeakJunction = Math.hypot(x - (leakPos.x + 18), y - activeLeakY);
    if (distanceToLeakJunction < 32 && !repaired) {
      if (activeTool === "torch") {
        // IMPORTANT: Educational gamified block
        // If they solder while the main valve is open and pressure is high, the solder is VERY difficult (blocked by cooling spray water!)
        if (mainValve && (boltTightnessLeft < 100 || boltTightnessRight < 100)) {
          setAlertWarning("⚠ Apa rece continuă să țâșnească! Lipești foarte greu. Strânge piulițele cu cheia sau oprește robinetul!");
          
          // Tiny solder increase
          setTempSolderProgress(prev => {
            const next = Math.min(100, prev + 0.25);
            if (next >= 100) {
              executeSolderComplete();
            }
            return next;
          });
        } else {
          // Smooth, proper, fast solder!
          setAlertWarning(null);
          setTempSolderProgress(prev => {
            const next = Math.min(100, prev + 2.5);
            if (next >= 100) {
              executeSolderComplete();
            }
            return next;
          });
        }

        // Apply incandescent heat glow
        setHotGlowAmount(prev => Math.min(1.0, prev + 0.08));
        // Accumulate soot/carbon scars!
        setCarbonSoot(prev => Math.min(1.0, prev + 0.007));

        if (Math.random() < 0.04) {
          synthInstance.playSizzle();
        }

        // Soldering thermal sparks
        for (let i = 0; i < 6; i++) {
          sparksRef.current.push({
            x: x + (Math.random() - 0.5) * 10,
            y: y + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 6,
            vy: (Math.random() - 0.5) * 6 - 3,
            color: Math.random() < 0.3 ? "#fed7aa" : (Math.random() < 0.65 ? "#f97316" : "#fb7185"),
            size: 1.5 + Math.random() * 2,
            alpha: 1.0,
            gravity: 0.12
          });
        }
      } else if (activeTool === "tape") {
        // Apply Teflon Wraps
        setAlertWarning(null);
        if (Math.random() < 0.15) {
          setTapeWraps(prev => {
            const next = Math.min(5, prev + 1);
            if (next === 5) {
              executeTeflonComplete();
            }
            return next;
          });

          // Soft white sparks represent teflon fibers wrapping the steel
          for (let i = 0; i < 6; i++) {
            sparksRef.current.push({
              x: leakPos.x + 18,
              y: activeLeakY + (Math.random() - 0.5) * 16,
              vx: (Math.random() - 0.5) * 1.8,
              vy: (Math.random() - 0.5) * 1.8,
              color: "#ffffff",
              size: 2,
              alpha: 0.8
            });
          }
        }
      }
    }
  };

  const executeSolderComplete = () => {
    setRepaired(true);
    setIsLeaking(false);
    synthInstance.playSuccess();
    awardXp(500, "Sudură Termică Executată Impecabil! Sudură moleculară din cupru finalizată.");
    triggerConfettiEruption("#38bdf8");
  };

  const executeTeflonComplete = () => {
    setRepaired(true);
    setIsLeaking(false);
    synthInstance.playSuccess();
    awardXp(350, "Bandajare Tradițională Etanșă finalizată! Bandă teflon multifilară aplicată.");
    triggerConfettiEruption("#34d399");
  };

  const triggerConfettiEruption = (primaryColor: string) => {
    setShowConfetti(true);
    // Erupt massive victory particle geyser on canvas
    for (let c = 0; c < 70; c++) {
      const theta = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 8;
      sparksRef.current.push({
        x: leakPos.x + 18,
        y: 124,
        vx: Math.cos(theta) * speed,
        vy: Math.sin(theta) * speed - 1.5,
        color: Math.random() < 0.4 ? primaryColor : (Math.random() < 0.7 ? "#eab308" : "#ffffff"),
        size: 2.5 + Math.random() * 3.5,
        alpha: 1.0,
        gravity: 0.05
      });
    }

    setTimeout(() => {
      setShowConfetti(false);
    }, 4500);
  };

  const handleCanvasMouseUp = () => {
    setIsMouseDown(false);
    synthInstance.stopTorch();
  };

  const handleCanvasMouseLeave = () => {
    setIsMouseDown(false);
    synthInstance.stopTorch();
    setMousePosition({ x: -100, y: -100 });
  };

  // Naturally cool down pipes over time
  useEffect(() => {
    const trackingCoolCoil = setInterval(() => {
      setHotGlowAmount(prev => Math.max(0, prev - 0.04));
    }, 100);
    return () => clearInterval(trackingCoolCoil);
  }, []);

  const resetAllSystems = () => {
    setRepaired(false);
    setIsLeaking(true);
    setTempSolderProgress(0);
    setTapeWraps(0);
    setMainValve(true);
    setHotGlowAmount(0);
    setBoltTightnessLeft(25);
    setBoltTightnessRight(10);
    setCarbonSoot(0.15);
    setAlertWarning(null);
    awardXp(10, "Sistem Resetat! Altă încercare, altă oportunitate.");
  };

  return (
    <div className="relative bg-[#0b0f19] border border-white/10 rounded-2xl xs:rounded-3xl sm:rounded-[2.5rem] p-4 sm:p-6 md:p-8 backdrop-blur-2xl shadow-3xl max-w-xl mx-auto w-full z-10 transition-all duration-300 hover:border-brand-orange/40 group overflow-hidden">
      
      {/* Dynamic neon visual accent lines framing the card */}
      <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent"></div>
      <div className="absolute bottom-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-sky-500/20 to-transparent"></div>
      
      {/* Decorative metal rivets */}
      <div className="absolute top-4 left-4 w-1.5 h-1.5 rounded-full bg-slate-700 border border-slate-600 shadow-inner"></div>
      <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-slate-700 border border-slate-600 shadow-inner"></div>
      <div className="absolute bottom-4 left-4 w-1.5 h-1.5 rounded-full bg-slate-700 border border-slate-600 shadow-inner"></div>
      <div className="absolute bottom-4 right-4 w-1.5 h-1.5 rounded-full bg-slate-700 border border-slate-600 shadow-inner"></div>

      {/* Floating dynamic XP popups overlay */}
      <AnimatePresence>
        {lastXpGain && (
          <motion.div 
            initial={{ opacity: 0, y: 15, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15 }}
            className="absolute top-4 right-20 bg-gradient-to-r from-brand-orange to-amber-500 text-brand-dark px-3 py-1.5 rounded-xl font-black text-xs shadow-lg z-30 flex items-center gap-1.5"
          >
            <Zap size={14} className="fill-brand-dark animate-bounce" />
            <span>+{lastXpGain.amount} XP</span>
            <span className="text-[10px] opacity-80 font-medium">({lastXpGain.text})</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Level up full splash */}
      <AnimatePresence>
        {levelUpMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute inset-0 bg-brand-dark/95 backdrop-blur-md z-40 flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="bg-brand-orange text-brand-dark p-4 rounded-3xl mb-4 shadow-xl"
            >
              <Trophy size={48} />
            </motion.div>
            <h3 className="text-3xl font-black tracking-tighter mb-2 italic text-brand-orange">
              PROMOVARE MASTER-RANK!
            </h3>
            <p className="text-white text-base max-w-sm leading-relaxed mb-6 font-semibold">
              {levelUpMessage}
            </p>
            <button 
              type="button"
              onClick={() => setLevelUpMessage(null)}
              className="px-6 py-2.5 bg-white text-brand-dark font-black tracking-widest text-xs uppercase rounded-xl hover:bg-brand-orange transition-all"
            >
              Să Continuăm Jocul!
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simulator Head deck */}
      <div className="flex flex-col gap-4 border-b border-white/5 pb-4 mb-5">
        
        {/* Row 1: Brand & Sound controllers */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-brand-orange/15 border border-brand-orange/40 rounded-xl text-brand-orange relative overflow-hidden">
              <span className="absolute inset-0 bg-brand-orange/10 animate-ping"></span>
              <Cpu size={18} className="relative z-10" />
            </div>
            <div>
              <h4 className="text-white text-xs font-black uppercase tracking-[0.2em] leading-none">Simulator Hidramatic</h4>
              <p className="text-[9px] text-gray-400 font-mono mt-1">SISTEM AUTORIZAT FARAZ PLUMBING v3.0</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button 
              type="button"
              onClick={() => setAudioEnabled(!audioEnabled)}
              className={`p-1.5 px-3 rounded-full text-[9px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                audioEnabled 
                  ? "bg-brand-orange text-brand-dark shadow-[0_0_12px_rgba(249,115,22,0.3)]" 
                  : "bg-white/5 text-gray-400 hover:bg-white/10 border border-white/5"
              }`}
              title="Sunet realist prin sintetizator audio"
            >
              {audioEnabled ? <Volume2 size={11} className="animate-pulse" /> : <VolumeX size={11} />}
              {audioEnabled ? "SUNET ACTIV" : "MUTULIT"}
            </button>

            <button 
              type="button"
              onClick={resetAllSystems}
              className="p-1 px-3 text-[9px] bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 font-black uppercase tracking-widest rounded-full transition-all flex items-center gap-1.5"
            >
              <RotateCcw size={10} /> RESET JOC
            </button>
          </div>
        </div>

        {/* Row 2: Tab selection navigation & XP Rank badge */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pt-1">
          <div className="flex overflow-x-auto whitespace-nowrap bg-slate-900/60 p-1 rounded-xl border border-white/5 scrollbar-none w-full sm:w-auto">
            <button 
              type="button"
              onClick={() => setActiveTab("simulator")}
              className={`px-3 py-1.5 text-[9px] sm:text-[10px] font-black uppercase tracking-wider rounded-lg transition-all shrink-0 ${
                activeTab === "simulator" 
                  ? "bg-brand-orange text-brand-dark shadow-md" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Sandbox
            </button>
            <button 
              type="button"
              onClick={() => setActiveTab("manual")}
              className={`px-3 py-1.5 text-[9px] sm:text-[10px] font-black uppercase tracking-wider rounded-lg transition-all shrink-0 ${
                activeTab === "manual" 
                  ? "bg-brand-orange text-brand-dark shadow-md" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Ghid Ucenic
            </button>
            <button 
              type="button"
              onClick={() => setActiveTab("statistici")}
              className={`px-3 py-1.5 text-[9px] sm:text-[10px] font-black uppercase tracking-wider rounded-lg transition-all shrink-0 ${
                activeTab === "statistici" 
                  ? "bg-brand-orange text-brand-dark shadow-md" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Grafic Presiune
            </button>
          </div>

          {/* XP Rank indicator badge */}
          <div className="bg-slate-900/80 border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2 self-start sm:self-auto shrink-0">
            <Award size={13} className="text-brand-orange animate-pulse" />
            <div className="text-left">
              <span className="text-[10px] text-white font-extrabold block leading-none">{getPlumberRank(xp)}</span>
              <span className="text-[8px] text-gray-400 font-mono block mt-0.5">{xp} XP ACUMULAȚI</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container contents based on Active tab */}
      <div className="space-y-5">
        
        {activeTab === "simulator" && (
          <>
            {/* Status Indicators & Water analog pressure dial */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/40 border border-white/5 p-4 py-3 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-orange/5 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex items-center gap-3 z-10 w-full sm:w-auto">
                <div className="relative flex h-3 w-3 shrink-0">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    repaired ? "bg-emerald-500" : "bg-red-500"
                  }`}></span>
                  <span className={`relative inline-flex rounded-full h-3 w-3 ${
                    repaired ? "bg-emerald-500" : "bg-red-500"
                  }`}></span>
                </div>
                
                <div className="space-y-1 text-left">
                  <span className="text-white font-mono font-extrabold uppercase text-[11px] block tracking-wide">
                    {repaired ? "✓ ETANȘARE INGINEREASCĂ SECURA!" : "⚠ DEPISTATĂ SCURGERE LA COT"}
                  </span>
                  <p className="text-[10px] text-gray-400 font-mono">
                    {repaired 
                      ? "Presiune constantă. Nu există reziduuri sau vapori." 
                      : `Deficiență hidraulică. Se pierd litri de apă direct din flanșă!`
                    }
                  </p>
                  
                  {/* Miniature progress checklists */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className={`text-[8.5px] font-mono px-2 py-0.5 rounded border ${
                      !mainValve ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-slate-800 border-white/5 text-gray-400"
                    }`}>
                      Robinet: {!mainValve ? "OPRIT" : "PORNIT"}
                    </span>
                    <span className={`text-[8.5px] font-mono px-2 py-0.5 rounded border ${
                      (boltTightnessLeft === 100 && boltTightnessRight === 100) ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-slate-800 border-white/5 text-gray-400"
                    }`}>
                      Piulițe: {Math.round((boltTightnessLeft + boltTightnessRight) / 2)}% Strânse
                    </span>
                    <span className={`text-[8.5px] font-mono px-2 py-0.5 rounded border ${
                      repaired ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-slate-800 border-white/5 text-gray-400"
                    }`}>
                      Stare: {repaired ? "REPARAT" : "URGENTĂ"}
                    </span>
                  </div>
                </div>
              </div>

              {/* DYNAMIC METALLIC WATER PRESSURE DIAL GAUGE */}
              <div className="relative z-10 shrink-0 bg-black/60 p-1.5 rounded-2xl border border-white/10 shadow-inner flex items-center justify-center">
                <svg width="76" height="76" viewBox="0 0 100 100" className="overflow-visible">
                  <defs>
                    <radialGradient id="dial-gradient" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#1e293b" />
                      <stop offset="85%" stopColor="#0f172a" />
                      <stop offset="100%" stopColor="#020617" />
                    </radialGradient>
                    <linearGradient id="brass-bezel" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#b45309" />
                      <stop offset="30%" stopColor="#fbbf24" />
                      <stop offset="70%" stopColor="#d97706" />
                      <stop offset="100%" stopColor="#78350f" />
                    </linearGradient>
                    <linearGradient id="glass-lens" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Brass circular Bezel */}
                  <circle cx="50" cy="50" r="47" fill="url(#brass-bezel)" className="drop-shadow-lg" />
                  {/* Glass dial backing */}
                  <circle cx="50" cy="50" r="42" fill="url(#dial-gradient)" stroke="rgba(0,0,0,0.7)" strokeWidth="1.5" />

                  {/* Pressure boundary visual warning arcs */}
                  <path d="M 18.5 70 A 32 32 0 0 1 29.5 29.5" fill="none" stroke="#64748b" strokeWidth="4" />
                  <path d="M 29.5 29.5 A 32 32 0 0 1 70.5 29.5" fill="none" stroke="#10b981" strokeWidth="4" />
                  <path d="M 70.5 29.5 A 32 32 0 0 1 81.5 70" fill="none" stroke="#f43f5e" strokeWidth="4" />

                  {/* Minor Ticks */}
                  {Array.from({ length: 11 }).map((_, i) => {
                    const tickDeg = (i * 10 / 100) * 240 - 120;
                    return (
                      <line
                        key={i}
                        x1="50"
                        y1="12"
                        x2="50"
                        y2={i % 2 === 0 ? "19" : "15"}
                        stroke={i % 2 === 0 ? "#f8fafc" : "#94a3b8"}
                        strokeWidth={i % 2 === 0 ? "1.5" : "1"}
                        transform={`rotate(${tickDeg} 50 50)`}
                      />
                    );
                  })}

                  {/* Dial text marks */}
                  <text x="50" y="65" fill="#64748b" fontSize="7" fontWeight="900" textAnchor="middle" fontFamily="monospace">PSI</text>
                  <text x="50" y="73" fill="#fbbf24" fontSize="6" fontWeight="900" textAnchor="middle" fontFamily="monospace">BARDI CO</text>

                  {/* Indicator micro-LED */}
                  <circle cx="50" cy="80" r="2.5" fill={repaired ? "#10b981" : "#ef4444"} className="animate-pulse" />

                  {/* Dynamic needle with physics transition */}
                  <g style={{
                    transform: `rotate(${(pressure / 100) * 240 - 120}deg)`,
                    transformOrigin: '50px 50px',
                    transition: 'transform 0.5s cubic-bezier(0.2, 1.3, 0.4, 1.1)'
                  }}>
                    <path d="M 48.5 50 L 50 14 L 51.5 50 Z" fill="#ef4444" stroke="#be123c" strokeWidth="0.5" />
                    <line x1="50" y1="50" x2="50" y2="57" stroke="#ef4444" strokeWidth="1.5" />
                  </g>

                  {/* Center bronze spindle caps */}
                  <circle cx="50" cy="50" r="5" fill="#eab308" stroke="#854d0e" strokeWidth="1" />
                  <circle cx="50" cy="50" r="1.5" fill="#ffffff" />

                  <path d="M 14 36 A 36 36 0 0 1 86 36 Z" fill="url(#glass-lens)" opacity="0.18" pointerEvents="none" />
                </svg>
                
                {/* Visual Digital overlay */}
                <div className="absolute -bottom-1.5 bg-slate-900 border border-brand-orange/40 text-brand-orange font-mono text-[8.5px] font-black px-2 py-0.5 rounded shadow-lg pointer-events-none">
                  {pressure} PSI
                </div>
              </div>
            </div>

            {/* Live Interactive Canvas Stage viewport */}
            <div 
              ref={containerRef}
              className="relative bg-[#020612] rounded-[1.8rem] border border-white/10 overflow-hidden flex flex-col items-center justify-center cursor-crosshair group-hover:border-brand-orange/30"
              style={{ height: "220px" }}
            >
              {/* Educational Warning banners */}
              {alertWarning && (
                <div className="absolute top-3 left-3 right-3 bg-amber-600/95 text-white p-2.5 px-3.5 rounded-xl flex items-center gap-2.5 shadow-xl font-semibold text-[10px] uppercase tracking-wide z-10 animate-pulse border border-amber-400/20">
                  <AlertTriangle size={14} className="animate-bounce shrink-0" />
                  <span>{alertWarning}</span>
                </div>
              )}

              {/* Solder Progress Loading Bar Layer */}
              {activeTool === "torch" && tempSolderProgress > 0 && tempSolderProgress < 100 && (
                <div className="absolute bottom-3 left-3 bg-slate-950/90 border border-brand-orange/40 p-2.5 py-1.5 rounded-xl flex items-center gap-2.5 z-20 shadow-md">
                  <Flame size={12} className="text-brand-orange animate-pulse" />
                  <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-brand-orange transition-all duration-100" 
                      style={{ width: `${tempSolderProgress}%` }}
                    ></div>
                  </div>
                  <span className="text-[10px] font-mono text-white font-black">{Math.floor(tempSolderProgress)}% PROGRES</span>
                </div>
              )}

              {/* Teflon wraps count indicator */}
              {activeTool === "tape" && tapeWraps > 0 && tapeWraps < 5 && (
                <div className="absolute bottom-3 left-3 bg-slate-950/90 border border-emerald-400/40 p-2.5 py-1.5 rounded-xl flex items-center gap-2 z-20 shadow-md">
                  <Layers size={12} className="text-emerald-400" />
                  <span className="text-[10px] font-mono text-white font-black">STRATURI TEFLON: <strong>{tapeWraps}/5</strong></span>
                </div>
              )}

              {/* Master Wrench instruction badge */}
              {activeTool === "wrench" && (boltTightnessLeft < 100 || boltTightnessRight < 100) && (
                <div className="absolute top-3 left-3 bg-slate-950/90 border border-amber-400/40 p-2 py-1.5 rounded-xl flex items-center gap-2 z-20 animate-bounce">
                  <Wrench size={11} className="text-amber-400" />
                  <span className="text-[9.5px] font-mono text-white font-black">STRÂNGE PIULIȚELE STÂNGA / DREAPTA!</span>
                </div>
              )}

              {/* HTML canvas frame with full mouse and touch events */}
              <canvas 
                ref={canvasRef}
                width={512}
                height={220}
                className="w-full h-full block touch-none"
                onMouseMove={handleCanvasMouseMove}
                onMouseDown={handleCanvasMouseDown}
                onMouseUp={handleCanvasMouseUp}
                onMouseLeave={handleCanvasMouseLeave}
                onTouchStart={handleCanvasTouchStart}
                onTouchMove={handleCanvasTouchMove}
                onTouchEnd={handleCanvasTouchEnd}
                onTouchCancel={handleCanvasTouchEnd}
              />

              {/* Interactive tutorial guide when starting */}
              {isLeaking && !repaired && !isMouseDown && (
                <div className="absolute bottom-3 left-3 right-3 bg-rose-600/90 text-white p-2.5 px-3.5 rounded-xl flex items-center justify-between shadow-lg z-10 pointer-events-none">
                  <div className="flex items-center gap-2">
                    <AlertTriangle size={13} className="shrink-0 animate-bounce" />
                    <span className="text-[10.5px] font-bold uppercase tracking-wide leading-none">
                      Alege instrumentele pe rând pentru a rezolva avaria!
                    </span>
                  </div>
                  <span className="bg-black/40 text-white rounded text-[8.5px] px-2 py-0.5 uppercase tracking-widest font-black">
                    URGENȚĂ GRAD 1
                  </span>
                </div>
              )}

              {/* Beautiful splash badge on completion */}
              <AnimatePresence>
                {showConfetti && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-emerald-950/95 z-25 flex flex-col items-center justify-center text-center p-6 backdrop-blur-md"
                  >
                    <motion.div 
                      initial={{ scale: 0.5 }}
                      animate={{ scale: [1, 1.2, 1] }}
                      className="bg-emerald-500 text-white rounded-full p-3.5 mb-3 shadow-lg shadow-emerald-500/30"
                    >
                      <CheckCircle2 size={36} />
                    </motion.div>
                    <h5 className="text-white font-black text-sm uppercase tracking-[0.2em] mb-1">
                      ETANȘARE PERFECTĂ REUȘITĂ!
                    </h5>
                    <p className="text-gray-300 text-[10.5px] max-w-sm leading-relaxed mb-4">
                      Ai oprit scurgerea și ai salvat sistemul de la inundare! Un expert adevărat în instalații.
                    </p>
                    <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-1.5 px-3 text-emerald-400 text-[9.5px] font-mono font-black">
                      VALORIFICATĂ CU SUCCES • XP DEBLOCAT
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

             {/* Multitool Controller Selector layout */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              
              {/* Tool 1: Hands (Deflector) */}
              <button 
                type="button"
                onClick={() => {
                  setActiveTool("hand");
                  setAlertWarning(null);
                }}
                className={`p-2.5 sm:p-3 rounded-2xl flex flex-col items-center justify-center text-center transition-all cursor-pointer border ${
                  activeTool === "hand" 
                    ? "bg-blue-500/10 border-blue-400 text-blue-400 shadow-[0_0_12px_rgba(56,189,248,0.2)]" 
                    : "bg-white/5 border-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
                }`}
              >
                <Droplet size={18} className="mb-1" />
                <span className="text-[10px] font-black uppercase tracking-wider">Deviază Apa</span>
                <span className="text-[8px] text-gray-400 font-mono mt-0.5 line-clamp-1 sm:line-clamp-none">Scut din cursor</span>
              </button>

              {/* Tool 2: Heavy Wrench (Tightener bolting) */}
              <button 
                type="button"
                disabled={repaired}
                onClick={() => {
                  setActiveTool("wrench");
                  setAlertWarning(null);
                }}
                className={`p-2.5 sm:p-3 rounded-2xl flex flex-col items-center justify-center text-center transition-all border ${
                  repaired 
                    ? "opacity-30 cursor-not-allowed border-white/5 bg-white/5" 
                    : activeTool === "wrench" 
                      ? "bg-amber-500/10 border-amber-400 text-amber-400 shadow-[0_0_12px_rgba(234,179,8,0.2)]" 
                      : "bg-white/5 border-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
                }`}
              >
                <Wrench size={18} className="mb-1" />
                <span className="text-[10px] font-black uppercase tracking-wider">Cheie Fixă</span>
                <span className="text-[8px] text-gray-400 font-mono mt-0.5 line-clamp-1 sm:line-clamp-none">Strânge piulițele</span>
              </button>

              {/* Tool 3: Blowtorch (Incandescent soldered/brazed) */}
              <button 
                type="button"
                disabled={repaired}
                onClick={() => {
                  setActiveTool("torch");
                  setTapeWraps(0); 
                  setAlertWarning(null);
                }}
                className={`p-2.5 sm:p-3 rounded-2xl flex flex-col items-center justify-center text-center transition-all border ${
                  repaired 
                    ? "opacity-30 cursor-not-allowed border-white/5 bg-white/5" 
                    : activeTool === "torch" 
                      ? "bg-orange-500/10 border-orange-450 text-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.2)]" 
                      : "bg-white/5 border-white/5 hover:bg-white/10 text-gray-440 hover:text-white"
                }`}
              >
                <Flame size={18} className="mb-1 animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-wider">Arzător Gaz</span>
                <span className="text-[8px] text-gray-400 font-mono mt-0.5 line-clamp-1 sm:line-clamp-none">Lipire termică</span>
              </button>

              {/* Tool 4: Teflon Bandage */}
              <button 
                type="button"
                disabled={repaired}
                onClick={() => {
                  setActiveTool("tape");
                  setTempSolderProgress(0);
                  setAlertWarning(null);
                }}
                className={`p-2.5 sm:p-3 rounded-2xl flex flex-col items-center justify-center text-center transition-all border ${
                  repaired 
                    ? "opacity-30 cursor-not-allowed border-white/5 bg-white/5" 
                    : activeTool === "tape" 
                      ? "bg-emerald-500/10 border-emerald-450 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.2)]" 
                      : "bg-white/5 border-white/5 hover:bg-white/10 text-gray-440 hover:text-white"
                }`}
              >
                <Layers size={18} className="mb-1" />
                <span className="text-[10px] font-black uppercase tracking-wider">Bandă Teflon</span>
                <span className="text-[8px] text-gray-400 font-mono mt-0.5 line-clamp-1 sm:line-clamp-none">Bandaj sigilat</span>
              </button>

            </div>

            {/* Valve Controller and instructional footer */}
            <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3.5 text-left">
                <div className={`p-2.5 rounded-xl border transition-all ${
                  mainValve 
                    ? "bg-amber-500/15 border-amber-400/40 text-amber-400 animate-pulse" 
                    : "bg-slate-800 border-white/10 text-gray-400"
                }`}>
                  <Wrench size={18} />
                </div>
                <div>
                  <h5 className="text-white text-[11px] font-black uppercase tracking-wider leading-none mb-1">Robinet Central de Ingress</h5>
                  <p className="text-gray-400 text-[9px] font-mono">
                    {mainValve 
                      ? "⚠ PRESIUNE ACTIVĂ LA INTRARE. OPREȘTE PENTRU REPARARE COMODĂ!" 
                      : "✓ DEBIT OPRIT. POȚI SUDA RAPID FĂRĂ INFLUENȚA APEI RECI."
                    }
                  </p>
                </div>
              </div>

              <button 
                type="button"
                onClick={() => {
                  setMainValve(!mainValve);
                  awardXp(15, mainValve ? "Ai sistat debitul principal!" : "Ai pornit debitul principal!");
                }}
                className={`w-full sm:w-auto text-[10px] font-black uppercase py-2 px-4 rounded-xl transition-all tracking-wider shrink-0 cursor-pointer ${
                  mainValve 
                    ? "bg-amber-500 hover:bg-amber-600 text-brand-dark shadow-[0_4px_14px_rgba(245,158,11,0.2)]" 
                    : "bg-emerald-500 hover:bg-emerald-650 text-brand-dark font-extrabold"
                }`}
              >
                {mainValve ? "OPREȘTE ROBINETUL" : "PORNEȘTE ROBINETUL"}
              </button>
            </div>
          </>
        )}

        {/* TAB 2: Apprenticeship Manual Info Panel */}
        {activeTab === "manual" && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-left space-y-4 bg-slate-900/40 border border-white/5 p-5 rounded-3xl"
          >
            <div className="flex items-center gap-2 border-b border-white/5 pb-2.5">
              <BookOpen size={16} className="text-brand-orange" />
              <h5 className="text-white text-xs font-black uppercase tracking-wider">CURS INSTALARE ETANȘĂ • GHIDUL PRO</h5>
            </div>

            <p className="text-gray-300 text-xs leading-relaxed">
              Bine ai venit în curriculumul de instruire al echipei noastre! Pentru a obține un scor de trecere de <strong className="text-brand-orange">1000 XP</strong> și titlul de <strong>Maestru Instalator Faraz</strong>, urmează următorul protocol ingineresc în simulator:
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="bg-slate-900/60 p-3 rounded-2xl border border-white/5 flex gap-3">
                <span className="text-brand-orange font-mono font-black text-xs bg-brand-orange/10 w-6 h-6 rounded-full flex items-center justify-center shrink-0">1</span>
                <div>
                  <h6 className="text-white text-[11px] font-black uppercase tracking-wider mb-0.5">Sistarea Debitului General de Apă</h6>
                  <p className="text-gray-400 text-[10px] leading-relaxed">
                    Instalarea pe țevi cu presiune ridicată este extrem de ineficientă. Folosește butonul <strong className="text-brand-orange">OPREȘTE ROBINETUL</strong> înainte de a lipi metalul cu foc pentru a preveni vaporizarea instantanee.
                  </p>
                </div>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-2xl border border-white/5 flex gap-3">
                <span className="text-brand-orange font-mono font-black text-xs bg-brand-orange/10 w-6 h-6 rounded-full flex items-center justify-center shrink-0">2</span>
                <div>
                  <h6 className="text-white text-[11px] font-black uppercase tracking-wider mb-0.5">Strângerea Mecanică (Cheia Fixă)</h6>
                  <p className="text-gray-400 text-[10px] leading-relaxed">
                    Flanșele din bronz tind să se detașeze. Selectează cheia fixă (<strong className="text-brand-orange">Cheie Fixă</strong>) și apasă pe flanșele luminate pentru a le strânge complet la 100%. Astfel reduci considerabil debitul scurgerilor.
                  </p>
                </div>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-2xl border border-white/5 flex gap-3">
                <span className="text-brand-orange font-mono font-black text-xs bg-brand-orange/10 w-6 h-6 rounded-full flex items-center justify-center shrink-0">3</span>
                <div>
                  <h6 className="text-white text-[11px] font-black uppercase tracking-wider mb-0.5">Lipirea Termică vs. Bandă Teflon</h6>
                  <p className="text-gray-400 text-[10px] leading-relaxed">
                    Folosește <strong className="text-brand-orange">Arzătorul de Gaz</strong> direct pe cotul scurgerii pentru a suda cupru sau bandajează complet cu <strong className="text-brand-orange">Bandă Teflon</strong> pentru a asigura sigilarea ermetică permanentă!
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-brand-orange/5 border border-brand-orange/20 p-3 rounded-2xl flex items-center gap-3.5">
              <ShieldCheck size={20} className="text-brand-orange shrink-0 animate-pulse" />
              <p className="text-gray-300 text-[9.5px] leading-normal font-medium">
                <strong>SECRETUL INTEGRITĂȚII:</strong> Realizarea sudurii pe țevi sub presiune nominală ridicată va consuma mai mult gaz și va elibera steam dăunător. Întotdeauna pregătește fitingul prin bolțuire mecanică!
              </p>
            </div>
          </motion.div>
        )}

        {/* TAB 3: Diagnostic Pressure chart SVG plot */}
        {activeTab === "statistici" && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-left space-y-4 bg-slate-900/40 border border-white/5 p-5 rounded-3xl"
          >
            <div className="flex items-center gap-2 border-b border-white/5 pb-2.5">
              <LineChart size={16} className="text-indigo-400" />
              <h5 className="text-white text-xs font-black uppercase tracking-wider">MONITORIZARE TELEMETRIE DIRECTĂ • HYDRAULIC LOGS</h5>
            </div>

            <p className="text-gray-400 text-[10.5px] leading-relaxed">
              Telemetrie hidraulică în timp real captată direct de la traductorul Faraz Sensor Pro plasat pe cotul secundar. Monitorizează fluctuațiile de presiune în timpul intervențiilor active.
            </p>

            {/* SVG Sparkline plotting dynamic pressure Logs */}
            <div className="bg-black/80 rounded-2xl p-4 border border-white/10 relative">
              <div className="absolute top-2 right-3 text-[8px] font-mono text-gray-500 uppercase">
                SCURGERE DE BIT: <strong className={repaired ? "text-emerald-400" : "text-red-400"}>{repaired ? "0 ml/min" : "3450 ml/min"}</strong>
              </div>

              {/* Draw custom SVG chart lines */}
              <svg viewBox="0 0 300 100" className="w-full h-28 overflow-visible">
                {/* Horizontal reference grids */}
                <line x1="0" y1="15" x2="300" y2="15" stroke="rgba(255,255,255,0.05)" strokeDasharray="3,3" />
                <line x1="0" y1="50" x2="300" y2="50" stroke="rgba(255,255,255,0.05)" strokeDasharray="3,3" />
                <line x1="0" y1="85" x2="300" y2="85" stroke="rgba(255,255,255,0.05)" strokeDasharray="3,3" />

                {/* Y-Axes markers */}
                <text x="5" y="19" fill="#475569" fontSize="6.5" fontFamily="monospace">95 PSI</text>
                <text x="5" y="54" fill="#475569" fontSize="6.5" fontFamily="monospace">50 PSI</text>
                <text x="5" y="89" fill="#475569" fontSize="6.5" fontFamily="monospace">0 PSI</text>

                {/* Draw main line chart using coordinate calculations based on logs */}
                {pressureLogs.length > 1 && (
                  <path
                    d={pressureLogs.map((val, idx) => {
                      const totalSteps = pressureLogs.length - 1;
                      const cx = (idx / totalSteps) * 280 + 15;
                      // Max scale maps val from 0 to 120 PSI
                      const cy = 100 - (val / 110) * 85 - 8;
                      return `${idx === 0 ? "M" : "L"} ${cx} ${cy}`;
                    }).join(" ")}
                    fill="none"
                    stroke={repaired ? "#10b981" : "#fb7185"}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-all duration-300"
                  />
                )}

                {/* Draw glowing grid point anchors to simulate high-fidelity dashboard */}
                {pressureLogs.map((val, idx) => {
                  const totalSteps = pressureLogs.length - 1;
                  const cx = (idx / totalSteps) * 280 + 15;
                  const cy = 100 - (val / 110) * 85 - 8;
                  const isCurrent = idx === pressureLogs.length - 1;
                  return (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r={isCurrent ? "4" : "2"}
                      fill={isCurrent ? "#fb7185" : "#6366f1"}
                      className={isCurrent ? "animate-ping" : ""}
                    />
                  );
                })}
              </svg>

              <div className="flex justify-between items-center text-[8.5px] font-mono text-gray-450 mt-1 px-1">
                <span>ACUM 10 SECUNDE</span>
                <span>ACUM 5 SECUNDE</span>
                <span className="text-brand-orange">DURATĂ TIMP REAL</span>
              </div>
            </div>

            {/* Diagnostic system status output log */}
            <div className="bg-slate-900 border border-white/5 rounded-2xl p-4 space-y-2">
              <h6 className="text-[10px] text-white font-black uppercase tracking-wider">Rapoarte Diagnostic Tehnic:</h6>
              <div className="font-mono text-[9px] text-gray-400 space-y-1">
                <p>• Presiune curentă sistem: <span className="text-white font-bold">{pressure} PSI</span></p>
                <p>• Piulițe fixare: <span className="text-white font-bold">Stânga ({boltTightnessLeft}%) | Dreapta ({boltTightnessRight}%)</span></p>
                <p>• Temperatura flanșei: <span className="text-bold text-orange-400">{Math.round(hotGlowAmount * 180 + 20)} °C</span></p>
                <p>• Status etanșeitate fiting: <span className={repaired ? "text-emerald-400" : "text-rose-400 animate-pulse font-bold"}>
                  {repaired ? "✓ CONFORMĂ - ZERO PIERDERI" : "⚠ INSTABILĂ - PRESIUNE DEZALINIATĂ"}
                </span></p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Quality Certificate Footnote Block */}
        <div className="bg-brand-orange/5 border border-brand-orange/20 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="p-2 bg-brand-orange/15 rounded-xl text-brand-orange shrink-0">
              <Award size={16} />
            </div>
            <div>
              <h5 className="text-white text-[11px] font-black uppercase tracking-wider leading-none mb-1">Avem grijă de urgențele tale</h5>
              <p className="text-gray-400 text-[9.5px]">Ingineri autorizați la dispoziția ta în maximum 60 de minute.</p>
            </div>
          </div>
          <a 
            href="tel:+4070000000"
            className="w-full sm:w-auto text-[10px] font-black uppercase bg-brand-orange text-brand-dark py-2.5 px-4 rounded-xl hover:bg-brand-orange/90 transition-all tracking-wider shrink-0 cursor-pointer text-center"
          >
            Sună Acum
          </a>
        </div>

      </div>

    </div>
  );
}
