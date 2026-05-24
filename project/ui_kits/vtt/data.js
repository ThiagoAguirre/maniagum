/* eslint-disable */
// Mock data for the VTT kit. Just plain JS attached to window.
window.MGData = {
  scene: {
    name: "The Drowned Chapel",
    chapter: "Chapter 3 · The Marsh Below",
    round: 4,
    map: {
      // 24x16 grid. Walls drawn from segments. Stones drawn as a backdrop.
      cols: 24,
      rows: 16,
      // Fog cells (col,row) hidden from players
      fog: (() => {
        // Only hide the unexplored inner chapel — the area BEHIND the partition.
        const out = [];
        for (let r = 2; r < 13; r++) for (let c = 15; c < 21; c++) {
          if ((r < 6 || r > 8) && c > 14) out.push([c, r]);
        }
        // and a strip in the far south-east
        for (let r = 11; r < 14; r++) for (let c = 12; c < 21; c++) out.push([c, r]);
        return out;
      })(),
      walls: [
        // outer rectangle of the chapel
        { x1: 3, y1: 1, x2: 21, y2: 1 },
        { x1: 3, y1: 14, x2: 21, y2: 14 },
        { x1: 3, y1: 1, x2: 3, y2: 14 },
        { x1: 21, y1: 1, x2: 21, y2: 14 },
        // interior partition
        { x1: 14, y1: 1, x2: 14, y2: 6 },
        { x1: 14, y1: 9, x2: 14, y2: 14 },
      ],
      lights: [{ x: 12, y: 8, r: 5 }],
    },
  },
  actors: [
    { id: "br", name: "Brennor",     init: 18, hp:  24, hpMax: 38, ac: 18, kind: "pc",
      color: "#56714A", token: "BR", x: 8,  y: 9,
      conditions: ["blessed"],
      stats: { STR: 16, DEX: 12, CON: 14, INT: 9, WIS: 13, CHA: 10 },
      mods:  { STR: "+3", DEX: "+1", CON: "+2", INT: "−1", WIS: "+1", CHA: "+0" },
      summary: "Lvl 5 · Human Fighter · the party's front line.",
      attacks: [
        { name: "Longsword",     dmg: "1d8+3 slashing" },
        { name: "Heavy crossbow", dmg: "1d10+1 piercing (100 / 400)" },
      ],
    },
    { id: "el", name: "Elwen",       init: 14, hp:  12, hpMax: 28, ac: 13, kind: "pc",
      color: "#36548A", token: "EL", x: 7,  y: 10,
      conditions: ["concentration"],
      stats: { STR: 8, DEX: 14, CON: 12, INT: 16, WIS: 13, CHA: 11 },
      mods:  { STR: "−1", DEX: "+2", CON: "+1", INT: "+3", WIS: "+1", CHA: "+0" },
      summary: "Lvl 5 · Elf Wizard · concentrating on bless.",
      attacks: [
        { name: "Fire bolt",   dmg: "2d10 fire (120 ft)" },
        { name: "Quarterstaff", dmg: "1d6−1 bludgeoning" },
      ],
    },
    { id: "g1", name: "Goblin scout", init: 12, hp: 4, hpMax: 22, ac: 12, kind: "npc",
      color: "#7A5A22", token: "G1", x: 16, y: 8,
      conditions: ["bloodied"],
      stats: { STR: 8, DEX: 14, CON: 12, INT: 10, WIS: 11, CHA: 8 },
      mods:  { STR: "−1", DEX: "+2", CON: "+1", INT: "+0", WIS: "+0", CHA: "−1" },
      summary: "Small humanoid · neutral evil · darkvision 60 ft.",
      attacks: [
        { name: "Scimitar",  dmg: "1d6+2 slashing" },
        { name: "Shortbow",  dmg: "1d6+2 piercing (80 / 320)" },
      ],
    },
    { id: "g2", name: "Goblin scout", init: 11, hp: 11, hpMax: 22, ac: 12, kind: "npc",
      color: "#7A5A22", token: "G2", x: 17, y: 9,
      conditions: [],
      stats: { STR: 8, DEX: 14, CON: 12, INT: 10, WIS: 11, CHA: 8 },
      mods:  { STR: "−1", DEX: "+2", CON: "+1", INT: "+0", WIS: "+0", CHA: "−1" },
      summary: "Small humanoid · neutral evil · darkvision 60 ft.",
      attacks: [
        { name: "Scimitar",  dmg: "1d6+2 slashing" },
        { name: "Shortbow",  dmg: "1d6+2 piercing (80 / 320)" },
      ],
    },
    { id: "sh", name: "Marsh shaman", init: 9, hp: 28, hpMax: 28, ac: 14, kind: "npc",
      color: "#1F365A", token: "SH", x: 18, y: 8,
      conditions: [],
      stats: { STR: 9, DEX: 12, CON: 13, INT: 13, WIS: 16, CHA: 11 },
      mods:  { STR: "−1", DEX: "+1", CON: "+1", INT: "+1", WIS: "+3", CHA: "+0" },
      summary: "Bog-priest of the Drowned King · spellcaster (DC 13).",
      attacks: [
        { name: "Bog staff", dmg: "1d6+1 bludgeoning + 1d4 poison" },
        { name: "Hex bolt",  dmg: "2d8 necrotic, save DC 13" },
      ],
    },
  ],
  log: [
    { t: "19:42", who: "dm",      whoLabel: "DM",      kind: "narrate", msg: "The chapel doors stand open. A single candle burns inside, unmoving." },
    { t: "19:43", who: "brennor", whoLabel: "Brennor", kind: "say",     msg: "I draw my sword and step in." },
    { t: "19:43", who: "system",  whoLabel: "rolled",  kind: "roll",    label: "Perception", formula: "1d20+3", result: 17, crit: false },
    { t: "19:44", who: "elwen",   whoLabel: "Elwen",   kind: "say",     msg: "I cast bless on the party as a bonus action." },
    { t: "19:44", who: "system",  whoLabel: "rolled",  kind: "roll",    label: "Attack",     formula: "1d20+5", result: 20, crit: true,  by: "Brennor" },
    { t: "19:44", who: "system",  whoLabel: "rolled",  kind: "roll",    label: "Damage",     formula: "2d8+3",  result: 14, crit: false, by: "Brennor", dmgType: "slashing" },
  ],
};
