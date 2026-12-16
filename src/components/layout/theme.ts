/** 閲覧者が選んだテーマを保存する localStorage のキー */
export const THEME_STORAGE_KEY = "theme";

/**
 * 描画前に保存済みのテーマを html[data-theme] に適用するインラインスクリプト（ちらつき防止）。
 * 未保存なら何もせず、CSS 側で OS の設定（prefers-color-scheme）に従う。
 */
export const themeInitScript = `try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
