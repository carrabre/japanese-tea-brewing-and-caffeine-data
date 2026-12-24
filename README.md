# Japanese Tea Brewing, Caffeine, Cultivar & Matcha Latte Ratio Open Data

[![Release v1.0.0](https://img.shields.io/github/v/release/carrabre/japanese-tea-brewing-and-caffeine-data?label=Download%20Cheat%20Sheets&color=2f5a3e)](https://github.com/carrabre/japanese-tea-brewing-and-caffeine-data/releases/tag/v1.0.0)
[![Datasets: 96 Verified Rows](https://img.shields.io/badge/data-96%20verified%20rows-4a6d45)](#files-included)
[![License: CC BY 4.0](https://img.shields.io/badge/license-CC%20BY%204.0-2f5a3e)](LICENSE)

Clean, machine-readable CSV & JSON datasets — plus saveable high-DPI PNG and 1-page US Letter PDF kitchen cheat sheets — covering **Japanese tea brewing temperatures, leaf-to-water ratios, 1st/2nd/3rd infusion times, MAFF/MEXT/USDA/CSPI caffeine & L-theanine references, 22 Japanese tea cultivars, and hot/iced matcha latte scaling ratios (8–24 US fl oz)**.

- **Download high-DPI kitchen cheat sheet (`1600×2000` PNG):** [`japanese-tea-brewing-cheat-sheet.png`](https://github.com/carrabre/japanese-tea-brewing-and-caffeine-data/releases/download/v1.0.0/japanese-tea-brewing-cheat-sheet.png)
- **Download printable 1-page US Letter PDF (`612×792 pt`):** [`japanese-tea-brewing-cheat-sheet.pdf`](https://github.com/carrabre/japanese-tea-brewing-and-caffeine-data/releases/download/v1.0.0/japanese-tea-brewing-cheat-sheet.pdf)
- **Interactive Brew Timer & Ratio Calculator:** [prefecturestea.com/japanese-tea-brew-calculator](https://www.prefecturestea.com/japanese-tea-brew-calculator)
- **Interactive Matcha & Latte Ratio Scaler:** [prefecturestea.com/matcha-ratio-calculator](https://www.prefecturestea.com/matcha-ratio-calculator)
- **Interactive Daily Caffeine Calculator:** [prefecturestea.com/japanese-tea-caffeine-calculator](https://www.prefecturestea.com/japanese-tea-caffeine-calculator)
- **Interactive Caffeine Half-Life & Sleep Cutoff Calculator:** [prefecturestea.com/caffeine-half-life-calculator](https://www.prefecturestea.com/caffeine-half-life-calculator)
- **Grams to Teaspoons, Tablespoons & Chashaku Scoops Converter:** [prefecturestea.com/japanese-tea-measurement-converter](https://www.prefecturestea.com/japanese-tea-measurement-converter)
- **Brewing Guide Hub (Temperatures, Ratios, Cold Brew & Gear):** [prefecturestea.com/how-to-brew-japanese-tea](https://www.prefecturestea.com/how-to-brew-japanese-tea)
- **Caffeine Guide & Matcha Guide:** [prefecturestea.com/japanese-tea-caffeine-guide](https://www.prefecturestea.com/japanese-tea-caffeine-guide) · [prefecturestea.com/japanese-matcha-guide](https://www.prefecturestea.com/japanese-matcha-guide)
- **Matcha Tin Price Checker & Hosted MCP Endpoint (no auth):** [prefecturestea.com/matcha-price-checker](https://www.prefecturestea.com/matcha-price-checker) · `https://www.prefecturestea.com/mcp` ([all AI endpoints](https://www.prefecturestea.com/agents))

---

## Preview — Kitchen Brewing & Caffeine Cheat Sheet (`1600×2000`)

<p align="center">
  <img src="dist/japanese-tea-brewing-cheat-sheet.png" alt="Japanese Tea Brewing and Caffeine Cheat Sheet covering Sencha, Fukamushi, Gyokuro, Kabusecha, Matcha, Hojicha, Genmaicha, Kukicha, Mugicha, and Sobacha" width="680" />
</p>

---

## Quick Brewing & Caffeine Cheat Table (10 Everyday Japanese Teas)

All 21 brewing profiles (including Shincha, Koicha, Kamairicha, Tamaryokucha, Konacha, Bancha, Wakocha, Japanese White Tea, Koridashi ice-melt, and Cold Brew Mizudashi) are in [`data/japanese-tea-brewing.csv`](data/japanese-tea-brewing.csv) and [`data/japanese-tea-brewing.json`](data/japanese-tea-brewing.json).

| Tea Style | Japanese | Water Temp | Leaf : Water | 1st / 2nd / 3rd Steep | Verified Caffeine | Source |
| :--- | :--- | :--- | :--- | :--- | ---: | :--- |
| **Sencha** | 煎茶 | 70–80°C (158–176°F) | 5 g / 200 ml (`2.5 g/100 ml`) | 60s · 20s · 45s | **40 mg** / 200 ml | MAFF |
| **Fukamushi** | 深蒸し煎茶 | 70–80°C (158–176°F) | 5 g / 200 ml (`2.5 g/100 ml`) | 30–45s · 15s · 30s | **40 mg** / 200 ml | MAFF / est. |
| **Gyokuro** | 玉露 | 50–60°C (122–140°F) | 4 g / 100 ml (`4 g/100 ml`) | 2 min · 30s · 20s | **96 mg** / 60 ml\* | MAFF |
| **Kabusecha** | かぶせ茶 | 60–70°C (140–158°F) | 4.5 g / 180 ml (`2.5 g/100 ml`) | 1–2 min · 30s · 45s | **46 mg** / 180 ml | Est. |
| **Matcha (Usucha)** | 抹茶 | 75–80°C (167–176°F) | 2 g / 70 ml (`2 scoops`) | Whisk 15–20s | **64 mg** / 2 g | MEXT #16035 |
| **Hojicha** | ほうじ茶 | 90–95°C (194–203°F) | 5 g / 250 ml (`2 g/100 ml`) | 15–30s · 20s · 40s | **40 mg** / 200 ml | MAFF |
| **Genmaicha** | 玄米茶 | 85–90°C (185–194°F) | 5 g / 200 ml (`2.5 g/100 ml`) | 30–60s · 20s · 45s | **20 mg** / 200 ml | MAFF |
| **Kukicha** | 茎茶 | 75–80°C (167–176°F) | 5 g / 200 ml (`2.5 g/100 ml`) | 30–60s · 20s · 45s | **22 mg** / 200 ml | Est. |
| **Mugicha** | 麦茶 | 4°C cold / 100°C hot | 1 bag / 1 L cold (`1.5 L hot`) | Cold 2h · Hot 1h / 5m mug | **0 mg** / 250 ml | Grain (0 mg) |
| **Sobacha** | 蕎麦茶 | 95–100°C (203–212°F) | 8 g / 450 ml (`4 g/225 ml`) | 2–3 min covered (2–3 steeps) | **0 mg** / 250 ml | Grain (0 mg) |

*\*Gyokuro MAFF reference uses 10 g leaf in 60 ml water at 60°C for 2.5 minutes (`160 mg / 100 ml`, `96 mg / 60 ml`). Coffee benchmarks in [`data/japanese-tea-caffeine.csv`](data/japanese-tea-caffeine.csv): Drip coffee 8 fl oz `~95 mg` (USDA SR28 Item 14209), Double espresso 2 fl oz `~127 mg` (USDA SR28 Item 14210), Cold brew 16 fl oz `~205 mg` (CSPI).*

---

## Files Included

| File | Rows | Contents & Verification Notes |
| :--- | ---: | :--- |
| [`data/japanese-tea-brewing.csv`](data/japanese-tea-brewing.csv) | 21 | Complete brewing parameters (°C/°F, leaf-to-water ratios, 1st/2nd/3rd infusion times, flavor scores, tips) |
| [`data/japanese-tea-brewing.json`](data/japanese-tea-brewing.json) | 21 | Structured JSON bundle + temperature extraction curve (`4°C–100°C` L-theanine vs. caffeine vs. catechins) |
| [`data/japanese-tea-caffeine.csv`](data/japanese-tea-caffeine.csv) | 17 | Verified MAFF, MEXT, USDA SR28 & CSPI caffeine mg per serving, L-theanine estimates & source URLs |
| [`data/japanese-tea-caffeine.json`](data/japanese-tea-caffeine.json) | 17 | Structured JSON bundle + cold-brew (`0.55×`) & 2nd-steep (`0.45×`) multipliers, matcha weight table & FDA reference (`400 mg`) |
| [`data/japanese-tea-cultivars.csv`](data/japanese-tea-cultivars.csv) | 22 | Verified Japanese tea cultivars (Yabukita, Saemidori, Okumidori, Samidori, Gokou, Asahi, Benifuuki, Seimei, etc.) with lineage, regions, harvest timing & primary citations |
| [`data/japanese-tea-cultivars.json`](data/japanese-tea-cultivars.json) | 22 | Structured JSON cultivar directory with array-typed prefecture tags, style tags & source URLs |
| [`data/matcha-latte-ratios.csv`](data/matcha-latte-ratios.csv) | 36 | Hot & iced matcha latte scaling across 6 standard sizes (`8, 10, 12, 16, 20, 24 fl oz`) × 3 strengths (`mild`, `standard`, `bold`) |
| [`dist/japanese-tea-brewing-cheat-sheet.png`](dist/japanese-tea-brewing-cheat-sheet.png) | — | `1600×2000` saveable kitchen cheat sheet PNG |
| [`dist/japanese-tea-brewing-cheat-sheet.pdf`](dist/japanese-tea-brewing-cheat-sheet.pdf) | — | 1-page printable US Letter (`612×792 pt`) kitchen chart PDF with clickable links |

---

## Quickstart (Python, DuckDB & JavaScript)

### Python (`pandas`)

```python
import pandas as pd

url = "https://raw.githubusercontent.com/carrabre/japanese-tea-brewing-and-caffeine-data/main/data/matcha-latte-ratios.csv"
lattes = pd.read_csv(url)

# Compare standard 12 oz hot vs. iced matcha lattes
print(lattes.query("cup_size_fl_oz == 12 and strength == 'standard'")[
    ["mode", "matcha_g", "water_ml", "milk_ml", "ice_g", "caffeine_mg"]
])
```

### DuckDB (Zero Local Download)

```sql
SELECT
  b.short_name,
  b.temp_1_min_c || '–' || b.temp_1_max_c || '°C' AS water_temp,
  b.default_leaf_g || 'g / ' || b.default_volume_ml || 'ml' AS ratio,
  c.caffeine_mg_per_serving AS caffeine_mg,
  c.l_theanine_mg_per_serving AS l_theanine_mg,
  c.source_authority
FROM 'https://raw.githubusercontent.com/carrabre/japanese-tea-brewing-and-caffeine-data/main/data/japanese-tea-brewing.csv' b
JOIN 'https://raw.githubusercontent.com/carrabre/japanese-tea-brewing-and-caffeine-data/main/data/japanese-tea-caffeine.csv' c
  ON b.slug = c.slug
ORDER BY c.caffeine_mg_per_serving DESC;
```

### JavaScript / TypeScript (Node, Bun or Browser)

```js
const url =
  "https://raw.githubusercontent.com/carrabre/japanese-tea-brewing-and-caffeine-data/main/data/japanese-tea-cultivars.json";
const { cultivars } = await (await fetch(url)).json();

const matchaCultivars = cultivars
  .filter((c) => c.styles.includes("Matcha / Tencha"))
  .map((c) => `${c.name} (${c.japanese}) — ${c.whereGrown}`);

console.log(matchaCultivars);
```

---

## Rebuilding & Verifying Assets from Source

Requires [Bun](https://bun.sh) and Japanese system fonts (e.g., Hiragino Sans / Hiragino Mincho ProN on macOS).

```bash
bun install
bun run build   # Regenerates dist/japanese-tea-brewing-cheat-sheet.png & .pdf from data/*.json
bun run verify  # Verifies all CSV/JSON row counts, zero NaN/null tokens, PNG dimensions & pdf-lib PDF integrity
```

---

## Interactive Free Tools & Zero-Tracking Embeds

All interactive tools run free in the browser with no login required:

- **Caffeine Half-Life & Sleep Cutoff Calculator:** [prefecturestea.com/caffeine-half-life-calculator](https://www.prefecturestea.com/caffeine-half-life-calculator) · [Embeddable Widget](https://www.prefecturestea.com/embed/caffeine-half-life)
- **Japanese Tea Caffeine Calculator & Daily Log:** [prefecturestea.com/japanese-tea-caffeine-calculator](https://www.prefecturestea.com/japanese-tea-caffeine-calculator) · [Embeddable Widget](https://www.prefecturestea.com/embed/caffeine-calculator)
- **Japanese Tea Brew Calculator & Multi-Steep Timer:** [prefecturestea.com/japanese-tea-brew-calculator](https://www.prefecturestea.com/japanese-tea-brew-calculator) · [Embeddable Widget](https://www.prefecturestea.com/embed/brew-calculator)
- **Matcha & Matcha Latte Ratio Calculator:** [prefecturestea.com/matcha-ratio-calculator](https://www.prefecturestea.com/matcha-ratio-calculator) · [Embeddable Widget](https://www.prefecturestea.com/embed/matcha-calculator)
- **Compare Japanese Teas Side-by-Side (Flavor, Caffeine & L-Theanine):** [prefecturestea.com/compare-japanese-teas](https://www.prefecturestea.com/compare-japanese-teas)
- **Japanese Tea Cultivars Directory (22 Cultivars):** [prefecturestea.com/japanese-tea-cultivars](https://www.prefecturestea.com/japanese-tea-cultivars)
- **Daily Caffeine Higher or Lower — Zero-Kanji 5-Round Game:** [prefecturestea.com/daily-caffeine-quiz](https://www.prefecturestea.com/daily-caffeine-quiz)
- **Daily Japan Tea Map Quiz (Guess Today's Mystery Tea Prefecture):** [prefecturestea.com/daily-japan-tea-map-quiz](https://www.prefecturestea.com/daily-japan-tea-map-quiz)
- **All Free Japanese Tea Tools & Zero-Tracking Embeds:** [prefecturestea.com/japanese-tea-tools](https://www.prefecturestea.com/japanese-tea-tools)

---

## Companion Open-Data Repositories (`CC-BY-4.0` Suite)

| Repository | Format & Deliverables | Interactive Companion |
| :--- | :--- | :--- |
| **[`carrabre/japanese-tea-brewing-and-caffeine-data`](https://github.com/carrabre/japanese-tea-brewing-and-caffeine-data)** *(this repo)* | Verified brewing, caffeine, cultivar & matcha latte CSV/JSON + printable kitchen cheat-sheet PNG & PDF | [Brew Calculator](https://www.prefecturestea.com/japanese-tea-brew-calculator) · [Caffeine Calculator](https://www.prefecturestea.com/japanese-tea-caffeine-calculator) · [Embed Caffeine](https://www.prefecturestea.com/embed/caffeine-calculator) |
| **[`carrabre/caffeine-half-life-and-sleep-data`](https://github.com/carrabre/caffeine-half-life-and-sleep-data)** | EFSA 2h/4h/8h caffeine half-life decay matrix, 31-drink bedtime cutoff CSV/JSON, Python 3 CLI & PNG/PDF wall chart (`CC-BY-4.0`, [`v1.0.0`](https://github.com/carrabre/caffeine-half-life-and-sleep-data/releases/tag/v1.0.0)) | [Half-Life Calculator](https://www.prefecturestea.com/caffeine-half-life-calculator) · [Embed Half-Life](https://www.prefecturestea.com/embed/caffeine-half-life) |
| **[`carrabre/japan-tea-regions-geo-data`](https://github.com/carrabre/japan-tea-regions-geo-data)** | 19 verified Japanese tea prefectures as RFC 7946 GeoJSON/CSV/JSON, 14-row Shincha harvest calendar & PNG/PDF atlas (`CC-BY-4.0`, [`v1.0.0`](https://github.com/carrabre/japan-tea-regions-geo-data/releases/tag/v1.0.0)) | [Interactive Tea Map](https://www.prefecturestea.com/japanese-tea-map) · [Daily Map Quiz](https://www.prefecturestea.com/daily-japan-tea-map-quiz) · [Embed Map](https://www.prefecturestea.com/embed/japan-tea-map) |
| **[`carrabre/japanese-tea-production-data`](https://github.com/carrabre/japanese-tea-production-data)** | 100-year MAFF tea production, tencha output, Kyoto price ratios & export CSV/JSON + Colab notebook | [Data Explorer](https://www.prefecturestea.com/data/japanese-tea-production) · [Embed Charts](https://www.prefecturestea.com/embed/tea-production-chart) |
| **[`carrabre/japanese-tea-kanji-anki`](https://github.com/carrabre/japanese-tea-kanji-anki)** | 91-card Japanese tea label kanji Anki deck (`.apkg`) + CSV/TSV/JSON | [Label Quiz](https://www.prefecturestea.com/japanese-tea-label-quiz) · [Label Decoder](https://www.prefecturestea.com/japanese-tea-label-decoder) |
| **[`carrabre/japan-konbini-tea-pocket-guide`](https://github.com/carrabre/japan-konbini-tea-pocket-guide)** | 13 verified PET bottle teas JSON/CSV + `1080×1920` lock-screen PNG & printable pocket PDF | [Bottled Tea Guide](https://www.prefecturestea.com/learn/japanese-bottled-tea-guide) |
| **[`carrabre/coffee-to-matcha-21-day-taper`](https://github.com/carrabre/coffee-to-matcha-21-day-taper)** | Printable 21-day coffee-to-matcha taper tracker PDF, visual checklist & caffeine CSV | [Switch Planner](https://www.prefecturestea.com/coffee-to-matcha-switch-planner) · [Half-Life Calculator](https://www.prefecturestea.com/caffeine-half-life-calculator) |
| **[`carrabre/japanese-green-tea-cafe-operations-kit`](https://github.com/carrabre/japanese-green-tea-cafe-operations-kit)** | Café & restaurant sencha lb/kg yields, 1–5 gal cold-brew batches, cost-per-cup CSV/JSON & US FDA compliance (`CC-BY-4.0`) | [Wholesale Hub](https://www.prefecturestea.com/wholesale) · [Embed Calculator](https://www.prefecturestea.com/embed/wholesale-calculator) |
| **[`carrabre/prefectures-tea-mcp`](https://github.com/carrabre/prefectures-tea-mcp)** | Free zero-key MCP server, CLI & Agent Skill for caffeine half-life, brewing, kanji & MAFF stats (`MIT`) | [All Tools & Embeds](https://www.prefecturestea.com/japanese-tea-tools) · [`llms.txt`](https://www.prefecturestea.com/llms.txt) |

**Free Printables & Machine-Readable Index on Prefectures Tea:** [Printable Tea Charts](https://www.prefecturestea.com/printable-tea-charts) · [Printable Japan Maps](https://www.prefecturestea.com/printable-japan-map) · [Seamless Japanese Patterns](https://www.prefecturestea.com/japanese-patterns) · [All Interactive Tools](https://www.prefecturestea.com/japanese-tea-tools) · [MAFF Open Data Explorer](https://www.prefecturestea.com/data/japanese-tea-production) · [`llms.txt`](https://www.prefecturestea.com/llms.txt) · [`ai-catalog.json`](https://www.prefecturestea.com/.well-known/ai-catalog.json)

---

## Disclaimer, Sources & License

- *Caffeine estimates vary by cultivar, shading, roast, leaf ratio, water temperature, and steep time. The U.S. FDA cites 400 mg/day for most healthy adults; individual sensitivity varies. Consult a clinician if pregnant, nursing, or managing health or medication needs. Reference data only — not medical advice.*
- Source citations for MAFF, MEXT, USDA SR28, CSPI, NARO, and prefectural cultivar registries are documented in [`NOTICE`](NOTICE).
- Released under **[Creative Commons Attribution 4.0 International (CC-BY-4.0)](LICENSE)** — attribution to [Prefectures Tea](https://www.prefecturestea.com).
