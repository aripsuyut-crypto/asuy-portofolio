// Membuat path aset yang benar, baik di localhost maupun di GitHub Pages.
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
