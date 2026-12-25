export type Region = 'global' | 'kr' | 'tw';
export const defaultRegion: Region = 'global';
// Legacy uppercase values describe Global server geography, not game editions.
export function articleRegion(value?: string): Region { return value === 'kr' || value === 'tw' ? value : defaultRegion; }
export const regionNames = {
 ja: {all:'すべて',global:'グローバル版',kr:'韓国版',tw:'台湾版'},
 en: {all:'All',global:'Global',kr:'Korea',tw:'Taiwan'},
 'zh-tw': {all:'全部',global:'國際服',kr:'韓服',tw:'台服'},
 ko: {all:'전체',global:'글로벌',kr:'한국',tw:'대만'},
};
