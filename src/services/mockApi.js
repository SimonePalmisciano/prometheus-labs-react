// API fittizia usata nella build statica (GitHub Pages) al posto del backend.
// Stesse firme e stesse forme di risposta di services/api.js.
import { products } from "./mockData.js";

const delay = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms));
const clone = (data) => JSON.parse(JSON.stringify(data));

function matchesSearch(product, search) {
    const term = search.toLowerCase();
    return [product.name, product.shortDescription, product.mktgDescription, product.power, product.slug]
        .some((field) => String(field ?? "").toLowerCase().includes(term));
}

function matchesCategories(product, categoryParam) {
    const targets = categoryParam.split(",").map((c) => c.trim().toLowerCase()).filter(Boolean);
    if (targets.length === 0) return true;
    return product.categories.some((c) => targets.includes(c.toLowerCase()));
}

const mockApi = {
    async getProducts(queryString = "") {
        await delay();
        const params = new URLSearchParams(queryString);
        const search = params.get("search")?.trim() ?? "";
        const category = params.get("category") ?? "";

        let list = products;
        if (search) list = list.filter((p) => matchesSearch(p, search));
        if (category) list = list.filter((p) => matchesCategories(p, category));
        return clone(list);
    },

    async getProductBySlug(slug) {
        await delay();
        const product = products.find((p) => p.slug === slug);
        return product ? clone([product]) : [];
    },

    async getLatestProducts() {
        await delay();
        return clone([...products].sort((a, b) => b.id - a.id).slice(0, 10));
    },

    async getBestsellerProducts() {
        await delay();
        return clone([...products].sort((a, b) => b.total_quantity - a.total_quantity).slice(0, 10));
    },

    async getProductsByCategory(category) {
        await delay();
        return clone(products.filter((p) => matchesCategories(p, category)));
    },

    async sendMessageToHermes() {
        await delay(600);
        return "**Hermes is offline in this demo.**\n\nThis is a static preview hosted on GitHub Pages: the AI assistant needs the Prometheus Labs backend, which isn't running here. Browse the catalog, and try the cart and checkout!";
    },

    async subscribeToNewsletter(email) {
        await delay();
        return { result: { email }, error: null, demo: true };
    },

    async createOrder(orderPayload) {
        await delay();
        return { orderId: `DEMO-${Date.now()}`, items: orderPayload?.items ?? [], demo: true };
    },
};

export default mockApi;
