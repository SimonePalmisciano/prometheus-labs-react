// Dati prodotto statici per la demo su GitHub Pages (nessun backend).
// Normalizza i JSON di src/data nella stessa forma restituita dal backend
// (querySelectAllProducts + groupBy).
import dailysuper from "../data/dailysuper.json";
import powershot from "../data/powershot.json";
import novamorph from "../data/novamorph.json";

const CATEGORY_COLORS = {
    dailysuper: ["#3b66ff", "#132bb8"],
    powershot: ["#f97316", "#9a3412"],
    novamorph: ["#6e56cf", "#2e1f73"],
};
const DEFAULT_COLORS = ["#6b7280", "#1f2937"];

function escapeXml(text) {
    return String(text).replace(/[<>&"']/g, (c) => ({
        "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;"
    })[c]);
}

// immagine placeholder SVG inline (data URI), nessuna richiesta di rete
export function placeholderImage(name, category, label = "") {
    const [from, to] = CATEGORY_COLORS[category] || DEFAULT_COLORS;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs>
<rect width="600" height="600" fill="url(#g)"/>
<circle cx="300" cy="250" r="90" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="10"/>
<text x="300" y="268" font-family="Arial, sans-serif" font-size="56" font-weight="700" fill="#ffffff" fill-opacity="0.6" text-anchor="middle">?</text>
<text x="300" y="420" font-family="Arial, sans-serif" font-size="44" font-weight="700" fill="#ffffff" text-anchor="middle">${escapeXml(name)}</text>
<text x="300" y="470" font-family="Arial, sans-serif" font-size="22" fill="#ffffff" fill-opacity="0.75" text-anchor="middle">${escapeXml(label || "Image placeholder")}</text>
</svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const rawProducts = [
    ...dailysuper.dailySUPer,
    ...powershot.powerSHOT,
    ...novamorph.novamorph,
];

const BASE_DATE = Date.UTC(2026, 0, 1);
const DAY = 24 * 60 * 60 * 1000;

export const products = rawProducts.map((p, index) => {
    const mainCategory = p.categories.find((c) => c !== "bestseller") || p.categories[0];
    const createdAt = new Date(BASE_DATE + index * DAY).toISOString();
    return {
        id: index + 1,
        name: p.name,
        slug: p.slug,
        power: p.power?.name ?? "",
        power_type: p.power?.power_type?.[0] ?? "",
        shortDescription: p.short_description,
        mktgDescription: p.marketing_description,
        price: p.price_full,
        ingredients: Array.isArray(p.ingredients) ? p.ingredients.join(", ") : p.ingredients,
        createdAt,
        updatedAt: createdAt,
        imgMain: placeholderImage(p.name, mainCategory),
        imgLifestyle: placeholderImage(p.name, mainCategory, "Lifestyle placeholder"),
        imgKsp: placeholderImage(p.name, mainCategory, "Key features placeholder"),
        categories: p.categories,
        // vendite fittizie deterministiche: i prodotti "bestseller" in cima
        total_quantity: (p.categories.includes("bestseller") ? 100 : 0) + ((index * 37) % 50),
    };
});
