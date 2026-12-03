// Realistic-looking FAKE hacking prank. Nothing real is accessed.
const { createCanvas, loadImage } = require("canvas");
const fs = require("fs-extra");
const axios = require("axios");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rnd = (n) => Math.floor(Math.random() * n);
const hex = (n) => Array.from({ length: n }, () => "0123456789abcdef"[rnd(16)]).join("");
const bar = (p) => { const f = Math.round(p / 5); return "█".repeat(f) + "░".repeat(20 - f) + ` ${p}%`; };
const ip = () => `${rnd(200) + 20}.${rnd(255)}.${rnd(255)}.${rnd(254) + 1}`;

const MONO = "monospace";
const G = "#00ff66", CY = "#22d3ee", AM = "#fbbf24", RD = "#ff4d4d";
const AVATAR_URL = (id) =>
  `https://graph.facebook.com/${id}/picture?width=300&height=300&access_token=6628568379%7Cc1e620fa708a1d5696fb991c1bde5662`;

async function getAvatar(id) {
  try {
    const res = await axios.get(AVATAR_URL(id), { responseType: "arraybuffer" });
    return await loadImage(Buffer.from(res.data));
  } catch (e) {
    return null;
  }
}

function background(ctx, W, H) {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#020805");
  bg.addColorStop(1, "#06140a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(0,255,102,0.05)";
  ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.font = `13px ${MONO}`;
  ctx.textAlign = "left";
  for (let i = 0; i < 280; i++) {
    ctx.fillStyle = `rgba(0,255,100,${Math.random() * 0.10})`;
    ctx.fillText(Math.random() < 0.5 ? "0" : "1", Math.random() * W, 60 + Math.random() * (H - 60));
  }
}

function panel(ctx, x, y, w, h, title) {
  ctx.fillStyle = "rgba(2,14,7,0.82)";
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = "rgba(0,255,102,0.45)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, w, h);
  const k = 14;
  ctx.strokeStyle = G;
  ctx.lineWidth = 3;
  [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * k); ctx.lineTo(cx, cy); ctx.lineTo(cx + dx * k, cy);
    ctx.stroke();
  });
  if (title) {
    ctx.fillStyle = "#6fbf8a";
    ctx.font = `bold 12px ${MONO}`;
    ctx.textAlign = "left";
    ctx.fillText(title, x + 14, y + 20);
  }
}

function titleBar(ctx, W, left, right) {
  ctx.fillStyle = "#0c1a11";
  ctx.fillRect(0, 0, W, 40);
  ["#ff5f56", "#ffbd2e", "#27c93f"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(24 + i * 24, 20, 7, 0, Math.PI * 2); ctx.fill();
  });
  ctx.font = `15px ${MONO}`;
  ctx.textAlign = "left";
  ctx.fillStyle = "#8fd9a8";
  ctx.fillText(left, 110, 25);
  ctx.textAlign = "right";
  ctx.fillStyle = G;
  ctx.fillText(right, W - 20, 25);
  ctx.textAlign = "left";
}

function drawAvatar(ctx, img, cx, cy, r) {
  if (img) {
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(img, cx - r, cy - r, r * 2, r * 2);
    ctx.restore();
    ctx.fillStyle = "rgba(0,255,102,0.10)";
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = "#12301d";
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  }
}

function finish(ctx, W, H) {
  ctx.fillStyle = "rgba(0,0,0,0.14)";
  for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1);
  const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.75);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}

const stampNow = () => new Date().toISOString().replace("T", " ").slice(0, 19) + " UTC";

