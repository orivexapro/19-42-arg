import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {readSave,writeSave} from "../savegame.js";
const app=readFileSync(new URL("../app.js",import.meta.url),"utf8");
const css=readFileSync(new URL("../shell.css",import.meta.url),"utf8");
test("five power cycles preserve notes and restore desktop controls",()=>{
 const nodes=new Map();
 const $=key=>{if(!nodes.has(key)){const classes=new Set(["hidden"]);nodes.set(key,{hidden:true,inert:false,classList:{add:x=>classes.add(x),remove:x=>classes.delete(x),contains:x=>classes.has(x),toggle:x=>classes.has(x)?(classes.delete(x),false):(classes.add(x),true)},querySelector:()=>({}),focus(){}})}return nodes.get(key)};
 const values=new Map(),localStorage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
 const state={lang:"fr",notes:"notes conservées",usb:true,network:true,cloud:true,introSeen:true,opened:["diary"],layouts:{}};
 const SUSPEND_KEY="off",save=()=>writeSave(localStorage,"game",state),toast=()=>{};
 const source=app.slice(app.indexOf("function showPowerScreen("),app.indexOf('window.addEventListener("pagehide"'));
 new Function("$","state","save","localStorage","SUSPEND_KEY","toast",source)($,state,save,localStorage,SUSPEND_KEY,toast);
 const start=app.match(/\$\("#start"\)\.onclick=[^;]+;/)[0];
 new Function("$",start)($);
 for(let i=0;i<5;i++){
  $("#start").onclick();assert.equal($("#start-menu").classList.contains("hidden"),false);
  $("#power-button").onclick();$("#save-quit").onclick();
  assert.equal($("#desktop").inert,true);assert.equal($("#save-resume-screen").hidden,false);
  $("#resume-save").onclick();assert.equal($("#desktop").inert,false);assert.equal($("#save-resume-screen").hidden,true);
  assert.equal($("#save-resume-screen").classList.contains("hidden"),true);
  assert.equal(readSave(localStorage,"game",{}).notes,state.notes);
 }
 assert.equal(readSave(localStorage,"game",{}).cloud,true);
 assert.match(css,/#save-resume-screen\[hidden\][^{]*\{display:none!important;pointer-events:none!important\}/);
});
