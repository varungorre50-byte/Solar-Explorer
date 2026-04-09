import React, { useRef, useEffect, useState, useCallback } from "react";

const PLANET_TEXTURES: Record<string, string> = {
  Sun:     "https://www.solarsystemscope.com/textures/download/2k_sun.jpg",
  Mercury: "https://www.solarsystemscope.com/textures/download/2k_mercury.jpg",
  Venus:   "https://www.solarsystemscope.com/textures/download/2k_venus_surface.jpg",
  Earth:   "https://www.solarsystemscope.com/textures/download/2k_earth_daymap.jpg",
  Mars:    "https://www.solarsystemscope.com/textures/download/2k_mars.jpg",
  Jupiter: "https://www.solarsystemscope.com/textures/download/2k_jupiter.jpg",
  Saturn:  "https://www.solarsystemscope.com/textures/download/2k_saturn.jpg",
  Uranus:  "https://www.solarsystemscope.com/textures/download/2k_uranus.jpg",
  Neptune: "https://www.solarsystemscope.com/textures/download/2k_neptune.jpg",
};

const PLANETS = [
  {
    name: "Mercury",
    radius: 5,
    orbitRadius: 80,
    color: "#b5b5b5",
    speed: 4.7,
    spinSpeed: 0.4,
    description: "Closest planet to the Sun. Virtually no atmosphere, causing extreme temperature swings from −180°C at night to 430°C by day.",
    fact: "A year lasts just 88 Earth days",
    moons: 0,
    type: "Rocky / Terrestrial",
    diameter: "4,879 km",
    gravity: "3.7 m/s²",
    gravityEarth: "0.38× Earth",
    atmosphere: [
      { gas: "Oxygen", pct: "42%" },
      { gas: "Sodium", pct: "29%" },
      { gas: "Hydrogen", pct: "22%" },
      { gas: "Helium", pct: "6%" },
      { gas: "Other", pct: "1%" },
    ],
    distanceFromSun: "57.9 million km",
    distFromPrev: "57.9M km from Sun",
    distFromNext: "50.3M km to Venus",
    orbitalPeriod: "88 Earth days",
  },
  {
    name: "Venus",
    radius: 9,
    orbitRadius: 130,
    color: "#e8cda0",
    speed: 3.5,
    spinSpeed: -0.15,
    description: "The hottest planet despite not being the closest to the Sun. Its dense CO₂ atmosphere creates a runaway greenhouse effect.",
    fact: "Surface temp: 465°C — hotter than Mercury",
    moons: 0,
    type: "Rocky / Terrestrial",
    diameter: "12,104 km",
    gravity: "8.87 m/s²",
    gravityEarth: "0.9× Earth",
    atmosphere: [
      { gas: "Carbon Dioxide", pct: "96.5%" },
      { gas: "Nitrogen", pct: "3.5%" },
      { gas: "Sulfur Dioxide", pct: "trace" },
      { gas: "Argon", pct: "trace" },
    ],
    distanceFromSun: "108.2 million km",
    distFromPrev: "50.3M km from Mercury",
    distFromNext: "41.4M km to Earth",
    orbitalPeriod: "225 Earth days",
  },
  {
    name: "Earth",
    radius: 10,
    orbitRadius: 185,
    color: "#4fa3e0",
    speed: 2.98,
    spinSpeed: 1.0,
    description: "Our home world and the only known planet to harbor life. 71% of its surface is covered by liquid water.",
    fact: "The only planet not named after a god",
    moons: 1,
    type: "Rocky / Terrestrial",
    diameter: "12,742 km",
    gravity: "9.81 m/s²",
    gravityEarth: "1.0× (reference)",
    atmosphere: [
      { gas: "Nitrogen", pct: "78.1%" },
      { gas: "Oxygen", pct: "20.9%" },
      { gas: "Argon", pct: "0.93%" },
      { gas: "Carbon Dioxide", pct: "0.04%" },
      { gas: "Water Vapor", pct: "variable" },
    ],
    distanceFromSun: "149.6 million km",
    distFromPrev: "41.4M km from Venus",
    distFromNext: "78.3M km to Mars",
    orbitalPeriod: "365.25 days",
  },
  {
    name: "Mars",
    radius: 7,
    orbitRadius: 245,
    color: "#c1440e",
    speed: 2.41,
    spinSpeed: 0.97,
    description: "The Red Planet gets its color from iron oxide (rust) on its surface. Home to Olympus Mons, the tallest volcano in the solar system at 22 km high.",
    fact: "Olympus Mons is 3× taller than Everest",
    moons: 2,
    type: "Rocky / Terrestrial",
    diameter: "6,779 km",
    gravity: "3.72 m/s²",
    gravityEarth: "0.38× Earth",
    atmosphere: [
      { gas: "Carbon Dioxide", pct: "95.3%" },
      { gas: "Nitrogen", pct: "2.7%" },
      { gas: "Argon", pct: "1.6%" },
      { gas: "Oxygen", pct: "0.13%" },
      { gas: "Carbon Monoxide", pct: "0.08%" },
    ],
    distanceFromSun: "227.9 million km",
    distFromPrev: "78.3M km from Earth",
    distFromNext: "550.6M km to Jupiter",
    orbitalPeriod: "687 Earth days",
  },
  {
    name: "Jupiter",
    radius: 22,
    orbitRadius: 330,
    color: "#c88b3a",
    speed: 1.31,
    spinSpeed: 2.4,
    secondColor: "#d4a96a",
    description: "The largest planet — 1,300 Earths could fit inside it. Its Great Red Spot is a storm wider than Earth that has raged for over 350 years.",
    fact: "Its storm has raged for 350+ years",
    moons: 95,
    type: "Gas Giant",
    diameter: "139,820 km",
    gravity: "24.79 m/s²",
    gravityEarth: "2.53× Earth",
    atmosphere: [
      { gas: "Hydrogen", pct: "89%" },
      { gas: "Helium", pct: "10%" },
      { gas: "Methane", pct: "0.3%" },
      { gas: "Ammonia", pct: "0.026%" },
      { gas: "Water", pct: "trace" },
    ],
    distanceFromSun: "778.5 million km",
    distFromPrev: "550.6M km from Mars",
    distFromNext: "646.3M km to Saturn",
    orbitalPeriod: "11.9 Earth years",
  },
  {
    name: "Saturn",
    radius: 18,
    orbitRadius: 420,
    color: "#e4d191",
    speed: 0.97,
    spinSpeed: 2.2,
    hasRings: true,
    description: "Famous for its stunning ring system spanning 282,000 km, made of ice chunks and rock. It is the least dense planet — it would float on water.",
    fact: "Least dense planet — would float on water",
    moons: 146,
    type: "Gas Giant",
    diameter: "116,460 km",
    gravity: "10.44 m/s²",
    gravityEarth: "1.07× Earth",
    atmosphere: [
      { gas: "Hydrogen", pct: "96.3%" },
      { gas: "Helium", pct: "3.25%" },
      { gas: "Methane", pct: "0.45%" },
      { gas: "Ammonia", pct: "0.0125%" },
      { gas: "Ethane", pct: "trace" },
    ],
    distanceFromSun: "1.43 billion km",
    distFromPrev: "646.3M km from Jupiter",
    distFromNext: "1.43B km to Uranus",
    orbitalPeriod: "29.5 Earth years",
  },
  {
    name: "Uranus",
    radius: 13,
    orbitRadius: 510,
    color: "#7de8e8",
    speed: 0.68,
    spinSpeed: -1.4,
    description: "An ice giant that rotates on its side with an axial tilt of 98°. Its blue-green color comes from methane absorbing red light.",
    fact: "Rotates at 98° — essentially rolling around the Sun",
    moons: 28,
    type: "Ice Giant",
    diameter: "50,724 km",
    gravity: "8.87 m/s²",
    gravityEarth: "0.9× Earth",
    atmosphere: [
      { gas: "Hydrogen", pct: "82.5%" },
      { gas: "Helium", pct: "15.2%" },
      { gas: "Methane", pct: "2.3%" },
      { gas: "Ammonia", pct: "trace" },
      { gas: "Water Ice", pct: "trace" },
    ],
    distanceFromSun: "2.87 billion km",
    distFromPrev: "1.43B km from Saturn",
    distFromNext: "1.63B km to Neptune",
    orbitalPeriod: "84 Earth years",
  },
  {
    name: "Neptune",
    radius: 12,
    orbitRadius: 590,
    color: "#3f54ba",
    speed: 0.54,
    spinSpeed: 1.5,
    description: "The windiest planet with supersonic winds reaching 2,100 km/h. Its vivid blue color comes from methane in its deep atmosphere.",
    fact: "Takes 165 Earth years to orbit the Sun",
    moons: 16,
    type: "Ice Giant",
    diameter: "49,244 km",
    gravity: "11.15 m/s²",
    gravityEarth: "1.14× Earth",
    atmosphere: [
      { gas: "Hydrogen", pct: "80%" },
      { gas: "Helium", pct: "19%" },
      { gas: "Methane", pct: "1.5%" },
      { gas: "Ammonia", pct: "trace" },
      { gas: "Water Ice", pct: "trace" },
    ],
    distanceFromSun: "4.5 billion km",
    distFromPrev: "1.63B km from Uranus",
    distFromNext: "Last planet",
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
  rotAngles: number[];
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

function usePersistentStars(count = 350) {
  return useRef(
    Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.3 + 0.2,
      a: Math.random() * 0.8 + 0.2,
    }))
  ).current;
}

