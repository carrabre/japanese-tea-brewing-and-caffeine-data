import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { PDFDocument, PDFName, PDFString } from "pdf-lib";
import sharp from "sharp";

const DATA_DIR = resolve(import.meta.dir, "../data");
const DIST_DIR = resolve(import.meta.dir, "../dist");
mkdirSync(DIST_DIR, { recursive: true });

type BrewingRow = {
	slug: string;
	short_name: string;
	default_volume_ml: number;
	default_leaf_g: number | "";
	grams_per_100ml: number | "";
	temp_1_min_c: number;
	temp_1_max_c: number;
	temp_1_min_f: number;
	temp_1_max_f: number;
	steep_1_sec: number;
	steep_2_sec: number;
	steep_3_sec: number;
	steep_1_label: string;
};

type CaffeineRow = {
	slug: string;
	caffeine_mg_per_serving: number;
	default_serving_amount: number;
	default_serving_unit: string;
	l_theanine_mg_per_serving: number | "";
};

const brewingJson = JSON.parse(readFileSync(resolve(DATA_DIR, "japanese-tea-brewing.json"), "utf8")) as {
	teas: BrewingRow[];
};
const caffeineJson = JSON.parse(readFileSync(resolve(DATA_DIR, "japanese-tea-caffeine.json"), "utf8")) as {
	drinks: CaffeineRow[];
};

const brewBySlug = new Map(brewingJson.teas.map((t) => [t.slug, t]));
const caffBySlug = new Map(caffeineJson.drinks.map((d) => [d.slug, d]));

