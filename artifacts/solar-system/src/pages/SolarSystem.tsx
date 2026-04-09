import React, { useRef, useEffect, useState, useCallback } from "react";

const PLANETS = [
  {
    name: "Mercury",
    radius: 5,
    orbitRadius: 80,
    color: "#b5b5b5",
    speed: 4.7,
    description: "Closest planet to the Sun. Virtually no atmosphere, causing extreme temperature swings from −180°C at night to 430°C by day.",
    fact: "A year lasts just 88 Earth days",
    moons: 0,
    type: "Rocky / Terrestrial",
    diameter: "4,879 km",
    atmosphere: [
      { gas: "Oxygen", pct: "42%" },
      { gas: "Sodium", pct: "29%" },
      { gas: "Hydrogen", pct: "22%" },
      { gas: "Helium", pct: "6%" },
      { gas: "Other", pct: "1%" },
    ],
    distanceFromSun: "57.9 million km",
    orbitalPeriod: "88 Earth days",
  },
  {
    name: "Venus",
    radius: 9,
    orbitRadius: 130,
    color: "#e8cda0",
    speed: 3.5,
    description: "The hottest planet despite not being the closest to the Sun. Its dense CO₂ atmosphere creates a runaway greenhouse effect.",
    fact: "Surface temp: 465°C — hotter than Mercury",
    moons: 0,
    type: "Rocky / Terrestrial",
    diameter: "12,104 km",
    atmosphere: [
      { gas: "Carbon Dioxide", pct: "96.5%" },
      { gas: "Nitrogen", pct: "3.5%" },
      { gas: "Sulfur Dioxide", pct: "trace" },
      { gas: "Argon", pct: "trace" },
    ],
    distanceFromSun: "108.2 million km",
    orbitalPeriod: "225 Earth days",
  },
  {
    name: "Earth",
    radius: 10,
    orbitRadius: 185,
    color: "#4fa3e0",
    speed: 2.98,
    description: "Our home world and the only known planet to harbor life. 71% of its surface is covered by liquid water.",
    fact: "The only planet not named after a god",
    moons: 1,
    type: "Rocky / Terrestrial",
    diameter: "12,742 km",
    atmosphere: [
      { gas: "Nitrogen", pct: "78.1%" },
      { gas: "Oxygen", pct: "20.9%" },
      { gas: "Argon", pct: "0.93%" },
      { gas: "Carbon Dioxide", pct: "0.04%" },
      { gas: "Water Vapor", pct: "variable" },
    ],
    distanceFromSun: "149.6 million km",
    orbitalPeriod: "365.25 days",
  },
  {
    name: "Mars",
    radius: 7,
    orbitRadius: 245,
    color: "#c1440e",
    speed: 2.41,
    description: "The Red Planet gets its color from iron oxide (rust) on its surface. Home to Olympus Mons, the tallest volcano in the solar system at 22 km high.",
    fact: "Olympus Mons is 3× taller than Everest",
    moons: 2,
    type: "Rocky / Terrestrial",
    diameter: "6,779 km",
    atmosphere: [
      { gas: "Carbon Dioxide", pct: "95.3%" },
      { gas: "Nitrogen", pct: "2.7%" },
      { gas: "Argon", pct: "1.6%" },
      { gas: "Oxygen", pct: "0.13%" },
      { gas: "Carbon Monoxide", pct: "0.08%" },
    ],
    distanceFromSun: "227.9 million km",
    orbitalPeriod: "687 Earth days",
  },
  {
    name: "Jupiter",
    radius: 22,
    orbitRadius: 330,
    color: "#c88b3a",
    speed: 1.31,
    secondColor: "#d4a96a",
    description: "The largest planet — 1,300 Earths could fit inside it. Its Great Red Spot is a storm wider than Earth that has raged for over 350 years.",
    fact: "Its storm has raged for 350+ years",
    moons: 95,
    type: "Gas Giant",
    diameter: "139,820 km",
    atmosphere: [
      { gas: "Hydrogen", pct: "89%" },
      { gas: "Helium", pct: "10%" },
      { gas: "Methane", pct: "0.3%" },
      { gas: "Ammonia", pct: "0.026%" },
      { gas: "Water", pct: "trace" },
    ],
    distanceFromSun: "778.5 million km",
    orbitalPeriod: "11.9 Earth years",
  },
  {
    name: "Saturn",
    radius: 18,
    orbitRadius: 420,
    color: "#e4d191",
    speed: 0.97,
    hasRings: true,
    description: "Famous for its stunning ring system spanning 282,000 km, made of ice chunks and rock. It is the least dense planet — it would float on water.",
    fact: "Least dense planet — would float on water",
    moons: 146,
    type: "Gas Giant",
    diameter: "116,460 km",
    atmosphere: [
      { gas: "Hydrogen", pct: "96.3%" },
      { gas: "Helium", pct: "3.25%" },
      { gas: "Methane", pct: "0.45%" },
      { gas: "Ammonia", pct: "0.0125%" },
      { gas: "Ethane", pct: "trace" },
    ],
    distanceFromSun: "1.43 billion km",
    orbitalPeriod: "29.5 Earth years",
  },
  {
    name: "Uranus",
    radius: 13,
    orbitRadius: 510,
    color: "#7de8e8",
    speed: 0.68,
    description: "An ice giant that rotates on its side with an axial tilt of 98°. Its blue-green color comes from methane absorbing red light.",
    fact: "Rotates at 98° — essentially rolling around the Sun",
    moons: 28,
    type: "Ice Giant",
    diameter: "50,724 km",
    atmosphere: [
      { gas: "Hydrogen", pct: "82.5%" },
      { gas: "Helium", pct: "15.2%" },
      { gas: "Methane", pct: "2.3%" },
      { gas: "Ammonia", pct: "trace" },
      { gas: "Water Ice", pct: "trace" },
    ],
    distanceFromSun: "2.87 billion km",
    orbitalPeriod: "84 Earth years",
  },
  {
    name: "Neptune",
    radius: 12,
    orbitRadius: 590,
    color: "#3f54ba",
    speed: 0.54,
    description: "The windiest planet with supersonic winds reaching 2,100 km/h. Its vivid blue color comes from methane in its deep atmosphere.",
    fact: "Takes 165 Earth years to orbit the Sun",
    moons: 16,
    type: "Ice Giant",
    diameter: "49,244 km",
    atmosphere: [
      { gas: "Hydrogen", pct: "80%" },
      { gas: "Helium", pct: "19%" },
      { gas: "Methane", pct: "1.5%" },
      { gas: "Ammonia", pct: "trace" },
      { gas: "Water Ice", pct: "trace" },
    ],
    distanceFromSun: "4.5 billion km",
    orbitalPeriod: "165 Earth years",
  },
];