// ============ IMAGE 1: main "access granted" dashboard ============
async function buildImage(o, outPath) {
  const { id, name, tIP, token, device, passLen, tried, avatar } = o;
  const W = 1000, H = 600;
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  const glow = (color, blur) => { ctx.shadowColor = color; ctx.shadowBlur = blur; };
  const noGlow = () => { ctx.shadowBlur = 0; };

  background(ctx, W, H);
  titleBar(ctx, W, "root@kali: ~/fbbreach v4.2.1", "● PROXY CHAIN: 3 NODES   ● TOR: ON   ● VPN: ON");

  // ----- left: target panel -----
  panel(ctx, 24, 56, 270, 520, "// TARGET");
  const cx = 159, cy = 200, r = 78;
  drawAvatar(ctx, avatar, cx, cy, r);
  glow(G, 12);
  ctx.strokeStyle = G;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy, r + 5, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(cx, cy, r + 16, 0, Math.PI * 2); ctx.stroke();
  noGlow();
  ctx.strokeStyle = "rgba(0,255,102,0.7)";
  ctx.lineWidth = 1.5;
  [[cx - r - 26, cy, cx - r + 8, cy], [cx + r - 8, cy, cx + r + 26, cy],
   [cx, cy - r - 26, cx, cy - r + 8], [cx, cy + r - 8, cx, cy + r + 26]].forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  });

  glow(RD, 10);
  ctx.fillStyle = "rgba(255,77,77,0.18)";
  ctx.fillRect(59, 305, 200, 30);
  ctx.strokeStyle = RD;
  ctx.lineWidth = 2;
  ctx.strokeRect(59, 305, 200, 30);
  ctx.fillStyle = RD;
  ctx.font = `bold 18px ${MONO}`;
  ctx.textAlign = "center";
  ctx.fillText("◉ TARGET LOCKED", cx, 326);
  noGlow();

  ctx.fillStyle = "#e6ffee";
  ctx.font = `bold 20px ${MONO}`;
  ctx.fillText(name.length > 18 ? name.slice(0, 17) + "…" : name, cx, 366);
  ctx.textAlign = "left";
  [["ID", id], ["IP", tIP], ["OS", device], ["PORT", "443 / 8080 / 5222"], ["ENC", "AES-256"], ["STATUS", "COMPROMISED"]]
    .forEach(([k, v], i) => {
      ctx.fillStyle = "#4f9a68";
      ctx.font = `13px ${MONO}`;
      ctx.fillText(k, 44, 398 + i * 25);
      ctx.fillStyle = k === "STATUS" ? RD : "#c8f5d6";
      ctx.font = `bold 13px ${MONO}`;
      ctx.fillText(String(v).slice(0, 20), 108, 398 + i * 25);
    });
  ctx.fillStyle = "#4f9a68";
  ctx.font = `12px ${MONO}`;
  ctx.fillText("SESSION", 44, 556);
  ctx.fillStyle = CY;
  ctx.fillText(token.slice(0, 22) + "…", 108, 556);

  // ----- right top: terminal -----
  panel(ctx, 310, 56, 666, 262, "// TERMINAL");
  const log = [
    ["[*]", CY, `Target resolved ........ ${tIP}`],
    ["[+]", G, "Port scan ............. 443, 8080, 5222"],
    ["[!]", AM, "Firewall detected ....... retry 2/3"],
    ["[+]", G, "Firewall ............... BYPASSED"],
    ["[+]", G, "Session hijack ......... TOKEN CAPTURED"],
    ["[*]", CY, `Brute force ............ ${tried} keys`],
    ["[+]", G, `Password ............... ${"*".repeat(passLen)}`],
    ["[+]", G, "2FA .................... BYPASSED"],
    ["[+]", G, "Inbox / Contacts ....... COPIED"],
    ["[+]", G, "Logs ................... WIPED"]
  ];
  ctx.font = `15px ${MONO}`;
  log.forEach(([tag, col, text], i) => {
    ctx.fillStyle = col;
    ctx.fillText(tag, 330, 92 + i * 22);
    ctx.fillStyle = col === AM ? AM : "#bff5d0";
    ctx.fillText(text, 368, 92 + i * 22);
  });
  // blinking cursor
  ctx.fillStyle = G;
  ctx.fillText("root@kali:~# _", 330, 92 + log.length * 22 + 4);

  // ----- middle: memory dump -----
  panel(ctx, 310, 332, 380, 138, "// MEMORY DUMP");
  ctx.font = `13px ${MONO}`;
  for (let i = 0; i < 5; i++) {
    const addr = "0x" + (0x4a00 + i * 16).toString(16).toUpperCase();
    const bytes = Array.from({ length: 8 }, () => hex(2)).join(" ");
    const ascii = Array.from({ length: 8 }, () => "#@%&$!?x01"[rnd(10)]).join("");
    ctx.fillStyle = "#4f9a68"; ctx.fillText(addr, 328, 372 + i * 20);
    ctx.fillStyle = "#9be8b4"; ctx.fillText(bytes, 392, 372 + i * 20);
    ctx.fillStyle = "#4f9a68"; ctx.fillText("|" + ascii + "|", 612, 372 + i * 20);
  }

  // ----- middle right: system + traffic graph -----
  panel(ctx, 704, 332, 272, 138, "// SYSTEM");
  [["CRACK", 100, G], ["UPLOAD", 100, CY]].forEach(([label, val, col], i) => {
    const y = 342 + i * 22;
    ctx.fillStyle = "#6fbf8a"; ctx.font = `12px ${MONO}`;
    ctx.fillText(label, 722, y + 12);
    ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fillRect(786, y, 140, 12);
    ctx.fillStyle = col; ctx.fillRect(786, y, Math.round(140 * val / 100), 12);
    ctx.fillStyle = "#e6ffee"; ctx.fillText(val + "%", 932, y + 12);
  });
  ctx.fillStyle = "#6fbf8a"; ctx.font = `11px ${MONO}`;
  ctx.fillText("TRAFFIC", 722, 402);
  ctx.fillStyle = CY;
  ctx.fillText(`↑ ${(2 + Math.random() * 6).toFixed(1)} MB/s`, 880, 402);
  // graph
  const gx = 722, gy = 410, gw = 238, gh = 52;
  ctx.strokeStyle = "rgba(0,255,102,0.18)";
  ctx.lineWidth = 1;
  ctx.strokeRect(gx, gy, gw, gh);
  const pts = Array.from({ length: 24 }, (_, i) => 0.25 + 0.5 * Math.abs(Math.sin(i / 2.2 + Math.random())) + Math.random() * 0.2);
  ctx.beginPath();
  pts.forEach((p, i) => {
    const px = gx + (i / (pts.length - 1)) * gw;
    const py = gy + gh - Math.min(p, 1) * (gh - 4);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  });
  ctx.strokeStyle = CY;
  ctx.lineWidth = 2;
  ctx.stroke();

  // ----- bottom: ACCESS GRANTED with glitch -----
  glow(G, 22);
  ctx.fillStyle = "rgba(0,255,102,0.12)";
  ctx.fillRect(310, 486, 666, 90);
  ctx.strokeStyle = G;
  ctx.lineWidth = 3;
  ctx.strokeRect(310, 486, 666, 90);
  noGlow();
  ctx.textAlign = "center";
  ctx.font = `bold 46px ${MONO}`;
  ctx.fillStyle = "rgba(255,0,80,0.55)";
  ctx.fillText("ACCESS GRANTED", 640, 540);
  ctx.fillStyle = "rgba(0,220,255,0.55)";
  ctx.fillText("ACCESS GRANTED", 646, 542);
  glow(G, 22);
  ctx.fillStyle = G;
  ctx.fillText("ACCESS GRANTED", 643, 541);
  noGlow();
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = `rgba(0,255,102,${0.10 + Math.random() * 0.18})`;
    ctx.fillRect(314 + Math.random() * 520, 490 + Math.random() * 60, 40 + Math.random() * 140, 2);
  }
  ctx.fillStyle = "#8fd9a8";
  ctx.font = `13px ${MONO}`;
  ctx.fillText(`ROOT SHELL OPENED  //  FULL CONTROL  //  ${stampNow()}`, 643, 565);
  ctx.textAlign = "left";

  finish(ctx, W, H);
  fs.writeFileSync(outPath, canvas.toBuffer());
}

