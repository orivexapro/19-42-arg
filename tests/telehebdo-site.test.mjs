import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {TV_SITE_URL,isTvUrl,renderTvSite,tvDays} from "../telehebdo.js";
import {magazinePages,archiveFiles,videoArchive,USB_CODE,MATRIX_CODE,MAINTENANCE_CODE,NETWORK} from "../puzzles.js";
import {readSave,writeSave} from "../savegame.js";
import {evaluateReport} from "../evaluator.js";

const app=readFileSync(new URL("../app.js",import.meta.url),"utf8");
test("l'adresse .local est exacte et la navigation est interne au navigateur fictif",()=>{
 assert.ok(isTvUrl(TV_SITE_URL));
 assert.ok(isTvUrl(TV_SITE_URL+"programmes?jour=3"));
 assert.equal(isTvUrl("http://telehebdomadaire.local/"),false);
 assert.equal(isTvUrl("https://telehebdomadaire.local.evil/"),false);
 assert.equal(isTvUrl("https://other.local/"),false);
 assert.match(app,/isTvUrl\(url\)/);
 assert.match(app,/state\.network\?renderTvSite\(url,state.lang\)/);
 assert.match(app,/if\(!state.network\)/);
 assert.match(app,/openBrowser\(TV_SITE_URL\)/);
 assert.match(app,/if\(isTvUrl\(target\)\)mark\("magazine"\)/);
 assert.doesNotMatch(app,/function openMagazine\(/);
});
test("la page d'accueil est bilingue et contient des visuels originaux",()=>{
 const fr=renderTvSite(TV_SITE_URL,"fr"),en=renderTvSite(TV_SITE_URL,"en");
 assert.match(fr,/Télé Hebdomadaire/);
 assert.match(fr,/15 au 21 octobre 2029/);
 assert.match(en,/15–21 October 2029/);
 assert.match(fr,/tv-mascot/);
 assert.match(fr,/tv-search/);
});
test("sept jours, quatre chaînes, 68 programmes par journée, de minuit à 23 h 59",()=>{
 assert.equal(tvDays.length,7);
 const dates=["15/10/2029","16/10/2029","17/10/2029","18/10/2029","19/10/2029","20/10/2029","21/10/2029"];
 for(let i=0;i<7;i++){
  assert.equal(tvDays[i].date,dates[i]);
  assert.equal(tvDays[i].channels.length,4);
  const html=renderTvSite(TV_SITE_URL+"programmes?jour="+i,"fr");
  assert.equal((html.match(/class="tv-channel"/g)||[]).length,4);
  assert.equal((html.match(/class="tv-show"/g)||[]).length,68);
  assert.equal((html.match(/>00:00<\/time>/g)||[]).length,4);
  assert.match(html,/23 h 59/);
  const filtered=renderTvSite(TV_SITE_URL+"programmes?jour="+i+"&chaine=2","fr");
  assert.equal((filtered.match(/class="tv-show"/g)||[]).length,17);
 }
 assert.equal(magazinePages.length,18);
});
test("jeudi 18 octobre et vendredi 19 octobre restent distincts sans surlignage du programme indice",()=>{
 const je=renderTvSite(TV_SITE_URL+"programmes?jour=3","fr");
 const ve=renderTvSite(TV_SITE_URL+"programmes?jour=4","fr");
 assert.match(je,/Jeudi 18\/10\/2029/);
 assert.match(ve,/Vendredi 19\/10\/2029/);
 assert.ok(tvDays[3].channels[0].programs.some(x=>x.title.fr==="Regards Croisés"&&x.time==="19:00"));
 assert.ok(tvDays[3].channels[0].programs.some(x=>x.time==="20:30"));
 assert.doesNotMatch(je,/clue|highlight|indice|19:41:06/);
 assert.match(archiveFiles.testimony.body.fr,/Regards Croisés/);
 assert.match(archiveFiles.police.body.fr,/19 h 15/);
 assert.match(archiveFiles.government.body.fr,/19:18/);
 assert.equal(videoArchive.find(x=>x.relevant).start,"19:12");
 assert.match(app,/19:41:06 — arrêt irréversible/);
});
test("recherche d'émissions en français et anglais",()=>{
 const fr=renderTvSite(TV_SITE_URL+"recherche?q="+encodeURIComponent("Regards Croisés"),"fr");
 const en=renderTvSite(TV_SITE_URL+"recherche?q=Crossed%20Views","en");
 assert.match(fr,/Regards Croisés/);assert.match(en,/Crossed Views/);
 assert.match(renderTvSite(TV_SITE_URL+"recherche?q=aucunechaineconnue","fr"),/Aucune émission trouvée/);
 assert.match(renderTvSite(TV_SITE_URL+"programmes?jour=3","en"),/Thursday 18\/10\/2029/);
});
test("une partie neuve reste hors ligne avant Wi-Fi, une ancienne sauvegarde conserve ses droits et notes",()=>{
 const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
 const defaults={notes:"",lang:"fr",network:false,magazine:false,cloud:false,usb:false,opened:[],layouts:{}};
 let state=readSave(storage,"arg-19-41-season-one-v2",defaults);
 assert.equal(state.network,false);
 assert.equal(state.magazine,false);
 const old={...defaults,notes:"Notes originales",lang:"en",usb:true,network:true,cloud:true,magazine:true,opened:["government"]};
 writeSave(storage,"arg-19-41-season-one-v2",old);
 state=readSave(storage,"arg-19-41-season-one-v2",defaults);
 assert.deepEqual(state,old);
 assert.ok(renderTvSite(TV_SITE_URL,"en").includes("15–21 October 2029"));
 assert.match(app,/existing|old&&!/);
 assert.match(app,/_asterNavigate/);
});
test("codes, rapport et évaluation à 100 % préservés",()=>{
 assert.equal(USB_CODE,"2311");assert.equal(MATRIX_CODE,"2727");
 assert.equal(MAINTENANCE_CODE,"GOV-A17-7Q4M-1941");
 assert.equal(NETWORK.ssid,"A17-CIVIL-2029");
 const full="Marianne est une IA et André est un robot. André a tué Marianne à 19:41 après la révélation de leur nature, car il refuse la vérité. Les habitants sont des IA dans un quartier expérimental, une expérimentation gouvernementale maintenue en quarantaine avec des communications contrôlées. Le gouvernement a coupé les caméras volontairement. André n’a pas appelé les autorités : aucun signalement. Il a caché le corps, qui n’a pas été retrouvé, puis André a fui. Le lieu est inconnu et la raison exacte de la coupure reste non révélée.";
 assert.equal(evaluateReport(full).score,100);
 assert.match(app,/function bindReport/);
 assert.doesNotMatch(app,/data-app='report'/);
});
