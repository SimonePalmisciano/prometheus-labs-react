import { API_URL } from "../utils/utils.js";
import mockApi from "./mockApi.js";

const api = {
    async getProducts(queryString = "") {
        // Se c'è una query aggiungiamo '?', altrimenti usiamo l'URL pulito
        const url = queryString ? `${API_URL}/products?${queryString}` : `${API_URL}/products`;

        const response = await fetch(`${API_URL}/products?${queryString}`);
        if (!response.ok) throw new Error("Error occurred when loading data");
        const data = await response.json();
        if (data.error) {
            throw new Error(data.error);
        }
        return data.result;
    },

    async getProductBySlug(slug) {
        const response = await fetch(`${API_URL}/products/${slug}`);
        const data = await response.json();
        if (data.error) {
            throw new Error(data.error)
        }
        return data.result;
    },

    async getLatestProducts() {
        const response = await fetch(`${API_URL}/products/latest`);
        if (!response.ok) throw new Error("Error occurred when loading data");
        const data = await response.json();
        if (data.error) {
            throw new Error(data.error);
        }
        return data.result;
    },

    async getBestsellerProducts() {
        const response = await fetch(`${API_URL}/products/bestsellers`);
        if (!response.ok) throw new Error("Error occurred when loading data");
        const data = await response.json();
        if (data.error) {
            throw new Error(data.error);
        }
        return data.result;
    },

    async getProductsByCategory(category) {
        const response = await fetch(`${API_URL}/products/category/${category}`);
        if (!response.ok) throw new Error("Error occurred when loading data");
        const data = await response.json();
        if (data.error) {
            throw new Error(data.error);
        }
        return data.result;
    },
    async sendMessageToHermes(prompt) {
        try {
            const response = await fetch(`${API_URL}/aiagent/chat`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    prompt
                })
            });

            if (!response.ok) {
                throw new Error("Error occurred when loading data");
            }

            const data = await response.json();
            if (data.error) {
                throw new Error(data.error);
            }

            return data.results;
        } catch (error) {
            throw error;
        }
    },
    async subscribeToNewsletter(email) {
        const response = await fetch(`${API_URL}/newsletter`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email })
        });

        if (!response.ok) {
            throw new Error("Errore durante l'iscrizione alla newsletter");
        }

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error);
        }

        return data;
    },
    async createOrder(orderPayload) {
        const response = await fetch(`${API_URL}/orders`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(orderPayload)
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || "Error occurred when creating order");
        }
        if (data.error) {
            throw new Error(data.error);
        }
        return data.result ?? data;
    },
};

// Nella build per GitHub Pages (VITE_DEMO_MODE=true) non c'è backend: usiamo i dati statici
export default import.meta.env.VITE_DEMO_MODE === "true" ? mockApi : api;