// ============ IMAGE 2: inbox extractor (hacker-tool style, redacted) ============
async function buildInboxImage(o, outPath) {
  const { id, name, avatar } = o;
  const W = 1000, H = 680;
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  const glow = (color, blur) => { ctx.shadowColor = color; ctx.shadowBlur = blur; };
  const noGlow = () => { ctx.shadowBlur = 0; };

  background(ctx, W, H);
  titleBar(ctx, W, "root@kali: ~/fbbreach :: inbox_extractor", "● SESSION HIJACKED   ● DECRYPT: AES-256");

  const totalMsgs = 2000 + rnd(3000);
  const contacts = 150 + rnd(250);
  const photos = 600 + rnd(1400);
  const voice = 20 + rnd(80);
  const sizeMB = 200 + rnd(900);
  const fmt = (n) => n.toLocaleString("en-US");

  // ----- header: target mini card -----
  panel(ctx, 24, 56, 276, 104, "// TARGET");
  drawAvatar(ctx, avatar, 72, 112, 34);
  glow(G, 8);
  ctx.strokeStyle = G;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(72, 112, 37, 0, Math.PI * 2); ctx.stroke();
  noGlow();
  ctx.fillStyle = "#e6ffee";
  ctx.font = `bold 15px ${MONO}`;
  ctx.fillText(name.length > 16 ? name.slice(0, 15) + "…" : name, 120, 106);
  ctx.fillStyle = "#4f9a68";
  ctx.font = `12px ${MONO}`;
  ctx.fillText("ID " + String(id).slice(0, 15), 120, 126);
  ctx.fillStyle = RD;
  ctx.fillText("ACCESS: ROOT", 120, 146);

  // ----- header: stat cards -----
  [["MESSAGES", fmt(totalMsgs), G], ["CONTACTS", fmt(contacts), CY], ["PHOTOS", fmt(photos), AM], ["VOICE", fmt(voice), RD]]
    .forEach(([label, val, col], i) => {
      const x = 316 + i * 170;
      panel(ctx, x, 56, 150, 104, "");
      ctx.fillStyle = "#6fbf8a";
      ctx.font = `12px ${MONO}`;
      ctx.textAlign = "center";
      ctx.fillText(label, x + 75, 82);
      glow(col, 12);
      ctx.fillStyle = col;
      ctx.font = `bold 34px ${MONO}`;
      ctx.fillText(val, x + 75, 128);
      noGlow();
      ctx.fillStyle = "#4f9a68";
      ctx.font = `11px ${MONO}`;
      ctx.fillText("EXTRACTED", x + 75, 148);
      ctx.textAlign = "left";
    });

  // ----- main: conversation dump -----
  panel(ctx, 24, 176, 952, 344, "// INBOX DUMP  —  messenger.db");
  const cols = [["#", 44], ["CONVERSATION", 98], ["PREVIEW", 232], ["MSGS", 600], ["MEDIA", 676], ["LAST ACTIVE", 756], ["STATUS", 880]];
  ctx.fillStyle = "#4f9a68";
  ctx.font = `bold 12px ${MONO}`;
  cols.forEach(([t, x]) => ctx.fillText(t, x, 214));
  ctx.strokeStyle = "rgba(0,255,102,0.25)";
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(40, 222); ctx.lineTo(960, 222); ctx.stroke();

  const mo = ["12-03", "12-02", "12-02", "12-01", "11-30"];
  for (let i = 0; i < 10; i++) {
    const y = 246 + i * 25;
    const enc = i === 3 || i === 7;
    ctx.font = `14px ${MONO}`;
    ctx.fillStyle = "#4f9a68";
    ctx.fillText(String(i + 1).padStart(4, "0"), 44, y);
    ctx.fillStyle = "#c8f5d6";
    ctx.fillText("USER_" + hex(6).toUpperCase(), 98, y);
    // redacted message preview bar
    const bw = 170 + rnd(190);
    ctx.fillStyle = "#16402a";
    ctx.fillRect(232, y - 12, bw, 15);
    ctx.fillStyle = "rgba(0,255,102,0.30)";
    ctx.fillRect(232, y - 12, bw, 2);
    ctx.fillStyle = CY;
    ctx.fillText(String(20 + rnd(480)), 600, y);
    ctx.fillStyle = AM;
    ctx.fillText("x" + rnd(40), 676, y);
    ctx.fillStyle = "#9be8b4";
    ctx.fillText(`${mo[rnd(mo.length)]} ${String(rnd(24)).padStart(2, "0")}:${String(rnd(60)).padStart(2, "0")}`, 756, y);
    ctx.fillStyle = enc ? AM : G;
    ctx.fillText(enc ? "ENCRYPTED" : "DECRYPTED", 880, y);
  }
  ctx.fillStyle = "#4f9a68";
  ctx.font = `13px ${MONO}`;
  ctx.fillText(`... ${fmt(40 + rnd(300))} more conversations`, 98, 506);

  // ----- bottom left: progress -----
  panel(ctx, 24, 536, 476, 124, "// PROGRESS");
  [["MESSAGES", G], ["MEDIA", CY], ["COMPRESS", AM]].forEach(([label, col], i) => {
    const y = 560 + i * 30;
    ctx.fillStyle = "#6fbf8a";
    ctx.font = `12px ${MONO}`;
    ctx.fillText(label, 44, y + 12);
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fillRect(130, y, 290, 14);
    ctx.fillStyle = col;
    ctx.fillRect(130, y, 290, 14);
    ctx.fillStyle = "#e6ffee";
    ctx.fillText("100%", 432, y + 12);
  });

  // ----- bottom right: complete banner -----
  glow(G, 20);
  ctx.fillStyle = "rgba(0,255,102,0.12)";
  ctx.fillRect(516, 536, 460, 124);
  ctx.strokeStyle = G;
  ctx.lineWidth = 3;
  ctx.strokeRect(516, 536, 460, 124);
  noGlow();
  ctx.textAlign = "center";
  ctx.font = `bold 30px ${MONO}`;
  ctx.fillStyle = "rgba(255,0,80,0.5)";
  ctx.fillText("INBOX DUMP COMPLETE", 743, 584);
  ctx.fillStyle = "rgba(0,220,255,0.5)";
  ctx.fillText("INBOX DUMP COMPLETE", 749, 586);
  glow(G, 18);
  ctx.fillStyle = G;
  ctx.fillText("INBOX DUMP COMPLETE", 746, 585);
  noGlow();
  ctx.fillStyle = "#8fd9a8";
  ctx.font = `13px ${MONO}`;
  ctx.fillText(`saved: /root/dumps/${String(id).slice(-8)}_inbox.zip`, 746, 616);
  ctx.fillText(`size: ${sizeMB} MB  //  ${stampNow()}`, 746, 640);
  ctx.textAlign = "left";

  finish(ctx, W, H);
  fs.writeFileSync(outPath, canvas.toBuffer());
}

