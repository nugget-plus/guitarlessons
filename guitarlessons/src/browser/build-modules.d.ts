declare module 'build:guitarlessons' {
	export const values: import('../site.ts').SiteValues;
	export const plainText: typeof import('../obfuscation/masks.ts').plainText;
}
