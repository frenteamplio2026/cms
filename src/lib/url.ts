const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: string) => (/^https?:\/\//.test(path) ? path : `${base}${path}`);
