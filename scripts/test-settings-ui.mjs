import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const source=await readFile(new URL('../app.js',import.meta.url),'utf8');
const slice=(start,end)=>{const a=source.indexOf(start),b=source.indexOf(end,a);assert(a>=0&&b>a);return source.slice(a,b);};
class Element {
  constructor(tag,cls='',text=''){this.tag=tag;this.className=cls;this.textContent=text;this.children=[];this.events={};this.value='';}
  append(...items){this.children.push(...items)} replaceChildren(...items){this.children=items}
  setAttribute(){} addEventListener(name,fn){this.events[name]=fn}
}
const storage=new Map();let writesUntilFailure=-1;
const localStorage={getItem:k=>storage.get(k)??null,setItem:(k,v)=>{if(writesUntilFailure===0){writesUntilFailure=-1;throw Error('quota')}if(writesUntilFailure>0)writesUntilFailure--;storage.set(k,v)},removeItem:k=>storage.delete(k)};
let dialog,reloaded=false;
const defaults={quotes:['Mặc định'],milestones:[{days:100,title:'100 ngày',icon:'🌱'}],plans:['Đi chơi']};
const context=vm.createContext({localStorage,location:{reload:()=>{reloaded=true;}},contentDefaults:defaults,
  LOVE_CONFIG:{loveQuotes:['Lời cũ'],milestones:[{days:100,title:'100 ngày',icon:'🌱'}]},bucket:[{text:'Việc đã làm',done:true}],
  el:(tag,cls='',text='')=>new Element(tag,cls,text),btn:(text,fn,cls)=>{const b=new Element('button',cls,text);b.onclick=fn;return b;},tpl:s=>s,showDialog:(title,form)=>{dialog=form;}});
vm.runInContext(slice('function validContentSettings(value)','const savedContent')+'\n'+slice('function openContentSettings()', 'function setupPointerEffects()')+'\nthis.openContentSettings=openContentSettings;',context);
context.openContentSettings();
const groups=dialog.children.filter(x=>x.className==='settings-field');assert.equal(groups.length,3);
const area=i=>groups[i].children[0].children[0];
area(0).value='Lời mới';area(0).events.input();assert.equal(dialog.children.at(-3).children[1].textContent,'Lời mới');
area(2).value='not a milestone';area(2).events.input();assert.match(dialog.children.at(-2).textContent,/cột mốc/);
area(2).value='30 | Ngày vui | 🌷';area(2).events.input();
groups[0].children[1].onclick();assert.equal(area(0).value,'Mặc định');assert.equal(storage.size,0);
area(0).value='Lời mới';area(1).value='Việc đã làm\nViệc mới';
dialog.onsubmit({preventDefault(){}});
assert(reloaded);assert.equal(JSON.parse(storage.get('demngayyeu:content-settings')).quotes[0],'Lời mới');
assert.deepEqual(JSON.parse(storage.get('demngayyeu:bucket')),[{text:'Việc đã làm',done:true},{text:'Việc mới',done:false}]);
const previousContent=storage.get('demngayyeu:content-settings'),previousPlans=storage.get('demngayyeu:bucket');
context.openContentSettings();const nextGroups=dialog.children.filter(x=>x.className==='settings-field');
nextGroups[0].children[0].children[0].value='Không được lưu';nextGroups[1].children[0].children[0].value='Kế hoạch khác';writesUntilFailure=1;reloaded=false;
dialog.onsubmit({preventDefault(){}});
assert.equal(reloaded,false);assert.equal(storage.get('demngayyeu:content-settings'),previousContent);assert.equal(storage.get('demngayyeu:bucket'),previousPlans);assert.match(dialog.children.at(-2).textContent,/Không lưu được/);
console.log('PASS: settings preview, invalid milestone, per-group draft reset, save and preservation of completed plans');
