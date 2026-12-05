/**
 * Inline <head> script, runs before the first paint:
 *  - data-intro: always skip (opening intro loader disabled)
 *  - data-cookie: 'ok' when the visitor already answered the cookie banner (Footer.jsx → CookieBanner),
 *    so the banner (rendered in the HTML, painted with the page) is hidden without a flash
 */
export const INTRO_SCRIPT = `try{document.documentElement.dataset.intro='skip'}catch(e){}try{document.documentElement.dataset.cookie=localStorage.getItem('gtc-cookie')==='1'?'ok':'ask'}catch(e){}`;
