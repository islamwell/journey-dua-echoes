import { PALM_STORAGE_KEY } from "@/palm/core";
import { STORAGE_KEY } from "./core";

/**
 * Runs before first paint so the saved look, text sizes and language show without a flash.
 * Keep in step with applyToDocument below.
 */
export const SETTINGS_BOOT_SCRIPT = `(function(){try{var d=document.documentElement,s={},p={};d.setAttribute("translate","no");d.classList.add("notranslate");try{s=JSON.parse(localStorage.getItem("${STORAGE_KEY}"))||{}}catch(e){}try{p=JSON.parse(localStorage.getItem("${PALM_STORAGE_KEY}"))||{}}catch(e){}var t=s.theme||localStorage.getItem("safar-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");if(t==="dark")d.classList.add("dark");d.dataset.view=s.view==="nature"||s.view==="palm"||s.view==="normal"?s.view:"palm";d.dataset.arabicFont=s.arabicFont==="uthmani"?"uthmani":"indopak";if(p&&typeof p.currentScene==="string")d.dataset.palmScene=p.currentScene;if(typeof s.arabicScale==="number")d.style.setProperty("--arabic-scale",s.arabicScale);if(typeof s.translationScale==="number")d.style.setProperty("--translation-scale",s.translationScale);var l=s.uiLang;if(!l){var langs=navigator.languages||[navigator.language];for(var i=0;i<langs.length;i++){var code=langs[i].toLowerCase().split(/[-_]/)[0];if(code==="no"||code==="nb"||code==="nn"){l="no";break}if(code==="en"||code==="fr"||code==="ur"){l=code;break}}}if(l==="ur"||l==="fr"||l==="en"||l==="no"){d.lang=l;d.dataset.ui=l}}catch(e){}})()`;
