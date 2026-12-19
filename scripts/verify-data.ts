import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { PDFDocument } from "pdf-lib";
import sharp from "sharp";

const ROOT = resolve(import.meta.dir, "..");
const DATA_DIR = resolve(ROOT, "data");
const DIST_DIR = resolve(ROOT, "dist");

function assert(cond: unknown, msg: string): asserts cond {
	if (!cond) throw new Error(`Verification failed: ${msg}`);
}

function checkCsv(file: string, expectedRows: number) {
	const text = readFileSync(resolve(DATA_DIR, file), "utf8");
	assert(!/\b(NaN|undefined|null)\b/.test(text), `${file} contains invalid token`);
	const lines = text.trim().split("\n");
	assert(lines.length - 1 === expectedRows, `${file}: expected ${expectedRows} rows, got ${lines.length - 1}`);
	console.log(`OK ${file}: ${lines.length - 1} rows`);
}

function checkJson(file: string, expectedRows: number) {
	const raw = readFileSync(resolve(DATA_DIR, file), "utf8");
	assert(!raw.includes('"NaN"') && !raw.includes('"undefined"') && !raw.includes(": null"), `${file} has bad JSON value`);
	const parsed = JSON.parse(raw) as { rowCount: number };
	assert(parsed.rowCount === expectedRows, `${file}: expected rowCount=${expectedRows}, got ${parsed.rowCount}`);
	console.log(`OK ${file}: rowCount=${parsed.rowCount}`);
}

async function main() {
	checkCsv("japanese-tea-brewing.csv", 21);
	checkJson("japanese-tea-brewing.json", 21);
	checkCsv("japanese-tea-caffeine.csv", 17);
	checkJson("japanese-tea-caffeine.json", 17);
	checkCsv("japanese-tea-cultivars.csv", 22);
	checkJson("japanese-tea-cultivars.json", 22);
	checkCsv("matcha-latte-ratios.csv", 36);

	const pngPath = resolve(DIST_DIR, "japanese-tea-brewing-cheat-sheet.png");
	const meta = await sharp(pngPath).metadata();
	assert(meta.width === 1600 && meta.height === 2000, `PNG dimensions expected 1600x2000, got ${meta.width}x${meta.height}`);
	console.log(`OK PNG: ${meta.width}x${meta.height}`);

	const pdfPath = resolve(DIST_DIR, "japanese-tea-brewing-cheat-sheet.pdf");
	const pdfBytes = readFileSync(pdfPath);
	const doc = await PDFDocument.load(pdfBytes);
	assert(doc.getPageCount() === 1, `PDF expected 1 page, got ${doc.getPageCount()}`);
	const { width, height } = doc.getPage(0).getSize();
	assert(width === 612 && height === 792, `PDF expected 612x792 pt, got ${width}x${height} pt`);
	console.log(`OK PDF: 1 page, ${width}x${height} pt (${pdfBytes.byteLength} bytes)`);
}

await main();
