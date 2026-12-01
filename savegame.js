export function readSave(storage,key,defaults){
  try{
    const raw=storage.getItem(key);
    if(!raw)return {...defaults};
    const parsed=JSON.parse(raw);
    if(!parsed||typeof parsed!=="object"||Array.isArray(parsed))return {...defaults};
    return {...defaults,...parsed,opened:Array.isArray(parsed.opened)?parsed.opened:defaults.opened,layouts:parsed.layouts&&typeof parsed.layouts==="object"&&!Array.isArray(parsed.layouts)?parsed.layouts:defaults.layouts};
  }catch{return {...defaults};}
}
export function writeSave(storage,key,state){
  const value=JSON.stringify(state);
  storage.setItem(key,value);
  return storage.getItem(key)===value;
}
