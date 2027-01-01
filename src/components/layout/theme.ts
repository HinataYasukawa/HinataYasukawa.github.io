/** 閲覧者が選んだテーマを保存する localStorage のキー */
export const THEME_STORAGE_KEY = "theme";

/**
 * 描画前に保存済みのテーマを html[data-theme] に適用するインラインスクリプト（ちらつき防止）。
 * 未保存なら何もせず、CSS 側で OS の設定（prefers-color-scheme）に従う。
 */
export const themeInitScript = `try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t}}catch(e){}`;

/** アドレスバーの色（globals.css の --color-bg と同じ値）。layout.tsx の viewport と applyThemeColor で共通に使う */
export const THEME_COLORS = { light: "#f8fafc", dark: "#0b1220" } as const;

/** 閲覧者が選んだテーマに合わせて、<meta name="theme-color"> の色を上書きする */
export function applyThemeColor(theme: keyof typeof THEME_COLORS) {
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => {
      meta.content = THEME_COLORS[theme];
    });
}
