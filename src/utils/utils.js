const getRandomOrder = () => {
    return Math.random() - 0.5;
};

// true nella build statica per GitHub Pages (vedi .env.ghpages): nessun backend
const IS_DEMO = import.meta.env.VITE_DEMO_MODE === "true";

const URL = import.meta.env.VITE_SERVER_URL || "localhost";
const PORT = import.meta.env.VITE_SERVER_PORT || 3000;

const API_URL = `http://${URL}:${PORT}`;

// percorso immagine prodotto -> URL completo
// in demo mode le immagini sono già data-URI placeholder
const getImageUrl = (path) => {
    if (!path) return "";
    if (IS_DEMO || path.startsWith("data:") || path.startsWith("http")) return path;
    return `${API_URL}${path}`;
};

// asset statici in /public, compatibili con il base path di GitHub Pages
const publicAsset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

const utils = {
    getRandomOrder,
    getImageUrl,
    publicAsset,
    API_URL,
    IS_DEMO
};

export {
    utils,
    API_URL,
    IS_DEMO,
    getImageUrl,
    publicAsset
};