type Planet = typeof PLANETS[number];

interface State {
  paused: boolean;
  speedMult: number;
  selected: string | null;
  time: number;
  zoom: number;
  panX: number;
  panY: number;
  angles: number[];
}

function drawGlowCircle(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string, glowSize = 20, glowOpacity = 0.3) {
  const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, r + glowSize);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.6, color);
  gradient.addColorStop(1, "transparent");
  ctx.beginPath();
  ctx.arc(cx, cy, r + glowSize, 0, Math.PI * 2);
  ctx.fillStyle = gradient;
  ctx.globalAlpha = glowOpacity;
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawStars(ctx: CanvasRenderingContext2D, w: number, h: number, stars: { x: number; y: number; r: number; a: number }[]) {
  ctx.save();
  for (const s of stars) {
    ctx.beginPath();
    ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${s.a})`;
    ctx.fill();
  }
  ctx.restore();
}

function usePersistentStars(count = 300) {
  return useRef(
    Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.2 + 0.2,
      a: Math.random() * 0.8 + 0.2,
    }))
  ).current;
}

export default function SolarSystem() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<State>({
    paused: false,
    speedMult: 1,
    selected: null,
    time: 0,
    zoom: 0.65,
    panX: 0,
    panY: 0,
    angles: PLANETS.map(() => Math.random() * Math.PI * 2),
  });
  const stars = usePersistentStars(350);
  const animRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  const [ui, setUi] = useState({
    paused: false,
    speedMult: 1,
    selected: null as string | null,
    zoom: 0.65,
  });

  const syncUi = useCallback(() => {
    const s = stateRef.current;
    setUi({ paused: s.paused, speedMult: s.speedMult, selected: s.selected, zoom: s.zoom });
  }, []);

  const setPaused = (v: boolean) => { stateRef.current.paused = v; syncUi(); };
  const setSpeed = (v: number) => { stateRef.current.speedMult = v; syncUi(); };
  const setSelected = (name: string | null) => { stateRef.current.selected = name; syncUi(); };
  const setZoom = (v: number) => { stateRef.current.zoom = Math.max(0.2, Math.min(2.5, v)); syncUi(); };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (timestamp: number) => {
      const delta = Math.min((timestamp - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = timestamp;

      const s = stateRef.current;
      if (!s.paused) {
        s.time += delta;
        for (let i = 0; i < PLANETS.length; i++) {
          s.angles[i] += PLANETS[i].speed * s.speedMult * delta * 0.1;
        }
      }

      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = "#020818";
      ctx.fillRect(0, 0, W, H);

      drawStars(ctx, W, H, stars);

      ctx.save();
      const cx = W / 2 + s.panX;
      const cy = H / 2 + s.panY;
      ctx.translate(cx, cy);
      ctx.scale(s.zoom, s.zoom);

      for (const p of PLANETS) {
        ctx.beginPath();
        ctx.arc(0, 0, p.orbitRadius, 0, Math.PI * 2);
        ctx.strokeStyle = s.selected === p.name ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.06)";
        ctx.lineWidth = s.selected === p.name ? 1.5 : 0.8;
        ctx.stroke();
      }

      // --- Sun ---
      const pulse = 1 + Math.sin(s.time * 1.4) * 0.018;
      const sunR = 34 * pulse;

      // Outermost diffuse corona
      const coronaOuter = ctx.createRadialGradient(0, 0, sunR * 0.5, 0, 0, 160);
      coronaOuter.addColorStop(0, "rgba(255,180,30,0.18)");
      coronaOuter.addColorStop(0.4, "rgba(255,100,0,0.07)");
      coronaOuter.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(0, 0, 160, 0, Math.PI * 2);
      ctx.fillStyle = coronaOuter;
      ctx.fill();

      // Mid glow
      const sunGlowGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 100);
      sunGlowGrad.addColorStop(0, "rgba(255,220,60,0.55)");
      sunGlowGrad.addColorStop(0.45, "rgba(255,140,0,0.22)");
      sunGlowGrad.addColorStop(0.75, "rgba(255,80,0,0.07)");
      sunGlowGrad.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(0, 0, 100, 0, Math.PI * 2);
      ctx.fillStyle = sunGlowGrad;
      ctx.fill();

      // Animated corona rays
      const numRays = 16;
      const rayAngleOffset = s.time * 0.12;
      ctx.save();
      ctx.globalAlpha = 0.18;
      for (let ri = 0; ri < numRays; ri++) {
        const a = (ri / numRays) * Math.PI * 2 + rayAngleOffset;
        const len = sunR * (2.2 + Math.sin(s.time * 0.9 + ri * 1.3) * 0.6);
        const w = sunR * 0.22;
        ctx.save();
        ctx.rotate(a);
        const rayGrad = ctx.createLinearGradient(sunR * 0.9, 0, sunR * 0.9 + len, 0);
        rayGrad.addColorStop(0, "rgba(255,210,60,0.85)");
        rayGrad.addColorStop(0.4, "rgba(255,140,0,0.4)");
        rayGrad.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.moveTo(sunR * 0.9, -w * 0.5);
        ctx.lineTo(sunR * 0.9 + len, 0);
        ctx.lineTo(sunR * 0.9, w * 0.5);
        ctx.closePath();
        ctx.fillStyle = rayGrad;
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // Secondary slower rays offset for depth
      const numRays2 = 10;
      const rayAngleOffset2 = s.time * -0.07 + Math.PI / numRays2;
      ctx.save();
      ctx.globalAlpha = 0.1;
      for (let ri = 0; ri < numRays2; ri++) {
        const a = (ri / numRays2) * Math.PI * 2 + rayAngleOffset2;
        const len = sunR * (1.6 + Math.sin(s.time * 1.2 + ri * 0.9) * 0.4);
        const w = sunR * 0.28;
        ctx.save();
        ctx.rotate(a);
        const rayGrad2 = ctx.createLinearGradient(sunR * 0.95, 0, sunR * 0.95 + len, 0);
        rayGrad2.addColorStop(0, "rgba(255,240,120,0.9)");
        rayGrad2.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.moveTo(sunR * 0.95, -w * 0.4);
        ctx.lineTo(sunR * 0.95 + len, 0);
        ctx.lineTo(sunR * 0.95, w * 0.4);
        ctx.closePath();
        ctx.fillStyle = rayGrad2;
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // Sun body
      const sunGrad = ctx.createRadialGradient(-sunR * 0.25, -sunR * 0.25, 0, 0, 0, sunR);
      sunGrad.addColorStop(0, "#fffbe0");
      sunGrad.addColorStop(0.25, "#ffe566");
      sunGrad.addColorStop(0.55, "#FDB813");
      sunGrad.addColorStop(0.8, "#FF8C00");
      sunGrad.addColorStop(1, "#cc4400");
      ctx.beginPath();
      ctx.arc(0, 0, sunR, 0, Math.PI * 2);
      ctx.fillStyle = sunGrad;
      ctx.fill();

      // Surface shimmer
      ctx.save();
      ctx.globalAlpha = 0.12 + Math.sin(s.time * 2.1) * 0.04;
      const shimmerGrad = ctx.createRadialGradient(-sunR * 0.3, -sunR * 0.3, 0, 0, 0, sunR);
      shimmerGrad.addColorStop(0, "rgba(255,255,220,1)");
      shimmerGrad.addColorStop(0.5, "transparent");
      ctx.beginPath();
      ctx.arc(0, 0, sunR, 0, Math.PI * 2);
      ctx.fillStyle = shimmerGrad;
      ctx.fill();
      ctx.restore();

      if (s.selected === "Sun") {
        ctx.beginPath();
        ctx.arc(0, 0, sunR + 4, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,230,100,0.75)";
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      for (let i = 0; i < PLANETS.length; i++) {
        const p = PLANETS[i];
        const angle = s.angles[i];
        const px = Math.cos(angle) * p.orbitRadius;
        const py = Math.sin(angle) * p.orbitRadius;
        const isSelected = s.selected === p.name;

        if (isSelected) {
          drawGlowCircle(ctx, px, py, p.radius, p.color, p.radius * 1.8, 0.35);
        }

        if (p.hasRings) {
          ctx.save();
          ctx.translate(px, py);
          ctx.scale(1, 0.35);
          ctx.beginPath();
          ctx.arc(0, 0, p.radius * 2.1, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(196,168,114,0.55)";
          ctx.lineWidth = p.radius * 0.7;
          ctx.stroke();
          ctx.restore();
        }

        if ((p as any).secondColor) {
          const bGrad = ctx.createLinearGradient(px - p.radius, py, px + p.radius, py);
          bGrad.addColorStop(0, p.color);
          bGrad.addColorStop(0.4, p.color);
          bGrad.addColorStop(0.6, (p as any).secondColor);
          bGrad.addColorStop(1, (p as any).secondColor);
          ctx.beginPath();
          ctx.arc(px, py, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = bGrad;
          ctx.fill();
        } else {
          const pGrad = ctx.createRadialGradient(px - p.radius * 0.3, py - p.radius * 0.3, 0, px, py, p.radius);
          pGrad.addColorStop(0, lightenColor(p.color, 40));
          pGrad.addColorStop(0.6, p.color);
          pGrad.addColorStop(1, darkenColor(p.color, 40));
          ctx.beginPath();
          ctx.arc(px, py, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = pGrad;
          ctx.fill();
        }

        if (isSelected) {
          ctx.beginPath();
          ctx.arc(px, py, p.radius + 2.5, 0, Math.PI * 2);
          ctx.strokeStyle = lightenColor(p.color, 60);
          ctx.lineWidth = 1.5;
          ctx.globalAlpha = 0.8;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        const labelAlpha = isSelected ? 1 : 0.7;
        ctx.globalAlpha = labelAlpha;
        ctx.font = `${isSelected ? 600 : 400} ${Math.max(10, p.radius * 0.9)}px system-ui, sans-serif`;
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        ctx.textAlign = "center";
        ctx.fillText(p.name, px, py - p.radius - 6);
        ctx.globalAlpha = 1;
      }

      ctx.restore();

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame((t) => {
      lastTimeRef.current = t;
      animRef.current = requestAnimationFrame(draw);
    });

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [stars]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleClick = (e: MouseEvent) => {
      const s = stateRef.current;
      const W = canvas.width;
      const H = canvas.height;
      const cx = W / 2 + s.panX;
      const cy = H / 2 + s.panY;

      const mx = (e.clientX - cx) / s.zoom;
      const my = (e.clientY - cy) / s.zoom;

      const sunDist = Math.sqrt(mx * mx + my * my);
      if (sunDist < 38) {
        setSelected(s.selected === "Sun" ? null : "Sun");
        return;
      }

      let hit: string | null = null;
      for (let i = 0; i < PLANETS.length; i++) {
        const p = PLANETS[i];
        const px = Math.cos(s.angles[i]) * p.orbitRadius;
        const py = Math.sin(s.angles[i]) * p.orbitRadius;
        const dist = Math.sqrt((mx - px) ** 2 + (my - py) ** 2);
        if (dist < Math.max(p.radius + 8, 14)) {
          hit = p.name;
          break;
        }
      }
      setSelected(s.selected === hit ? null : hit);
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.08 : 0.08;
      stateRef.current.zoom = Math.max(0.2, Math.min(2.5, stateRef.current.zoom + delta));
      syncUi();
    };

    let dragging = false;
    let lastDrag = { x: 0, y: 0 };
    const handleMouseDown = (e: MouseEvent) => { dragging = true; lastDrag = { x: e.clientX, y: e.clientY }; };
    const handleMouseUp = () => { dragging = false; };
    const handleMouseMove = (e: MouseEvent) => {
      if (!dragging) return;
      stateRef.current.panX += e.clientX - lastDrag.x;
      stateRef.current.panY += e.clientY - lastDrag.y;
      lastDrag = { x: e.clientX, y: e.clientY };
    };

    canvas.addEventListener("click", handleClick);
    canvas.addEventListener("wheel", handleWheel, { passive: false });
    canvas.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      canvas.removeEventListener("click", handleClick);
      canvas.removeEventListener("wheel", handleWheel);
      canvas.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [syncUi]);

  const selectedPlanet = ui.selected
    ? ui.selected === "Sun"
      ? null
      : PLANETS.find((p) => p.name === ui.selected)
    : null;

  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden", background: "#020818", position: "relative" }}>
      <canvas ref={canvasRef} style={{ display: "block", cursor: "crosshair" }} />

      <div style={{
        position: "absolute", top: 0, left: 0, right: 0,
        padding: "20px 24px",
        background: "linear-gradient(to bottom, rgba(2,8,24,0.9) 0%, transparent 100%)",
        display: "flex", alignItems: "flex-start", justifyContent: "space-between",
        pointerEvents: "none",
      }}>
        <div>
          <h1 style={{ color: "white", margin: 0, fontSize: "20px", fontWeight: 700, fontFamily: "system-ui, sans-serif", letterSpacing: "-0.3px" }}>
            Solar System
          </h1>
          <p style={{ color: "rgba(255,255,255,0.4)", margin: "3px 0 0", fontSize: "12px", fontFamily: "system-ui" }}>
            Click a body &middot; Scroll to zoom &middot; Drag to pan
          </p>
        </div>
      </div>

      {(ui.selected === "Sun" || selectedPlanet) && (
        <div style={{
          position: "absolute", top: 80, left: 24,
          background: "rgba(4,8,24,0.92)",
          border: "1px solid rgba(255,255,255,0.13)",
          borderRadius: 16,
          padding: "18px 20px",
          width: 260,
          backdropFilter: "blur(16px)",
          boxShadow: "0 12px 48px rgba(0,0,0,0.6)",
          maxHeight: "calc(100vh - 140px)",
          overflowY: "auto",
          fontFamily: "system-ui, sans-serif",
        }}>
          {ui.selected === "Sun" ? (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#FDB813", display: "inline-block", boxShadow: "0 0 8px #FDB813" }} />
                <span style={{ color: "#FDB813", fontWeight: 700, fontSize: 17 }}>The Sun</span>
              </div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12.5, lineHeight: 1.6, marginBottom: 12 }}>
                A G-type main-sequence star and the gravitational center of our solar system. It accounts for 99.86% of the total mass of the solar system.
              </div>
              <InfoRow label="Type" value="G-type Main Sequence Star" />
              <InfoRow label="Diameter" value="1,392,700 km" />
              <InfoRow label="Age" value="~4.6 billion years" />
              <InfoRow label="Surface Temp" value="5,500°C" />
              <InfoRow label="Core Temp" value="~15 million °C" />
              <InfoRow label="Distance from Earth" value="149.6 million km" />
              <InfoRow label="Planets in orbit" value="8" />
              <div style={{ marginTop: 12 }}>
                <SectionLabel>Composition</SectionLabel>
                <AtmosphereBar entries={[
                  { gas: "Hydrogen", pct: "73%", color: "#f5c842" },
                  { gas: "Helium", pct: "25%", color: "#e07030" },
                  { gas: "Oxygen", pct: "0.77%", color: "#4fa3e0" },
                  { gas: "Carbon", pct: "0.29%", color: "#aaaaaa" },
                  { gas: "Other", pct: "0.94%", color: "#888" },
                ]} />
              </div>
              <div style={{ marginTop: 10, color: "rgba(255,200,80,0.75)", fontSize: 11.5, fontStyle: "italic", lineHeight: 1.5 }}>
                The Sun fuses ~600 million tonnes of hydrogen into helium every second.
              </div>
            </>
          ) : selectedPlanet ? (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <span style={{ width: 12, height: 12, borderRadius: "50%", background: selectedPlanet.color, display: "inline-block", boxShadow: `0 0 8px ${selectedPlanet.color}` }} />
                <span style={{ color: selectedPlanet.color, fontWeight: 700, fontSize: 17 }}>{selectedPlanet.name}</span>
                <span style={{ marginLeft: "auto", color: "rgba(255,255,255,0.35)", fontSize: 11 }}>{selectedPlanet.type}</span>
              </div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12.5, lineHeight: 1.6, marginBottom: 12 }}>
                {selectedPlanet.description}
              </div>
              <InfoRow label="Diameter" value={selectedPlanet.diameter} />
              <InfoRow label="Distance from Sun" value={selectedPlanet.distanceFromSun} />
              <InfoRow label="Orbital Period" value={selectedPlanet.orbitalPeriod} />
              <InfoRow label="Moons" value={selectedPlanet.moons === 0 ? "None" : selectedPlanet.moons.toString()} />
              <div style={{ marginTop: 12 }}>
                <SectionLabel>Atmosphere</SectionLabel>
                <AtmosphereBar entries={selectedPlanet.atmosphere.map((a, i) => ({
                  gas: a.gas, pct: a.pct,
                  color: ["#f5c842","#4fa3e0","#e07030","#a0e0a0","#c888e8","#e08080"][i % 6],
                }))} />
              </div>
              <div style={{ marginTop: 10, color: "rgba(255,255,255,0.38)", fontSize: 11.5, fontStyle: "italic", lineHeight: 1.5 }}>
                {selectedPlanet.fact}
              </div>
            </>
          ) : null}
          <button
            onClick={() => setSelected(null)}
            style={{
              marginTop: 14, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.5)", borderRadius: 8, padding: "5px 14px",
              fontSize: 12, cursor: "pointer", width: "100%",
            }}
          >
            Close
          </button>
        </div>
      )}

      <div style={{
        position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)",
        display: "flex", gap: 12, alignItems: "center",
        background: "rgba(5,10,25,0.8)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 50, padding: "10px 20px",
        backdropFilter: "blur(10px)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
      }}>
        <button
          onClick={() => setPaused(!ui.paused)}
          style={{
            background: ui.paused ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "white", borderRadius: 24, padding: "7px 18px",
            cursor: "pointer", fontSize: 13, fontFamily: "system-ui", fontWeight: 500,
          }}
        >
          {ui.paused ? "▶ Resume" : "⏸ Pause"}
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "system-ui" }}>Speed</span>
          <input
            type="range" min={0.1} max={5} step={0.1} value={ui.speedMult}
            onChange={(e) => setSpeed(Number(e.target.value))}
            style={{ width: 90, accentColor: "#FDB813", cursor: "pointer" }}
          />
          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, fontFamily: "system-ui", minWidth: 28 }}>
            {ui.speedMult.toFixed(1)}x
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "system-ui" }}>Zoom</span>
          <button
            onClick={() => setZoom(stateRef.current.zoom - 0.15)}
            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "white", borderRadius: 6, width: 24, height: 24, cursor: "pointer", fontSize: 14 }}
          >−</button>
          <button
            onClick={() => setZoom(stateRef.current.zoom + 0.15)}
            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "white", borderRadius: 6, width: 24, height: 24, cursor: "pointer", fontSize: 14 }}
          >+</button>
        </div>
      </div>

      <div style={{
        position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)",
        display: "flex", flexDirection: "column", gap: 5,
      }}>
        {[{ name: "Sun", color: "#FDB813" }, ...PLANETS.map((p) => ({ name: p.name, color: p.color }))].map(({ name, color }) => (
          <button
            key={name}
            onClick={() => setSelected(ui.selected === name ? null : name)}
            style={{
              background: ui.selected === name ? "rgba(255,255,255,0.12)" : "rgba(5,10,25,0.65)",
              border: ui.selected === name ? `1px solid ${color}66` : "1px solid rgba(255,255,255,0.07)",
              color: ui.selected === name ? "white" : "rgba(255,255,255,0.55)",
              borderRadius: 8, padding: "5px 12px",
              cursor: "pointer", fontSize: 12, fontFamily: "system-ui",
              fontWeight: ui.selected === name ? 600 : 400,
              display: "flex", alignItems: "center", gap: 7,
              backdropFilter: "blur(8px)",
              boxShadow: ui.selected === name ? `0 0 12px ${color}44` : "none",
              transition: "all 0.18s",
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: color, display: "inline-block", flexShrink: 0 }} />
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "4px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11.5, fontFamily: "system-ui" }}>{label}</span>
      <span style={{ color: "rgba(255,255,255,0.82)", fontSize: 12, fontFamily: "system-ui", fontWeight: 500, textAlign: "right", maxWidth: 155 }}>{value}</span>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 10.5, fontFamily: "system-ui", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 7 }}>
      {children}
    </div>
  );
}

function AtmosphereBar({ entries }: { entries: { gas: string; pct: string; color: string }[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {entries.map((e) => (
        <div key={e.gas} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: 2, background: e.color, flexShrink: 0, display: "inline-block" }} />
          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontFamily: "system-ui", flex: 1 }}>{e.gas}</span>
          <span style={{ color: e.color, fontSize: 12, fontFamily: "system-ui", fontWeight: 600, minWidth: 44, textAlign: "right" }}>{e.pct}</span>
        </div>
      ))}
    </div>
  );
}

function lightenColor(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, (n >> 16) + amount);
  const g = Math.min(255, ((n >> 8) & 0xff) + amount);
  const b = Math.min(255, (n & 0xff) + amount);
  return `rgb(${r},${g},${b})`;
}

function darkenColor(hex: string, amount: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, (n >> 16) - amount);
  const g = Math.max(0, ((n >> 8) & 0xff) - amount);
  const b = Math.max(0, (n & 0xff) - amount);
  return `rgb(${r},${g},${b})`;
}
