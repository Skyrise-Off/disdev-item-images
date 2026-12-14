// Checks docs/BACKLOG.md before icons are made from it:
// - at most EXPECTED rows (done rows are removed, numbers keep their original value);
// - no file name already in images/ (any folder, full-size sources/ ignored);
// - no object already made under another name (synonym table below);
// - no duplicate in the list, by name or by synonym;
// - file names in snake_case ASCII.
// Usage: node tools/check-backlog.mjs   (exit code 1 when a problem is found)

import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const EXPECTED = 500;

// Same object, different names. One line per object: the first name is ours, the others are names used by
// common inventories and scripts (ox_inventory, QBCore, ESX, jim-*). If any name of a line exists in images/,
// every other name of that line counts as made.
const SYNONYMS = [
  ['water', 'water_bottle', 'bottled_water'],
  ['coffee', 'coffee_cup', 'cup_of_coffee'],
  ['beer_bottle', 'beer'],
  ['wine_bottle', 'wine', 'red_wine'],
  ['whiskey_bottle', 'whiskey', 'whisky'],
  ['soda', 'cola', 'soda_can', 'kurkakola'],
  ['grape_juice', 'grapejuice'],
  ['orange_juice', 'oj'],
  ['burger', 'hamburger', 'cheeseburger'],
  ['toasted_sandwich', 'tosti'],
  ['egg_carton', 'eggs', 'egg_box'],
  ['phone', 'smartphone', 'mobile_phone', 'cellphone', 'iphone', 'samsungphone'],
  ['laptop', 'tunerlaptop', 'notebook_computer'],
  ['radio', 'walkie_talkie', 'walkie'],
  ['radio_scanner', 'radioscanner'],
  ['camera', 'newscam', 'digital_camera'],
  ['microphone', 'newsmic', 'newsbmic', 'mic'],
  ['electronic_kit', 'electronickit'],
  ['hacking_usb', 'trojan_usb', 'cryptostick', 'crypto_usb'],
  ['hacking_device', 'gatecrack'],
  ['keycard', 'security_card', 'access_card', 'security_card_01', 'security_card_02'],
  ['lockpick_set', 'lockpick'],
  ['screwdriver_set', 'screwdriverset'],
  ['power_drill', 'drill'],
  ['nitrous_bottle', 'nitrous', 'nos'],
  ['toolbox', 'veh_toolbox'],
  ['brake_pads', 'veh_brakes'],
  ['armor_vest', 'armor', 'armour', 'bodyarmor', 'body_armor', 'bulletproof_vest', 'heavyarmor'],
  ['scrap_metal', 'scrapmetal', 'metalscrap'],
  ['copper_bar', 'copper', 'copper_ingot'],
  ['iron_bar', 'iron', 'iron_ingot'],
  ['aluminum_bar', 'aluminum', 'aluminium'],
  ['steel_bar', 'steel'],
  ['silver_bar', 'silver', 'silveringot', 'silver_ingot'],
  ['goldbar', 'gold_bar', 'goldingot', 'gold_ingot'],
  ['gold_nugget', 'gold', 'goldore', 'gold_ore'],
  ['diamond_raw', 'uncut_diamond', 'rough_diamond'],
  ['copper_ore', 'copperore'],
  ['iron_ore', 'ironore'],
  ['gold_pan', 'goldpan'],
  ['coal', 'carbon'],
  ['stone', 'rock'],
  ['wood_log', 'wood', 'log'],
  ['wood_plank', 'plank', 'lumber', 'packaged_plank'],
  ['glass_pane', 'glass'],
  ['plastic_sheet', 'plastic'],
  ['paper_bag', 'paperbag'],
  ['cash_bag', 'moneybag', 'money_bag'],
  ['money', 'cash'],
  ['markedbills', 'black_money', 'dirty_money'],
  ['fleeca_card', 'bank_card', 'credit_card', 'debit_card', 'mastercard'],
  ['casino_chips', 'casinochips'],
  ['gold_chain', 'goldchain'],
  ['crowex_watch', 'rolex', 'gold_watch'],
  ['id_card', 'identification', 'idcard'],
  ['driver_license', 'drivers_license', 'driver_licence'],
  ['weapon_license', 'weaponlicense'],
  ['sticky_note', 'stickynote'],
  ['first_aid_kit', 'firstaid'],
  ['medikit', 'medkit', 'ifak', 'ifaks'],
  ['walking_cane', 'walkstick', 'cane'],
  ['pill_bottle', 'pills'],
  ['ice_pack', 'cold_pack'],
  ['evidence_bag_empty', 'empty_evidence_bag'],
  ['evidence_bag_casing', 'filled_evidence_bag'],
  ['coke_baggy', 'cokebaggy'],
  ['empty_baggies', 'empty_weed_bag', 'baggies', 'ziplock_bag'],
  ['fishingrod', 'fishing_rod'],
  ['fishing_bait', 'bait', 'worms'],
  ['diving_gear', 'scuba_gear', 'wetsuit', 'diving_fill'],
  ['cigarette_pack', 'cigarettes', 'cigs'],
  ['zipties', 'zip_ties', 'cable_ties', 'flex_cuffs'],
  ['handcuffs', 'cuffs'],
  ['lighter', 'zippo'],
  ['gloves', 'work_gloves'],
  ['balaclava', 'ski_mask'],
  ['repairkit', 'fixkit'],
  ['cutting_torch', 'blowpipe', 'blowtorch'],
  ['sunglasses', 'shades'],
  ['phat_chips', 'crisps'],
  ['energy_bar', 'protein_bar', 'granola_bar'],
  ['ifruit_phone', 'fruit_phone'],
  ['rope_coil', 'rope_bundle'],
];