function draw3DSphere(
  ctx: CanvasRenderingContext2D,
  cx: number, cy: number, r: number,
  img: HTMLImageElement | null,
  rotFrac: number,
  color: string,
  lightAngle: number,
  isSelected: boolean,
  accentColor: string,
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  if (img && img.complete && img.naturalWidth > 0) {
    const drawW = r * 4;
    const drawH = r * 2;
    const scroll = rotFrac * drawW;
    ctx.drawImage(img, cx - r - scroll, cy - r, drawW, drawH);
    ctx.drawImage(img, cx - r - scroll + drawW, cy - r, drawW, drawH);
  } else {
    const fallback = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, 0, cx, cy, r);
    fallback.addColorStop(0, lightenColor(color, 50));
    fallback.addColorStop(0.6, color);
    fallback.addColorStop(1, darkenColor(color, 50));
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = fallback;
    ctx.fill();
  }

  const lx = Math.cos(lightAngle);
  const ly = Math.sin(lightAngle);
  const shadowCx = cx - lx * r * 0.35;
  const shadowCy = cy - ly * r * 0.35;
  const shadow = ctx.createRadialGradient(shadowCx, shadowCy, r * 0.1, cx, cy, r);
  shadow.addColorStop(0, "rgba(0,0,0,0)");
  shadow.addColorStop(0.55, "rgba(0,0,0,0.15)");
  shadow.addColorStop(0.82, "rgba(0,0,0,0.55)");
  shadow.addColorStop(1, "rgba(0,0,0,0.85)");
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = shadow;
  ctx.fill();

  const specCx = cx + lx * r * 0.38;
  const specCy = cy + ly * r * 0.38;
  const spec = ctx.createRadialGradient(specCx, specCy, 0, specCx, specCy, r * 0.55);
  spec.addColorStop(0, "rgba(255,255,255,0.28)");
  spec.addColorStop(0.5, "rgba(255,255,255,0.07)");
  spec.addColorStop(1, "transparent");
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = spec;
  ctx.fill();

  ctx.restore();

  if (isSelected) {
    ctx.beginPath();
    ctx.arc(cx, cy, r + 3, 0, Math.PI * 2);
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 1.8;
    ctx.globalAlpha = 0.85;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

export default function SolarSystem() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<Record<string, HTMLImageElement>>({});
  const stateRef = useRef<State>({
    paused: false,
    speedMult: 1,
    selected: null,
    time: 0,
    zoom: 0.65,
    panX: 0,
    panY: 0,
    angles: PLANETS.map(() => Math.random() * Math.PI * 2),
    rotAngles: PLANETS.map(() => Math.random()),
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
    let cancelled = false;
    const names = ["Sun", ...PLANETS.map((p) => p.name)];
    (async () => {
      for (let i = 0; i < names.length; i++) {
        if (cancelled) break;
        const name = names[i];
        const url = PLANET_TEXTURES[name];
        if (!url) continue;
        await new Promise<void>((resolve) => {
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = url;
          imagesRef.current[name] = img;
          setTimeout(resolve, 4000);
        });
        if (i < names.length - 1) await new Promise((r) => setTimeout(r, 120));
      }
    })();
    return () => { cancelled = true; };
  }, []);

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
          s.rotAngles[i] += PLANETS[i].spinSpeed * s.speedMult * delta * 0.006;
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
        ctx.strokeStyle = s.selected === p.name ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.07)";
        ctx.lineWidth = s.selected === p.name ? 1.5 : 0.8;
        ctx.setLineDash(s.selected === p.name ? [] : []);
        ctx.stroke();
      }

      // --- Sun ---
      const pulse = 1 + Math.sin(s.time * 1.4) * 0.018;
      const sunR = 34 * pulse;

      const coronaOuter = ctx.createRadialGradient(0, 0, sunR * 0.5, 0, 0, 170);
      coronaOuter.addColorStop(0, "rgba(255,180,30,0.2)");
      coronaOuter.addColorStop(0.4, "rgba(255,100,0,0.07)");
      coronaOuter.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(0, 0, 170, 0, Math.PI * 2);
      ctx.fillStyle = coronaOuter;
      ctx.fill();

      const sunGlowGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 110);
      sunGlowGrad.addColorStop(0, "rgba(255,220,60,0.55)");
      sunGlowGrad.addColorStop(0.45, "rgba(255,140,0,0.22)");
      sunGlowGrad.addColorStop(0.75, "rgba(255,80,0,0.07)");
      sunGlowGrad.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(0, 0, 110, 0, Math.PI * 2);
      ctx.fillStyle = sunGlowGrad;
      ctx.fill();

      const numRays = 16;
      ctx.save();
      ctx.globalAlpha = 0.17;
      for (let ri = 0; ri < numRays; ri++) {
        const a = (ri / numRays) * Math.PI * 2 + s.time * 0.12;
        const len = sunR * (2.2 + Math.sin(s.time * 0.9 + ri * 1.3) * 0.6);
        const w = sunR * 0.22;
        ctx.save(); ctx.rotate(a);
        const rg = ctx.createLinearGradient(sunR * 0.9, 0, sunR * 0.9 + len, 0);
        rg.addColorStop(0, "rgba(255,210,60,0.85)");
        rg.addColorStop(0.4, "rgba(255,140,0,0.4)");
        rg.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.moveTo(sunR * 0.9, -w * 0.5);
        ctx.lineTo(sunR * 0.9 + len, 0);
        ctx.lineTo(sunR * 0.9, w * 0.5);
        ctx.closePath(); ctx.fillStyle = rg; ctx.fill(); ctx.restore();
      }
      ctx.globalAlpha = 1; ctx.restore();

      const numRays2 = 10;
      ctx.save(); ctx.globalAlpha = 0.1;
      for (let ri = 0; ri < numRays2; ri++) {
        const a = (ri / numRays2) * Math.PI * 2 + s.time * -0.07 + Math.PI / numRays2;
        const len = sunR * (1.6 + Math.sin(s.time * 1.2 + ri * 0.9) * 0.4);
        const w = sunR * 0.28;
        ctx.save(); ctx.rotate(a);
        const rg2 = ctx.createLinearGradient(sunR * 0.95, 0, sunR * 0.95 + len, 0);
        rg2.addColorStop(0, "rgba(255,240,120,0.9)");
        rg2.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.moveTo(sunR * 0.95, -w * 0.4);
        ctx.lineTo(sunR * 0.95 + len, 0);
        ctx.lineTo(sunR * 0.95, w * 0.4);
        ctx.closePath(); ctx.fillStyle = rg2; ctx.fill(); ctx.restore();
      }
      ctx.globalAlpha = 1; ctx.restore();

      // Sun body with texture
      const sunImg = imagesRef.current["Sun"] ?? null;
      const sunRotFrac = (s.time * 0.008) % 1;
      ctx.save();
      ctx.beginPath();
      ctx.arc(0, 0, sunR, 0, Math.PI * 2);
      ctx.clip();
      if (sunImg && sunImg.complete && sunImg.naturalWidth > 0) {
        const sw = sunR * 4; const sh = sunR * 2;
        const scroll = sunRotFrac * sw;
        ctx.drawImage(sunImg, -sunR - scroll, -sunR, sw, sh);
        ctx.drawImage(sunImg, -sunR - scroll + sw, -sunR, sw, sh);
      } else {
        const sunGrad = ctx.createRadialGradient(-sunR * 0.25, -sunR * 0.25, 0, 0, 0, sunR);
        sunGrad.addColorStop(0, "#fffbe0");
        sunGrad.addColorStop(0.25, "#ffe566");
        sunGrad.addColorStop(0.55, "#FDB813");
        sunGrad.addColorStop(0.8, "#FF8C00");
        sunGrad.addColorStop(1, "#cc4400");
        ctx.beginPath(); ctx.arc(0, 0, sunR, 0, Math.PI * 2);
        ctx.fillStyle = sunGrad; ctx.fill();
      }
      const sunOverlay = ctx.createRadialGradient(0, 0, 0, 0, 0, sunR);
      sunOverlay.addColorStop(0, "rgba(255,200,50,0.25)");
      sunOverlay.addColorStop(0.6, "rgba(255,120,0,0.15)");
      sunOverlay.addColorStop(1, "rgba(200,60,0,0.3)");
      ctx.beginPath(); ctx.arc(0, 0, sunR, 0, Math.PI * 2);
      ctx.fillStyle = sunOverlay; ctx.fill();
      ctx.save();
      ctx.globalAlpha = 0.12 + Math.sin(s.time * 2.1) * 0.04;
      const shimmer = ctx.createRadialGradient(-sunR * 0.3, -sunR * 0.3, 0, 0, 0, sunR);
      shimmer.addColorStop(0, "rgba(255,255,220,1)");
      shimmer.addColorStop(0.5, "transparent");
      ctx.beginPath(); ctx.arc(0, 0, sunR, 0, Math.PI * 2); ctx.fillStyle = shimmer; ctx.fill();
      ctx.restore();
      ctx.restore();

      if (s.selected === "Sun") {
        ctx.beginPath();
        ctx.arc(0, 0, sunR + 4, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,230,100,0.75)";
        ctx.lineWidth = 2.5; ctx.stroke();
      }

      // --- Planets ---
      for (let i = 0; i < PLANETS.length; i++) {
        const p = PLANETS[i];
        const angle = s.angles[i];
        const px = Math.cos(angle) * p.orbitRadius;
        const py = Math.sin(angle) * p.orbitRadius;
        const isSelected = s.selected === p.name;

        if (isSelected) {
          const gGrad = ctx.createRadialGradient(px, py, 0, px, py, p.radius * 2.8);
          gGrad.addColorStop(0, `${p.color}55`);
          gGrad.addColorStop(1, "transparent");
          ctx.beginPath(); ctx.arc(px, py, p.radius * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = gGrad; ctx.fill();
        }

        if (p.hasRings) {
          ctx.save(); ctx.translate(px, py); ctx.scale(1, 0.3);
          const ringOuter = ctx.createRadialGradient(0, 0, p.radius * 1.3, 0, 0, p.radius * 2.6);
          ringOuter.addColorStop(0, "rgba(220,200,140,0.0)");
          ringOuter.addColorStop(0.1, "rgba(220,200,140,0.55)");
          ringOuter.addColorStop(0.5, "rgba(196,168,114,0.45)");
          ringOuter.addColorStop(0.8, "rgba(180,150,90,0.3)");
          ringOuter.addColorStop(1, "rgba(160,130,70,0.0)");
          ctx.beginPath();
          ctx.arc(0, 0, p.radius * 2.6, 0, Math.PI * 2);
          ctx.arc(0, 0, p.radius * 1.3, 0, Math.PI * 2, true);
          ctx.fillStyle = ringOuter; ctx.fill();
          ctx.restore();
        }

        const lightAngle = Math.atan2(-py, -px);
        const img = imagesRef.current[p.name] ?? null;
        const rotFrac = ((s.rotAngles[i] % 1) + 1) % 1;
        draw3DSphere(ctx, px, py, p.radius, img, rotFrac, p.color, lightAngle, isSelected, lightenColor(p.color, 80));

        const labelAlpha = isSelected ? 1 : 0.65;
        ctx.globalAlpha = labelAlpha;
        const fontSize = Math.max(9, p.radius * 0.88);
        ctx.font = `${isSelected ? 600 : 400} ${fontSize}px system-ui, sans-serif`;
        ctx.fillStyle = "rgba(255,255,255,0.92)";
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
      const W = canvas.width; const H = canvas.height;
      const cx = W / 2 + s.panX; const cy = H / 2 + s.panY;
      const mx = (e.clientX - cx) / s.zoom;
      const my = (e.clientY - cy) / s.zoom;
      if (Math.sqrt(mx * mx + my * my) < 38) {
        setSelected(s.selected === "Sun" ? null : "Sun"); return;
      }
      let hit: string | null = null;
      for (let i = 0; i < PLANETS.length; i++) {
        const p = PLANETS[i];
        const px = Math.cos(s.angles[i]) * p.orbitRadius;
        const py = Math.sin(s.angles[i]) * p.orbitRadius;
        if (Math.sqrt((mx - px) ** 2 + (my - py) ** 2) < Math.max(p.radius + 8, 14)) {
          hit = p.name; break;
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

  const selectedPlanet: Planet | null = ui.selected && ui.selected !== "Sun"
    ? PLANETS.find((p) => p.name === ui.selected) ?? null
    : null;
  const isSunSelected = ui.selected === "Sun";

  return (
    <div style={{ width: "100vw", height: "100vh", overflow: "hidden", background: "#020818", position: "relative" }}>
      <canvas ref={canvasRef} style={{ display: "block", cursor: "crosshair" }} />

      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, padding: "20px 24px",
        background: "linear-gradient(to bottom, rgba(2,8,24,0.9) 0%, transparent 100%)",
        display: "flex", alignItems: "flex-start", justifyContent: "space-between",
        pointerEvents: "none",
      }}>
        <div>
          <h1 style={{ color: "white", margin: 0, fontSize: "20px", fontWeight: 700, fontFamily: "system-ui, sans-serif", letterSpacing: "-0.3px" }}>
            Solar System
          </h1>
          <p style={{ color: "rgba(255,255,255,0.4)", margin: "3px 0 0", fontSize: "12px", fontFamily: "system-ui" }}>
            Click a body · Scroll to zoom · Drag to pan
          </p>
        </div>
      </div>

      {(isSunSelected || selectedPlanet) && (
        <div style={{
          position: "absolute", top: 80, left: 24,
          background: "rgba(4,8,24,0.93)",
          border: "1px solid rgba(255,255,255,0.13)",
          borderRadius: 16, padding: "18px 20px", width: 264,
          backdropFilter: "blur(16px)", boxShadow: "0 12px 48px rgba(0,0,0,0.65)",
          maxHeight: "calc(100vh - 140px)", overflowY: "auto",
          fontFamily: "system-ui, sans-serif",
        }}>
          {isSunSelected ? (
            <>
              <PanelHeader name="The Sun" color="#FDB813" subLabel="G-type Star" imgUrl={PLANET_TEXTURES["Sun"]} />
              <div style={{ color: "rgba(255,255,255,0.68)", fontSize: 12.5, lineHeight: 1.65, marginBottom: 12 }}>
                The gravitational center of our solar system. It accounts for 99.86% of the total mass of the solar system and powers all life on Earth through nuclear fusion.
              </div>
              <InfoRow label="Diameter" value="1,392,700 km" />
              <InfoRow label="Age" value="~4.6 billion years" />
              <InfoRow label="Surface Temp" value="5,500°C" />
              <InfoRow label="Core Temp" value="~15 million °C" />
              <InfoRow label="Surface Gravity" value="274 m/s² (27.9× Earth)" />
              <InfoRow label="Dist. from Earth" value="149.6 million km" />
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
              <div style={{ marginTop: 10, color: "rgba(255,200,80,0.72)", fontSize: 11.5, fontStyle: "italic", lineHeight: 1.55 }}>
                Fuses ~600 million tonnes of hydrogen into helium every second.
              </div>
            </>
          ) : selectedPlanet ? (
            <>
              <PanelHeader name={selectedPlanet.name} color={selectedPlanet.color} subLabel={selectedPlanet.type} imgUrl={PLANET_TEXTURES[selectedPlanet.name]} />
              <div style={{ color: "rgba(255,255,255,0.68)", fontSize: 12.5, lineHeight: 1.65, marginBottom: 12 }}>
                {selectedPlanet.description}
              </div>
              <InfoRow label="Diameter" value={selectedPlanet.diameter} />
              <InfoRow label="Distance from Sun" value={selectedPlanet.distanceFromSun} />
              <InfoRow label="Orbital Period" value={selectedPlanet.orbitalPeriod} />
              <InfoRow label="Moons" value={selectedPlanet.moons === 0 ? "None" : String(selectedPlanet.moons)} />
              <InfoRow label="Surface Gravity" value={`${selectedPlanet.gravity} (${selectedPlanet.gravityEarth})`} />
              <div style={{ marginTop: 11 }}>
                <SectionLabel>Neighbors</SectionLabel>
                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  <NeighborRow dir="← Inner" label={selectedPlanet.distFromPrev} />
                  <NeighborRow dir="→ Outer" label={selectedPlanet.distFromNext} />
                </div>
              </div>
              <div style={{ marginTop: 11 }}>
                <SectionLabel>Atmosphere</SectionLabel>
                <AtmosphereBar entries={selectedPlanet.atmosphere.map((a, i) => ({
                  gas: a.gas, pct: a.pct,
                  color: ["#f5c842","#4fa3e0","#e07030","#a0e0a0","#c888e8","#e08080"][i % 6],
                }))} />
              </div>
              <div style={{ marginTop: 10, color: "rgba(255,255,255,0.35)", fontSize: 11.5, fontStyle: "italic", lineHeight: 1.55 }}>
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
        background: "rgba(5,10,25,0.82)", border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 50, padding: "10px 20px",
        backdropFilter: "blur(10px)", boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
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
          <button onClick={() => setZoom(stateRef.current.zoom - 0.15)}
            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "white", borderRadius: 6, width: 24, height: 24, cursor: "pointer", fontSize: 14 }}>−</button>
          <button onClick={() => setZoom(stateRef.current.zoom + 0.15)}
            style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "white", borderRadius: 6, width: 24, height: 24, cursor: "pointer", fontSize: 14 }}>+</button>
        </div>
      </div>

      <div style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 5 }}>
        {[{ name: "Sun", color: "#FDB813" }, ...PLANETS.map((p) => ({ name: p.name, color: p.color }))].map(({ name, color }) => (
          <button
            key={name}
            onClick={() => setSelected(ui.selected === name ? null : name)}
            style={{
              background: ui.selected === name ? "rgba(255,255,255,0.12)" : "rgba(5,10,25,0.65)",
              border: ui.selected === name ? `1px solid ${color}66` : "1px solid rgba(255,255,255,0.07)",
              color: ui.selected === name ? "white" : "rgba(255,255,255,0.55)",
              borderRadius: 8, padding: "5px 12px", cursor: "pointer", fontSize: 12, fontFamily: "system-ui",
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

function PanelHeader({ name, color, subLabel, imgUrl }: { name: string; color: string; subLabel: string; imgUrl: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
      <div style={{
        width: 36, height: 36, borderRadius: "50%", overflow: "hidden", flexShrink: 0,
        border: `2px solid ${color}55`, boxShadow: `0 0 10px ${color}44`,
      }}>
        <img src={imgUrl} crossOrigin="anonymous" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div>
        <div style={{ color, fontWeight: 700, fontSize: 16 }}>{name}</div>
        <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11 }}>{subLabel}</div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "4px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
      <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11.5, fontFamily: "system-ui", flexShrink: 0 }}>{label}</span>
      <span style={{ color: "rgba(255,255,255,0.82)", fontSize: 12, fontFamily: "system-ui", fontWeight: 500, textAlign: "right", marginLeft: 8 }}>{value}</span>
    </div>
  );
}

function NeighborRow({ dir, label }: { dir: string; label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, minWidth: 52 }}>{dir}</span>
      <span style={{ color: "rgba(255,255,255,0.65)", fontSize: 11.5 }}>{label}</span>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ color: "rgba(255,255,255,0.32)", fontSize: 10.5, fontFamily: "system-ui", textTransform: "uppercase", letterSpacing: "0.09em", marginBottom: 7 }}>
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
  const n = parseInt(hex.replace("#",""), 16);
  const r = Math.min(255, (n >> 16) + amount);
  const g = Math.min(255, ((n >> 8) & 0xff) + amount);
  const b = Math.min(255, (n & 0xff) + amount);
  return `rgb(${r},${g},${b})`;
}

function darkenColor(hex: string, amount: number): string {
  const n = parseInt(hex.replace("#",""), 16);
  const r = Math.max(0, (n >> 16) - amount);
  const g = Math.max(0, ((n >> 8) & 0xff) - amount);
  const b = Math.max(0, (n & 0xff) - amount);
  return `rgb(${r},${g},${b})`;
}