function esc(str: string): string {
	return str
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

// Warm-paper editorial palette matching Prefectures Tea open-data suite
const C = {
	paper: "#F4F1EA",
	paperTint: "#ECE7DC",
	card: "#FFFFFF",
	rowAlt: "#FAF8F3",
	ink: "#111111",
	inkSoft: "#3E3C37",
	muted: "#666259",
	border: "#D5CFC3",
	borderLight: "#E6E1D6",
	moss: "#2F5A3E",
	mossDark: "#21402C",
	leaf: "#4A6D45",
	leafWash: "#E7F0E4",
	leafBorder: "#BDD0B8",
	coolText: "#1E556B",
	coolWash: "#E7F2F6",
	coolBorder: "#B4D2DE",
	warmText: "#9E431B",
	warmWash: "#FBF0E9",
	warmBorder: "#E5BEA9",
	zeroText: "#235D4B",
	zeroWash: "#E4F2ED",
	zeroBorder: "#B2D6C9",
	barTrack: "#E9E5DC",
};

const FONT_SERIF = "'Hiragino Mincho ProN', 'YuMincho', Georgia, serif";
const FONT_SANS = "'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Helvetica Neue', sans-serif";
const FONT_MONO = "'Menlo', 'SF Mono', monospace";

type CheatRow = {
	slug: string;
	label: string;
	kanji: string;
	subnote: string;
	tempPrimary: string;
	tempSecondary: string;
	tempTone: "cool" | "mid" | "hot" | "dual";
	ratioPrimary: string;
	ratioSecondary: string;
	steepPrimary: string;
	steepSecondary: string;
	caffeineMg: number;
	caffeineLabel: string;
	caffeineBasis: string;
};

function buildCheatRows(): CheatRow[] {
	const mustBrew = (slug: string) => {
		const row = brewBySlug.get(slug);
		if (!row) throw new Error(`Missing brewing row: ${slug}`);
		return row;
	};
	const mustCaff = (slug: string) => {
		const row = caffBySlug.get(slug);
		if (!row) throw new Error(`Missing caffeine row: ${slug}`);
		return row;
	};

	const sencha = mustBrew("sencha");
	const fuka = mustBrew("fukamushi-sencha");
	const gyokuro = mustBrew("gyokuro");
	const kabuse = mustBrew("kabusecha");
	const matcha = mustBrew("matcha");
	const hojicha = mustBrew("hojicha");
	const genmaicha = mustBrew("genmaicha");
	const kukicha = mustBrew("kukicha");
	const sobacha = mustBrew("sobacha");

	return [
		{
			slug: "sencha",
			label: "Sencha",
			kanji: "煎茶",
			subnote: "Everyday steamed green",
			tempPrimary: `${sencha.temp_1_min_c}–${sencha.temp_1_max_c}°C`,
			tempSecondary: `${sencha.temp_1_min_f}–${sencha.temp_1_max_f}°F`,
			tempTone: "mid",
			ratioPrimary: `${sencha.default_leaf_g} g / ${sencha.default_volume_ml} ml`,
			ratioSecondary: `${sencha.grams_per_100ml} g per 100 ml`,
			steepPrimary: "1st: 60s",
			steepSecondary: "2nd: 20s · 3rd: 45s",
			caffeineMg: mustCaff("sencha").caffeine_mg_per_serving,
			caffeineLabel: `${mustCaff("sencha").caffeine_mg_per_serving} mg`,
			caffeineBasis: "per 200 ml (MAFF)",
		},
		{
			slug: "fukamushi-sencha",
			label: "Fukamushi",
			kanji: "深蒸し煎茶",
			subnote: "Deep-steamed · rich",
			tempPrimary: `${fuka.temp_1_min_c}–${fuka.temp_1_max_c}°C`,
			tempSecondary: `${fuka.temp_1_min_f}–${fuka.temp_1_max_f}°F`,
			tempTone: "mid",
			ratioPrimary: `${fuka.default_leaf_g} g / ${fuka.default_volume_ml} ml`,
			ratioSecondary: `${fuka.grams_per_100ml} g per 100 ml`,
			steepPrimary: "1st: 30–45s",
			steepSecondary: "2nd: 15s · 3rd: 30s",
			caffeineMg: mustCaff("fukamushi-sencha").caffeine_mg_per_serving,
			caffeineLabel: `${mustCaff("fukamushi-sencha").caffeine_mg_per_serving} mg`,
			caffeineBasis: "per 200 ml (est.)",
		},
		{
			slug: "gyokuro",
			label: "Gyokuro",
			kanji: "玉露",
			subnote: "Shaded ~3 wks · umami",
			tempPrimary: `${gyokuro.temp_1_min_c}–${gyokuro.temp_1_max_c}°C`,
			tempSecondary: `${gyokuro.temp_1_min_f}–${gyokuro.temp_1_max_f}°F`,
			tempTone: "cool",
			ratioPrimary: `${gyokuro.default_leaf_g} g / ${gyokuro.default_volume_ml} ml`,
			ratioSecondary: `${gyokuro.grams_per_100ml} g per 100 ml`,
			steepPrimary: "1st: 2 min",
			steepSecondary: "2nd: 30s · 3rd: 20s",
			caffeineMg: mustCaff("gyokuro").caffeine_mg_per_serving,
			caffeineLabel: `${mustCaff("gyokuro").caffeine_mg_per_serving} mg*`,
			caffeineBasis: "per 60 ml (MAFF)",
		},
		{
			slug: "kabusecha",
			label: "Kabusecha",
			kanji: "かぶせ茶",
			subnote: "Partially shaded ~1–2 wks",
			tempPrimary: `${kabuse.temp_1_min_c}–${kabuse.temp_1_max_c}°C`,
			tempSecondary: `${kabuse.temp_1_min_f}–${kabuse.temp_1_max_f}°F`,
			tempTone: "cool",
			ratioPrimary: `${kabuse.default_leaf_g} g / ${kabuse.default_volume_ml} ml`,
			ratioSecondary: `${kabuse.grams_per_100ml} g per 100 ml`,
			steepPrimary: "1st: 1–2 min",
			steepSecondary: "2nd: 30s · 3rd: 45s",
			caffeineMg: mustCaff("kabusecha").caffeine_mg_per_serving,
			caffeineLabel: `${mustCaff("kabusecha").caffeine_mg_per_serving} mg`,
			caffeineBasis: "per 180 ml (est.)",
		},
		{
			slug: "matcha",
			label: "Matcha",
			kanji: "抹茶",
			subnote: "Usucha · whisked whole leaf",
			tempPrimary: `${matcha.temp_1_min_c}–${matcha.temp_1_max_c}°C`,
			tempSecondary: `${matcha.temp_1_min_f}–${matcha.temp_1_max_f}°F`,
			tempTone: "mid",
			ratioPrimary: `${matcha.default_leaf_g} g / ${matcha.default_volume_ml} ml`,
			ratioSecondary: "2 chashaku / 1 level tsp",
			steepPrimary: "Whisk 15–20s",
			steepSecondary: "Single bowl (no re-steep)",
			caffeineMg: mustCaff("matcha").caffeine_mg_per_serving,
			caffeineLabel: `${mustCaff("matcha").caffeine_mg_per_serving} mg`,
			caffeineBasis: "per 2 g (MEXT #16035)",
		},
		{
			slug: "hojicha",
			label: "Hojicha",
			kanji: "ほうじ茶",
			subnote: "Roasted green · NOT 0 mg",
			tempPrimary: `${hojicha.temp_1_min_c}–${hojicha.temp_1_max_c}°C`,
			tempSecondary: `${hojicha.temp_1_min_f}–${hojicha.temp_1_max_f}°F`,
			tempTone: "hot",
			ratioPrimary: `${hojicha.default_leaf_g} g / ${hojicha.default_volume_ml} ml`,
			ratioSecondary: `${hojicha.grams_per_100ml} g per 100 ml`,
			steepPrimary: "1st: 15–30s",
			steepSecondary: "2nd: 20s · 3rd: 40s",
			caffeineMg: mustCaff("hojicha").caffeine_mg_per_serving,
			caffeineLabel: `${mustCaff("hojicha").caffeine_mg_per_serving} mg`,
			caffeineBasis: "per 200 ml (MAFF)",
		},
		{
			slug: "genmaicha",
			label: "Genmaicha",
			kanji: "玄米茶",
			subnote: "Green tea + toasted rice",
			tempPrimary: `${genmaicha.temp_1_min_c}–${genmaicha.temp_1_max_c}°C`,
			tempSecondary: `${genmaicha.temp_1_min_f}–${genmaicha.temp_1_max_f}°F`,
			tempTone: "hot",
			ratioPrimary: `${genmaicha.default_leaf_g} g / ${genmaicha.default_volume_ml} ml`,
			ratioSecondary: `${genmaicha.grams_per_100ml} g per 100 ml`,
			steepPrimary: "1st: 30–60s",
			steepSecondary: "2nd: 20s · 3rd: 45s",
			caffeineMg: mustCaff("genmaicha").caffeine_mg_per_serving,
			caffeineLabel: `${mustCaff("genmaicha").caffeine_mg_per_serving} mg`,
			caffeineBasis: "per 200 ml (MAFF)",
		},
		{
			slug: "kukicha",
			label: "Kukicha",
			kanji: "茎茶",
			subnote: "Tender stems & twigs",
			tempPrimary: `${kukicha.temp_1_min_c}–${kukicha.temp_1_max_c}°C`,
			tempSecondary: `${kukicha.temp_1_min_f}–${kukicha.temp_1_max_f}°F`,
			tempTone: "mid",
			ratioPrimary: `${kukicha.default_leaf_g} g / ${kukicha.default_volume_ml} ml`,
			ratioSecondary: `${kukicha.grams_per_100ml} g per 100 ml`,
			steepPrimary: "1st: 30–60s",
			steepSecondary: "2nd: 20s · 3rd: 45s",
			caffeineMg: mustCaff("kukicha").caffeine_mg_per_serving,
			caffeineLabel: `${mustCaff("kukicha").caffeine_mg_per_serving} mg`,
			caffeineBasis: "per 200 ml (est.)",
		},
		{
			slug: "mugicha",
			label: "Mugicha",
			kanji: "麦茶",
			subnote: "Roasted barley · contains gluten",
			tempPrimary: "4°C / 100°C",
			tempSecondary: "39°F cold · 212°F hot",
			tempTone: "dual",
			ratioPrimary: "1 bag / 1 L",
			ratioSecondary: "Cold 1 L · Hot 1.5 L",
			steepPrimary: "Cold: 2 hr",
			steepSecondary: "Hot: 1 hr pitcher / 5m mug",
			caffeineMg: mustCaff("mugicha").caffeine_mg_per_serving,
			caffeineLabel: "0 mg",
			caffeineBasis: "Naturally caffeine-free",
		},
		{
			slug: "sobacha",
			label: "Sobacha",
			kanji: "蕎麦茶",
			subnote: "Roasted buckwheat · gluten-free",
			tempPrimary: `${sobacha.temp_1_min_c}–${sobacha.temp_1_max_c}°C`,
			tempSecondary: `${sobacha.temp_1_min_f}–${sobacha.temp_1_max_f}°F`,
			tempTone: "hot",
			ratioPrimary: `${sobacha.default_leaf_g} g / ${sobacha.default_volume_ml} ml`,
			ratioSecondary: "4 g per 225 ml cup",
			steepPrimary: "1st: 2–3 min",
			steepSecondary: "Covered · 2–3 steeps",
			caffeineMg: mustCaff("sobacha").caffeine_mg_per_serving,
			caffeineLabel: "0 mg",
			caffeineBasis: "Naturally caffeine-free",
		},
	];
}

function pillColors(tone: CheatRow["tempTone"]) {
	if (tone === "cool") return { bg: C.coolWash, stroke: C.coolBorder, text: C.coolText };
	if (tone === "mid") return { bg: C.leafWash, stroke: C.leafBorder, text: C.moss };
	if (tone === "hot") return { bg: C.warmWash, stroke: C.warmBorder, text: C.warmText };
	return { bg: C.zeroWash, stroke: C.zeroBorder, text: C.zeroText };
}

// ============================================================================
// SHARED VECTOR LAYOUT GENERATOR (supports exact 1600x2000 PNG & 1700x2200 US Letter PDF)
// ============================================================================
function renderCheatSheetSvg(opts: { width: number; height: number; isPdf: boolean }): string {
	const W = opts.width;
	const H = opts.height;
	const M = opts.isPdf ? 74 : 68;
	const CW = W - M * 2;
	const rows = buildCheatRows();

	// Vertical layout budget carefully verified so nothing ever clips or collides:
	// Header: top M -> M + 158
	// Table card: y = headerEnd + 24 -> header + 10 rows
	// Bottom dual cards: y = tableEnd + 26 -> H - M - 84
	// Footer: H - M - 62 -> H - M
	const headerY = M;
	const headerH = opts.isPdf ? 156 : 148;
	const tableY = headerY + headerH + 22;
	const tableHeaderH = 54;
	const rowH = opts.isPdf ? 114 : 104;
	const tableH = tableHeaderH + rows.length * rowH;
	const cardsY = tableY + tableH + 26;
	const footerH = opts.isPdf ? 72 : 66;
	const cardsH = H - M - footerH - 22 - cardsY;
	const footerY = H - M - footerH;

	// Column X coordinates inside CW
	const colTea = M + 28;
	const colTemp = M + Math.round(CW * 0.27);
	const colRatio = M + Math.round(CW * 0.44);
	const colSteep = M + Math.round(CW * 0.615);
	const colCaff = M + Math.round(CW * 0.795);
	const colCaffBarW = M + CW - 28 - colCaff;

	const tableRowsSvg = rows
		.map((r, idx) => {
			const ry = tableY + tableHeaderH + idx * rowH;
			const bg = idx % 2 === 1 ? C.rowAlt : C.card;
			const pill = pillColors(r.tempTone);
			const pillW = opts.isPdf ? 198 : 186;
			const pillH = 60;
			const pillY = ry + Math.round((rowH - pillH) / 2);

			// Caffeine bar scaled to 100 mg max (Gyokuro 96 mg = 96%)
			const barMaxW = Math.min(colCaffBarW, 224);
			const barFillW = r.caffeineMg === 0 ? 0 : Math.max(12, Math.round((Math.min(r.caffeineMg, 100) / 100) * barMaxW));
			const barColor =
				r.caffeineMg === 0 ? C.zeroText : r.caffeineMg >= 64 ? C.moss : C.leaf;

			const line1Y = ry + Math.round(rowH * 0.41);
			const line2Y = ry + Math.round(rowH * 0.72);

			return `
			<g>
				<rect x="${M + 1}" y="${ry}" width="${CW - 2}" height="${rowH}" fill="${bg}"/>
				${idx > 0 ? `<line x1="${M + 20}" y1="${ry}" x2="${M + CW - 20}" y2="${ry}" stroke="${C.borderLight}" stroke-width="1.2"/>` : ""}

				<!-- Tea Name + Kanji (single text + tspan guarantees crisp spacing) -->
				<text x="${colTea}" y="${line1Y}" font-family="${FONT_SERIF}" font-size="${opts.isPdf ? 26 : 25}" font-weight="700" fill="${C.ink}">${esc(r.label)}<tspan dx="12" font-family="${FONT_SANS}" font-size="${opts.isPdf ? 18 : 17.5}" fill="${C.moss}" font-weight="600">${esc(r.kanji)}</tspan></text>
				<text x="${colTea}" y="${line2Y}" font-family="${FONT_SANS}" font-size="${opts.isPdf ? 17 : 16}" fill="${C.muted}">${esc(r.subnote)}</text>

				<!-- Temp Pill -->
				<rect x="${colTemp}" y="${pillY}" width="${pillW}" height="${pillH}" rx="10" fill="${pill.bg}" stroke="${pill.stroke}" stroke-width="1.4"/>
				<text x="${colTemp + 16}" y="${pillY + 28}" font-family="${FONT_MONO}" font-size="${opts.isPdf ? 21 : 20}" font-weight="700" fill="${pill.text}">${esc(r.tempPrimary)}</text>
				<text x="${colTemp + 16}" y="${pillY + 49}" font-family="${FONT_SANS}" font-size="${opts.isPdf ? 14 : 13.5}" fill="${C.inkSoft}">${esc(r.tempSecondary)}</text>

				<!-- Leaf / Water Ratio -->
				<text x="${colRatio}" y="${line1Y}" font-family="${FONT_SANS}" font-size="${opts.isPdf ? 22 : 21}" font-weight="700" fill="${C.ink}">${esc(r.ratioPrimary)}</text>
				<text x="${colRatio}" y="${line2Y}" font-family="${FONT_SANS}" font-size="${opts.isPdf ? 16 : 15.5}" fill="${C.muted}">${esc(r.ratioSecondary)}</text>

				<!-- Steep Times -->
				<text x="${colSteep}" y="${line1Y}" font-family="${FONT_SANS}" font-size="${opts.isPdf ? 21 : 20}" font-weight="700" fill="${C.ink}">${esc(r.steepPrimary)}</text>
				<text x="${colSteep}" y="${line2Y}" font-family="${FONT_SANS}" font-size="${opts.isPdf ? 16 : 15.5}" fill="${C.muted}">${esc(r.steepSecondary)}</text>

				<!-- Caffeine + Visual Bar (single text + tspan guarantees crisp spacing) -->
				<text x="${colCaff}" y="${line1Y - 4}" font-family="${FONT_MONO}" font-size="${opts.isPdf ? 21 : 20.5}" font-weight="700" fill="${r.caffeineMg === 0 ? C.zeroText : C.ink}">${esc(r.caffeineLabel)}<tspan dx="10" font-family="${FONT_SANS}" font-size="${opts.isPdf ? 14.5 : 14}" font-weight="400" fill="${C.muted}">${esc(r.caffeineBasis)}</tspan></text>
				<rect x="${colCaff}" y="${ry + Math.round(rowH * 0.59)}" width="${barMaxW}" height="12" rx="6" fill="${C.barTrack}"/>
				${barFillW > 0 ? `<rect x="${colCaff}" y="${ry + Math.round(rowH * 0.59)}" width="${barFillW}" height="12" rx="6" fill="${barColor}"/>` : `<rect x="${colCaff}" y="${ry + Math.round(rowH * 0.59)}" width="${barMaxW}" height="12" rx="6" fill="${C.zeroWash}" stroke="${C.zeroBorder}" stroke-width="1"/>`}
			</g>`;
		})
		.join("");

	// Dual bottom cards geometry
	const cardGap = 24;
	const leftW = Math.round((CW - cardGap) * 0.48);
	const rightW = CW - cardGap - leftW;
	const rightX = M + leftW + cardGap;

	// Cooling steps inside left card
	const coolSteps = [
		{ pours: "0 pours", temp: "100°C", desc: "Boiling · Hojicha, Sobacha, Wakocha" },
		{ pours: "1 cup", temp: "~90°C", desc: "Genmaicha & Hojicha sweet spot" },
		{ pours: "2 cups", temp: "~80°C", desc: "Daily Sencha, Matcha, Kukicha" },
		{ pours: "3 cups", temp: "~70°C", desc: "Shincha & high-grade Sencha" },
		{ pours: "4 cups", temp: "~60°C", desc: "Gyokuro & Kabusecha (low bitterness)" },
	];

	const coolStartY = cardsY + 86;
	const coolStepGap = Math.floor((cardsH - 178) / 5);
	const coolRowsSvg = coolSteps
		.map((s, i) => {
			const sy = coolStartY + i * coolStepGap;
			return `
			<g>
				<rect x="${M + 26}" y="${sy}" width="92" height="32" rx="6" fill="${C.leafWash}" stroke="${C.leafBorder}" stroke-width="1"/>
				<text x="${M + 72}" y="${sy + 21}" text-anchor="middle" font-family="${FONT_MONO}" font-size="16" font-weight="700" fill="${C.moss}">${esc(s.pours)}</text>
				<text x="${M + 134}" y="${sy + 22}" font-family="${FONT_MONO}" font-size="19" font-weight="700" fill="${C.ink}">${esc(s.temp)}</text>
				<text x="${M + 218}" y="${sy + 21}" font-family="${FONT_SANS}" font-size="${opts.isPdf ? 16.5 : 15.5}" fill="${C.inkSoft}">${esc(s.desc)}</text>
			</g>`;
		})
		.join("");

	// Matcha latte mini-table inside right card (verified directly from matcha-latte-ratios.csv)
	const latteRows = [
		{ size: "8 oz (235 ml)", matcha: "2.4 g", hot: "60 ml + 175 ml milk", iced: "45 ml + 130 ml + 60 g ice" },
		{ size: "12 oz (355 ml)", matcha: "3.7 / 3.6 g", hot: "80 ml + 275 ml milk", iced: "70 ml + 195 ml + 90 g ice" },
		{ size: "16 oz (475 ml)", matcha: "4.9 / 4.8 g", hot: "80 ml + 395 ml milk", iced: "80 ml + 275 ml + 120 g ice" },
		{ size: "20 oz (590 ml)", matcha: "6.1 / 5.9 g", hot: "80 ml + 510 ml milk", iced: "80 ml + 370 ml + 140 g ice" },
	];
	const latteTableTop = cardsY + 104;
	const latteTableH = cardsH - 194;
	const latteRowH = Math.floor(latteTableH / latteRows.length);
	const rColSize = rightX + 26;
	const rColMatcha = rightX + 186;
	const rColHot = rightX + 318;
	const rColIced = rightX + 512;

	const latteRowsSvg = latteRows
		.map((l, i) => {
			const bandTop = latteTableTop + i * latteRowH;
			const textY = bandTop + Math.round(latteRowH * 0.62);
			return `
			<g>
				${i > 0 ? `<line x1="${rightX + 24}" y1="${bandTop}" x2="${rightX + rightW - 24}" y2="${bandTop}" stroke="${C.borderLight}" stroke-width="1"/>` : ""}
				<text x="${rColSize}" y="${textY}" font-family="${FONT_SANS}" font-size="16" font-weight="700" fill="${C.ink}">${esc(l.size)}</text>
				<text x="${rColMatcha}" y="${textY}" font-family="${FONT_MONO}" font-size="15.5" font-weight="700" fill="${C.moss}">${esc(l.matcha)}</text>
				<text x="${rColHot}" y="${textY}" font-family="${FONT_SANS}" font-size="15" fill="${C.inkSoft}">${esc(l.hot)}</text>
				<text x="${rColIced}" y="${textY}" font-family="${FONT_SANS}" font-size="15" fill="${C.inkSoft}">${esc(l.iced)}</text>
			</g>`;
		})
		.join("");

	const coldBrewBoxY = cardsY + cardsH - 76;
	const coffeeBoxY = cardsY + cardsH - 76;

	return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
	<!-- Warm paper background -->
	<rect width="${W}" height="${H}" fill="${C.paper}"/>

	<!-- Subtle architectural top moss bar -->
	<rect x="0" y="0" width="${W}" height="12" fill="${C.moss}"/>

	<!-- HEADER -->
	<text x="${M}" y="${headerY + 26}" font-family="${FONT_MONO}" font-size="17" font-weight="700" letter-spacing="2.2" fill="${C.moss}">JAPANESE TEA KITCHEN REFERENCE  ·  MAFF / MEXT / USDA VERIFIED</text>
	<text x="${M}" y="${headerY + 90}" font-family="${FONT_SERIF}" font-size="${opts.isPdf ? 54 : 50}" font-weight="700" fill="${C.ink}">Japanese Tea Brewing &amp; Caffeine Chart</text>
	<text x="${M}" y="${headerY + 132}" font-family="${FONT_SANS}" font-size="${opts.isPdf ? 22 : 21}" fill="${C.inkSoft}">Water temperature, leaf-to-water ratio, infusion times &amp; verified caffeine across 10 everyday Japanese teas</text>

	<!-- Top-right editorial badge -->
	<rect x="${W - M - 232}" y="${headerY + 6}" width="232" height="50" rx="8" fill="${C.moss}"/>
	<text x="${W - M - 116}" y="${headerY + 37}" text-anchor="middle" font-family="${FONT_MONO}" font-size="17" font-weight="700" fill="#FFFFFF" letter-spacing="1">CC BY 4.0 · v1.0.0</text>

	<!-- MAIN TABLE CARD -->
	<rect x="${M}" y="${tableY}" width="${CW}" height="${tableH}" rx="16" fill="${C.card}" stroke="${C.border}" stroke-width="1.6"/>
	<!-- Table Header Bar -->
	<path d="M ${M + 16} ${tableY} H ${M + CW - 16} Q ${M + CW} ${tableY} ${M + CW} ${tableY + 16} V ${tableY + tableHeaderH} H ${M} V ${tableY + 16} Q ${M} ${tableY} ${M + 16} ${tableY} Z" fill="${C.mossDark}"/>
	<text x="${colTea}" y="${tableY + 35}" font-family="${FONT_MONO}" font-size="16" font-weight="700" letter-spacing="1.4" fill="#FFFFFF">TEA STYLE</text>
	<text x="${colTemp}" y="${tableY + 35}" font-family="${FONT_MONO}" font-size="16" font-weight="700" letter-spacing="1.4" fill="#FFFFFF">WATER TEMP</text>
	<text x="${colRatio}" y="${tableY + 35}" font-family="${FONT_MONO}" font-size="16" font-weight="700" letter-spacing="1.4" fill="#FFFFFF">LEAF : WATER</text>
	<text x="${colSteep}" y="${tableY + 35}" font-family="${FONT_MONO}" font-size="16" font-weight="700" letter-spacing="1.4" fill="#FFFFFF">INFUSION TIMES</text>
	<text x="${colCaff}" y="${tableY + 35}" font-family="${FONT_MONO}" font-size="16" font-weight="700" letter-spacing="1.4" fill="#FFFFFF">CAFFEINE / SERVING</text>

	<!-- Table Rows -->
	${tableRowsSvg}
	<!-- Outer table border overlay for crisp rounded corners -->
	<rect x="${M}" y="${tableY}" width="${CW}" height="${tableH}" rx="16" fill="none" stroke="${C.border}" stroke-width="1.6"/>

	<!-- BOTTOM LEFT CARD: NO-THERMOMETER COOLING RULE -->
	<rect x="${M}" y="${cardsY}" width="${leftW}" height="${cardsH}" rx="14" fill="${C.card}" stroke="${C.border}" stroke-width="1.5"/>
	<text x="${M + 26}" y="${cardsY + 36}" font-family="${FONT_MONO}" font-size="15.5" font-weight="700" letter-spacing="1.4" fill="${C.moss}">NO-THERMOMETER COOLING (YUZAMASHI)</text>
	<text x="${M + 26}" y="${cardsY + 64}" font-family="${FONT_SANS}" font-size="16" fill="${C.muted}">Each pour into a room-temp ceramic cup drops water roughly 10°C (18°F):</text>
	${coolRowsSvg}
	<rect x="${M + 24}" y="${coldBrewBoxY}" width="${leftW - 48}" height="56" rx="10" fill="${C.paperTint}"/>
	<text x="${M + 40}" y="${coldBrewBoxY + 24}" font-family="${FONT_SANS}" font-size="15.5" font-weight="700" fill="${C.ink}">Cold Brew (Mizudashi): 1 g / 100 ml · 4°C · 4+ hr in fridge</text>
	<text x="${M + 40}" y="${coldBrewBoxY + 45}" font-family="${FONT_SANS}" font-size="14.5" fill="${C.muted}">Model estimate: cold brew ~0.55× and 2nd steep ~0.45× hot 1st-steep caffeine.</text>

	<!-- BOTTOM RIGHT CARD: MATCHA LATTE RATIOS & COFFEE BENCHMARKS -->
	<rect x="${rightX}" y="${cardsY}" width="${rightW}" height="${cardsH}" rx="14" fill="${C.card}" stroke="${C.border}" stroke-width="1.5"/>
	<text x="${rightX + 26}" y="${cardsY + 36}" font-family="${FONT_MONO}" font-size="15.5" font-weight="700" letter-spacing="1.4" fill="${C.moss}">MATCHA LATTE RATIOS (STANDARD STRENGTH)</text>
	<text x="${rightX + 26}" y="${cardsY + 64}" font-family="${FONT_SANS}" font-size="15.5" fill="${C.muted}">Whisk sifted matcha in 78–80°C water 20s before adding milk (32 mg caffeine / g):</text>
	<!-- Mini table column headers -->
	<text x="${rColSize}" y="${cardsY + 94}" font-family="${FONT_MONO}" font-size="13.5" font-weight="700" fill="${C.muted}">CUP SIZE</text>
	<text x="${rColMatcha}" y="${cardsY + 94}" font-family="${FONT_MONO}" font-size="13.5" font-weight="700" fill="${C.muted}">MATCHA</text>
	<text x="${rColHot}" y="${cardsY + 94}" font-family="${FONT_MONO}" font-size="13.5" font-weight="700" fill="${C.muted}">HOT LATTE</text>
	<text x="${rColIced}" y="${cardsY + 94}" font-family="${FONT_MONO}" font-size="13.5" font-weight="700" fill="${C.muted}">ICED LATTE</text>
	<line x1="${rightX + 24}" y1="${cardsY + 102}" x2="${rightX + rightW - 24}" y2="${cardsY + 102}" stroke="${C.border}" stroke-width="1.2"/>
	${latteRowsSvg}
	<!-- Coffee Comparison Strip -->
	<rect x="${rightX + 24}" y="${coffeeBoxY}" width="${rightW - 48}" height="56" rx="10" fill="${C.warmWash}" stroke="${C.warmBorder}" stroke-width="1"/>
	<text x="${rightX + 40}" y="${coffeeBoxY + 24}" font-family="${FONT_SANS}" font-size="15.5" font-weight="700" fill="${C.warmText}">Coffee Benchmarks: Drip 8 oz ~95 mg (USDA) · 2x Espresso ~127 mg</text>
	<text x="${rightX + 40}" y="${coffeeBoxY + 45}" font-family="${FONT_SANS}" font-size="14.5" fill="${C.inkSoft}">Cold Brew 16 oz ~205 mg (CSPI) · FDA adult reference ceiling: 400 mg / day</text>

	<!-- FOOTER -->
	<line x1="${M}" y1="${footerY}" x2="${W - M}" y2="${footerY}" stroke="${C.border}" stroke-width="1.4"/>
	<text x="${M}" y="${footerY + 28}" font-family="${FONT_SANS}" font-size="15.5" fill="${C.muted}">*Gyokuro MAFF basis: 10 g leaf / 60 ml @ 60°C, 2.5 min (96 mg). Matcha: MEXT Item #16035 (32 mg/g). Open Data: CC BY 4.0.</text>
	${
		opts.isPdf
			? `<text x="${M}" y="${footerY + 56}" font-family="${FONT_MONO}" font-size="16" font-weight="700" fill="${C.moss}">prefecturestea.com/japanese-tea-brew-calculator</text>
			   <text x="${M + 540}" y="${footerY + 56}" font-family="${FONT_MONO}" font-size="15.5" fill="${C.inkSoft}">prefecturestea.com/matcha-ratio-calculator</text>
			   <text x="${W - M}" y="${footerY + 56}" text-anchor="end" font-family="${FONT_MONO}" font-size="15.5" fill="${C.muted}">github.com/carrabre/japanese-tea-brewing-and-caffeine-data</text>`
			: `<text x="${M}" y="${footerY + 56}" font-family="${FONT_SANS}" font-size="15.5" fill="${C.muted}">Free interactive brew timers, matcha latte scaler &amp; caffeine tracker:</text>
			   <text x="${W - M}" y="${footerY + 56}" text-anchor="end" font-family="${FONT_MONO}" font-size="20" font-weight="700" fill="${C.moss}">prefecturestea.com/japanese-tea-brew-calculator</text>`
	}
</svg>`;
}

function addLinkAnnotation(
	pdfDoc: PDFDocument,
	page: ReturnType<PDFDocument["addPage"]>,
	rect: [number, number, number, number],
	uri: string,
) {
	const linkAnnot = pdfDoc.context.obj({
		Type: "Annot",
		Subtype: "Link",
		Rect: rect,
		Border: [0, 0, 0],
		A: {
			Type: "Action",
			S: "URI",
			URI: PDFString.of(uri),
		},
	});
	const ref = pdfDoc.context.register(linkAnnot);
	const existing = page.node.lookup(PDFName.of("Annots"));
	if (existing && "push" in existing) {
		(existing as unknown as { push: (r: typeof ref) => void }).push(ref);
	} else {
		page.node.set(PDFName.of("Annots"), pdfDoc.context.obj([ref]));
	}
}

async function main() {
	// 1. Render Kitchen Cheat Sheet PNG (1600 x 2000)
	const pngSvg = renderCheatSheetSvg({ width: 1600, height: 2000, isPdf: false });
	const pngPath = resolve(DIST_DIR, "japanese-tea-brewing-cheat-sheet.png");
	await sharp(Buffer.from(pngSvg))
		.png({ compressionLevel: 9, adaptiveFiltering: true })
		.toFile(pngPath);
	console.log(`Wrote ${pngPath}`);

	// 2. Render Printable US Letter PDF (612 x 792 pt, backed by crisp 1700 x 2200 = 200 DPI PNG)
	const pdfW = 1700;
	const pdfH = 2200;
	const pdfSvg = renderCheatSheetSvg({ width: pdfW, height: pdfH, isPdf: true });
	const pdfPngBuf = await sharp(Buffer.from(pdfSvg))
		.png({ compressionLevel: 9, adaptiveFiltering: true })
		.toBuffer();

	const pdfDoc = await PDFDocument.create();
	pdfDoc.setTitle("Japanese Tea Brewing & Caffeine Cheat Sheet");
	pdfDoc.setAuthor("Prefectures Tea (prefecturestea.com)");
	pdfDoc.setSubject(
		"1-page printable kitchen chart of Japanese tea water temperatures, leaf-to-water ratios, steep times, matcha latte ratios, and MAFF/MEXT/USDA/CSPI caffeine references.",
	);
	pdfDoc.setKeywords([
		"japanese tea",
		"brewing chart",
		"matcha",
		"caffeine",
		"sencha",
		"gyokuro",
		"hojicha",
		"cheat sheet",
	]);
	pdfDoc.setCreator("japanese-tea-brewing-and-caffeine-data (Bun + Sharp + pdf-lib)");

	const page = pdfDoc.addPage([612, 792]);
	const embeddedPng = await pdfDoc.embedPng(pdfPngBuf);
	page.drawImage(embeddedPng, {
		x: 0,
		y: 0,
		width: 612,
		height: 792,
	});

	// Clickable footer links (SVG top-left -> PDF bottom-left)
	const sx = 612 / pdfW;
	const sy = 792 / pdfH;
	const toPdfRect = (x1: number, yTop: number, x2: number, yBot: number): [number, number, number, number] => [
		x1 * sx,
		792 - yBot * sy,
		x2 * sx,
		792 - yTop * sy,
	];

	const footerY = pdfH - 74 - 72;
	addLinkAnnotation(
		pdfDoc,
		page,
		toPdfRect(74, footerY + 38, 560, footerY + 66),
		"https://www.prefecturestea.com/japanese-tea-brew-calculator",
	);
	addLinkAnnotation(
		pdfDoc,
		page,
		toPdfRect(610, footerY + 38, 1020, footerY + 66),
		"https://www.prefecturestea.com/matcha-ratio-calculator",
	);
	addLinkAnnotation(
		pdfDoc,
		page,
		toPdfRect(1080, footerY + 38, 1626, footerY + 66),
		"https://github.com/carrabre/japanese-tea-brewing-and-caffeine-data",
	);

	const pdfBytes = await pdfDoc.save();
	const pdfPath = resolve(DIST_DIR, "japanese-tea-brewing-cheat-sheet.pdf");
	writeFileSync(pdfPath, pdfBytes);
	console.log(`Wrote ${pdfPath} (${pdfBytes.byteLength} bytes)`);
}

await main();
