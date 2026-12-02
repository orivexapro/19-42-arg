import test from "node:test";
import assert from "node:assert/strict";
import {readSave,writeSave} from "../savegame.js";
test("la progression survit à la fermeture puis réouverture simulée du navigateur",()=>{
 const values=new Map();
 const storage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
 const defaults={notes:"",report:"",usb:false,network:false,cloud:false,emblem:false,matrixUnlocked:false,maintenanceUnlocked:false,lang:"fr",opened:[],layouts:{},airplaneClicks:0,introSeen:false};
 const original={...defaults,notes:"Témoin jeudi soir",report:"Conclusion",usb:true,emblem:true,matrixUnlocked:true,network:true,cloud:true,maintenanceUnlocked:true,lang:"en",opened:["diary","government"],layouts:{notes:{left:10,top:15}},airplaneClicks:7,introSeen:true};
 assert.equal(writeSave(storage,"season",original),true);
 const loaded=readSave(storage,"season",defaults);
 assert.deepEqual(loaded,original);
 storage.setItem("season-power-off","1");
 assert.equal(storage.getItem("season-power-off"),"1");
 storage.removeItem("season-power-off");
 assert.equal(readSave(storage,"season",defaults).notes,"Témoin jeudi soir");
 storage.removeItem("season");
 assert.deepEqual(readSave(storage,"season",defaults),defaults);
});
test("une sauvegarde corrompue ne casse pas le lancement",()=>{
 const storage={getItem:()=>"{broken",setItem(){}};
 assert.deepEqual(readSave(storage,"save",{usb:false}),{usb:false});
});