const synIndex = new Map();
SYNONYMS.forEach((line, i) => line.forEach((name) => synIndex.set(name, i)));
const keyOf = (name) => (synIndex.has(name) ? `syn:${synIndex.get(name)}` : `name:${name}`);

function pngs(dir) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'sources') out.push(...pngs(p)); }
    else if (e.name.endsWith('.png')) out.push(p);
  }
  return out;
}

const existing = new Map(); // object key -> existing file
for (const p of pngs(join(ROOT, 'images'))) {
  const name = basename(p, '.png');
  if (!existing.has(keyOf(name))) existing.set(keyOf(name), p.slice(ROOT.length + 1).replace(/\\/g, '/'));
}

const rows = [];
for (const line of readFileSync(join(ROOT, 'docs/BACKLOG.md'), 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\|\s*(\d+)\s*\|\s*`([^`]+)`\s*\|/);
  if (m) rows.push({ n: Number(m[1]), name: m[2] });
}

const problems = [];
if (rows.length > EXPECTED) problems.push(`${rows.length} rows, at most ${EXPECTED} expected (rows are removed as icons are made)`);
rows.forEach((r, i) => { if (i > 0 && r.n <= rows[i - 1].n) problems.push(`row number ${r.n} is out of order`); });

const seen = new Map();
for (const { n, name } of rows) {
  if (!/^[a-z0-9]+(_[a-z0-9]+)*$/.test(name)) problems.push(`#${n} ${name}: not snake_case ASCII`);
  const key = keyOf(name);
  if (existing.has(key)) problems.push(`#${n} ${name}: already made as ${existing.get(key)}`);
  if (seen.has(key)) problems.push(`#${n} ${name}: duplicate of #${seen.get(key).n} ${seen.get(key).name}`);
  else seen.set(key, { n, name });
}

console.log(`${rows.length} rows, ${existing.size} objects already in images/, ${SYNONYMS.length} synonym lines`);
for (const p of problems) console.log(`  - ${p}`);
console.log(`${problems.length} problem(s)`);
process.exit(problems.length ? 1 : 0);
