// Bahasa situs. Setiap teks di src/data ditulis dengan l('Indonesia', 'English', '日本語').
export const langs = ['id', 'en', 'ja'] as const;
export type Lang = (typeof langs)[number];
export type L = Record<Lang, string>;
export type Text = string | L; // string biasa dipakai untuk teks yang sama di semua bahasa
export const l = (id: string, en: string, ja: string): L => ({ id, en, ja });
export const tr = (v: Text, lang: Lang) => (typeof v === 'string' ? v : v[lang]);

export const langName: L = l('Bahasa Indonesia', 'English', '日本語');
export const langShort: L = l('ID', 'EN', 'JA');
export const locale: L = l('id-ID', 'en-GB', 'ja-JP');
export const ogLocale: L = l('id_ID', 'en_US', 'ja_JP');

export const home = (lang: Lang) => (lang === 'id' ? '/' : `/${lang}/`);
export const sourcesPath = (lang: Lang) => (lang === 'id' ? '/sumber/' : `/${lang}/sources/`);
export const formatDate = (d: string, lang: Lang) =>
  new Intl.DateTimeFormat(locale[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d));
export const formatMonth = (d: string, lang: Lang) =>
  new Intl.DateTimeFormat(locale[lang], { month: 'short', timeZone: 'UTC' }).format(new Date(d));
