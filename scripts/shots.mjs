// Captures the live projects shown in the Work section and saves them as optimized JPGs
// in public/work. Needs Google Chrome installed. Run: pnpm shots
import { execFileSync } from "node:child_process";
import { mkdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";

const CHROME = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const sites = {
  autonpro: "https://autonpro.com",
  voiceagent: "https://voiceagent.eskander-taher.dev",
  elevenpls: "https://www.elevenpls.com",
  tech: "https://tech.elevenpls.com",
  gordgroup: "https://gordgroup.com",
  yemenhires: "https://yemenhires.com",
  arabicdream: "https://arabic-dream.ru",
  alziyadimed: "https://alziyadimed.com",
  sharraf: "https://sharraft-travel.com",
  amalalkhair: "https://amalalkhair.com",
  masar: "https://masaratc.com",
  aseeltex: "https://aseeltex.com",
};

mkdirSync(".shots", { recursive: true });
mkdirSync("public/work", { recursive: true });
const only = process.argv.slice(2);
for (const [name, url] of Object.entries(sites)) {
  if (only.length && !only.includes(name)) continue;
  const raw = resolve(`.shots/${name}.png`);
  try {
    execFileSync(
      CHROME,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        `--user-data-dir=${resolve(".shots/profile")}`,
        "--window-size=1440,900",
        "--virtual-time-budget=12000",
        `--screenshot=${raw}`,
        url,
      ],
      { stdio: "ignore", timeout: 120_000 },
    );
    if (!existsSync(raw)) throw new Error("no file");
    await sharp(raw).resize(1440, 900).jpeg({ quality: 78, mozjpeg: true }).toFile(`public/work/${name}.jpg`);
    console.log("ok", name);
  } catch (e) {
    console.log("fail", name, e.message);
  }
}