module.exports = {
  config: {
    name: "hack2",
    aliases: ["hacker2"],
    version: "5.0",
    author: "Farhan Abir",
    countDown: 30,
    role: 0,
    category: "fun",
    shortDescription: { en: "Realistic fake hacking prank" },
    guide: { en: "{pn} @mention" }
  },

  onStart: async function ({ api, event }) {
    const id = Object.keys(event.mentions || {})[0] || event.senderID;
    let name = "target";
    try {
      const info = await api.getUserInfo(id);
      name = info[id].name;
    } catch (e) {}

    const tIP = ip();
    const sessionToken = hex(32);
    const pass = "*".repeat(9 + rnd(4));
    const device = ["Android 13", "Android 14", "iPhone iOS 17", "Windows 11"][rnd(4)];
    const port = [443, 8080, 5222][rnd(3)];
    const pid = 1000 + rnd(8000);

    const L = (tag, text) => `${tag} ${text}`;
    const c = (n) => n.toLocaleString("en-US");

    const steps = [
      "💻 হ্যাকিং শুরু হচ্ছে...",
      "🔍 টার্গেট খোঁজা হচ্ছে...",
      "⚡ অ্যাকাউন্ট স্ক্যান চলছে...",
      "🔐 সিকিউরিটি চেক হচ্ছে...",
      "☠️ ডেটা প্রসেসিং চলছে...",
      "💀 অ্যাক্সেস যাচাই হচ্ছে...",
      "🔥 ফাইনাল প্রসেসিং...",
      "✅ হ্যাকিং সম্পন্ন!"
    ];

    const done = [];
    const render = (last) =>
      "☠️ HACKING MODE ACTIVATED\n\n" +
      done.map((t) => `* ${t}`).join("\n\n") +
      (last ? "\n\n☠️ MISSION COMPLETE ✅" : "");

    let sent = null;
    let edits = 0;
    const MAX_EDITS = 4; // Messenger limits how many times one message can be edited

    const sendNew = (text, replyTo) =>
      new Promise((res) => {
        let done = false;
        const fin = (info) => { if (!done) { done = true; res(info || null); } };
        setTimeout(() => fin(null), 8000);
        try {
          api.sendMessage(text, event.threadID, (err, info) => fin(err ? null : info), replyTo);
        } catch (e) { fin(null); }
      });

    const tryEdit = (text, mid) =>
      new Promise((res) => {
        let done = false;
        const fin = (ok) => { if (!done) { done = true; res(ok); } };
        setTimeout(() => fin(false), 6000);
        try {
          const r = api.editMessage(text, mid, (err) => fin(!err));
          if (r && typeof r.then === "function") r.then(() => fin(true), () => fin(false));
        } catch (e) { fin(false); }
      });

    const send = async (text) => {
      if (!sent) {
        sent = await sendNew(text, event.messageID);
        edits = 0;
        return;
      }
      if (edits < MAX_EDITS && typeof api.editMessage === "function") {
        edits++;
        if (await tryEdit(text, sent.messageID)) return;
      }
      // edit limit reached or edit failed: post a fresh message, remove the old one
      const old = sent;
      const fresh = await sendNew(text);
      if (fresh) {
        sent = fresh;
        edits = 0;
        try { api.unsendMessage(old.messageID); } catch (e) {}
      }
    };

    for (let i = 0; i < steps.length; i++) {
      done.push(steps[i]);
      await send(render(i === steps.length - 1));
      await sleep(1800 + rnd(1400));
    }

    // hacker-style result images (own design, no Facebook UI copy)
    const data = {
      id, name, tIP, token: sessionToken, device,
      passLen: pass.length, tried: c(120000 + rnd(80000)),
      avatar: await getAvatar(id)
    };
    try { await fs.ensureDir(__dirname + "/cache"); } catch (e) {}

    for (const [tag, build] of [["main", buildImage], ["inbox", buildInboxImage]]) {
      const p = __dirname + `/cache/hack_${tag}_${id}_${Date.now()}.png`;
      try {
        await build(data, p);
        await sleep(1500);
        await new Promise((res) => {
          setTimeout(res, 10000);
          api.sendMessage(
            { body: "", attachment: fs.createReadStream(p) },
            event.threadID,
            () => { fs.unlink(p).catch(() => {}); res(); }
          );
        });
      } catch (e) {
        console.error(`hack2 ${tag} image error:`, e.message);
      }
    }
  }
};
