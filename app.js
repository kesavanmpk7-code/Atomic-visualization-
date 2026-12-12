
"use strict";

/* =========================================================
   ATOMIC ELEMENT VISUALIZER
   118 ELEMENTS | CINEMATIC ANIMATION | VIDEO EXPORT
========================================================= */

const $ = id => document.getElementById(id);

const symbols = (
"H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og"
).split(" ");

const names = (
"Hydrogen Helium Lithium Beryllium Boron Carbon Nitrogen Oxygen Fluorine Neon Sodium Magnesium Aluminium Silicon Phosphorus Sulfur Chlorine Argon Potassium Calcium Scandium Titanium Vanadium Chromium Manganese Iron Cobalt Nickel Copper Zinc Gallium Germanium Arsenic Selenium Bromine Krypton Rubidium Strontium Yttrium Zirconium Niobium Molybdenum Technetium Ruthenium Rhodium Palladium Silver Cadmium Indium Tin Antimony Tellurium Iodine Xenon Caesium Barium Lanthanum Cerium Praseodymium Neodymium Promethium Samarium Europium Gadolinium Terbium Dysprosium Holmium Erbium Thulium Ytterbium Lutetium Hafnium Tantalum Tungsten Rhenium Osmium Iridium Platinum Gold Mercury Thallium Lead Bismuth Polonium Astatine Radon Francium Radium Actinium Thorium Protactinium Uranium Neptunium Plutonium Americium Curium Berkelium Californium Einsteinium Fermium Mendelevium Nobelium Lawrencium Rutherfordium Dubnium Seaborgium Bohrium Hassium Meitnerium

"use strict";

/* ATOMIC ELEMENT VISUALIZER
   118 elements | particle data | cinematic animation
   synthesized music | vertical and landscape export
*/

const $ = id => document.getElementById(id);

const raw = `
Hydrogen H 1 1.008
Helium He 2 4.0026
Lithium Li 3 6.94
Beryllium Be 4 9.0122
Boron B 5 10.81
Carbon C 6 12.011
Nitrogen N 7 14.007
Oxygen O 8 15.999
Fluorine F 9 18.998
Neon Ne 10 20.180
Sodium Na 11 22.990
Magnesium Mg 12 24.305
Aluminium Al 13 26.982
Silicon Si 14 28.085
Phosphorus P 15 30.974
Sulfur S 16 32.06
Chlorine Cl 17 35.45
Argon Ar 18 39.948
Potassium K 19 39.098
Calcium Ca 20 40.078
Scandium Sc 21 44.956
Titanium Ti 22 47.867
Vanadium V 23 50.942
Chromium Cr 24 51.996
Manganese Mn 25 54.938
Iron Fe 26 55.845
Cobalt Co 27 58.933
Nickel Ni 28 58.693
Copper Cu 29 63.546
Zinc Zn 30 65.38
Gallium Ga 31 69.723
Germanium Ge 32 72.630
Arsenic As 33 74.922
Selenium Se 34 78.971
Bromine Br 35 79.904
Krypton Kr 36 83.798
Rubidium Rb 37 85.468
Strontium Sr 38 87.62
Yttrium Y 39 88.906
Zirconium Zr 40 91.224
Niobium Nb 41 92.906
Molybdenum Mo 42 95.95
Technetium Tc 43 98
Ruthenium Ru 44 101.07
Rhodium Rh 45 102.906
Palladium Pd 46 106.42
Silver Ag 47 107.868
Cadmium Cd 48 112.414
Indium In 49 114.818
Tin Sn 50 118.710
Antimony Sb 51 121.760
Tellurium Te 52 127.60
Iodine I 53 126.904
Xenon Xe 54 131.293
Caesium Cs 55 132.905
Barium Ba 56 137.327
Lanthanum La 57 138.905
Cerium Ce 58 140.116
Praseodymium Pr 59 140.908
Neodymium Nd 60 144.242
Promethium Pm 61 145
Samarium Sm 62 150.36
Europium Eu 63 151.964
Gadolinium Gd 64 157.25
Terbium Tb 65 158.925
Dysprosium Dy 66 162.500
Holmium Ho 67 164.930
Erbium Er 68 167.259
Thulium Tm 69 168.934
Ytterbium Yb 70 173.045
Lutetium Lu 71 174.967
Hafnium Hf 72 178.49
Tantalum Ta 73 180.948
Tungsten W 74 183.84
Rhenium Re 75 186.207
Osmium Os 76 190.23
Iridium Ir 77 192.217
Platinum Pt 78 195.084
Gold Au 79 196.967
Mercury Hg 80 200.592
Thallium Tl 81 204.38
Lead Pb 82 207.2
Bismuth Bi 83 208.980
Polonium Po 84 209
Astatine At 85 210
Radon Rn 86 222
Francium Fr 87 223
Radium Ra 88 226
Actinium Ac 89 227
Thorium Th 90 232.038
Protactinium Pa 91 231.036
Uranium U 92 238.029
Neptunium Np 93 237
Plutonium Pu 94 244
Americium Am 95 243
Curium Cm 96 247
Berkelium Bk 97 247
Californium Cf 98 251
Einsteinium Es 99 252
Fermium Fm 100 257
Mendelevium Md 101 258
Nobelium No 102 259
Lawrencium Lr 103 266
Rutherfordium Rf 104 267
Dubnium Db 105 268
Seaborgium Sg 106 269
Bohrium Bh 107 270
Hassium Hs 108 277
Meitnerium Mt 109 278
Darmstadtium Ds 110 281
Roentgenium Rg 111 282
Copernicium Cn 112 285
Nihonium Nh 113 286
Flerovium Fl 114 289
Moscovium Mc 115 290
Livermorium Lv 116 293
Tennessine Ts 117 294
Oganesson Og 118 294
`;

const elements = raw.trim().split("\n").map(line => {
  const [name, symbol, number, mass] = line.trim().split(/\s+/);
  const z = Number(number);
  const m = Number(mass);
  const massNumber = Math.round(m);

  return {
    name, symbol, z, mass: m,
    protons: z,
    neutrons: Math.max(0, massNumber - z),
    electrons: z
  };
});

let current = elements.findIndex(e => e.symbol === "Au");
let playing = true;
let musicOn = true;
let audioContext = null;
let masterGain = null;
let animationId = null;
let startTime = performance.now();

const canvas = $("atomCanvas");
const ctx = canvas.getContext("2d");

function elementDescription(e) {
  if (e.z === 1) return "The lightest element and the main fuel source in stars.";
  if (e.z === 2) return "A noble gas used in balloons, cooling and scientific equipment.";
  if (e.z === 6) return "The fundamental element of organic chemistry and life.";
  if (e.z === 8) return "Essential for respiration and many combustion processes.";
  if (e.z === 26) return "A transition metal important in steel production.";
  if (e.z === 29) return "A conductive metal widely used in electrical wiring.";
  if (e.z === 47) return "A precious metal with high electrical conductivity.";
  if (e.z === 79) return "A dense, corrosion-resistant metal used in jewellery and electronics.";
  if (e.z === 92) return "A heavy element used as fuel in certain nuclear reactors.";
  return `${e.name} is element number ${e.z} on the periodic table. Its atomic number equals its proton count.`;
}

function renderList(filter = "") {
  const list = $("elementList");
  list.innerHTML = "";

  elements.filter(e =>
    e.name.toLowerCase().includes(filter.toLowerCase()) ||
    e.symbol.toLowerCase().includes(filter.toLowerCase()) ||
    String(e.z).includes(filter)
  ).forEach(e => {
    const button = document.createElement("button");
    button.className = "element-item" + (elements[current] === e ? " selected" : "");
    button.innerHTML = `
      <span class="element-number">${e.z}</span>
      <strong>${e.symbol}</strong>
      <small>${e.name}</small>`;
    button.addEventListener("click", () => selectElement(e.z - 1));
    list.appendChild(button);
  });
}

function selectElement(index) {
  current = Math.max(0, Math.min(elements.length - 1, index));
  const e = elements[current];

  $("elementTitle").innerHTML = `${e.name} <small>(${e.symbol})</small>`;
  $("elementSub").textContent =
    `Atomic number ${e.z} · Atomic mass ${e.mass} u`;
  $("stageLabel").textContent = `${e.symbol} · ${e.z}`;

  $("bigSymbol").textContent = e.symbol;
  $("atomicNo").textContent = e.z;
  $("nameFact").textContent = e.name;
  $("symbolFact").textContent = e.symbol;
  $("numberFact").textContent = e.z;
  $("massFact").textContent = `${e.mass} u`;
  $("protonCount").textContent = e.protons;
  $("neutronCount").textContent = e.neutrons;
  $("electronCount").textContent = e.electrons;

  $("periodFact").textContent =
    e.z <= 2 ? "1" :
    e.z <= 10 ? "2" :
    e.z <= 18 ? "3" :
    e.z <= 36 ? "4" :
    e.z <= 54 ? "5" :
    e.z <= 86 ? "6" : "7";

  $("groupFact").textContent =
    e.z >= 57 && e.z <= 71 ? "Lanthanide" :
    e.z >= 89 && e.z <= 103 ? "Actinide" :
    e.z >= 104 ? "Superheavy" : "Periodic table";

  $("factText").textContent = elementDescription(e);
  $("isotopeNote").textContent =
    `Estimated neutron count: ${e.neutrons}, using rounded atomic mass ${Math.round(e.mass)} as a representative mass number. Actual isotopes may differ.`;

  renderList($("search").value);
  startTime = performance.now();
}

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function glowCircle(x, y, radius, color, blur = 15) {
  ctx.save();
  ctx.shadowBlur = blur;
  ctx.shadowColor = color;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBackground(w, h, t) {
  const gradient = ctx.createRadialGradient(
    w * .5, h * .48, 5,
    w * .5, h * .48, Math.max(w, h) * .65
  );
  gradient.addColorStop(0, "#15396b");
  gradient.addColorStop(.45, "#091a36");
  gradient.addColorStop(1, "#020712");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 95; i++) {
    const x = ((i * 173.7) % w);
    const y = ((i * 91.3) % h);
    const twinkle = .3 + .7 * Math.abs(Math.sin(t * .001 + i));
    ctx.fillStyle = `rgba(150,215,255,${twinkle * .55})`;
    ctx.beginPath();
    ctx.arc(x, y, i % 9 === 0 ? 1.5 : .7, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawOrbit(cx, cy, rx, ry, angle, t) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(95,190,255,.38)";
  ctx.lineWidth = 1.2;
  ctx.shadowBlur = 12;
  ctx.shadowColor = "#40aaff";
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, .4, Math.PI * .88);
  ctx.strokeStyle = "rgba(180,225,255,.5)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function drawNucleus(cx, cy, radius, e, t) {
  const count = Math.min(e.protons + e.neutrons, 80);
  const particles = [];

  for (let i = 0; i < count; i++) {
    const isProton = i < Math.round(count * e.protons /
      Math.max(1, e.protons + e.neutrons));
    const angle = i * 2.39996;
    const ring = Math.sqrt((i + .5) / count) * radius * .9;
    const wobble = Math.sin(t * .002 + i * 1.7) * 1.3;
    particles.push({
      x: cx + Math.cos(angle) * (ring + wobble),
      y: cy + Math.sin(angle) * (ring + wobble),
      proton: isProton,
      depth: Math.sin(angle * 2 + t * .0007)
    });
  }

  const halo = ctx.createRadialGradient(cx, cy, 2, cx, cy, radius * 2.3);
  halo.addColorStop(0, "rgba(255,110,130,.3)");
  halo.addColorStop(1, "rgba(30,130,255,0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 2.3, 0, Math.PI * 2);
  ctx.fill();

  particles.sort((a, b) => a.depth - b.depth);

  particles.forEach(p => {
    const r = Math.max(2, radius * .105);
    const color = p.proton ? "#ff657b" : "#53cfff";
    const sphere = ctx.createRadialGradient(
      p.x - r * .35, p.y - r * .4, 1,
      p.x, p.y, r * 1.4
    );
    sphere.addColorStop(0, "#ffffff");
    sphere.addColorStop(.25, color);
    sphere.addColorStop(1, p.proton ? "#8c183c" : "#13558b");

    ctx.save();
    ctx.shadowBlur = 9;
    ctx.shadowColor = color;
    ctx.fillStyle = sphere;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  ctx.fillStyle = "rgba(255,255,255,.8)";
  ctx.font = "bold 10px Arial";
  ctx.textAlign = "center";
  ctx.fillText("NUCLEUS", cx, cy + radius + 18);
}

function drawAtom(t, target = ctx, options = {}) {
  const w = options.width || canvas.clientWidth;
  const h = options.height || canvas.clientHeight;
  const e = elements[current];
  const cx = w * .5;
  const cy = h * .49;
  const scale = Math.min(w, h);
  const nucleusRadius = Math.max(20, scale * .075);
  const maxOrbit = scale * .37;

  target.save();
  if (target !== ctx) {
    target.fillStyle = "#020817";
    target.fillRect(0, 0, w, h);
  }

  drawBackground(w, h, t);

  for (let i = 0; i < 3; i++) {
    const angle = i * Math.PI / 3 + t * .00008 * (i % 2 ? -1 : 1);
    drawOrbit(cx, cy, maxOrbit * (0.57 + i * .22),
      maxOrbit * (0.32 + i * .13), angle, t);
  }

  // Energy pulse rings
  for (let i = 0; i < 3; i++) {
    const pulse = ((t * .00022 + i / 3) % 1);
    const r = nucleusRadius * (1.8 + pulse * 5);
    target.beginPath();
    target.arc(cx, cy, r, 0, Math.PI * 2);
    target.strokeStyle = `rgba(65,185,255,${(1-pulse)*.15})`;
    target.lineWidth = 2;
    target.stroke();
  }

  drawNucleus(cx, cy, nucleusRadius, e, t);

  // Electron paths and moving electrons
  const electronCount = Math.min(e.electrons, 18);
  for (let i = 0; i < electronCount; i++) {
    const shell = i % 3;
    const angle = t * (.0007 + shell * .00018) +
      i * Math.PI * 2 / electronCount;
    const tilt = shell * Math.PI / 3;
    const rx = maxOrbit * (.57 + shell * .22);
    const ry = maxOrbit * (.32 + shell * .13);
    const x = cx + Math.cos(angle) * rx * Math.cos(tilt)
      - Math.sin(angle) * ry * Math.sin(tilt);
    const y = cy + Math.cos(angle) * rx * Math.sin(tilt)
      + Math.sin(angle) * ry * Math.cos(tilt);

    glowCircle(x, y, 4, "#ffe27c", 17);
    target.fillStyle = "#fff9c7";
    target.beginPath();
    target.arc(x, y, 2.5, 0, Math.PI * 2);
    target.fill();
  }

  // Particle legend
  target.textAlign = "left";
  target.font = "bold 12px Arial";
  target.fillStyle = "#ff8795";
  target.fillText("● Proton", 16, h - 62);
  target.fillStyle = "#68d8ff";
  target.fillText("● Neutron", 16, h - 43);
  target.fillStyle = "#ffe27c";
  target.fillText("● Electron", 16, h - 24);

  target.restore();
}

function animate(t) {
  if (playing) {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w && h) drawAtom(t);
  }
  animationId = requestAnimationFrame(animate);
}

function startMusic() {
  if (audioContext) {
    if (audioContext.state === "suspended") audioContext.resume();
    return;
  }

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    $("exportStatus").textContent = "Audio is not supported in this browser.";
    return;
  }

  audioContext = new AudioCtx();
  masterGain = audioContext.createGain();
  masterGain.gain.value = .0001;
  masterGain.connect(audioContext.destination);

  const now = audioContext.currentTime;
  masterGain.gain.setTargetAtTime(.12, now, 2);

  // Cinematic layered ambient synth score
  const notes = [110, 164.81, 220, 261.63, 329.63];

  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();

    oscillator.type = index % 2 ? "triangle" : "sine";
    oscillator.frequency.value = frequency;
    filter.type = "lowpass";
    filter.frequency.value = 650 + index * 170;
    gain.gain.value = index === 0 ? .18 : .055;

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    oscillator.start();
  });

  // Slow bass pulse
  const bass = audioContext.createOscillator();
  const bassGain = audioContext.createGain();
  bass.type = "sine";
  bass.frequency.value = 55;
  bassGain.gain.value = .09;
  bass.connect(bassGain);
  bassGain.connect(masterGain);
  bass.start();

  // Repeating arpeggio
  const arpNotes = [440, 523.25, 659.25, 783.99];
  let arpIndex = 0;

  function arp() {
    if (!audioContext || !musicOn) return;

    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const time = audioContext.currentTime;

    osc.type = "sine";
    osc.frequency.value = arpNotes[arpIndex % arpNotes.length];
    gain.gain.setValueAtTime(.0001, time);
    gain.gain.exponentialRampToValueAtTime(.035, time + .06);
    gain.gain.exponentialRampToValueAtTime(.0001, time + .65);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(time);
    osc.stop(time + .7);

    arpIndex++;
    setTimeout(arp, 650);
  }

  arp();
}

function toggleMusic() {
  musicOn = !musicOn;
  $("musicBtn").textContent = musicOn ? "♫ Music: On" : "♫ Music: Off";
  $("musicBtn").classList.toggle("active", musicOn);

  if (musicOn) {
    startMusic();
    if (masterGain) {
      masterGain.gain.setTargetAtTime(.12, audioContext.currentTime, .4);
    }
  } else if (masterGain && audioContext) {
    masterGain.gain.setTargetAtTime(.0001, audioContext.currentTime, .4);
  }
}

function drawVideoOverlay(c, w, h, e, showParticles) {
  c.fillStyle = "rgba(3,10,25,.78)";
  c.fillRect(20, 20, w - 40, 66);

  c.fillStyle = "#67ddff";
  c.font = `bold ${Math.max(20, w * .035)}px Arial`;
  c.fillText(`${e.name} (${e.symbol})`, 38, 54);

  c.fillStyle = "#ffffff";
  c.font = `${Math.max(12, w * .018)}px Arial`;
  c.fillText(`Atomic Number: ${e.z}   Atomic Mass: ${e.mass} u`, 38, 75);

  if (!showParticles) return;

  const boxW = Math.min(w - 40, 460);
  const boxH = 124;
  const x = 20;
  const y = h - boxH - 22;

  c.fillStyle = "rgba(3,10,25,.88)";
  c.fillRect(x, y, boxW, boxH);
  c.strokeStyle = "rgba(83,217,255,.7)";
  c.strokeRect(x, y, boxW, boxH);

  c.fillStyle = "#67ddff";
  c.font = "bold 15px Arial";
  c.fillText("PARTICLE COMPOSITION", x + 14, y + 23);

  const rows = [
    ["PROTON", "+1", "NUCLEUS", e.protons, "#ff7184"],
    ["NEUTRON", "0", "NUCLEUS", e.neutrons, "#63cfff"],
    ["ELECTRON", "-1", "SHELLS", e.electrons, "#ffe27c"]
  ];

  c.font = "12px Arial";
  rows.forEach((r, i) => {
    const yy = y + 48 + i * 22;
    c.fillStyle = r[4];
    c.fillText(r[0], x + 14, yy);
    c.fillStyle = "#ffffff";
    c.fillText(`Charge ${r[1]}   ${r[2]}   Count: ${r[3]}`, x + 112, yy);
  });
}

async function exportOne(format, duration) {
  const vertical = format === "vertical";
  const w = vertical ? 720 : 1280;
  const h = vertical ? 1280 : 720;

  const videoCanvas = document.createElement("canvas");
  videoCanvas.width = w;
  videoCanvas.height = h;
  const vctx = videoCanvas.getContext("2d");

  const stream = videoCanvas.captureStream(30);
  const includeMusic = $("includeMusic").checked && musicOn;
  const showParticles = $("includeParticles").checked;

  if (includeMusic) {
    startMusic();
    if (audioContext && masterGain) {
      const destination = audioContext.createMediaStreamDestination();
      masterGain.connect(destination);
      destination.stream.getAudioTracks().forEach(track => stream.addTrack(track));
    }
  }

  const mimeTypes = [
    "video/mp4;codecs=h264",
    "video/webm;codecs=vp9",
    "video/webm;codecs=vp8",
    "video/webm"
  ];

  const mimeType = mimeTypes.find(type =>
    MediaRecorder.isTypeSupported(type)
  );

  if (!mimeType) {
    throw new Error("Your browser does not support video recording.");
  }

  const recorder = new MediaRecorder(stream, {
    mimeType,
    videoBitsPerSecond: 5000000
  });

  const chunks = [];
  recorder.ondataavailable = event => {
    if (event.data.size) chunks.push(event.data);
  };

  const finished = new Promise((resolve, reject) => {
    recorder.onstop = resolve;
    recorder.onerror = () => reject(new Error("Video recording failed."));
  });

  recorder.start();
  const e = elements[current];
  const started = performance.now();

  function frame(now) {
    const elapsed = now - started;
    const seconds = elapsed / 1000;
    const progress = Math.min(1, seconds / duration);

    drawAtom(now, vctx, { width: w, height: h });
    drawVideoOverlay(vctx, w, h, e, showParticles);

    vctx.fillStyle = "#ffffff";
    vctx.font = "14px Arial";
    vctx.fillText(`${Math.floor(seconds)}s`, w - 65, h - 18);

    if (progress < 1 && recorder.state === "recording") {
      requestAnimationFrame(frame);
    } else if (recorder.state === "recording") {
      recorder.stop();
    }
  }

  requestAnimationFrame(frame);
  await finished;

  const blob = new Blob(chunks, { type: mimeType });
  const url = URL.createObjectURL(blob);
  const extension = mimeType.includes("mp4") ? "mp4" : "webm";
  const a = document.createElement("a");
  a.href = url;
  a.download = `${e.name}_${format}.${extension}`;
  a.click();

  setTimeout(() => URL.revokeObjectURL(url), 30000);
  stream.getTracks().forEach(track => track.stop());
}

async function exportVideos() {
  const button = $("exportBtn");
  const status = $("exportStatus");
  const layout = $("layout").value;
  const duration = Number($("duration").value);

  button.disabled = true;

  try {
    const formats = layout === "both"
      ? ["vertical", "landscape"]
      : [layout];

    for (let i = 0; i < formats.length; i++) {
      status.textContent =
        `Generating ${formats[i]} video (${i + 1}/${formats.length})…`;
      await exportOne(formats[i], duration);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    status.textContent = "Video export completed. Check your Downloads folder.";
  } catch (error) {
    status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
}

$("search").addEventListener("input", event =>
  renderList(event.target.value)
);

$("playBtn").addEventListener("click", () => {
  playing = !playing;
  $("playBtn").textContent = playing ? "Ⅱ Pause" : "▶ Play";
});

$("resetBtn").addEventListener("click", () => {
  startTime = performance.now();
  selectElement(current);
});

$("musicBtn").addEventListener("click", toggleMusic);
$("exportBtn").addEventListener("click", exportVideos);

$("installBtn").addEventListener("click", async () => {
  if (window.installPrompt) {
    window.installPrompt.prompt();
    window.installPrompt = null;
  }
});

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  window.installPrompt = event;
  $("installBtn").hidden = false;
});

window.addEventListener("resize", resizeCanvas);

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(console.error);
  });
}

resizeCanvas();
selectElement(current);
renderList();
animationId = requestAnimationFrame(animate);
