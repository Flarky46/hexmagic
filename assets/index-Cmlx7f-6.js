(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ps={Forest:{name:"Forest",type:"land",cmc:0,colors:["G"],text:"Tap: Add {G}.",archetype:"land"},Mountain:{name:"Mountain",type:"land",cmc:0,colors:["R"],text:"Tap: Add {R}.",archetype:"land"},Island:{name:"Island",type:"land",cmc:0,colors:["U"],text:"Tap: Add {U}.",archetype:"land"},Plains:{name:"Plains",type:"land",cmc:0,colors:["W"],text:"Tap: Add {W}.",archetype:"land"},Swamp:{name:"Swamp",type:"land",cmc:0,colors:["B"],text:"Tap: Add {B}.",archetype:"land"},"Llanowar Elves":{name:"Llanowar Elves",type:"creature",cmc:1,power:1,toughness:1,keywords:["mana_dork"],range:1,move:2,colors:["G"],text:"Tap: Add {G}.",archetype:"mage"},"Goblin Guide":{name:"Goblin Guide",type:"creature",cmc:1,power:2,toughness:2,keywords:["haste"],range:1,move:2,colors:["R"],text:"Haste",archetype:"warrior"},"Monastery Swiftspear":{name:"Monastery Swiftspear",type:"creature",cmc:1,power:1,toughness:2,keywords:["haste"],range:1,move:2,colors:["R"],text:"Haste",archetype:"warrior"},"Elvish Archers":{name:"Elvish Archers",type:"creature",cmc:2,power:2,toughness:1,keywords:["first_strike","ranged"],range:2,move:2,colors:["G"],text:"First strike, Ranged (2)",archetype:"archer"},"Kird Ape":{name:"Kird Ape",type:"creature",cmc:1,power:2,toughness:3,keywords:[],range:1,move:2,colors:["R"],text:"2/3 Beast",archetype:"beast"},Watchwolf:{name:"Watchwolf",type:"creature",cmc:2,power:3,toughness:3,keywords:[],range:1,move:2,colors:["G","W"],text:"3/3 Wolf",archetype:"beast"},"Gruul Spellbreaker":{name:"Gruul Spellbreaker",type:"creature",cmc:3,power:3,toughness:3,keywords:["haste","trample"],range:1,move:2,colors:["R","G"],text:"Haste, Trample",archetype:"beast"},"Shivan Dragon":{name:"Shivan Dragon",type:"creature",cmc:6,power:5,toughness:5,keywords:["flying"],range:1,move:3,colors:["R"],text:"Flying (Move 3)",archetype:"flyer"},"Lightning Bolt":{name:"Lightning Bolt",type:"instant",cmc:1,effect:"burn",dmg:3,colors:["R"],text:"Deal 3 damage to target unit or Tower (Arcane Relay).",archetype:"spell"},"Giant Growth":{name:"Giant Growth",type:"instant",cmc:1,effect:"pump",bonus:3,colors:["G"],text:"Target friendly unit gets +3/+3 until end of turn.",archetype:"spell"},Rancor:{name:"Rancor",type:"enchantment",cmc:1,effect:"aura_pump",bonusP:2,grants:["trample"],colors:["G"],text:"Aura: Target friendly unit gets +2/+0 and Trample.",archetype:"shrine"},"Wall of Omens":{name:"Wall of Omens",type:"creature",cmc:2,power:0,toughness:4,keywords:["defender","cantrip"],range:1,move:0,colors:["W"],text:"Defender (Move 0). ETB: Draw a card.",archetype:"wall"},"Cloudkin Seer":{name:"Cloudkin Seer",type:"creature",cmc:3,power:2,toughness:1,keywords:["flying","cantrip"],range:1,move:2,colors:["U"],text:"Flying. ETB: Draw a card.",archetype:"flyer"},"Prodigal Sorcerer":{name:"Prodigal Sorcerer",type:"creature",cmc:3,power:1,toughness:1,keywords:["ranged"],range:2,move:2,colors:["U"],text:"Ranged (2) Wizard",archetype:"mage"},"Serra Angel":{name:"Serra Angel",type:"creature",cmc:5,power:4,toughness:4,keywords:["flying","vigilance"],range:1,move:2,colors:["W"],text:"Flying, Vigilance",archetype:"flyer"},"Baneslayer Angel":{name:"Baneslayer Angel",type:"creature",cmc:5,power:5,toughness:5,keywords:["flying","first_strike","lifelink"],range:1,move:2,colors:["W"],text:"Flying, First strike, Lifelink",archetype:"flyer"},Opt:{name:"Opt",type:"instant",cmc:1,effect:"draw",count:1,colors:["U"],text:"Draw a card.",archetype:"spell"},"Swords to Plowshares":{name:"Swords to Plowshares",type:"instant",cmc:1,effect:"exile_creature",colors:["W"],text:"Exile target enemy unit; its owner's Tower gains life equal to its power (max 20).",archetype:"spell"},Counterspell:{name:"Counterspell",type:"instant",cmc:2,effect:"counter",colors:["U"],text:"Counter top spell on the Stack (Global range).",archetype:"spell"},Pacifism:{name:"Pacifism",type:"enchantment",cmc:2,effect:"pacify",colors:["W"],text:"Aura: Target enemy unit cannot move or attack.",archetype:"shrine"},"Wrath of God":{name:"Wrath of God",type:"sorcery",cmc:4,effect:"aoe_wrath",radius:2,colors:["W"],text:"Destroy all units within 2 hexes of target hex (Arcane Relay).",archetype:"spell"},"Glorious Anthem":{name:"Glorious Anthem",type:"enchantment",cmc:3,effect:"anthem",colors:["W"],text:"Shrine: Friendly units get +1/+1.",archetype:"shrine"},"Typhoid Rats":{name:"Typhoid Rats",type:"creature",cmc:1,power:1,toughness:1,keywords:["deathtouch"],range:1,move:2,colors:["B"],text:"Deathtouch",archetype:"beast"},"Vampire Nighthawk":{name:"Vampire Nighthawk",type:"creature",cmc:3,power:2,toughness:3,keywords:["flying","deathtouch","lifelink"],range:1,move:2,colors:["B"],text:"Flying, Deathtouch, Lifelink",archetype:"flyer"},"Murderous Rider":{name:"Murderous Rider",type:"creature",cmc:3,power:2,toughness:3,keywords:["lifelink"],range:1,move:2,colors:["B"],text:"Lifelink",archetype:"warrior"},Hellrider:{name:"Hellrider",type:"creature",cmc:4,power:3,toughness:3,keywords:["haste"],range:1,move:2,colors:["R"],text:"Haste",archetype:"warrior"},Shock:{name:"Shock",type:"instant",cmc:1,effect:"burn",dmg:2,colors:["R"],text:"Deal 2 damage to target unit or Tower (Arcane Relay).",archetype:"spell"},"Doom Blade":{name:"Doom Blade",type:"instant",cmc:2,effect:"destroy_creature",colors:["B"],text:"Destroy target enemy unit (Arcane Relay).",archetype:"spell"},"Sol Ring":{name:"Sol Ring",type:"artifact",cmc:1,effect:"mana_rock",manaAmt:2,colors:[],text:"Relic: Grants +2 mana each turn.",archetype:"relic"},"Chandra, Torch of Defiance":{name:"Chandra, Torch of Defiance",type:"planeswalker",cmc:4,loyalty:4,power:2,toughness:4,range:2,move:1,keywords:["ranged"],colors:["R"],text:"Planeswalker (4 Loyalty). Forward deploy & Arcane Relay. Range 2.",archetype:"planeswalker"}},Ec={"Gruul Aggro":[["Forest",11],["Mountain",11],["Llanowar Elves",4],["Goblin Guide",4],["Monastery Swiftspear",3],["Kird Ape",4],["Elvish Archers",4],["Watchwolf",4],["Gruul Spellbreaker",4],["Shivan Dragon",2],["Lightning Bolt",4],["Giant Growth",3],["Rancor",2]],"Azorius Control":[["Island",12],["Plains",12],["Wall of Omens",4],["Cloudkin Seer",4],["Prodigal Sorcerer",4],["Serra Angel",3],["Baneslayer Angel",2],["Opt",4],["Swords to Plowshares",4],["Counterspell",4],["Pacifism",3],["Wrath of God",2],["Glorious Anthem",2]],"Rakdos Midrange":[["Swamp",12],["Mountain",11],["Typhoid Rats",4],["Goblin Guide",4],["Elvish Archers",3],["Vampire Nighthawk",4],["Murderous Rider",4],["Hellrider",3],["Chandra, Torch of Defiance",2],["Shivan Dragon",2],["Lightning Bolt",4],["Shock",3],["Doom Blade",4]]},$s=new Map;function na(i){var t;return((t=$s.get(i.toLowerCase()))==null?void 0:t.imageUrl)||null}async function to(i){var e,n,s,r;const t=i.toLowerCase().trim();if($s.has(t))return $s.get(t);try{const a=await fetch(`https://api.scryfall.com/cards/named?fuzzy=${encodeURIComponent(i)}`);if(!a.ok)throw new Error("HTTP "+a.status);const o=await a.json(),c=((e=o.image_uris)==null?void 0:e.normal)||((r=(s=(n=o.card_faces)==null?void 0:n[0])==null?void 0:s.image_uris)==null?void 0:r.normal)||null,l=od(o),h={imageUrl:c,parsed:l,raw:o};return $s.set(t,h),h}catch{const a={imageUrl:null,parsed:null};return $s.set(t,a),a}}function od(i){const t=i.name;if(ps[t])return{...ps[t],keywords:[...ps[t].keywords||[]]};const e=cd(i);return e&&i.type_line&&(e.typeLine=i.type_line),e}function cd(i){const t=(i.type_line||"").toLowerCase(),e=(i.oracle_text||"").toLowerCase(),n=Math.max(0,Math.round(i.cmc||0)),s=i.colors||[];if(t.includes("land"))return{name,type:"land",cmc:0,colors:s,text:i.oracle_text||"Land",archetype:"land"};if(t.includes("planeswalker")){const a=parseInt(i.loyalty,10)||4;return{name,type:"planeswalker",cmc:n,loyalty:a,power:2,toughness:a,range:2,move:1,keywords:["ranged"],colors:s,text:i.oracle_text||"Planeswalker",archetype:"planeswalker"}}if(t.includes("creature")){const a=Math.max(0,parseInt(i.power,10)||1),o=Math.max(1,parseInt(i.toughness,10)||1),c=[];for(const u of["flying","reach","haste","vigilance","first strike","deathtouch","lifelink","trample","defender","hexproof","shroud","menace","flash"])(e.includes(u)||(i.keywords||[]).some(f=>f.toLowerCase()===u))&&c.push(u.replace(" ","_"));const l=c.includes("reach")||/archer|ranger|wizard|shaman|warlock|druid|sniper|artificer/.test(t)||/\{t\}:.*deals? \d+ damage/.test(e);l&&!c.includes("ranged")&&c.push("ranged"),/\{t\}: add \{/.test(e)&&c.push("mana_dork"),/when .* enters.* draw a card/.test(e)&&c.push("cantrip");let h="warrior";return c.includes("defender")?h="wall":c.includes("flying")?h="flyer":l?h=/archer|ranger/.test(t)?"archer":"mage":(/beast|dragon|wolf|ape|rat|wurm|giant|golem|demon|hydra/.test(t)||o>=4)&&(h="beast"),{name,type:"creature",cmc:n,power:a,toughness:o,keywords:c,range:l?2:1,move:c.includes("defender")?0:c.includes("flying")&&a>=5?3:2,colors:s,text:i.oracle_text||"",archetype:h}}if(t.includes("instant")||t.includes("sorcery")){const a=t.includes("instant")?"instant":"sorcery";let o="burn",c=Math.max(2,Math.min(5,n+1)),l=1,h=2,u=3;if(e.includes("counter target"))o="counter";else if(e.includes("destroy all")||e.includes("exile all"))o="aoe_wrath",h=2;else if(e.includes("exile target"))o="exile_creature";else if(e.includes("destroy target"))o="destroy_creature";else if(e.includes("draw")){o="draw";const f=e.match(/draw (two|three|\d+)/);l=f?f[1]==="two"?2:f[1]==="three"?3:parseInt(f[1],10)||1:1}else if(/gets? \+(\d+)\/\+/.test(e))o="pump",u=parseInt(e.match(/\+(\d+)\/\+/)[1],10)||2;else{const f=e.match(/deals? (\d+) damage/);c=f?parseInt(f[1],10):Math.max(2,n)}return{name,type:a,cmc:n,effect:o,dmg:c,count:l,radius:h,bonus:u,colors:s,text:i.oracle_text||"",archetype:"spell"}}if(t.includes("enchantment")){let a="anthem";return e.includes("can't attack")?a="pacify":t.includes("aura")&&(a="aura_pump"),{name,type:"enchantment",cmc:n,effect:a,bonusP:2,grants:["trample"],colors:s,text:i.oracle_text||"",archetype:"shrine"}}const r=/add \{/.test(e);return{name,type:"artifact",cmc:n,effect:r?"mana_rock":"anthem",manaAmt:e.includes("{c}{c}")?2:1,colors:s,text:i.oracle_text||"",archetype:"relic"}}function Gr(i){const t=Ec[i]||Ec["Gruul Aggro"],e=[];for(const[n,s]of t){const r=ps[n];for(let a=0;a<s;a++)e.push({...r,keywords:[...r.keywords||[]]})}return e}async function ld(i,t){const e=i.split(/\r?\n/).map(o=>o.trim()).filter(Boolean),n=[];for(const o of e){if(new RegExp("^(sideboard|maybeboard|commander|deck|//|#)","i").test(o)){if(/^sideboard/i.test(o))break;continue}const c=o.match(/^(\d+)x?\s+(.+)$/i);if(!c)continue;const l=Math.min(20,parseInt(c[1],10));let h=c[2].replace(/\s*\([A-Za-z0-9]+\).*$/,"").replace(/\s*\*[A-Z]+\*.*$/,"").trim();h&&n.push({qty:l,cardName:h})}const s=[],r=[...new Set(n.map(o=>o.cardName))],a=new Map;for(let o=0;o<r.length;o++){const c=r[o];if(t&&t(o+1,r.length,c),ps[c])a.set(c,ps[c]),to(c);else{const l=await to(c);l.parsed?a.set(c,l.parsed):a.set(c,{name:c,type:"creature",cmc:2,power:2,toughness:2,keywords:[],range:1,move:2,colors:[],text:"Imported proxy creature (2/2).",archetype:"warrior"}),await new Promise(h=>setTimeout(h,65))}}for(const{qty:o,cardName:c}of n){const l=a.get(c);if(l)for(let h=0;h<o;h++)s.push({...l,keywords:[...l.keywords||[]]})}return s}function Kl(i){const t=i.trim().match(/moxfield\.com\/decks\/([A-Za-z0-9_-]+)/i);return t?t[1]:null}async function hd(i,t){if(!Kl(i))throw new Error("Not a valid Moxfield deck URL.");t&&t(0,1,"Checking Moxfield URL...");const n=new Error("Moxfield blocks direct URL fetches from browser apps (no CORS access). Open your deck on Moxfield → More → Export → Copy for MTGO/Arena, then paste the card list here instead.");throw n.code="MOXFIELD_BLOCKED",n}async function Tc(i,t){const e=(i||"").trim();return e?Kl(e)&&!e.includes(`
`)?hd(e,t):ld(e,t):null}function Ac(i,t){if(i<=0)return 0;const n=(Math.max(0,6-t)*1+2)/6;return i*n}function ua(i,t,e,n){if(i<=0)return 0;if(e<=0)return 1;const s=(t-1)/6;if(n)return 1-Math.pow(s,i);const r=Math.max(0,6-t)/6,a=1/6,o=Math.min(e,i*2+1);let c=new Float64Array(o+1);c[0]=1;for(let l=0;l<i;l++){const h=new Float64Array(o+1);for(let u=0;u<=o;u++){const f=c[u];f!==0&&(h[u]+=f*s,h[Math.min(o,u+1)]+=f*r,h[Math.min(o,u+2)]+=f*a)}c=h}return c[o]}function xn(i,t){if(!t||!t.isCombatant)return .5;const e=i.getUnitPower(t),n=i.getUnitToughness(t)-t.damage,s=i.players[1-t.owner].tower,r=Tt(t,s);let a=e*1.45+Math.max(0,n)*.95;return t.card.type==="planeswalker"&&(a+=4.5),t.keywords.includes("flying")&&(a+=1.6),t.keywords.includes("lifelink")&&(a+=1.5),t.keywords.includes("deathtouch")&&(a+=2.2),t.keywords.includes("first_strike")&&(a+=1.2),(t.keywords.includes("ranged")||t.range>1)&&(a+=1.4),t.keywords.includes("trample")&&(a+=.7),t.keywords.includes("vigilance")&&(a+=.6),t.keywords.includes("mana_dork")&&(a+=i.players[t.owner].lands<4?1.5:.3),t.keywords.includes("defender")&&(a=Math.max(1.8,n*.75)),t.pacified&&(a*=.15),!t.keywords.includes("defender")&&e>0&&(a+=Math.max(0,4-r)*.45),a}function Js(i,t,e,n=0,s=0){const r=i.players[t.owner],a=i.players[1-t.owner],o=i.getUnitPower(t)+n,c=i.getUnitToughness(t)+s-t.damage,l=Tt(t,e),h=l>1,u=!h&&t.movedDist>=2,f=h?4:u?2:3,d=Ac(o,f);if(e.kind==="tower"){const W=ua(o,f,a.hp,!1),J=t.keywords.includes("lifelink")&&r.hp<20?Math.min(20-r.hp,d)*.7:0;return{score:d*2.4+W*40+J+(u?1.2:0),expDmg:d,pKillDef:W,pDieAtt:0,killsTower:W}}const m=i.units.find(W=>W.id===e.unitId);if(!m)return{score:-999,expDmg:0,pKillDef:0,pDieAtt:0};const _=i.getUnitPower(m),g=i.getUnitToughness(m)-m.damage,p=t.keywords.includes("deathtouch"),b=ua(o,f,g,p),E=Tt(t,a.tower)===1,v=l===1&&!m.pacified&&_>0&&(!t.keywords.includes("flying")||m.keywords.includes("flying")||m.keywords.includes("reach")||m.range>1||E);let C=0,T=0;if(v){const W=ua(_,3,c,m.keywords.includes("deathtouch")),J=Ac(_,3);t.keywords.includes("first_strike")?(C=(1-b)*W,T=(1-b)*J):(C=W,T=J)}const A=xn(i,m),P=xn(i,t),w=Tt(m,r.tower)<=2?2.5:0,x=Tt(m,a.tower)<=1?1.4:0,D=t.keywords.includes("lifelink")&&r.hp<20?Math.min(20-r.hp,d)*.65:0,z=v&&m.keywords.includes("lifelink")&&a.hp<20?T*.5:0,F=t.keywords.includes("trample")&&Tt(m,a.tower)===1?Math.max(0,d-g)*2.2:0,$=(1-b)*Math.min(d,g)*.25;return{score:b*(A+w+x)-C*(P*1.12)+$+D+F-z,expDmg:d,pKillDef:b,pDieAtt:C,defVal:A,attVal:P,def:m}}function dd(i,t,e){const n=t.owner,s=t.keywords.includes("flying"),r=t.keywords.includes("menace"),a=t.keywords.includes("first_strike"),o=i.getUnitPower(t),c=new Map,l=(f,d)=>`${f},${d}`,h=[{c:e.c,r:e.r,cost:0}];c.set(l(e.c,e.r),0);const u=i.units.filter(f=>f.owner!==n&&f.isCombatant&&!f.pacified);for(;h.length>0;){h.sort((d,m)=>d.cost-m.cost);const f=h.shift();if(!(f.cost>c.get(l(f.c,f.r))))for(const d of Jl(f.c,f.r)){const m=i.getUnitAt(d.c,d.r);if(i.isTowerHex(d.c,d.r)&&!(d.c===e.c&&d.r===e.r)||m&&m.owner!==n&&!s)continue;let _=1;if(!s){let b=0,E=0;for(const v of u)if(Tt(v,d)===1){b++;const C=i.getUnitToughness(v)-v.damage,T=i.getUnitPower(v);v.keywords.includes("deathtouch")&&!a?E+=3.2:v.keywords.includes("defender")&&C>o?E+=2.6:T>=i.getUnitToughness(t)&&!a?E+=1.6:E+=.65}r&&b===1&&(E*=.35),_+=E}const g=f.cost+_,p=l(d.c,d.r);(!c.has(p)||g<c.get(p))&&(c.set(p,g),h.push({c:d.c,r:d.r,cost:g}))}}return c}function ud(i,t){const e=i.players[t],n=i.players[1-t];if(!i.inArcaneRelay(t,n.tower))return 0;let s=e.mana,r=0;const a=e.hand.filter(o=>o.effect==="burn").sort((o,c)=>c.dmg/Math.max(1,c.cmc)-o.dmg/Math.max(1,o.cmc));for(const o of a)o.cmc<=s&&(s-=o.cmc,r+=o.dmg||3);return r}function fd(i,t,e,n){if(n.length===0)return null;const s=i.players[t],r=i.players[1-t],a=i.units.filter(g=>g.owner!==t&&g.isCombatant&&!g.pacified),o=e.keywords||[],c=o.includes("defender")||o.includes("deathtouch"),l=(e.range||1)>1||o.includes("mana_dork")||e.type==="planeswalker",h=o.includes("flying"),u=o.includes("haste"),f=a.filter(g=>g.keywords.includes("flying")),d=a.filter(g=>Tt(g,s.tower)<=3);let m=n[0],_=-1e9;for(const g of n){let p=0;const b=Tt(g,r.tower),E=Tt(g,s.tower);if(c)if(E===1&&(f.length>0||d.length>0)&&(p+=4),d.length>0){const v=Math.min(...d.map(C=>Tt(g,C)));p+=(4-v)*2.2}else p+=(6-b)*.6+(g.r===2?1.5:0);else if(l){p+=(6-b)*1.1;for(const v of a){const C=Tt(g,v);C===1?p-=4.5:C===2&&(e.range||1)>=2&&(p+=1.8)}e.type==="planeswalker"&&(p+=(6-b)*.8)}else{if(p+=(6-b)*2.4,!h)for(const v of a){const C=Math.abs(g.r-v.r);(v.keywords.includes("defender")||v.keywords.includes("deathtouch"))&&(C===0?p-=2.2:C>=2&&(p+=1.4)),!u&&Tt(g,v)===1&&i.getUnitPower(v)>=(e.toughness||1)&&(p-=3)}for(const v of Yn)i.getUnitAt(v.c,v.r)||(p+=Math.max(0,3-Tt(g,v))*.7)}p>_&&(_=p,m=g)}return m}function pd(i,t,e,n=!1){const s=i.players[t],r=i.players[1-t],a=i.getValidSpellTargets(t,e);if(a.length===0||e.effect==="counter"||e.effect==="pump")return null;if(e.effect==="draw")return s.hand.some(c=>c.effect==="counter")&&!n&&s.mana<=3?null:{target:a[0],value:2.2+(e.count||1)*1.4};if(e.type==="creature"||e.type==="planeswalker"){const o=fd(i,t,e,a);if(!o)return null;const c=(e.cmc||1)*2+(e.power||0)*.9+(e.toughness||e.loyalty||1)*.6+((e.keywords||[]).includes("haste")?1.8:0)+((e.keywords||[]).includes("flying")?1.5:0)+(e.type==="planeswalker"?3.5:0)+((e.keywords||[]).includes("mana_dork")&&s.lands<=3?2.5:0);return{target:o,value:c}}if(e.type==="artifact"||e.type==="enchantment"&&e.effect==="anthem"){const o=i.units.filter(l=>l.owner===t&&l.isCombatant).length;a.sort((l,h)=>Tt(l,s.tower)-Tt(h,s.tower));const c=e.effect==="mana_rock"?7:o>=2?4.5+o*1.5:2.5;return{target:a[0],value:c}}if(e.effect==="aura_pump"){let o=null,c=-1e9;for(const l of a){const h=i.units.find(f=>f.id===l.unitId);if(!h||h.keywords.includes("defender")||h.pacified||h.keywords.includes("mana_dork")&&a.length>1)continue;const u=(h.sick?1.5:4)+(h.keywords.includes("flying")?2.5:0)+i.getUnitPower(h)*.7+(h.range>1?1.2:0);u>c&&(c=u,o=l)}return o?{target:o,value:c}:null}if(e.effect==="burn"){const o=e.dmg||3,c=a.find(u=>u.kind==="tower"&&u.owner===1-t);if(c&&r.hp<=o)return{target:c,value:100};let l=null,h=-1e9;for(const u of a){if(u.kind!=="unit")continue;const f=i.units.find(m=>m.id===u.unitId);if(!f||f.owner===t)continue;if(i.getUnitToughness(f)-f.damage<=o){const m=xn(i,f),_=Tt(f,s.tower)<=2?3.5:0,g=m+_+1.5;g>h&&(h=g,l=u)}}return l&&h>=4.2?{target:l,value:h}:c&&(r.hp<=9||n||s.hand.length>=5)?{target:c,value:3.5+o*.8+(r.hp<=8?3:0)}:l&&h>=2.8?{target:l,value:h}:null}if(e.effect==="exile_creature"||e.effect==="destroy_creature"||e.effect==="pacify"){let o=null,c=-1e9;for(const h of a){const u=i.units.find(d=>d.id===h.unitId);if(!u||u.owner===t||u.pacified)continue;let f=xn(i,u);Tt(u,s.tower)<=2&&(f+=4),(u.keywords.includes("flying")||u.keywords.includes("deathtouch")||u.keywords.includes("lifelink"))&&(f+=1.5),e.effect==="exile_creature"&&r.hp<20&&(f-=Math.min(20-r.hp,i.getUnitPower(u))*.35),f>c&&(c=f,o=h)}const l=s.hp<=8?2.5:4.2;return o&&c>=l?{target:o,value:c+1}:null}if(e.effect==="aoe_wrath"){const o=e.radius||2;let c=null,l=-1e9;for(const h of a){let u=0,f=0,d=0;for(const _ of i.units)!_.isCombatant||Tt(_,h)>o||(_.owner!==t?(u+=xn(i,_),d++):f+=xn(i,_));const m=u-f*1.15;(d>=2&&m>l||d>=1&&s.hp<=7&&m>l)&&(l=m,c=h)}return c&&l>=4.5?{target:c,value:l+3}:null}return null}function md(i,t,e){const n=i.getReachableHexes(e);if(n.length===0)return null;const s=i.players[t],r=i.players[1-t],a=e.range>1,o=e.keywords.includes("flying"),c=i.getUnitPower(e),l=i.getUnitToughness(e)-e.damage,h=i.units.filter(T=>T.owner!==t&&T.isCombatant&&!T.pacified),u=h.filter(T=>Tt(T,s.tower)<=2&&i.getUnitPower(T)>0),f=h.filter(T=>T.keywords.includes("flying")&&Tt(T,s.tower)<=3),d=u.length>0&&s.hp<=14||u.reduce((T,A)=>T+i.getUnitPower(A),0)>=s.hp,g=i.units.filter(T=>T.owner===t&&T.isCombatant&&!T.sick&&!T.tapped&&!T.pacified&&Tt(T,r.tower)<=T.range+T.moveLeft).reduce((T,A)=>T+i.getUnitPower(A),0)+ud(i,t)>=r.hp,p=dd(i,e,r.tower),b=(T,A)=>`${T},${A}`,E=[{c:e.c,r:e.r,dist:0,stay:!0},...n.map(T=>({...T,stay:!1}))];let v=E[0],C=-1e9;for(const T of E){let A=0;const P=Tt(T,r.tower),w=Tt(T,s.tower),x=p.get(b(T.c,T.r))??P+4;if(P<=e.range){const F=!a&&e.movedDist+T.dist>=2;A+=18+(g?25:0)+(F?5.5:0),a&&P===2&&(A+=3.5)}else A-=x*2.6,A-=P*.4;const D=Yn.some(F=>F.c===T.c&&F.r===T.r);if(D&&(A+=s.lands<6?5.5:3.2,a&&(A+=2)),d&&!g){w===1&&f.length>0&&(A+=10);for(const F of u){const $=Tt(T,F);if($<=e.range){const K={...e,c:T.c,r:T.r,movedDist:e.movedDist+T.dist},W=Js(i,K,{kind:"unit",c:F.c,r:F.r,unitId:F.id});W.score>-1&&(A+=7.5+W.score)}else $===1&&!a&&(A+=3)}}let z=0;for(const F of h){const $=Tt(T,F),K=i.getUnitPower(F),W=i.getUnitToughness(F)-F.damage;if($<=e.range&&(!F.keywords.includes("flying")||o||a||e.keywords.includes("reach")||Tt(F,s.tower)===1)){const X={...e,c:T.c,r:T.r,movedDist:e.movedDist+T.dist},at=Js(i,X,{kind:"unit",c:F.c,r:F.r,unitId:F.id});at.score>z&&(z=at.score)}$===1&&(a?A-=6:o||(F.keywords.includes("deathtouch")&&!e.keywords.includes("first_strike")&&c>1?A-=6.5:F.keywords.includes("defender")&&W>c?A-=4.5:K>=l&&!e.keywords.includes("first_strike")&&z<1&&(A-=2.5)))}z>1.2&&(A+=z*1.15),T.stay&&P>e.range&&!D&&(A-=.15),A>C&&(C=A,v=T)}return v.stay?null:{c:v.c,r:v.r}}function gd(i,t){const e=i.players[t],n=i.players[1-t],s=e.hand.findIndex(r=>r.effect==="pump"&&r.cmc<=e.mana);if(s!==-1){const a=e.hand[s].bonus||3,o=i.units.filter(h=>h.owner===t&&h.isCombatant&&!h.sick&&!h.tapped&&!h.pacified&&!h.attacked&&i.inArcaneRelay(t,h));let c=null,l=0;for(const h of o){const u=i.getAttackableTargets(h);for(const f of u){const d=Js(i,h,f,0,0),m=Js(i,h,f,a,a),_=m.score-Math.max(0,d.score),g=f.kind==="tower"&&m.killsTower>.7&&d.killsTower<.6,p=f.kind==="tower"&&n.hp<=12;if(g)return{handIdx:s,target:{kind:"unit",c:h.c,r:h.r,unitId:h.id}};(_>=4.2||p)&&_>l&&(l=_,c=h)}}if(c)return{handIdx:s,target:{kind:"unit",c:c.c,r:c.r,unitId:c.id}}}return null}function _d(i,t){var a,o,c;if(i.stack.length===0)return null;const e=i.stack[i.stack.length-1];if(e.caster===t)return null;const n=i.players[t];i.players[1-t];const s=e.card,r=n.hand.findIndex(l=>l.effect==="counter"&&l.cmc<=n.mana);if(r!==-1){let l=!1;if(s.effect==="aoe_wrath")l=!0;else if(s.type==="planeswalker")l=!0;else if(s.effect==="burn"&&((a=e.target)==null?void 0:a.kind)==="tower"&&n.hp<=(s.dmg||3)+3)l=!0;else if(s.effect==="exile_creature"||s.effect==="destroy_creature"||s.effect==="pacify"){const h=i.units.find(u=>{var f;return u.id===((f=e.target)==null?void 0:f.unitId)});h&&h.owner===t&&xn(i,h)>=5&&(l=!0)}else(s.cmc>=3||s.cmc>=2&&n.mana>=3||s.effect==="counter")&&(l=!0);if(l)return{handIdx:r,target:{kind:"stack"}}}if(s.effect==="burn"&&((o=e.target)==null?void 0:o.kind)==="unit"){const l=i.units.find(h=>h.id===e.target.unitId);if(l&&l.owner===t&&i.inArcaneRelay(t,l)){const h=i.getUnitToughness(l)-l.damage,u=s.dmg||3,f=n.hand.findIndex(d=>d.effect==="pump"&&d.cmc<=n.mana&&h+(d.bonus||3)>u);if(f!==-1&&h<=u&&xn(i,l)>=3.8)return{handIdx:f,target:{kind:"unit",c:l.c,r:l.r,unitId:l.id}}}}if((s.effect==="aura_pump"||s.effect==="pump")&&((c=e.target)==null?void 0:c.kind)==="unit"){const l=i.units.find(h=>h.id===e.target.unitId);if(l&&l.owner!==t&&i.inArcaneRelay(t,l)&&!l.keywords.includes("hexproof")&&!l.keywords.includes("shroud")){const h=n.hand.findIndex(u=>u.type==="instant"&&u.cmc<=n.mana&&(u.effect==="destroy_creature"||u.effect==="exile_creature"||u.effect==="burn"&&(u.dmg||3)>=i.getUnitToughness(l)-l.damage));if(h!==-1)return{handIdx:h,target:{kind:"unit",c:l.c,r:l.r,unitId:l.id}}}}return null}function xd(i,t,e){if(i.stack.length>0||i.winner!==null)return null;const n=i.players[t],s=i.players[1-t];if(n.mana<=0)return null;if(e==="before_combat"){const r=i.units.filter(a=>a.owner!==t&&a.isCombatant&&!a.sick&&!a.tapped&&!a.pacified&&i.inArcaneRelay(t,a)).filter(a=>!a.keywords.includes("hexproof")&&!a.keywords.includes("shroud")).filter(a=>Tt(a,n.tower)<=a.range||a.movedDist>=2).sort((a,o)=>xn(i,o)-xn(i,a));for(const a of r){const o=i.getUnitToughness(a)-a.damage,c=n.hand.findIndex(l=>l.type==="instant"&&l.cmc<=n.mana&&(l.effect==="burn"&&(l.dmg||3)>=o||(l.effect==="destroy_creature"||l.effect==="exile_creature")&&xn(i,a)>=4.2));if(c!==-1)return{handIdx:c,target:{kind:"unit",c:a.c,r:a.r,unitId:a.id}}}}if(e==="end_of_turn"){const r=n.hand.findIndex(a=>a.type==="instant"&&a.effect==="draw"&&a.cmc<=n.mana);if(r!==-1)return{handIdx:r,target:{kind:"self",c:n.tower.c,r:n.tower.r}};if(i.inArcaneRelay(t,s.tower)){const a=n.hand.findIndex(o=>o.type==="instant"&&o.effect==="burn"&&o.cmc<=n.mana);if(a!==-1)return{handIdx:a,target:{kind:"tower",c:s.tower.c,r:s.tower.r,owner:1-t}}}}return null}function vd(i,t){if(i.winner!==null||i.activePlayer!==t)return"done";const e=i.players[t],n=i.players[1-t];if(i.stack.length>0)return i.resolveTopOfStack(),"step";if(i.phase==="MAIN1"||i.phase==="MAIN2"){const s=i.phase==="MAIN2";if(!e.landPlayedThisTurn){const m=e.hand.findIndex(_=>_.type==="land");if(m!==-1)return i.playLand(t,m),"step"}const r=e.hand.some(m=>m.effect==="counter")&&e.lands>=3&&e.hp>6,a=!s&&e.hand.some(m=>m.effect==="pump")&&i.units.some(m=>{if(m.owner!==t||!m.isCombatant||m.sick||m.tapped||m.pacified)return!1;const _=m.range+m.moveLeft;return Tt(m,n.tower)<=_?!0:i.units.some(g=>g.owner!==t&&g.isCombatant&&Tt(m,g)<=_)}),o=(r?2:0)+(a?1:0),c=i.units.filter(m=>m.owner===t&&!m.sick&&!m.tapped&&!m.pacified&&m.keywords.includes("mana_dork")),l=e.mana+c.length,h=m=>{let _=null;for(let g=0;g<e.hand.length;g++){const p=e.hand[g];if(p.type==="land"||p.cmc>m)continue;const b=pd(i,t,p,s);b&&(!_||b.value>_.value)&&(_={idx:g,card:p,...b})}return _},u=h(l),f=u&&u.value>=90?e.mana:Math.max(0,e.mana-o),d=h(f);if(c.length>0){const m=u&&u.value>=90?l:Math.max(0,l-o),_=h(m);if(_&&(!d||_.value>d.value+.5)&&_.card.cmc>f)return i.tapManaDork(c[0].id),"step"}return d?(i.castSpell(t,d.idx,d.target),"cast"):(i.nextPhase(),s?"done":"step")}if(i.phase==="MOVE"){const s=i.units.filter(r=>r.owner===t&&r.isCombatant&&!r.sick&&!r.tapped&&!r.pacified&&r.moveLeft>0).sort((r,a)=>{const o=c=>(c.keywords.includes("flying")?20:0)+(c.range>1?10:0)+i.getUnitPower(c);return o(a)-o(r)});if(s.length>0){const r=s[0],a=md(i,t,r);return a&&i.moveUnit(r.id,a.c,a.r),r.moveLeft=0,"step"}return i.nextPhase(),"step"}if(i.phase==="COMBAT"){const s=i.combatStep();if(s==="block")return"blocks";if(s==="resolved")return i.nextPhase(),"step";const r=gd(i,t);if(r)return i.castSpell(t,r.handIdx,r.target),"cast";const a=i.units.filter(o=>o.owner===t&&o.isCombatant&&!o.sick&&!o.tapped&&!o.pacified&&!o.attacked).sort((o,c)=>{const l=h=>(h.range>1?30:0)+(h.keywords.includes("first_strike")?15:0)+i.getUnitPower(h);return l(c)-l(o)});for(const o of a){const c=i.getAttackableTargets(o);if(c.length===0){o.attacked=!0;continue}let l=null,h=-1e9;for(const f of c){const d=Js(i,o,f);d.score>h&&(h=d.score,l=f)}const u=e.hp<=6&&(l==null?void 0:l.kind)==="unit"?-1.5:.25;if(l&&h>=u)return i.declareAttack(o.id,l),"step";o.attacked=!0}return i.declaredAttacks().length>0?i.finishDeclarations().waitingForBlocks?"blocks":"step":(i.nextPhase(),"step")}return"done"}const Wr=7,Xr=7,Zl={c:3,r:3},Ks={c:3,r:0},Zs={c:3,r:6},Yn=[{c:1,r:3},{c:5,r:3}],fa=["MAIN1","MOVE","COMBAT","MAIN2"];function Rc(i,t){const e=i,n=t-(i-(i&1)>>1),s=-e-n;return{x:e,y:s,z:n}}function Tt(i,t){const e=Rc(i.c,i.r),n=Rc(t.c,t.r);return Math.max(Math.abs(e.x-n.x),Math.abs(e.y-n.y),Math.abs(e.z-n.z))}function ri(i,t){return i<0||i>=Wr||t<0||t>=Xr?!1:Tt({c:i,r:t},Zl)<=3}function Jl(i,t){const n=(i&1)===0?[[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[0,1]]:[[1,1],[1,0],[0,-1],[-1,0],[-1,1],[0,1]],s=[];for(const[r,a]of n){const o=i+r,c=t+a;ri(o,c)&&s.push({c:o,r:c})}return s}function Cc(i){const t=i.slice();for(let e=t.length-1;e>0;e--){const n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function Pc(i){return JSON.parse(JSON.stringify(i))}class yd{constructor(t,e,n="ai"){this.mode=n,this.turn=1,this.activePlayer=0,this.phase="MAIN1",this.winner=null,this.nextUid=1,this.nextStackId=1,this.players=[{id:0,name:n==="ai"?"You":"Player 1",hp:20,tower:Ks,deck:Cc(t),hand:[],graveyard:[],lands:0,mana:0,landPlayedThisTurn:!1,anthems:0,manaRocks:0},{id:1,name:n==="ai"?"Vex":"Player 2",hp:20,tower:Zs,deck:Cc(e),hand:[],graveyard:[],lands:0,mana:0,landPlayedThisTurn:!1,anthems:0,manaRocks:0}];for(const s of this.players)for(let r=0;r<7;r++)s.deck.length&&s.hand.push(s.deck.pop());this.units=[],this.stack=[],this.priorityPlayer=0,this.log=[],this.lastDiceRoll=null,this.lastVfx=[],this.fxSeq=0,this.fxEvents=[],this.combat={step:"declare",attacks:[]},this.lastCombatRolls=[],this.combatRollSeq=0,this.addLog(`Match started vs ${this.players[1].name}! Destroy the enemy Tower (20 HP).`),this.startTurn(!0)}snapshot(){return Pc({turn:this.turn,activePlayer:this.activePlayer,phase:this.phase,winner:this.winner,nextUid:this.nextUid,nextStackId:this.nextStackId,players:this.players,units:this.units,stack:this.stack,priorityPlayer:this.priorityPlayer,log:this.log,lastDiceRoll:this.lastDiceRoll,combat:this.combat})}restore(t){const e=Pc(t);this.turn=e.turn,this.activePlayer=e.activePlayer,this.phase=e.phase,this.winner=e.winner,this.nextUid=e.nextUid,this.nextStackId=e.nextStackId,this.players=e.players,this.units=e.units,this.stack=e.stack,this.priorityPlayer=e.priorityPlayer,this.log=e.log,this.lastDiceRoll=e.lastDiceRoll,this.combat=e.combat||{step:"declare",attacks:[]},this.lastVfx=[],this.fxEvents=[],this.restoredAt=(this.restoredAt||0)+1}pushFx(t){this.fxEvents||(this.fxEvents=[]),this.fxEvents.push(t),this.fxEvents.length>80&&this.fxEvents.shift()}addLog(t){this.log.unshift(`[T${this.turn}] ${t}`),this.log.length>60&&this.log.pop()}isTowerHex(t,e){return t===Ks.c&&e===Ks.r||t===Zs.c&&e===Zs.r}getUnitAt(t,e){return this.units.find(n=>n.c===t&&n.r===e)||null}isOccupied(t,e){return ri(t,e)?this.isTowerHex(t,e)||!!this.getUnitAt(t,e):!0}adjacentEnemyCount(t,e,n){return this.units.filter(s=>s.owner!==t&&s.isCombatant&&!s.pacified&&Tt(s,{c:e,r:n})===1).length}hasAdjacentEnemy(t,e,n){return this.adjacentEnemyCount(t,e,n)>0}inArcaneRelay(t,e){if(!e||!ri(e.c,e.r))return!1;const n=this.players[t].tower;return Tt(n,e)<=4?!0:this.units.some(s=>s.owner===t&&s.isCombatant&&Tt(s,e)<=3)}getDeploymentHexes(t){const e=this.players[t].tower,n=this.units.filter(r=>r.owner===t&&r.card.type==="planeswalker"),s=[];for(let r=0;r<Wr;r++)for(let a=0;a<Xr;a++){if(!ri(r,a)||this.isOccupied(r,a))continue;const o=Tt({c:r,r:a},e)<=2,c=n.some(l=>Tt({c:r,r:a},l)===1);(o||c)&&s.push({c:r,r:a})}return s}getReachableHexes(t){if(!t||!t.isCombatant||t.sick||t.tapped||t.pacified||t.moveLeft<=0)return[];const e=t.keywords.includes("flying"),n=t.keywords.includes("menace"),s=[],r=new Map,a=(h,u)=>`${h},${u}`,o=[{c:t.c,r:t.r,dist:0,stopped:!1}];r.set(a(t.c,t.r),0);const l=!e&&this.hasAdjacentEnemy(t.owner,t.c,t.r)?1:t.moveLeft;for(;o.length>0;){const h=o.shift();if(!(h.dist>=l||h.stopped))for(const u of Jl(h.c,h.r)){const f=this.getUnitAt(u.c,u.r);if(this.isTowerHex(u.c,u.r)||f&&f.owner!==t.owner&&!e)continue;const d=h.dist+1,m=a(u.c,u.r);if(r.has(m)&&r.get(m)<=d)continue;r.set(m,d);const _=this.adjacentEnemyCount(t.owner,u.c,u.r),g=!e&&(n?_>=2:_>=1);f||s.push({c:u.c,r:u.r,dist:d}),o.push({c:u.c,r:u.r,dist:d,stopped:g})}}return s}getAttackableTargets(t){if(this.combat&&this.combat.step!=="declare")return[];if(!t||!t.isCombatant||t.sick||t.tapped||t.pacified||t.attacked)return[];const e=t.owner,n=this.players[1-e];if(this.getUnitPower(t)<=0)return[];const r=[];Tt(t,n.tower)<=t.range&&r.push({kind:"tower",c:n.tower.c,r:n.tower.r,owner:1-e});const a=t.keywords.includes("flying");for(const o of this.units){if(o.owner===e||!o.isCombatant||Tt(t,o)>t.range)continue;const l=Tt(o,this.players[e].tower)===1;o.keywords.includes("flying")&&!a&&t.range===1&&!t.keywords.includes("reach")&&!l||r.push({kind:"unit",c:o.c,r:o.r,unitId:o.id})}return r}getUnitPower(t){return t.power+(t.tempBonus||0)+(t.card.type==="creature"?this.players[t.owner].anthems:0)}getUnitToughness(t){return t.toughness+(t.tempBonus||0)+(t.card.type==="creature"?this.players[t.owner].anthems:0)}getPlayableInstants(t){if(this.winner!==null)return[];const e=this.players[t],n=[];for(let s=0;s<e.hand.length;s++){const r=e.hand[s];if(r.type!=="instant"||r.cmc>e.mana)continue;const a=this.getValidSpellTargets(t,r);a.length>0&&n.push({idx:s,card:r,targets:a})}return n}startTurn(t=!1){const e=this.players[this.activePlayer];this.phase="MAIN1",this.priorityPlayer=this.activePlayer,this.combat={step:"declare",attacks:[]},e.landPlayedThisTurn=!1;for(const s of this.units)s.owner===this.activePlayer&&(s.sick=!1,s.tapped=!1,s.moveLeft=s.move,s.movedDist=0,s.attacked=!1),s.tempBonus=0;if(!(t&&this.activePlayer===0)){if(e.deck.length===0){this.winner=1-this.activePlayer,this.addLog(`${e.name} decked out! ${this.players[this.winner].name} wins!`);return}e.hand.push(e.deck.pop())}let n=0;for(const s of Yn)this.units.some(r=>r.owner===this.activePlayer&&r.isCombatant&&r.c===s.c&&r.r===s.r)&&n++;e.mana=e.lands+e.manaRocks+n,n>0&&this.addLog(`${e.name} gained +${n} Leyline mana!`)}playLand(t,e){if(this.winner!==null)return{ok:!1,reason:"Game over"};if(t!==this.activePlayer||this.phase!=="MAIN1"&&this.phase!=="MAIN2")return{ok:!1,reason:"Lands can only be played in your Main Phase."};if(this.stack.length>0)return{ok:!1,reason:"Resolve the Stack first."};const n=this.players[t];if(n.landPlayedThisTurn)return{ok:!1,reason:"Already played a land this turn."};const s=n.hand[e];return!s||s.type!=="land"?{ok:!1,reason:"Not a land."}:(n.hand.splice(e,1),n.lands++,n.mana++,n.landPlayedThisTurn=!0,this.addLog(`${n.name} played ${s.name} (${n.lands} lands).`),{ok:!0})}tapManaDork(t){const e=this.units.find(n=>n.id===t);return!e||e.owner!==this.activePlayer||e.sick||e.tapped||e.pacified||!e.keywords.includes("mana_dork")?{ok:!1}:(e.tapped=!0,e.moveLeft=0,this.players[e.owner].mana+=1,this.addLog(`${this.players[e.owner].name} tapped ${e.card.name} for +1 mana.`),{ok:!0})}canTargetUnit(t,e){return!(!e.isCombatant||!this.inArcaneRelay(t,e)||e.keywords.includes("shroud")||e.owner!==t&&e.keywords.includes("hexproof"))}getValidSpellTargets(t,e){if(!e||e.type==="land")return[];if(e.effect==="counter")return this.stack.length>0?[{kind:"stack"}]:[];if(e.type==="creature"||e.type==="planeswalker"||e.type==="artifact"||e.type==="enchantment"&&e.effect==="anthem")return this.getDeploymentHexes(t).map(n=>({kind:"hex",c:n.c,r:n.r}));if(e.effect==="draw")return[{kind:"self",c:this.players[t].tower.c,r:this.players[t].tower.r}];if(e.effect==="pump"||e.effect==="aura_pump")return this.units.filter(n=>n.owner===t&&this.canTargetUnit(t,n)).map(n=>({kind:"unit",c:n.c,r:n.r,unitId:n.id}));if(e.effect==="exile_creature"||e.effect==="destroy_creature"||e.effect==="pacify")return this.units.filter(n=>n.owner!==t&&this.canTargetUnit(t,n)).map(n=>({kind:"unit",c:n.c,r:n.r,unitId:n.id}));if(e.effect==="burn"){const n=[],s=this.players[1-t];this.inArcaneRelay(t,s.tower)&&n.push({kind:"tower",c:s.tower.c,r:s.tower.r,owner:1-t});for(const r of this.units)this.canTargetUnit(t,r)&&n.push({kind:"unit",c:r.c,r:r.r,unitId:r.id});return n}if(e.effect==="aoe_wrath"){const n=[];for(let s=0;s<Wr;s++)for(let r=0;r<Xr;r++)ri(s,r)&&this.inArcaneRelay(t,{c:s,r})&&n.push({kind:"hex",c:s,r});return n}return[]}castSpell(t,e,n){if(this.winner!==null)return{ok:!1,reason:"Game over"};const s=this.players[t],r=s.hand[e];if(!r||r.type==="land")return{ok:!1,reason:"Invalid spell"};if(!(r.type==="instant"||(r.keywords||[]).includes("flash"))){if(t!==this.activePlayer)return{ok:!1,reason:"Only Instants can be cast on opponent's turn."};if(this.phase!=="MAIN1"&&this.phase!=="MAIN2")return{ok:!1,reason:"Cast non-Instants in Main Phase."};if(this.stack.length>0)return{ok:!1,reason:"Stack must be empty for non-Instants."}}if(s.mana<r.cmc)return{ok:!1,reason:`Need ${r.cmc} mana (have ${s.mana}).`};if(r.effect==="counter"&&this.stack.length===0)return{ok:!1,reason:"No spell on the Stack to counter!"};s.hand.splice(e,1),s.mana-=r.cmc;const o={id:this.nextStackId++,caster:t,card:r,target:n||{kind:"self",c:s.tower.c,r:s.tower.r}};return this.stack.push(o),this.priorityPlayer=1-t,this.addLog(`${s.name} cast ${r.name} → on the Stack!`),{ok:!0,item:o}}resolveTopOfStack(){if(this.stack.length===0||this.winner!==null)return{ok:!1};const t=this.stack.pop(),{caster:e,card:n,target:s}=t,r=this.players[e];if(this.players[1-e],n.effect==="counter"){if(this.stack.length>0){const a=this.stack.pop();this.players[a.caster].graveyard.push(a.card),this.addLog(`${n.name} countered ${a.card.name}!`),this.lastVfx.push({type:"burst",hex:a.target,color:3718648})}r.graveyard.push(n)}else if(n.type==="creature"||n.type==="planeswalker"){const a=s&&!this.isOccupied(s.c,s.r)?s:this.getDeploymentHexes(e)[0];if(a){const o={id:this.nextUid++,owner:e,card:n,c:a.c,r:a.r,power:n.power??1,toughness:n.toughness??(n.loyalty||1),damage:0,tempBonus:0,sick:!(n.keywords||[]).includes("haste"),tapped:!1,pacified:!1,isCombatant:!0,range:Math.min(n.range||1,2),move:n.move??(n.type==="planeswalker"?1:2),moveLeft:(n.keywords||[]).includes("haste")?n.move??2:0,movedDist:0,attacked:!1,keywords:[...n.keywords||[]]};this.units.push(o),this.addLog(`${n.name} deployed at (${a.c+1},${a.r+1}).`),this.lastVfx.push({type:"burst",hex:a,color:e===0?6333946:16281969}),o.keywords.includes("cantrip")&&r.deck.length&&(r.hand.push(r.deck.pop()),this.addLog(`${r.name} drew a card from ${n.name}.`))}}else if(n.type==="artifact"||n.type==="enchantment"&&n.effect==="anthem"){const a=s&&!this.isOccupied(s.c,s.r)?s:this.getDeploymentHexes(e)[0];n.effect==="anthem"&&r.anthems++,n.effect==="mana_rock"&&(r.manaRocks+=n.manaAmt||1,r.mana+=n.manaAmt||1),a&&this.units.push({id:this.nextUid++,owner:e,card:n,c:a.c,r:a.r,power:0,toughness:99,damage:0,tempBonus:0,sick:!1,tapped:!1,pacified:!1,isCombatant:!1,range:0,move:0,moveLeft:0,movedDist:0,keywords:[]}),this.addLog(`${n.name} resolved as a 3D ${n.type==="artifact"?"Relic":"Shrine"}!`)}else if(n.effect==="draw"){for(let a=0;a<(n.count||1);a++)r.deck.length&&r.hand.push(r.deck.pop());this.addLog(`${r.name} resolved ${n.name} (drew ${n.count||1}).`),r.graveyard.push(n)}else if(n.effect==="pump"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));a&&(a.tempBonus=(a.tempBonus||0)+(n.bonus||3),this.addLog(`${a.card.name} got +${n.bonus||3}/+${n.bonus||3}!`),this.lastVfx.push({type:"burst",hex:a,color:4906624})),r.graveyard.push(n)}else if(n.effect==="aura_pump"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));if(a){a.power+=n.bonusP||2;for(const o of n.grants||[])a.keywords.includes(o)||a.keywords.push(o);this.addLog(`${n.name} enchanted ${a.card.name} (+${n.bonusP||2}/+0)!`),this.lastVfx.push({type:"burst",hex:a,color:16436245})}}else if(n.effect==="pacify"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));a&&(a.pacified=!0,this.addLog(`${a.card.name} was Pacified!`),this.lastVfx.push({type:"burst",hex:a,color:14870768}))}else if(n.effect==="exile_creature"||n.effect==="destroy_creature"){const a=this.units.find(o=>o.id===(s==null?void 0:s.unitId));if(a){if(n.effect==="exile_creature"){const o=this.getUnitPower(a),c=this.players[a.owner];c.hp=Math.min(20,c.hp+o)}this.units=this.units.filter(o=>o.id!==a.id),this.players[a.owner].graveyard.push(a.card),this.pushFx({type:"death",unitId:a.id,c:a.c,r:a.r,source:"spell"}),this.addLog(`${n.name} removed ${a.card.name}!`),this.lastVfx.push({type:"burst",hex:a,color:16498468})}r.graveyard.push(n)}else if(n.effect==="burn"){const a=n.dmg||3;if((s==null?void 0:s.kind)==="tower"){const o=this.players[s.owner];o.hp-=a,this.pushFx({type:"damage",kind:"tower",owner:o.id,c:o.tower.c,r:o.tower.r,amount:a,hpAfter:o.hp,source:"spell",spell:n.name}),this.addLog(`${n.name} dealt ${a} damage to ${o.name}'s Tower (${Math.max(0,o.hp)} HP)!`),this.lastVfx.push({type:"burst",hex:o.tower,color:16347926}),o.hp<=0&&(this.winner=1-o.id)}else{const o=this.units.find(c=>c.id===(s==null?void 0:s.unitId));if(o){o.damage+=a,this.lastVfx.push({type:"burst",hex:o,color:16347926});const c=o.damage>=this.getUnitToughness(o);this.pushFx({type:"damage",kind:"unit",unitId:o.id,c:o.c,r:o.r,amount:a,source:"spell",spell:n.name,killed:c}),c?(this.units=this.units.filter(l=>l.id!==o.id),this.pushFx({type:"death",unitId:o.id,c:o.c,r:o.r,source:"spell"}),this.players[o.owner].graveyard.push(o.card),this.addLog(`${n.name} burned ${o.card.name} for ${a} (destroyed)!`)):this.addLog(`${n.name} dealt ${a} to ${o.card.name}.`)}}r.graveyard.push(n)}else if(n.effect==="aoe_wrath"){const a=s&&ri(s.c,s.r)?s:Zl,o=n.radius||2,c=this.units.filter(l=>l.isCombatant&&Tt(l,a)<=o);this.units=this.units.filter(l=>!l.isCombatant||Tt(l,a)>o);for(const l of c)this.players[l.owner].graveyard.push(l.card),this.pushFx({type:"death",unitId:l.id,c:l.c,r:l.r,source:"spell"});this.addLog(`${n.name} blasted radius ${o} at (${a.c+1},${a.r+1}) — ${c.length} units destroyed!`),this.lastVfx.push({type:"burst",hex:a,color:16777215}),r.graveyard.push(n)}return this.stack.length===0&&(this.priorityPlayer=this.activePlayer),{ok:!0,resolved:t}}moveUnit(t,e,n){if(this.winner!==null||this.phase!=="MOVE"||this.stack.length>0)return{ok:!1};if(!ri(e,n))return{ok:!1,reason:"Hex off board"};const s=this.units.find(o=>o.id===t);if(!s||s.owner!==this.activePlayer)return{ok:!1};const r=this.getReachableHexes(s).find(o=>o.c===e&&o.r===n);if(!r)return{ok:!1,reason:"Hex out of reach"};const a={c:s.c,r:s.r};if(s.c=e,s.r=n,s.moveLeft-=r.dist,s.movedDist+=r.dist,this.pushFx({type:"move",unitId:s.id,from:a,to:{c:e,r:n}}),!s.keywords.includes("flying")){const o=this.adjacentEnemyCount(s.owner,s.c,s.r);(s.keywords.includes("menace")?o>=2:o>=1)&&(s.moveLeft=0)}return this.addLog(`${s.card.name} moved to (${e+1},${n+1})${s.movedDist>=2?" [CHARGED!]":""}.`),{ok:!0}}rollD6Pool(t,e,n){const s=[];let r=0,a=0,o=0;for(let c=0;c<t;c++){const l=1+Math.floor(Math.random()*6),h=l===6,u=l>=e;h?(r+=2,a++,o++):u&&(r+=1,a++),s.push({val:l,hit:u,crit:h})}return{dice:s,dmg:r,hits:a,crits:o,hitOn:e,lethal:n&&a>0}}combatStep(){return this.combat||(this.combat={step:"declare",attacks:[]}),this.combat.step}defenderIdx(){return 1-this.activePlayer}declaredAttacks(){return this.combat&&this.combat.attacks||[]}targetLabel(t){if(t.kind==="tower"){const n=this.players[t.owner];return n.name==="You"?"Your Tower":`${n.name}'s Tower`}const e=this.units.find(n=>n.id===t.unitId);return e?e.card.name:"a fallen unit"}declareAttack(t,e){if(this.winner!==null||this.phase!=="COMBAT"||this.stack.length>0)return{ok:!1};if(this.combatStep()!=="declare")return{ok:!1,reason:"Attackers are already declared."};const n=this.units.find(a=>a.id===t);if(!n||n.owner!==this.activePlayer||n.sick||n.tapped||n.pacified||n.attacked)return{ok:!1};const s=this.getAttackableTargets(n).find(a=>a.kind===e.kind&&a.c===e.c&&a.r===e.r);if(!s)return{ok:!1,reason:"Target out of range"};n.attacked=!0;const r={attackerId:n.id,target:{kind:s.kind,c:s.c,r:s.r,unitId:s.unitId??null,owner:s.owner??null},blockerId:null};return this.combat.attacks.push(r),this.addLog(`${n.card.name} attacks ${this.targetLabel(r.target)} (declared).`),{ok:!0}}undeclareAttack(t){if(this.combatStep()!=="declare")return{ok:!1};const e=this.combat.attacks.findIndex(s=>s.attackerId===t);if(e<0)return{ok:!1};this.combat.attacks.splice(e,1);const n=this.units.find(s=>s.id===t);return n&&(n.attacked=!1),{ok:!0}}canBlock(t,e){if(!t||!e)return!1;const n=this.defenderIdx();if(t.owner!==n||!t.isCombatant||t.pacified||t.tapped||t.card.type==="planeswalker")return!1;const s=this.units.find(o=>o.id===e.attackerId);if(!s)return!1;const r=Tt(t,s),a=t.range>1;if(!(r===1||r===2&&a))return!1;if(s.keywords.includes("flying")){const o=t.keywords.includes("flying")||t.keywords.includes("reach"),c=e.target.kind==="tower"&&Tt(t,this.players[n].tower)===1;if(!o&&!c)return!1}return!0}legalBlocksFor(t){const e=this.units.find(n=>n.id===t);return e?this.declaredAttacks().filter(n=>this.canBlock(e,n)).map(n=>n.attackerId):[]}legalBlockersFor(t){const e=this.declaredAttacks().find(n=>n.attackerId===t);return e?this.units.filter(n=>this.canBlock(n,e)).map(n=>n.id):[]}anyLegalBlock(){return this.declaredAttacks().some(t=>this.units.some(e=>this.canBlock(e,t)))}defenderIsAi(){return this.mode==="ai"&&this.defenderIdx()===1}finishDeclarations(){return this.phase!=="COMBAT"||this.combatStep()!=="declare"?{ok:!1}:this.combat.attacks.length===0?{ok:!0,waitingForBlocks:!1,rolls:[]}:this.anyLegalBlock()?this.defenderIsAi()?(this.combat.step="block",this.aiAssignBlocks(),{ok:!0,waitingForBlocks:!1,rolls:this.resolveCombat()}):(this.combat.step="block",this.addLog(`${this.players[this.defenderIdx()].name}: assign blockers.`),{ok:!0,waitingForBlocks:!0,rolls:[]}):{ok:!0,waitingForBlocks:!1,rolls:this.resolveCombat()}}assignBlock(t,e){if(this.combatStep()!=="block")return{ok:!1};const n=this.units.find(r=>r.id===t),s=this.declaredAttacks().find(r=>r.attackerId===e);if(!n||!s||!this.canBlock(n,s))return{ok:!1,reason:"That unit can't block that attacker."};for(const r of this.combat.attacks)r.blockerId===t&&(r.blockerId=null);return s.blockerId=t,{ok:!0}}unassignBlock(t){if(this.combatStep()!=="block")return{ok:!1};let e=!1;for(const n of this.combat.attacks)n.blockerId===t&&(n.blockerId=null,e=!0);return{ok:e}}confirmBlocks(){return this.combatStep()!=="block"?{ok:!1,rolls:[]}:{ok:!0,rolls:this.resolveCombat()}}aiAssignBlocks(){const t=this.defenderIdx(),e=new Set,n=this.declaredAttacks().slice().sort((s,r)=>(r.target.kind==="tower")-(s.target.kind==="tower"));for(const s of n){const r=this.units.find(l=>l.id===s.attackerId);if(!r)continue;const a=this.units.filter(l=>!e.has(l.id)&&this.canBlock(l,s));let o=null,c=.2;for(const l of a){const h=Tt(r,l),f=h>1?4:r.movedDist>=2?2:3,d=this.getUnitPower(r),m=d*(7-f)/6+d/6,_=this.getUnitToughness(l)-l.damage,g=r.keywords.includes("deathtouch")?m>.3:m>=_,p=(this.getUnitPower(l)+this.getUnitToughness(l))/2+.5,b=Tt(r,this.players[t].tower)===1,C=(h===1&&this.getUnitPower(l)>0&&(!r.keywords.includes("flying")||l.keywords.includes("flying")||l.keywords.includes("reach")||l.range>1||b)?this.getUnitPower(l)*4/6+this.getUnitPower(l)/6:0)>=this.getUnitToughness(r)-r.damage;let T;if(s.target.kind==="tower")T=Math.min(m,this.players[t].hp)*2.2-(g?p*.8:0)+(C?1.5:0),m>=this.players[t].hp&&(T+=50);else{const A=this.units.find(x=>x.id===s.target.unitId);if(!A)continue;const P=(this.getUnitPower(A)+this.getUnitToughness(A))/2+.5;T=(m>=this.getUnitToughness(A)-A.damage?P*1.2:P*.3)-(g?p:p*.15)+(C?(this.getUnitPower(r)+this.getUnitToughness(r))/2*.8:0)}T>c&&(c=T,o=l)}o&&(s.blockerId=o.id,e.add(o.id))}}resolveCombat(){const t=[],e=this.combat.attacks.slice();for(const n of e){const s=this.units.find(l=>l.id===n.attackerId);if(!s||this.winner!==null)continue;let r=n.target,a=null,o=this.targetLabel(n.target);if(n.blockerId!=null){const l=this.units.find(h=>h.id===n.blockerId);l&&(a=l,r={kind:"unit",c:l.c,r:l.r,unitId:l.id})}if(r.kind==="unit"&&!this.units.some(l=>l.id===r.unitId)){this.addLog(`${s.card.name}'s attack on ${o} fizzled (target already destroyed).`),s.keywords.includes("vigilance")||(s.tapped=!0);continue}a&&this.addLog(`🛡 ${a.card.name} blocks ${s.card.name}! The attack is redirected onto ${a.card.name}.`);const c=this.resolveAttack(s.id,r,{blocked:!!a,declaredName:o});c&&c.roll&&t.push(c.roll)}return this.combat={step:"resolved",attacks:[]},this.lastCombatRolls=t,this.combatRollSeq=(this.combatRollSeq||0)+1,t}attackTarget(t,e){const n=this.declareAttack(t,e);if(!n.ok)return n;const s=this.combat.attacks.find(a=>a.attackerId===t),r=this.resolveAttack(t,s?s.target:e,{});return this.combat.attacks=this.combat.attacks.filter(a=>a.attackerId!==t),r}resolveAttack(t,e,n={}){const s=this.units.find(x=>x.id===t);if(!s)return{ok:!1};const r=this.players[s.owner],a=this.players[1-s.owner],o=this.getUnitPower(s),c={c:s.c,r:s.r},l=s.id,h=Tt(s,e),u=h>1,f=!u&&s.movedDist>=2,d=u?4:f?2:3,m=this.rollD6Pool(o,d,s.keywords.includes("deathtouch")&&e.kind==="unit");s.keywords.includes("vigilance")||(s.tapped=!0),s.attacked=!0;let _=null,g="",p=null;const b=this.getUnitPower(s),E=this.getUnitToughness(s),v=Math.max(0,E-s.damage);let C=0,T=20,A=Math.max(0,a.hp),P=Math.max(0,a.hp);if(e.kind==="tower")g=a.name==="You"?"Your Tower":`${a.name}'s Tower`,a.hp-=m.dmg,P=Math.max(0,a.hp),s.keywords.includes("lifelink")&&(r.hp=Math.min(20,r.hp+m.dmg)),this.lastVfx.push({type:"burst",hex:a.tower,color:15680580}),p={targetKind:"tower",targetOwner:a.id,targetHex:{c:a.tower.c,r:a.tower.r},targetUnitId:null,dmg:m.dmg,hpAfter:a.hp,defDied:!1,counterDmg:null,attDied:!1},this.addLog(`${s.card.name} ${f?"CHARGED ":""}attacked ${g} for ${m.dmg} dmg (${Math.max(0,a.hp)} HP left)!`),a.hp<=0&&(this.winner=s.owner,this.addLog(`🏆 ${r.name} destroyed the enemy Tower and WINS!`));else{const x=this.units.find(J=>J.id===e.unitId);if(!x)return{ok:!1};g=x.card.name,s.keywords.includes("lifelink")&&(r.hp=Math.min(20,r.hp+m.dmg));const D=this.getUnitToughness(x);C=this.getUnitPower(x),T=D,A=Math.max(0,D-x.damage);const z=m.lethal||x.damage+m.dmg>=D;P=z?0:Math.max(0,D-(x.damage+m.dmg));const F=Math.max(0,x.damage+m.dmg-D),$=Tt(s,a.tower)===1;h===1&&!x.pacified&&this.getUnitPower(x)>0&&(!s.keywords.includes("flying")||x.keywords.includes("flying")||x.keywords.includes("reach")||x.range>1||$)&&!(s.keywords.includes("first_strike")&&z)&&(_=this.rollD6Pool(this.getUnitPower(x),3,x.keywords.includes("deathtouch")),x.keywords.includes("lifelink")&&(a.hp=Math.min(20,a.hp+_.dmg)),s.damage+=_.dmg),x.damage+=m.dmg,this.lastVfx.push({type:"burst",hex:x,color:16096779}),p={targetKind:"unit",targetOwner:x.owner,targetHex:{c:x.c,r:x.r},targetUnitId:x.id,dmg:m.dmg,lethal:m.lethal,defDied:!1,counterDmg:_?_.dmg:null,attDied:!1,trample:null};let W=`${s.card.name} ${f?"CHARGED ":""}hit ${x.card.name} for ${m.dmg}${m.lethal?" (Deathtouch!)":""}`;_&&(W+=` | Counter: ${_.dmg}`),this.addLog(W),z&&(this.units=this.units.filter(J=>J.id!==x.id),a.graveyard.push(x.card),this.addLog(`${x.card.name} was destroyed!`),p.defDied=!0,s.keywords.includes("trample")&&F>0&&Tt(x,a.tower)===1&&(a.hp-=F,p.trample={owner:a.id,c:a.tower.c,r:a.tower.r,amount:F,hpAfter:a.hp},this.addLog(`Trample dealt ${F} excess damage to ${a.name}'s Tower (${Math.max(0,a.hp)} HP)!`),a.hp<=0&&(this.winner=s.owner))),_&&(_.lethal||s.damage>=this.getUnitToughness(s))&&(this.units=this.units.filter(J=>J.id!==s.id),r.graveyard.push(s.card),this.addLog(`${s.card.name} fell to the counter-strike!`),p.attDied=!0)}const w=_&&(_.lethal||s.damage>=E)?0:Math.max(0,E-s.damage);return this.lastDiceRoll={attackerName:s.card.name,attackerOwner:s.owner,attackerPower:b,attackerMaxHp:E,attackerHpBefore:v,attackerHpAfter:w,targetName:g,targetKind:e.kind,targetOwner:a.id,targetPower:C,targetMaxHp:T,targetHpBefore:A,targetHpAfter:P,charged:f,isRanged:u,attRoll:m,counterRoll:_,blocked:!!n.blocked,declaredTargetName:n.blocked?n.declaredName:null,ts:Date.now()},p&&(this.lastDiceRoll.fxId=++this.fxSeq,this.pushFx({type:"attack",fxId:this.lastDiceRoll.fxId,attackerId:l,attackerHex:c,attackerOwner:s.owner,...p,crits:m.crits,counterCrits:_?_.crits:0})),{ok:!0,roll:this.lastDiceRoll}}nextPhase(){if(this.winner!==null)return;for(;this.stack.length>0;)this.resolveTopOfStack();const t=fa.indexOf(this.phase);if(t<fa.length-1)this.phase=fa[t+1],this.phase==="COMBAT"&&(this.combat={step:"declare",attacks:[]}),this.addLog(`— ${this.players[this.activePlayer].name}: ${this.phase} Phase —`);else{for(const n of this.units)n.damage=0,n.tempBonus=0;const e=this.players[this.activePlayer];for(;e.hand.length>7;)e.graveyard.push(e.hand.pop());this.activePlayer=1-this.activePlayer,this.activePlayer===0&&this.turn++,this.addLog(`=== Turn ${this.turn}: ${this.players[this.activePlayer].name} ===`),this.startTurn(!1)}}aiMayRespondToStack(t=1){if(this.mode!=="ai"&&t===1)return!1;const e=_d(this,t);return e?(this.castSpell(t,e.handIdx,e.target),!0):!1}aiMayCastOpponentTurnInstant(t,e=1){if(this.mode!=="ai"&&e===1)return!1;const n=xd(this,e,t);return n?(this.castSpell(e,n.handIdx,n.target),!0):!1}runAiPhaseStep(t=1){return this.winner!==null||this.activePlayer!==t?"done":vd(this,t)}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qo="172",ms={ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Md=0,Dc=1,Sd=2,Ql=1,th=2,zn=3,$n=0,Je=1,Ue=2,ci=0,gs=1,Lc=2,Ic=3,Uc=4,bd=5,Ti=100,wd=101,Ed=102,Td=103,Ad=104,Rd=200,Cd=201,Pd=202,Dd=203,eo=204,no=205,Ld=206,Id=207,Ud=208,kd=209,Nd=210,Fd=211,Od=212,Bd=213,zd=214,io=0,so=1,ro=2,Ss=3,ao=4,oo=5,co=6,lo=7,eh=0,Hd=1,Vd=2,li=0,Gd=1,Wd=2,Xd=3,Yd=4,$d=5,qd=6,jd=7,nh=300,bs=301,ws=302,ho=303,uo=304,ia=306,Yr=1e3,Ci=1001,fo=1002,Sn=1003,Kd=1004,hr=1005,Dn=1006,pa=1007,Pi=1008,qn=1009,ih=1010,sh=1011,Qs=1012,jo=1013,ki=1014,Vn=1015,ir=1016,Ko=1017,Zo=1018,Es=1020,rh=35902,ah=1021,oh=1022,vn=1023,ch=1024,lh=1025,_s=1026,Ts=1027,hh=1028,Jo=1029,dh=1030,Qo=1031,tc=1033,Nr=33776,Fr=33777,Or=33778,Br=33779,po=35840,mo=35841,go=35842,_o=35843,xo=36196,vo=37492,yo=37496,Mo=37808,So=37809,bo=37810,wo=37811,Eo=37812,To=37813,Ao=37814,Ro=37815,Co=37816,Po=37817,Do=37818,Lo=37819,Io=37820,Uo=37821,zr=36492,ko=36494,No=36495,uh=36283,Fo=36284,Oo=36285,Bo=36286,Zd=3200,Jd=3201,fh=0,Qd=1,oi="",Xe="srgb",As="srgb-linear",$r="linear",ae="srgb",Wi=7680,kc=519,tu=512,eu=513,nu=514,ph=515,iu=516,su=517,ru=518,au=519,zo=35044,Nc="300 es",Gn=2e3,qr=2001;class Bi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hr=Math.PI/180,Ho=180/Math.PI;function hi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function ou(i,t){return(i%t+t)%t}function ma(i,t,e){return(1-e)*i+e*t}function Pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const cu={DEG2RAD:Hr};class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,s,r,a,o,c,l){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],_=s[0],g=s[3],p=s[6],b=s[1],E=s[4],v=s[7],C=s[2],T=s[5],A=s[8];return r[0]=a*_+o*b+c*C,r[3]=a*g+o*E+c*T,r[6]=a*p+o*v+c*A,r[1]=l*_+h*b+u*C,r[4]=l*g+h*E+u*T,r[7]=l*p+h*v+u*A,r[2]=f*_+d*b+m*C,r[5]=f*g+d*E+m*T,r[8]=f*p+d*v+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ga.makeScale(t,e)),this}rotate(t){return this.premultiply(ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ga=new Ot;function mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lu(){const i=jr("canvas");return i.style.display="block",i}const Fc={};function cs(i){i in Fc||(Fc[i]=!0,console.warn(i))}function hu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function du(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function uu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Oc=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bc=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fu(){const i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?$r:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:Oc,fromXYZ:Bc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Oc,fromXYZ:Bc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}const ee=fu();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Xi;class pu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xi===void 0&&(Xi=jr("canvas")),Xi.width=t.width,Xi.height=t.height;const n=Xi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let mu=0;class gh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_a(s[a].image)):r.push(_a(s[a]))}else r=_a(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function _a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gu=0;class Ye extends Bi{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=Ci,s=Ci,r=Dn,a=Pi,o=vn,c=qn,l=Ye.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=hi(),this.name="",this.source=new gh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yr:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yr:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=nh;Ye.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,s=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(l+1)/2,v=(d+1)/2,C=(p+1)/2,T=(h+f)/4,A=(u+_)/4,P=(m+g)/4;return E>v&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=A/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=P/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=P/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _u extends Bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ye(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new gh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ni extends _u{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class _h extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xu extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class In{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==m){let g=1-o;const p=c*f+l*d+h*m+u*_,b=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const C=Math.sqrt(E),T=Math.atan2(C,p*b);g=Math.sin(g*T)/C,o=Math.sin(o*T)/C}const v=o*b;if(c=c*g+f*v,l=l*g+d*v,h=h*g+m*v,u=u*g+_*v,g===1-o){const C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-o*d,t[e+2]=l*m+h*d+o*f-c*u,t[e+3]=h*m-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xa.copy(this).projectOnVector(t),this.sub(xa)}reflect(t){return this.sub(xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xa=new I,zc=new In;class sr{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),ur.subVectors(this.max,ks),Yi.subVectors(t.a,ks),$i.subVectors(t.b,ks),qi.subVectors(t.c,ks),Zn.subVectors($i,Yi),Jn.subVectors(qi,$i),mi.subVectors(Yi,qi);let e=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-mi.z,mi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,mi.z,0,-mi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-mi.y,mi.x,0];return!va(e,Yi,$i,qi,ur)||(e=[1,0,0,0,1,0,0,0,1],!va(e,Yi,$i,qi,ur))?!1:(fr.crossVectors(Zn,Jn),e=[fr.x,fr.y,fr.z],va(e,Yi,$i,qi,ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new I,new I,new I,new I,new I,new I,new I,new I],pn=new I,dr=new sr,Yi=new I,$i=new I,qi=new I,Zn=new I,Jn=new I,mi=new I,ks=new I,ur=new I,fr=new I,gi=new I;function va(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);const o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),c=t.dot(gi),l=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const vu=new sr,Ns=new I,ya=new I;class ec{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):vu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);const e=Ns.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ns,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(ya)),this.expandByPoint(Ns.copy(t.center).sub(ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Nn=new I,Ma=new I,pr=new I,Qn=new I,Sa=new I,mr=new I,ba=new I;class nc{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ma.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(Ma);const r=t.distanceTo(e)*.5,a=-this.direction.dot(pr),o=Qn.dot(this.direction),c=-Qn.dot(pr),l=Qn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ma).addScaledVector(pr,f),d}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);const n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){Sa.subVectors(e,t),mr.subVectors(n,t),ba.crossVectors(Sa,mr);let a=this.direction.dot(ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,t);const c=o*this.direction.dot(mr.crossVectors(Qn,mr));if(c<0)return null;const l=o*this.direction.dot(Sa.cross(Qn));if(l<0||c+l>a)return null;const h=-o*Qn.dot(ba);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,m,_,g){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,m,_,g)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),a=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,m=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f+_*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,m=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,m=o*h,_=o*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*c,d=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yu,t,Mu)}lookAt(t,e,n){const s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ti.crossVectors(n,en),ti.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ti.crossVectors(n,en)),ti.normalize(),gr.crossVectors(en,ti),s[0]=ti.x,s[4]=gr.x,s[8]=en.x,s[1]=ti.y,s[5]=gr.y,s[9]=en.y,s[2]=ti.z,s[6]=gr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],b=n[3],E=n[7],v=n[11],C=n[15],T=s[0],A=s[4],P=s[8],w=s[12],x=s[1],D=s[5],z=s[9],F=s[13],$=s[2],K=s[6],W=s[10],J=s[14],X=s[3],at=s[7],pt=s[11],wt=s[15];return r[0]=a*T+o*x+c*$+l*X,r[4]=a*A+o*D+c*K+l*at,r[8]=a*P+o*z+c*W+l*pt,r[12]=a*w+o*F+c*J+l*wt,r[1]=h*T+u*x+f*$+d*X,r[5]=h*A+u*D+f*K+d*at,r[9]=h*P+u*z+f*W+d*pt,r[13]=h*w+u*F+f*J+d*wt,r[2]=m*T+_*x+g*$+p*X,r[6]=m*A+_*D+g*K+p*at,r[10]=m*P+_*z+g*W+p*pt,r[14]=m*w+_*F+g*J+p*wt,r[3]=b*T+E*x+v*$+C*X,r[7]=b*A+E*D+v*K+C*at,r[11]=b*P+E*z+v*W+C*pt,r[15]=b*w+E*F+v*J+C*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+_*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+g*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],b=u*g*l-_*f*l+_*c*d-o*g*d-u*c*p+o*f*p,E=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,v=h*_*l-m*u*l+m*o*d-a*_*d-h*o*p+a*u*p,C=m*u*c-h*_*c-m*o*f+a*_*f+h*o*g-a*u*g,T=e*b+n*E+s*v+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=b*A,t[1]=(_*f*r-u*g*r-_*s*d+n*g*d+u*s*p-n*f*p)*A,t[2]=(o*g*r-_*c*r+_*s*l-n*g*l-o*s*p+n*c*p)*A,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*A,t[4]=E*A,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*A,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*p-e*c*p)*A,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*A,t[8]=v*A,t[9]=(m*u*r-h*_*r-m*n*d+e*_*d+h*n*p-e*u*p)*A,t[10]=(a*_*r-m*o*r+m*n*l-e*_*l-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*A,t[12]=C*A,t[13]=(h*_*s-m*u*s+m*n*f-e*_*f-h*n*g+e*u*g)*A,t[14]=(m*o*s-a*_*s-m*n*c+e*_*c+a*n*g-e*o*g)*A,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,_=a*h,g=a*u,p=o*u,b=c*l,E=c*h,v=c*u,C=n.x,T=n.y,A=n.z;return s[0]=(1-(_+p))*C,s[1]=(d+v)*C,s[2]=(m-E)*C,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+p))*T,s[6]=(g+b)*T,s[7]=0,s[8]=(m+E)*A,s[9]=(g-b)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ji.set(s[0],s[1],s[2]).length();const a=ji.set(s[4],s[5],s[6]).length(),o=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);const l=1/r,h=1/a,u=1/o;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Gn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,m;if(o===Gn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===qr)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Gn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*l,d=(n+s)*h;let m,_;if(o===Gn)m=(a+r)*u,_=-2*u;else if(o===qr)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ji=new I,mn=new Me,yu=new I(0,0,0),Mu=new I(1,1,1),ti=new I,gr=new I,en=new I,Hc=new Me,Vc=new In;class dn{constructor(t=0,e=0,n=0,s=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class ic{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Su=0;const Gc=new I,Ki=new In,Fn=new Me,_r=new I,Fs=new I,bu=new I,wu=new In,Wc=new I(1,0,0),Xc=new I(0,1,0),Yc=new I(0,0,1),$c={type:"added"},Eu={type:"removed"},Zi={type:"childadded",child:null},wa={type:"childremoved",child:null};class ke extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new I,e=new dn,n=new In,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Ot}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(Wc,t)}rotateY(t){return this.rotateOnAxis(Xc,t)}rotateZ(t){return this.rotateOnAxis(Yc,t)}translateOnAxis(t,e){return Gc.copy(t).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wc,t)}translateY(t){return this.translateOnAxis(Xc,t)}translateZ(t){return this.translateOnAxis(Yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_r.copy(t):_r.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Fs,_r,this.up):Fn.lookAt(_r,Fs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Fn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($c),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eu),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($c),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ke.DEFAULT_UP=new I(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new I,On=new I,Ea=new I,Bn=new I,Ji=new I,Qi=new I,qc=new I,Ta=new I,Aa=new I,Ra=new I,Ca=new Te,Pa=new Te,Da=new Te;class hn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),On.subVectors(n,e),Ea.subVectors(t,e);const a=gn.dot(gn),o=gn.dot(On),c=gn.dot(Ea),l=On.dot(On),h=On.dot(Ea),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(a,Bn.y),c.addScaledVector(o,Bn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ca.setScalar(0),Pa.setScalar(0),Da.setScalar(0),Ca.fromBufferAttribute(t,e),Pa.fromBufferAttribute(t,n),Da.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ca,r.x),a.addScaledVector(Pa,r.y),a.addScaledVector(Da,r.z),a}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),On.subVectors(t,e),gn.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),gn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ji.subVectors(s,n),Qi.subVectors(r,n),Ta.subVectors(t,n);const c=Ji.dot(Ta),l=Qi.dot(Ta);if(c<=0&&l<=0)return e.copy(n);Aa.subVectors(t,s);const h=Ji.dot(Aa),u=Qi.dot(Aa);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ji,a);Ra.subVectors(t,r);const d=Ji.dot(Ra),m=Qi.dot(Ra);if(m>=0&&d<=m)return e.copy(r);const _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Qi,o);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return qc.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(qc,o);const p=1/(g+_+f);return a=_*p,o=f*p,e.copy(n).addScaledVector(Ji,a).addScaledVector(Qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},xr={h:0,s:0,l:0};function La(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=ou(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=La(a,r,t+1/3),this.g=La(a,r,t),this.b=La(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const n=xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ee.fromWorkingColorSpace(Be.copy(this),t),Math.round(Wt(Be.r*255,0,255))*65536+Math.round(Wt(Be.g*255,0,255))*256+Math.round(Wt(Be.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Be.copy(this),e);const n=Be.r,s=Be.g,r=Be.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Xe){ee.fromWorkingColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,s=Be.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(xr);const n=ma(ei.h,xr.h,e),s=ma(ei.s,xr.s,e),r=ma(ei.l,xr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new Yt;Yt.NAMES=xh;let Tu=0;class Ds extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=gs,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eo,this.blendDst=no,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==eo&&(n.blendSrc=this.blendSrc),this.blendDst!==no&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class An extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new I,vr=new St;class bn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zo,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zo&&(t.usage=this.usage),t}}class vh extends bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yh extends bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends bn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Au=0;const on=new Me,Ia=new ke,ts=new I,nn=new sr,Os=new sr,Ie=new I;class Qe extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mh(t)?yh:vh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ec);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(nn.min,Os.min),nn.expandByPoint(Ie),Ie.addVectors(nn.max,Os.max),nn.expandByPoint(Ie)):(nn.expandByPoint(Os.min),nn.expandByPoint(Os.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ie.fromBufferAttribute(o,l),c&&(ts.fromBufferAttribute(t,l),Ie.add(ts)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new I,c[P]=new I;const l=new I,h=new I,u=new I,f=new St,d=new St,m=new St,_=new I,g=new I;function p(P,w,x){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,x),h.sub(l),u.sub(l),d.sub(f),m.sub(f);const D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(D),o[P].add(_),o[w].add(_),o[x].add(_),c[P].add(g),c[w].add(g),c[x].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,w=b.length;P<w;++P){const x=b[P],D=x.start,z=x.count;for(let F=D,$=D+z;F<$;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const E=new I,v=new I,C=new I,T=new I;function A(P){C.fromBufferAttribute(s,P),T.copy(C);const w=o[P];E.copy(w),E.sub(C.multiplyScalar(C.dot(w))).normalize(),v.crossVectors(T,w);const D=v.dot(c[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,D)}for(let P=0,w=b.length;P<w;++P){const x=b[P],D=x.start,z=x.count;for(let F=D,$=D+z;F<$;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new bn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qe,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jc=new Me,_i=new nc,yr=new ec,Kc=new I,Mr=new I,Sr=new I,br=new I,Ua=new I,wr=new I,Zc=new I,Er=new I;class Xt extends ke{constructor(t=new Qe,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){wr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Ua.fromBufferAttribute(u,t),a?wr.addScaledVector(Ua,h):wr.addScaledVector(Ua.sub(e),h))}e.add(wr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(yr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(yr,Kc)===null||_i.origin.distanceToSquared(Kc)>(t.far-t.near)**2))&&(jc.copy(r).invert(),_i.copy(t.ray).applyMatrix4(jc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],b=Math.max(g.start,d.start),E=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,C=E;v<C;v+=3){const T=o.getX(v),A=o.getX(v+1),P=o.getX(v+2);s=Tr(this,p,t,n,l,h,u,T,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const b=o.getX(g),E=o.getX(g+1),v=o.getX(g+2);s=Tr(this,a,t,n,l,h,u,b,E,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],b=Math.max(g.start,d.start),E=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,C=E;v<C;v+=3){const T=v,A=v+1,P=v+2;s=Tr(this,p,t,n,l,h,u,T,A,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const b=g,E=g+1,v=g+2;s=Tr(this,a,t,n,l,h,u,b,E,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Ru(i,t,e,n,s,r,a,o){let c;if(t.side===Je?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===$n,o),c===null)return null;Er.copy(o),Er.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Er);return l<e.near||l>e.far?null:{distance:l,point:Er.clone(),object:i}}function Tr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Mr),i.getVertexPosition(c,Sr),i.getVertexPosition(l,br);const h=Ru(i,t,e,n,Mr,Sr,br,Zc);if(h){const u=new I;hn.getBarycoord(Zc,Mr,Sr,br,u),s&&(h.uv=hn.getInterpolatedAttribute(s,o,c,l,u,new St)),r&&(h.uv1=hn.getInterpolatedAttribute(r,o,c,l,u,new St)),a&&(h.normal=hn.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new I,materialIndex:0};hn.getNormal(Mr,Sr,br,f.normal),h.face=f,h.barycoord=u}return h}class zi extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function m(_,g,p,b,E,v,C,T,A,P,w){const x=v/A,D=C/P,z=v/2,F=C/2,$=T/2,K=A+1,W=P+1;let J=0,X=0;const at=new I;for(let pt=0;pt<W;pt++){const wt=pt*D-F;for(let Vt=0;Vt<K;Vt++){const he=Vt*x-z;at[_]=he*b,at[g]=wt*E,at[p]=$,l.push(at.x,at.y,at.z),at[_]=0,at[g]=0,at[p]=T>0?1:-1,h.push(at.x,at.y,at.z),u.push(Vt/A),u.push(1-pt/P),J+=1}}for(let pt=0;pt<P;pt++)for(let wt=0;wt<A;wt++){const Vt=f+wt+K*pt,he=f+wt+K*(pt+1),Z=f+(wt+1)+K*(pt+1),st=f+(wt+1)+K*pt;c.push(Vt,he,st),c.push(he,Z,st),X+=6}o.addGroup(d,X,w),d+=X,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=Rs(i[e]);for(const s in n)t[s]=n[s]}return t}function Cu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Pu={clone:Rs,merge:We};var Du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Du,this.fragmentShader=Lu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Cu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Sh extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new I,Jc=new St,Qc=new St;class ln extends Sh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ho*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,Jc,Qc),e.subVectors(Qc,Jc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const es=-90,ns=1;class Iu extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(es,ns,t,e);s.layers=this.layers,this.add(s);const r=new ln(es,ns,t,e);r.layers=this.layers,this.add(r);const a=new ln(es,ns,t,e);a.layers=this.layers,this.add(a);const o=new ln(es,ns,t,e);o.layers=this.layers,this.add(o);const c=new ln(es,ns,t,e);c.layers=this.layers,this.add(c);const l=new ln(es,ns,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class bh extends Ye{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:bs,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Uu extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new zi(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:ci});r.uniforms.tEquirect.value=e;const a=new Xt(s,r),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Dn),new Iu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class sc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new sc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ku extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Nu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zo,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new I;class Kr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new bn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Kr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wh extends Ds{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let is;const Bs=new I,ss=new I,rs=new I,as=new St,zs=new St,Eh=new Me,Ar=new I,Hs=new I,Rr=new I,tl=new St,ka=new St,el=new St;class Fu extends ke{constructor(t=new wh){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new Qe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nu(e,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new Kr(n,3,0,!1)),is.setAttribute("uv",new Kr(n,2,3,!1))}this.geometry=is,this.material=t,this.center=new St(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),Eh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-rs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Cr(Ar.set(-.5,-.5,0),rs,a,ss,s,r),Cr(Hs.set(.5,-.5,0),rs,a,ss,s,r),Cr(Rr.set(.5,.5,0),rs,a,ss,s,r),tl.set(0,0),ka.set(1,0),el.set(1,1);let o=t.ray.intersectTriangle(Ar,Hs,Rr,!1,Bs);if(o===null&&(Cr(Hs.set(-.5,.5,0),rs,a,ss,s,r),ka.set(0,1),o=t.ray.intersectTriangle(Ar,Rr,Hs,!1,Bs),o===null))return;const c=t.ray.origin.distanceTo(Bs);c<t.near||c>t.far||e.push({distance:c,point:Bs.clone(),uv:hn.getInterpolation(Bs,Ar,Hs,Rr,tl,ka,el,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Cr(i,t,e,n,s,r){as.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(zs.x=r*as.x-s*as.y,zs.y=s*as.x+r*as.y):zs.copy(as),i.copy(t),i.x+=zs.x,i.y+=zs.y,i.applyMatrix4(Eh)}const Na=new I,Ou=new I,Bu=new Ot;class ai{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Na.subVectors(n,e).cross(Ou.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Na),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Bu.getNormalMatrix(t),s=this.coplanarPoint(Na).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new ec,Pr=new I;class rc{constructor(t=new ai,e=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],_=s[10],g=s[11],p=s[12],b=s[13],E=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,g-d,v-p).normalize(),n[1].setComponents(c+r,f+l,g+d,v+p).normalize(),n[2].setComponents(c+a,f+h,g+m,v+b).normalize(),n[3].setComponents(c-a,f-h,g-m,v-b).normalize(),n[4].setComponents(c-o,f-u,g-_,v-E).normalize(),e===Gn)n[5].setComponents(c+o,f+u,g+_,v+E).normalize();else if(e===qr)n[5].setComponents(o,u,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Pr.x=s.normal.x>0?t.max.x:t.min.x,Pr.y=s.normal.y>0?t.max.y:t.min.y,Pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class pe extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}class sa extends Ye{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Th extends Ye{constructor(t,e,n,s,r,a,o,c,l,h=_s){if(h!==_s&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_s&&(n=ki),n===void 0&&h===Ts&&(n=Es),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Sn,this.minFilter=c!==void 0?c:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ac extends Qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new I,h=new St;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ac(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rn extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const _=[],g=n/2;let p=0;b(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function b(){const v=new I,C=new I;let T=0;const A=(e-t)/n;for(let P=0;P<=r;P++){const w=[],x=P/r,D=x*(e-t)+t;for(let z=0;z<=s;z++){const F=z/s,$=F*c+o,K=Math.sin($),W=Math.cos($);C.x=D*K,C.y=-x*n+g,C.z=D*W,u.push(C.x,C.y,C.z),v.set(K,A,W).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-x),w.push(m++)}_.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){const x=_[w][P],D=_[w+1][P],z=_[w+1][P+1],F=_[w][P+1];(t>0||w!==0)&&(h.push(x,D,F),T+=3),(e>0||w!==r-1)&&(h.push(D,z,F),T+=3)}l.addGroup(p,T,0),p+=T}function E(v){const C=m,T=new St,A=new I;let P=0;const w=v===!0?t:e,x=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*x,0),f.push(0,x,0),d.push(.5,.5),m++;const D=m;for(let z=0;z<=s;z++){const $=z/s*c+o,K=Math.cos($),W=Math.sin($);A.x=w*W,A.y=g*x,A.z=w*K,u.push(A.x,A.y,A.z),f.push(0,x,0),T.x=K*.5+.5,T.y=W*.5*x+.5,d.push(T.x,T.y),m++}for(let z=0;z<s;z++){const F=C+z,$=D+z;v===!0?h.push($,$+1,F):h.push($+1,$,F),P+=3}l.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vs extends Rn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new vs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ra extends Qe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const E=new I,v=new I,C=new I;for(let T=0;T<e.length;T+=3)d(e[T+0],E),d(e[T+1],v),d(e[T+2],C),c(E,v,C,b)}function c(b,E,v,C){const T=C+1,A=[];for(let P=0;P<=T;P++){A[P]=[];const w=b.clone().lerp(v,P/T),x=E.clone().lerp(v,P/T),D=T-P;for(let z=0;z<=D;z++)z===0&&P===T?A[P][z]=w:A[P][z]=w.clone().lerp(x,z/D)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){const x=Math.floor(w/2);w%2===0?(f(A[P][x+1]),f(A[P+1][x]),f(A[P][x])):(f(A[P][x+1]),f(A[P+1][x+1]),f(A[P+1][x]))}}function l(b){const E=new I;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(b),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){const b=new I;for(let E=0;E<r.length;E+=3){b.x=r[E+0],b.y=r[E+1],b.z=r[E+2];const v=g(b)/2/Math.PI+.5,C=p(b)/Math.PI+.5;a.push(v,1-C)}m(),u()}function u(){for(let b=0;b<a.length;b+=6){const E=a[b+0],v=a[b+2],C=a[b+4],T=Math.max(E,v,C),A=Math.min(E,v,C);T>.9&&A<.1&&(E<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),C<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,E){const v=b*3;E.x=t[v+0],E.y=t[v+1],E.z=t[v+2]}function m(){const b=new I,E=new I,v=new I,C=new I,T=new St,A=new St,P=new St;for(let w=0,x=0;w<r.length;w+=9,x+=6){b.set(r[w+0],r[w+1],r[w+2]),E.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),T.set(a[x+0],a[x+1]),A.set(a[x+2],a[x+3]),P.set(a[x+4],a[x+5]),C.copy(b).add(E).add(v).divideScalar(3);const D=g(C);_(T,x+0,b,D),_(A,x+2,E,D),_(P,x+4,v,D)}}function _(b,E,v,C){C<0&&b.x===1&&(a[E]=b.x-1),v.x===0&&v.z===0&&(a[E]=C/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ra(t.vertices,t.indices,t.radius,t.details)}}class aa extends ra{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new aa(t.radius,t.detail)}}class ys extends ra{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ys(t.radius,t.detail)}}class rr extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const b=p*f-a;for(let E=0;E<l;E++){const v=E*u-r;m.push(v,-b,0),_.push(0,0,1),g.push(E/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){const E=b+l*p,v=b+l*(p+1),C=b+1+l*(p+1),T=b+1+l*p;d.push(E,v,T),d.push(v,C,T)}this.setIndex(d),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.width,t.height,t.widthSegments,t.heightSegments)}}class ds extends Qe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new I,m=new St;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const b=p+g,E=b,v=b+n+1,C=b+n+2,T=b+1;o.push(E,v,T),o.push(v,C,T)}}this.setIndex(o),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Di extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const b=[],E=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const T=C/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+E*o),u.y=t*Math.cos(a+E*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+E*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(T+v,1-E),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const E=h[p][b+1],v=h[p][b],C=h[p+1][b],T=h[p+1][b+1];(p!==0||a>0)&&d.push(E,v,T),(p!==n-1||c<Math.PI)&&d.push(v,C,T)}this.setIndex(d),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class tr extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const _=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const _=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,b=(s+1)*d+m;a.push(_,g,b),a.push(g,p,b)}this.setIndex(a),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ee extends Ds{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zu extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hu extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ah extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vu extends Ah{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fa=new Me,nl=new I,il=new I;class Gu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rc,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;nl.setFromMatrixPosition(t.matrixWorld),e.position.copy(nl),il.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(il),e.updateMatrixWorld(),Fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Rh extends Sh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Wu extends Gu{constructor(){super(new Rh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sl extends Ah{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Wu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Xu extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Yu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=rl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=rl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function rl(){return performance.now()}const al=new Me;class $u{constructor(t,e,n=0,s=1/0){this.ray=new nc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return al.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(al),this}intersectObject(t,e=!0,n=[]){return Vo(t,this,n,e),n.sort(ol),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vo(t[s],this,n,e);return n.sort(ol),n}}function ol(i,t){return i.distance-t.distance}function Vo(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Vo(r[a],t,e,!0)}}class cl{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Wt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class qu extends Bi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function ll(i,t,e,n){const s=ju(n);switch(e){case ah:return i*t;case ch:return i*t;case lh:return i*t*2;case hh:return i*t/s.components*s.byteLength;case Jo:return i*t/s.components*s.byteLength;case dh:return i*t*2/s.components*s.byteLength;case Qo:return i*t*2/s.components*s.byteLength;case oh:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case tc:return i*t*4/s.components*s.byteLength;case Nr:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:case _o:return Math.max(i,16)*Math.max(t,8)/4;case po:case go:return Math.max(i,8)*Math.max(t,8)/2;case xo:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zr:case ko:case No:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uh:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ju(i){switch(i){case qn:case ih:return{byteLength:1,components:1};case Qs:case sh:case ir:return{byteLength:2,components:1};case Ko:case Zo:return{byteLength:2,components:4};case ki:case jo:case Vn:return{byteLength:4,components:1};case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ch(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ku(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],_=u[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ju=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ef=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,df=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,uf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Mf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Of=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Wf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Kf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ep=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,op=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Np=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Op=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Yp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,am=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,um=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_m=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ym=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Am=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Cm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ht={alphahash_fragment:Zu,alphahash_pars_fragment:Ju,alphamap_fragment:Qu,alphamap_pars_fragment:tf,alphatest_fragment:ef,alphatest_pars_fragment:nf,aomap_fragment:sf,aomap_pars_fragment:rf,batching_pars_vertex:af,batching_vertex:of,begin_vertex:cf,beginnormal_vertex:lf,bsdfs:hf,iridescence_fragment:df,bumpmap_pars_fragment:uf,clipping_planes_fragment:ff,clipping_planes_pars_fragment:pf,clipping_planes_pars_vertex:mf,clipping_planes_vertex:gf,color_fragment:_f,color_pars_fragment:xf,color_pars_vertex:vf,color_vertex:yf,common:Mf,cube_uv_reflection_fragment:Sf,defaultnormal_vertex:bf,displacementmap_pars_vertex:wf,displacementmap_vertex:Ef,emissivemap_fragment:Tf,emissivemap_pars_fragment:Af,colorspace_fragment:Rf,colorspace_pars_fragment:Cf,envmap_fragment:Pf,envmap_common_pars_fragment:Df,envmap_pars_fragment:Lf,envmap_pars_vertex:If,envmap_physical_pars_fragment:Wf,envmap_vertex:Uf,fog_vertex:kf,fog_pars_vertex:Nf,fog_fragment:Ff,fog_pars_fragment:Of,gradientmap_pars_fragment:Bf,lightmap_pars_fragment:zf,lights_lambert_fragment:Hf,lights_lambert_pars_fragment:Vf,lights_pars_begin:Gf,lights_toon_fragment:Xf,lights_toon_pars_fragment:Yf,lights_phong_fragment:$f,lights_phong_pars_fragment:qf,lights_physical_fragment:jf,lights_physical_pars_fragment:Kf,lights_fragment_begin:Zf,lights_fragment_maps:Jf,lights_fragment_end:Qf,logdepthbuf_fragment:tp,logdepthbuf_pars_fragment:ep,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:sp,map_pars_fragment:rp,map_particle_fragment:ap,map_particle_pars_fragment:op,metalnessmap_fragment:cp,metalnessmap_pars_fragment:lp,morphinstance_vertex:hp,morphcolor_vertex:dp,morphnormal_vertex:up,morphtarget_pars_vertex:fp,morphtarget_vertex:pp,normal_fragment_begin:mp,normal_fragment_maps:gp,normal_pars_fragment:_p,normal_pars_vertex:xp,normal_vertex:vp,normalmap_pars_fragment:yp,clearcoat_normal_fragment_begin:Mp,clearcoat_normal_fragment_maps:Sp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:wp,opaque_fragment:Ep,packing:Tp,premultiplied_alpha_fragment:Ap,project_vertex:Rp,dithering_fragment:Cp,dithering_pars_fragment:Pp,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Ip,shadowmap_pars_vertex:Up,shadowmap_vertex:kp,shadowmask_pars_fragment:Np,skinbase_vertex:Fp,skinning_pars_vertex:Op,skinning_vertex:Bp,skinnormal_vertex:zp,specularmap_fragment:Hp,specularmap_pars_fragment:Vp,tonemapping_fragment:Gp,tonemapping_pars_fragment:Wp,transmission_fragment:Xp,transmission_pars_fragment:Yp,uv_pars_fragment:$p,uv_pars_vertex:qp,uv_vertex:jp,worldpos_vertex:Kp,background_vert:Zp,background_frag:Jp,backgroundCube_vert:Qp,backgroundCube_frag:tm,cube_vert:em,cube_frag:nm,depth_vert:im,depth_frag:sm,distanceRGBA_vert:rm,distanceRGBA_frag:am,equirect_vert:om,equirect_frag:cm,linedashed_vert:lm,linedashed_frag:hm,meshbasic_vert:dm,meshbasic_frag:um,meshlambert_vert:fm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:_m,meshnormal_frag:xm,meshphong_vert:vm,meshphong_frag:ym,meshphysical_vert:Mm,meshphysical_frag:Sm,meshtoon_vert:bm,meshtoon_frag:wm,points_vert:Em,points_frag:Tm,shadow_vert:Am,shadow_frag:Rm,sprite_vert:Cm,sprite_frag:Pm},rt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Cn={basic:{uniforms:We([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:We([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:We([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:We([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:We([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:We([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:We([rt.points,rt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:We([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:We([rt.common,rt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:We([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:We([rt.sprite,rt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:We([rt.common,rt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:We([rt.lights,rt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Cn.physical={uniforms:We([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Dr={r:0,b:0,g:0},vi=new dn,Dm=new Me;function Lm(i,t,e,n,s,r,a){const o=new Yt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?e:t).get(v)),v}function _(E){let v=!1;const C=m(E);C===null?p(o,c):C&&C.isColor&&(p(C,1),v=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,v){const C=m(v);C&&(C.isCubeTexture||C.mapping===ia)?(h===void 0&&(h=new Xt(new zi(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Rs(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(v.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(vi)),h.material.toneMapped=ee.getTransfer(C.colorSpace)!==ae,(u!==C||f!==C.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,f=C.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Xt(new rr(2,2),new di({name:"BackgroundMaterial",uniforms:Rs(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ee.getTransfer(C.colorSpace)!==ae,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||f!==C.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=C,f=C.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,v){E.getRGB(Dr,Mh(i)),n.buffers.color.setClear(Dr.r,Dr.g,Dr.b,v,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(E,v=1){o.set(E),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(o,c)},render:_,addToRenderList:g,dispose:b}}function Im(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(x,D,z,F,$){let K=!1;const W=u(F,z,D);r!==W&&(r=W,l(r.object)),K=d(x,F,z,$),K&&m(x,F,z,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,v(x,D,z,F),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,D,z){const F=z.wireframe===!0;let $=n[x.id];$===void 0&&($={},n[x.id]=$);let K=$[D.id];K===void 0&&(K={},$[D.id]=K);let W=K[F];return W===void 0&&(W=f(c()),K[F]=W),W}function f(x){const D=[],z=[],F=[];for(let $=0;$<e;$++)D[$]=0,z[$]=0,F[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:F,object:x,attributes:{},index:null}}function d(x,D,z,F){const $=r.attributes,K=D.attributes;let W=0;const J=z.getAttributes();for(const X in J)if(J[X].location>=0){const pt=$[X];let wt=K[X];if(wt===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(wt=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(wt=x.instanceColor)),pt===void 0||pt.attribute!==wt||wt&&pt.data!==wt.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function m(x,D,z,F){const $={},K=D.attributes;let W=0;const J=z.getAttributes();for(const X in J)if(J[X].location>=0){let pt=K[X];pt===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(pt=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(pt=x.instanceColor));const wt={};wt.attribute=pt,pt&&pt.data&&(wt.data=pt.data),$[X]=wt,W++}r.attributes=$,r.attributesNum=W,r.index=F}function _(){const x=r.newAttributes;for(let D=0,z=x.length;D<z;D++)x[D]=0}function g(x){p(x,0)}function p(x,D){const z=r.newAttributes,F=r.enabledAttributes,$=r.attributeDivisors;z[x]=1,F[x]===0&&(i.enableVertexAttribArray(x),F[x]=1),$[x]!==D&&(i.vertexAttribDivisor(x,D),$[x]=D)}function b(){const x=r.newAttributes,D=r.enabledAttributes;for(let z=0,F=D.length;z<F;z++)D[z]!==x[z]&&(i.disableVertexAttribArray(z),D[z]=0)}function E(x,D,z,F,$,K,W){W===!0?i.vertexAttribIPointer(x,D,z,$,K):i.vertexAttribPointer(x,D,z,F,$,K)}function v(x,D,z,F){_();const $=F.attributes,K=z.getAttributes(),W=D.defaultAttributeValues;for(const J in K){const X=K[J];if(X.location>=0){let at=$[J];if(at===void 0&&(J==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),J==="instanceColor"&&x.instanceColor&&(at=x.instanceColor)),at!==void 0){const pt=at.normalized,wt=at.itemSize,Vt=t.get(at);if(Vt===void 0)continue;const he=Vt.buffer,Z=Vt.type,st=Vt.bytesPerElement,vt=Z===i.INT||Z===i.UNSIGNED_INT||at.gpuType===jo;if(at.isInterleavedBufferAttribute){const lt=at.data,Dt=lt.stride,Ut=at.offset;if(lt.isInstancedInterleavedBuffer){for(let Gt=0;Gt<X.locationSize;Gt++)p(X.location+Gt,lt.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Gt=0;Gt<X.locationSize;Gt++)g(X.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Gt=0;Gt<X.locationSize;Gt++)E(X.location+Gt,wt/X.locationSize,Z,pt,Dt*st,(Ut+wt/X.locationSize*Gt)*st,vt)}else{if(at.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)p(X.location+lt,at.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let lt=0;lt<X.locationSize;lt++)g(X.location+lt);i.bindBuffer(i.ARRAY_BUFFER,he);for(let lt=0;lt<X.locationSize;lt++)E(X.location+lt,wt/X.locationSize,Z,pt,wt*st,wt/X.locationSize*lt*st,vt)}}else if(W!==void 0){const pt=W[J];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(X.location,pt);break;case 3:i.vertexAttrib3fv(X.location,pt);break;case 4:i.vertexAttrib4fv(X.location,pt);break;default:i.vertexAttrib1fv(X.location,pt)}}}}b()}function C(){P();for(const x in n){const D=n[x];for(const z in D){const F=D[z];for(const $ in F)h(F[$].object),delete F[$];delete D[z]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const D=n[x.id];for(const z in D){const F=D[z];for(const $ in F)h(F[$].object),delete F[$];delete D[z]}delete n[x.id]}function A(x){for(const D in n){const z=n[D];if(z[x.id]===void 0)continue;const F=z[x.id];for(const $ in F)h(F[$].object),delete F[$];delete z[x.id]}}function P(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function Um(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*f[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function km(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==vn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==qn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Vn&&!P)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:C,maxSamples:T}}function Nm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ai,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const b=r?0:n,E=b*4;let v=p.clippingState||null;c.value=v,v=h(m,f,E,d);for(let C=0;C!==E;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=d+_*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,v=d;E!==_;++E,v+=4)a.copy(u[E]).applyMatrix4(b,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Fm(i){let t=new WeakMap;function e(a,o){return o===ho?a.mapping=bs:o===uo&&(a.mapping=ws),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ho||o===uo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Uu(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const us=4,hl=[.125,.215,.35,.446,.526,.582],Ai=20,Oa=new Rh,dl=new Yt;let Ba=null,za=0,Ha=0,Va=!1;const Ei=(1+Math.sqrt(5))/2,os=1/Ei,ul=[new I(-Ei,os,0),new I(Ei,os,0),new I(-os,0,Ei),new I(os,0,Ei),new I(0,Ei,-os),new I(0,Ei,os),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class fl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ml(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ba,za,Ha),this._renderer.xr.enabled=Va,t.scissorTest=!1,Lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:ir,format:vn,colorSpace:As,depthBuffer:!1},s=pl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Om(r)),this._blurMaterial=Bm(r,t,e)}return s}_compileMaterial(t){const e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Oa)}_sceneToCubeUV(t,e,n,s){const o=new ln(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(dl),h.toneMapping=li,h.autoClear=!1;const d=new An({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),m=new Xt(new zi,d);let _=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,_=!0):(d.color.copy(dl),_=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):b===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const E=this._cubeSize;Lr(s,b*E,p>2?E:0,E,E),h.setRenderTarget(s),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===bs||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ml());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Lr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Oa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ul[(s-r-1)%ul.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Xt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ai-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Ai;g>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ai}`);const p=[];let b=0;for(let A=0;A<Ai;++A){const P=A/_,w=Math.exp(-P*P/2);p.push(w),A===0?b+=w:A<g&&(b+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=m,f.mipInt.value=E-n;const v=this._sizeLods[s],C=3*v*(s>E-us?s-E+us:0),T=4*(this._cubeSize-v);Lr(e,C,T,3*v,2*v),c.setRenderTarget(e),c.render(u,Oa)}}function Om(i){const t=[],e=[],n=[];let s=i;const r=i-us+1+hl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-us?c=hl[a-i+us-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,_=3,g=2,p=1,b=new Float32Array(_*m*d),E=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let T=0;T<d;T++){const A=T%3*2/3-1,P=T>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];b.set(w,_*m*T),E.set(f,g*m*T);const x=[T,T,T,T,T,T];v.set(x,p*m*T)}const C=new Qe;C.setAttribute("position",new bn(b,_)),C.setAttribute("uv",new bn(E,g)),C.setAttribute("faceIndex",new bn(v,p)),t.push(C),s>us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pl(i,t,e){const n=new Ni(i,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Bm(i,t,e){const n=new Float32Array(Ai),s=new I(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function ml(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function gl(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function oc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function zm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===ho||c===uo,h=c===bs||c===ws;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new fl(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new fl(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Hm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&cs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vm(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,m=u.attributes.position;let _=0;if(d!==null){const b=d.array;_=d.version;for(let E=0,v=b.length;E<v;E+=3){const C=b[E+0],T=b[E+1],A=b[E+2];f.push(C,T,T,A,A,C)}}else if(m!==void 0){const b=m.array;_=m.version;for(let E=0,v=b.length/3-1;E<v;E+=3){const C=E+0,T=E+1,A=E+2;f.push(C,T,T,A,A,C)}}else return;const g=new(mh(f)?yh:vh)(f,1);g.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Gm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*_[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xm(i,t,e){const n=new WeakMap,s=new Te;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let x=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var d=x;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let C=o.attributes.position.count*v,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const A=new Float32Array(C*T*4*u),P=new _h(A,C,T,u);P.type=Vn,P.needsUpdate=!0;const w=v*4;for(let D=0;D<u;D++){const z=p[D],F=b[D],$=E[D],K=C*T*4*D;for(let W=0;W<z.count;W++){const J=W*w;m===!0&&(s.fromBufferAttribute(z,W),A[K+J+0]=s.x,A[K+J+1]=s.y,A[K+J+2]=s.z,A[K+J+3]=0),_===!0&&(s.fromBufferAttribute(F,W),A[K+J+4]=s.x,A[K+J+5]=s.y,A[K+J+6]=s.z,A[K+J+7]=0),g===!0&&(s.fromBufferAttribute($,W),A[K+J+8]=s.x,A[K+J+9]=s.y,A[K+J+10]=s.z,A[K+J+11]=$.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new St(C,T)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ym(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Ph=new Ye,_l=new Th(1,1),Dh=new _h,Lh=new xu,Ih=new bh,xl=[],vl=[],yl=new Float32Array(16),Ml=new Float32Array(9),Sl=new Float32Array(4);function Ls(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=xl[s];if(r===void 0&&(r=new Float32Array(s),xl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oa(i,t){let e=vl[t];e===void 0&&(e=new Int32Array(t),vl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $m(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function Km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Zm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Sl.set(n),i.uniformMatrix2fv(this.addr,!1,Sl),Le(e,n)}}function Jm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;Ml.set(n),i.uniformMatrix3fv(this.addr,!1,Ml),Le(e,n)}}function Qm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(De(e,n))return;yl.set(n),i.uniformMatrix4fv(this.addr,!1,yl),Le(e,n)}}function t0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function n0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function i0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function s0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function a0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function o0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function c0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_l.compareFunction=ph,r=_l):r=Ph,e.setTexture2D(t||r,s)}function l0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lh,s)}function h0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ih,s)}function d0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dh,s)}function u0(i){switch(i){case 5126:return $m;case 35664:return qm;case 35665:return jm;case 35666:return Km;case 35674:return Zm;case 35675:return Jm;case 35676:return Qm;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return l0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return d0}}function f0(i,t){i.uniform1fv(this.addr,t)}function p0(i,t){const e=Ls(t,this.size,2);i.uniform2fv(this.addr,e)}function m0(i,t){const e=Ls(t,this.size,3);i.uniform3fv(this.addr,e)}function g0(i,t){const e=Ls(t,this.size,4);i.uniform4fv(this.addr,e)}function _0(i,t){const e=Ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function x0(i,t){const e=Ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function v0(i,t){const e=Ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y0(i,t){i.uniform1iv(this.addr,t)}function M0(i,t){i.uniform2iv(this.addr,t)}function S0(i,t){i.uniform3iv(this.addr,t)}function b0(i,t){i.uniform4iv(this.addr,t)}function w0(i,t){i.uniform1uiv(this.addr,t)}function E0(i,t){i.uniform2uiv(this.addr,t)}function T0(i,t){i.uniform3uiv(this.addr,t)}function A0(i,t){i.uniform4uiv(this.addr,t)}function R0(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ph,r[a])}function C0(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lh,r[a])}function P0(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ih,r[a])}function D0(i,t,e){const n=this.cache,s=t.length,r=oa(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dh,r[a])}function L0(i){switch(i){case 5126:return f0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return _0;case 35675:return x0;case 35676:return v0;case 5124:case 35670:return y0;case 35667:case 35671:return M0;case 35668:case 35672:return S0;case 35669:case 35673:return b0;case 5125:return w0;case 36294:return E0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return D0}}class I0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=u0(e.type)}}class U0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L0(e.type)}}class k0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ga=/(\w+)(\])?(\[|\.)?/g;function bl(i,t){i.seq.push(t),i.map[t.id]=t}function N0(i,t,e){const n=i.name,s=n.length;for(Ga.lastIndex=0;;){const r=Ga.exec(n),a=Ga.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){bl(e,l===void 0?new I0(o,i,t):new U0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new k0(o),bl(e,u)),e=u}}}class Vr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);N0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function wl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const F0=37297;let O0=0;function B0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const El=new Ot;function z0(i){ee._getMatrix(El,ee.workingColorSpace,i);const t=`mat3( ${El.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+B0(i.getShaderSource(t),a)}else return s}function H0(i,t){const e=z0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function V0(i,t){let e;switch(t){case Gd:e="Linear";break;case Wd:e="Reinhard";break;case Xd:e="Cineon";break;case Yd:e="ACESFilmic";break;case qd:e="AgX";break;case jd:e="Neutral";break;case $d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ir=new I;function G0(){ee.getLuminanceCoefficients(Ir);const i=Ir.x.toFixed(4),t=Ir.y.toFixed(4),e=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function X0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qs(i){return i!==""}function Al(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Go(i){return i.replace($0,j0)}const q0=new Map;function j0(i,t){let e=Ht[t];if(e===void 0){const n=q0.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Go(e)}const K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cl(i){return i.replace(K0,Z0)}function Z0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function J0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ql?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===th?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Q0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bs:case ws:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ws:t="ENVMAP_MODE_REFRACTION";break}return t}function eg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case eh:t="ENVMAP_BLENDING_MULTIPLY";break;case Hd:t="ENVMAP_BLENDING_MIX";break;case Vd:t="ENVMAP_BLENDING_ADD";break}return t}function ng(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ig(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=J0(e),l=Q0(e),h=tg(e),u=eg(e),f=ng(e),d=W0(e),m=X0(r),_=s.createProgram();let g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qs).join(`
`),p.length>0&&(p+=`
`)):(g=[Pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),p=[Pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Ht.tonemapping_pars_fragment:"",e.toneMapping!==li?V0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,H0("linearToOutputTexel",e.outputColorSpace),G0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),a=Go(a),a=Al(a,e),a=Rl(a,e),o=Go(o),o=Al(o,e),o=Rl(o,e),a=Cl(a),o=Cl(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=b+g+a,v=b+p+o,C=wl(s,s.VERTEX_SHADER,E),T=wl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,C),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(D){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),F=s.getShaderInfoLog(C).trim(),$=s.getShaderInfoLog(T).trim();let K=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,T);else{const J=Tl(s,C,"vertex"),X=Tl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+J+`
`+X)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||$==="")&&(W=!1);W&&(D.diagnostics={runnable:K,programLog:z,vertexShader:{log:F,prefix:g},fragmentShader:{log:$,prefix:p}})}s.deleteShader(C),s.deleteShader(T),P=new Vr(s,_),w=Y0(s,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,F0)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=T,this}let sg=0;class rg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ag(t),e.set(t,n)),n}}class ag{constructor(t){this.id=sg++,this.code=t,this.usedTimes=0}}function og(i,t,e,n,s,r,a){const o=new ic,c=new rg,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,x,D,z,F){const $=z.fog,K=F.geometry,W=w.isMeshStandardMaterial?z.environment:null,J=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),X=J&&J.mapping===ia?J.image.height:null,at=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const pt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,wt=pt!==void 0?pt.length:0;let Vt=0;K.morphAttributes.position!==void 0&&(Vt=1),K.morphAttributes.normal!==void 0&&(Vt=2),K.morphAttributes.color!==void 0&&(Vt=3);let he,Z,st,vt;if(at){const re=Cn[at];he=re.vertexShader,Z=re.fragmentShader}else he=w.vertexShader,Z=w.fragmentShader,c.update(w),st=c.getVertexShaderID(w),vt=c.getFragmentShaderID(w);const lt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),Ut=F.isInstancedMesh===!0,Gt=F.isBatchedMesh===!0,Se=!!w.map,Kt=!!w.matcap,Ae=!!J,L=!!w.aoMap,sn=!!w.lightMap,$t=!!w.bumpMap,qt=!!w.normalMap,Et=!!w.displacementMap,fe=!!w.emissiveMap,bt=!!w.metalnessMap,R=!!w.roughnessMap,y=w.anisotropy>0,H=w.clearcoat>0,Q=w.dispersion>0,et=w.iridescence>0,j=w.sheen>0,Mt=w.transmission>0,ht=y&&!!w.anisotropyMap,mt=H&&!!w.clearcoatMap,Zt=H&&!!w.clearcoatNormalMap,it=H&&!!w.clearcoatRoughnessMap,gt=et&&!!w.iridescenceMap,Pt=et&&!!w.iridescenceThicknessMap,Lt=j&&!!w.sheenColorMap,_t=j&&!!w.sheenRoughnessMap,jt=!!w.specularMap,zt=!!w.specularColorMap,de=!!w.specularIntensityMap,U=Mt&&!!w.transmissionMap,ot=Mt&&!!w.thicknessMap,Y=!!w.gradientMap,tt=!!w.alphaMap,ut=w.alphaTest>0,dt=!!w.alphaHash,Ft=!!w.extensions;let be=li;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(be=i.toneMapping);const Fe={shaderID:at,shaderType:w.type,shaderName:w.name,vertexShader:he,fragmentShader:Z,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:vt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Gt,batchingColor:Gt&&F._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&F.instanceColor!==null,instancingMorph:Ut&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:As,alphaToCoverage:!!w.alphaToCoverage,map:Se,matcap:Kt,envMap:Ae,envMapMode:Ae&&J.mapping,envMapCubeUVHeight:X,aoMap:L,lightMap:sn,bumpMap:$t,normalMap:qt,displacementMap:f&&Et,emissiveMap:fe,normalMapObjectSpace:qt&&w.normalMapType===Qd,normalMapTangentSpace:qt&&w.normalMapType===fh,metalnessMap:bt,roughnessMap:R,anisotropy:y,anisotropyMap:ht,clearcoat:H,clearcoatMap:mt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:it,dispersion:Q,iridescence:et,iridescenceMap:gt,iridescenceThicknessMap:Pt,sheen:j,sheenColorMap:Lt,sheenRoughnessMap:_t,specularMap:jt,specularColorMap:zt,specularIntensityMap:de,transmission:Mt,transmissionMap:U,thicknessMap:ot,gradientMap:Y,opaque:w.transparent===!1&&w.blending===gs&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:ut,alphaHash:dt,combine:w.combine,mapUv:Se&&_(w.map.channel),aoMapUv:L&&_(w.aoMap.channel),lightMapUv:sn&&_(w.lightMap.channel),bumpMapUv:$t&&_(w.bumpMap.channel),normalMapUv:qt&&_(w.normalMap.channel),displacementMapUv:Et&&_(w.displacementMap.channel),emissiveMapUv:fe&&_(w.emissiveMap.channel),metalnessMapUv:bt&&_(w.metalnessMap.channel),roughnessMapUv:R&&_(w.roughnessMap.channel),anisotropyMapUv:ht&&_(w.anisotropyMap.channel),clearcoatMapUv:mt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:_t&&_(w.sheenRoughnessMap.channel),specularMapUv:jt&&_(w.specularMap.channel),specularColorMapUv:zt&&_(w.specularColorMap.channel),specularIntensityMapUv:de&&_(w.specularIntensityMap.channel),transmissionMapUv:U&&_(w.transmissionMap.channel),thicknessMapUv:ot&&_(w.thicknessMap.channel),alphaMapUv:tt&&_(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(qt||y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!K.attributes.uv&&(Se||tt),fog:!!$,useFog:w.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:F.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Vt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:Se&&w.map.isVideoTexture===!0&&ee.getTransfer(w.map.colorSpace)===ae,decodeVideoTextureEmissive:fe&&w.emissiveMap.isVideoTexture===!0&&ee.getTransfer(w.emissiveMap.colorSpace)===ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ue,flipSided:w.side===Je,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ft&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&w.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function p(w){const x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)x.push(D),x.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(b(x,w),E(x,w),x.push(i.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function b(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function E(w,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){const x=m[w.type];let D;if(x){const z=Cn[x];D=Pu.clone(z.uniforms)}else D=w.uniforms;return D}function C(w,x){let D;for(let z=0,F=h.length;z<F;z++){const $=h[z];if($.cacheKey===x){D=$,++D.usedTimes;break}}return D===void 0&&(D=new ig(i,x,w,r),h.push(D)),D}function T(w){if(--w.usedTimes===0){const x=h.indexOf(w);h[x]=h[h.length-1],h.pop(),w.destroy()}}function A(w){c.remove(w)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:P}}function cg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function lg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Dl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ll(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,m,_,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),t++,p}function o(u,f,d,m,_,g){const p=a(u,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,m,_,g){const p=a(u,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||lg),n.length>1&&n.sort(f||Dl),s.length>1&&s.sort(f||Dl)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function hg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ll,i.set(n,[a])):s>=r.length?(a=new Ll,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function dg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Yt};break;case"SpotLight":e={position:new I,direction:new I,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function ug(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let fg=0;function pg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mg(i){const t=new dg,e=ug(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,r=new Me,a=new Me;function o(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,b=0,E=0,v=0,C=0,T=0,A=0;l.sort(pg);for(let w=0,x=l.length;w<x;w++){const D=l[w],z=D.color,F=D.intensity,$=D.distance,K=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*F,u+=z.g*F,f+=z.b*F;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],F);A++}else if(D.isDirectionalLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,X=e.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=D.shadow.matrix,b++}n.directional[d]=W,d++}else if(D.isSpotLight){const W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(z).multiplyScalar(F),W.distance=$,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[_]=W;const J=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,J.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[_]=J.matrix,D.castShadow){const X=e.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=K,v++}_++}else if(D.isRectAreaLight){const W=t.get(D);W.color.copy(z).multiplyScalar(F),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=W,g++}else if(D.isPointLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const J=D.shadow,X=e.get(D);X.shadowIntensity=J.intensity,X.shadowBias=J.bias,X.shadowNormalBias=J.normalBias,X.shadowRadius=J.radius,X.shadowMapSize=J.mapSize,X.shadowCameraNear=J.camera.near,X.shadowCameraFar=J.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=D.shadow.matrix,E++}n.point[m]=W,m++}else if(D.isHemisphereLight){const W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(F),W.groundColor.copy(D.groundColor).multiplyScalar(F),n.hemi[p]=W,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==E||P.numSpotShadows!==v||P.numSpotMaps!==C||P.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=v+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,P.directionalLength=d,P.pointLength=m,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=E,P.numSpotShadows=v,P.numSpotMaps=C,P.numLightProbes=A,n.version=fg++)}function c(l,h){let u=0,f=0,d=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){const E=l[p];if(E.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(E.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(E.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(E.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:n}}function Il(i){const t=new mg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function gg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Il(i),t.set(s,[o])):r>=a.length?(o=new Il(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const _g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function vg(i,t,e){let n=new rc;const s=new St,r=new St,a=new Te,o=new zu({depthPacking:Jd}),c=new Hu,l={},h=e.maxTextureSize,u={[$n]:Je,[Je]:$n,[Ue]:Ue},f=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:_g,fragmentShader:xg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Qe;m.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Xt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let p=this.type;this.render=function(T,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),x=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ci),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const F=p!==zn&&this.type===zn,$=p===zn&&this.type!==zn;for(let K=0,W=T.length;K<W;K++){const J=T[K],X=J.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const at=X.getFrameExtents();if(s.multiply(at),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,X.mapSize.y=r.y)),X.map===null||F===!0||$===!0){const wt=this.type!==zn?{minFilter:Sn,magFilter:Sn}:{};X.map!==null&&X.map.dispose(),X.map=new Ni(s.x,s.y,wt),X.map.texture.name=J.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const pt=X.getViewportCount();for(let wt=0;wt<pt;wt++){const Vt=X.getViewport(wt);a.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),z.viewport(a),X.updateMatrices(J,wt),n=X.getFrustum(),v(A,P,X.camera,J,this.type)}X.isPointLightShadow!==!0&&this.type===zn&&b(X,P),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,x,D)};function b(T,A){const P=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ni(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,P,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,P,d,_,null)}function E(T,A,P,w){let x=null;const D=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)x=D;else if(x=P.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=x.uuid,F=A.uuid;let $=l[z];$===void 0&&($={},l[z]=$);let K=$[F];K===void 0&&(K=x.clone(),$[F]=K,A.addEventListener("dispose",C)),x=K}if(x.visible=A.visible,x.wireframe=A.wireframe,w===zn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:u[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const z=i.properties.get(x);z.light=P}return x}function v(T,A,P,w,x){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===zn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const F=t.update(T),$=T.material;if(Array.isArray($)){const K=F.groups;for(let W=0,J=K.length;W<J;W++){const X=K[W],at=$[X.materialIndex];if(at&&at.visible){const pt=E(T,at,w,x);T.onBeforeShadow(i,T,A,P,F,pt,X),i.renderBufferDirect(P,null,F,pt,T,X),T.onAfterShadow(i,T,A,P,F,pt,X)}}}else if($.visible){const K=E(T,$,w,x);T.onBeforeShadow(i,T,A,P,F,K,null),i.renderBufferDirect(P,null,F,K,T,null),T.onAfterShadow(i,T,A,P,F,K,null)}}const z=T.children;for(let F=0,$=z.length;F<$;F++)v(z[F],A,P,w,x)}function C(T){T.target.removeEventListener("dispose",C);for(const P in l){const w=l[P],x=T.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}const yg={[io]:so,[ro]:co,[ao]:lo,[Ss]:oo,[so]:io,[co]:ro,[lo]:ao,[oo]:Ss};function Mg(i,t){function e(){let U=!1;const ot=new Te;let Y=null;const tt=new Te(0,0,0,0);return{setMask:function(ut){Y!==ut&&!U&&(i.colorMask(ut,ut,ut,ut),Y=ut)},setLocked:function(ut){U=ut},setClear:function(ut,dt,Ft,be,Fe){Fe===!0&&(ut*=be,dt*=be,Ft*=be),ot.set(ut,dt,Ft,be),tt.equals(ot)===!1&&(i.clearColor(ut,dt,Ft,be),tt.copy(ot))},reset:function(){U=!1,Y=null,tt.set(-1,0,0,0)}}}function n(){let U=!1,ot=!1,Y=null,tt=null,ut=null;return{setReversed:function(dt){if(ot!==dt){const Ft=t.get("EXT_clip_control");ot?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const be=ut;ut=null,this.setClear(be)}ot=dt},getReversed:function(){return ot},setTest:function(dt){dt?lt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(dt){Y!==dt&&!U&&(i.depthMask(dt),Y=dt)},setFunc:function(dt){if(ot&&(dt=yg[dt]),tt!==dt){switch(dt){case io:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case ro:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case oo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=dt}},setLocked:function(dt){U=dt},setClear:function(dt){ut!==dt&&(ot&&(dt=1-dt),i.clearDepth(dt),ut=dt)},reset:function(){U=!1,Y=null,tt=null,ut=null,ot=!1}}}function s(){let U=!1,ot=null,Y=null,tt=null,ut=null,dt=null,Ft=null,be=null,Fe=null;return{setTest:function(re){U||(re?lt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(re){ot!==re&&!U&&(i.stencilMask(re),ot=re)},setFunc:function(re,un,Un){(Y!==re||tt!==un||ut!==Un)&&(i.stencilFunc(re,un,Un),Y=re,tt=un,ut=Un)},setOp:function(re,un,Un){(dt!==re||Ft!==un||be!==Un)&&(i.stencilOp(re,un,Un),dt=re,Ft=un,be=Un)},setLocked:function(re){U=re},setClear:function(re){Fe!==re&&(i.clearStencil(re),Fe=re)},reset:function(){U=!1,ot=null,Y=null,tt=null,ut=null,dt=null,Ft=null,be=null,Fe=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,b=null,E=null,v=null,C=null,T=null,A=new Yt(0,0,0),P=0,w=!1,x=null,D=null,z=null,F=null,$=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=J>=2);let at=null,pt={};const wt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),he=new Te().fromArray(wt),Z=new Te().fromArray(Vt);function st(U,ot,Y,tt){const ut=new Uint8Array(4),dt=i.createTexture();i.bindTexture(U,dt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<Y;Ft++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(ot+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return dt}const vt={};vt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Ss),$t(!1),qt(Dc),lt(i.CULL_FACE),L(ci);function lt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Dt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ut(U,ot){return u[U]!==ot?(i.bindFramebuffer(U,ot),u[U]=ot,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ot),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function Gt(U,ot){let Y=d,tt=!1;if(U){Y=f.get(ot),Y===void 0&&(Y=[],f.set(ot,Y));const ut=U.textures;if(Y.length!==ut.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ft=ut.length;dt<Ft;dt++)Y[dt]=i.COLOR_ATTACHMENT0+dt;Y.length=ut.length,tt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,tt=!0);tt&&i.drawBuffers(Y)}function Se(U){return m!==U?(i.useProgram(U),m=U,!0):!1}const Kt={[Ti]:i.FUNC_ADD,[wd]:i.FUNC_SUBTRACT,[Ed]:i.FUNC_REVERSE_SUBTRACT};Kt[Td]=i.MIN,Kt[Ad]=i.MAX;const Ae={[Rd]:i.ZERO,[Cd]:i.ONE,[Pd]:i.SRC_COLOR,[eo]:i.SRC_ALPHA,[Nd]:i.SRC_ALPHA_SATURATE,[Ud]:i.DST_COLOR,[Ld]:i.DST_ALPHA,[Dd]:i.ONE_MINUS_SRC_COLOR,[no]:i.ONE_MINUS_SRC_ALPHA,[kd]:i.ONE_MINUS_DST_COLOR,[Id]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[Od]:i.ONE_MINUS_CONSTANT_COLOR,[Bd]:i.CONSTANT_ALPHA,[zd]:i.ONE_MINUS_CONSTANT_ALPHA};function L(U,ot,Y,tt,ut,dt,Ft,be,Fe,re){if(U===ci){_===!0&&(Dt(i.BLEND),_=!1);return}if(_===!1&&(lt(i.BLEND),_=!0),U!==bd){if(U!==g||re!==w){if((p!==Ti||v!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,v=Ti),re)switch(U){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,E=null,C=null,T=null,A.set(0,0,0),P=0,g=U,w=re}return}ut=ut||ot,dt=dt||Y,Ft=Ft||tt,(ot!==p||ut!==v)&&(i.blendEquationSeparate(Kt[ot],Kt[ut]),p=ot,v=ut),(Y!==b||tt!==E||dt!==C||Ft!==T)&&(i.blendFuncSeparate(Ae[Y],Ae[tt],Ae[dt],Ae[Ft]),b=Y,E=tt,C=dt,T=Ft),(be.equals(A)===!1||Fe!==P)&&(i.blendColor(be.r,be.g,be.b,Fe),A.copy(be),P=Fe),g=U,w=!1}function sn(U,ot){U.side===Ue?Dt(i.CULL_FACE):lt(i.CULL_FACE);let Y=U.side===Je;ot&&(Y=!Y),$t(Y),U.blending===gs&&U.transparent===!1?L(ci):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const tt=U.stencilWrite;o.setTest(tt),tt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(U){x!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),x=U)}function qt(U){U!==Md?(lt(i.CULL_FACE),U!==D&&(U===Dc?i.cullFace(i.BACK):U===Sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),D=U}function Et(U){U!==z&&(W&&i.lineWidth(U),z=U)}function fe(U,ot,Y){U?(lt(i.POLYGON_OFFSET_FILL),(F!==ot||$!==Y)&&(i.polygonOffset(ot,Y),F=ot,$=Y)):Dt(i.POLYGON_OFFSET_FILL)}function bt(U){U?lt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function R(U){U===void 0&&(U=i.TEXTURE0+K-1),at!==U&&(i.activeTexture(U),at=U)}function y(U,ot,Y){Y===void 0&&(at===null?Y=i.TEXTURE0+K-1:Y=at);let tt=pt[Y];tt===void 0&&(tt={type:void 0,texture:void 0},pt[Y]=tt),(tt.type!==U||tt.texture!==ot)&&(at!==Y&&(i.activeTexture(Y),at=Y),i.bindTexture(U,ot||vt[U]),tt.type=U,tt.texture=ot)}function H(){const U=pt[at];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(U){he.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),he.copy(U))}function _t(U){Z.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function jt(U,ot){let Y=l.get(ot);Y===void 0&&(Y=new WeakMap,l.set(ot,Y));let tt=Y.get(U);tt===void 0&&(tt=i.getUniformBlockIndex(ot,U.name),Y.set(U,tt))}function zt(U,ot){const tt=l.get(ot).get(U);c.get(ot)!==tt&&(i.uniformBlockBinding(ot,tt,U.__bindingPointIndex),c.set(ot,tt))}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,pt={},u={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,b=null,E=null,v=null,C=null,T=null,A=new Yt(0,0,0),P=0,w=!1,x=null,D=null,z=null,F=null,$=null,he.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Dt,bindFramebuffer:Ut,drawBuffers:Gt,useProgram:Se,setBlending:L,setMaterial:sn,setFlipSided:$t,setCullFace:qt,setLineWidth:Et,setPolygonOffset:fe,setScissorTest:bt,activeTexture:R,bindTexture:y,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:et,texImage2D:gt,texImage3D:Pt,updateUBOMapping:jt,uniformBlockBinding:zt,texStorage2D:Zt,texStorage3D:it,texSubImage2D:j,texSubImage3D:Mt,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Lt,viewport:_t,reset:de}}function Sg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new St,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return d?new OffscreenCanvas(R,y):jr("canvas")}function _(R,y,H){let Q=1;const et=bt(R);if((et.width>H||et.height>H)&&(Q=H/Math.max(et.width,et.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const j=Math.floor(Q*et.width),Mt=Math.floor(Q*et.height);u===void 0&&(u=m(j,Mt));const ht=y?m(j,Mt):u;return ht.width=j,ht.height=Mt,ht.getContext("2d").drawImage(R,0,0,j,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+j+"x"+Mt+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,y,H,Q,et=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=y;if(y===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),y===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),y===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),y===i.RGBA){const Mt=et?$r:ee.getTransfer(Q);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=Mt===ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(R,y){let H;return R?y===null||y===ki||y===Es?H=i.DEPTH24_STENCIL8:y===Vn?H=i.DEPTH32F_STENCIL8:y===Qs&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ki||y===Es?H=i.DEPTH_COMPONENT24:y===Vn?H=i.DEPTH_COMPONENT32F:y===Qs&&(H=i.DEPTH_COMPONENT16),H}function C(R,y){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Sn&&R.minFilter!==Dn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function T(R){const y=R.target;y.removeEventListener("dispose",T),P(y),y.isVideoTexture&&h.delete(y)}function A(R){const y=R.target;y.removeEventListener("dispose",A),x(y)}function P(R){const y=n.get(R);if(y.__webglInit===void 0)return;const H=R.source,Q=f.get(H);if(Q){const et=Q[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&w(R),Object.keys(Q).length===0&&f.delete(H)}n.remove(R)}function w(R){const y=n.get(R);i.deleteTexture(y.__webglTexture);const H=R.source,Q=f.get(H);delete Q[y.__cacheKey],a.memory.textures--}function x(R){const y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let et=0;et<y.__webglFramebuffer[Q].length;et++)i.deleteFramebuffer(y.__webglFramebuffer[Q][et]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const H=R.textures;for(let Q=0,et=H.length;Q<et;Q++){const j=n.get(H[Q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(H[Q])}n.remove(R)}let D=0;function z(){D=0}function F(){const R=D;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function $(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function K(R,y){const H=n.get(R);if(R.isVideoTexture&&Et(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,R,y);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function W(R,y){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Z(H,R,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function J(R,y){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Z(H,R,y);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function X(R,y){const H=n.get(R);if(R.version>0&&H.__version!==R.version){st(H,R,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}const at={[Yr]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[fo]:i.MIRRORED_REPEAT},pt={[Sn]:i.NEAREST,[Kd]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[pa]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},wt={[tu]:i.NEVER,[au]:i.ALWAYS,[eu]:i.LESS,[ph]:i.LEQUAL,[nu]:i.EQUAL,[ru]:i.GEQUAL,[iu]:i.GREATER,[su]:i.NOTEQUAL};function Vt(R,y){if(y.type===Vn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Dn||y.magFilter===pa||y.magFilter===hr||y.magFilter===Pi||y.minFilter===Dn||y.minFilter===pa||y.minFilter===hr||y.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,at[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,at[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,at[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,pt[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,pt[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,wt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Sn||y.minFilter!==hr&&y.minFilter!==Pi||y.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function he(R,y){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",T));const Q=y.source;let et=f.get(Q);et===void 0&&(et={},f.set(Q,et));const j=$(y);if(j!==R.__cacheKey){et[j]===void 0&&(et[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[j].usedTimes++;const Mt=et[R.__cacheKey];Mt!==void 0&&(et[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&w(y)),R.__cacheKey=j,R.__webglTexture=et[j].texture}return H}function Z(R,y,H){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);const et=he(R,y),j=y.source;e.bindTexture(Q,R.__webglTexture,i.TEXTURE0+H);const Mt=n.get(j);if(j.version!==Mt.__version||et===!0){e.activeTexture(i.TEXTURE0+H);const ht=ee.getPrimaries(ee.workingColorSpace),mt=y.colorSpace===oi?null:ee.getPrimaries(y.colorSpace),Zt=y.colorSpace===oi||ht===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let it=_(y.image,!1,s.maxTextureSize);it=fe(y,it);const gt=r.convert(y.format,y.colorSpace),Pt=r.convert(y.type);let Lt=E(y.internalFormat,gt,Pt,y.colorSpace,y.isVideoTexture);Vt(Q,y);let _t;const jt=y.mipmaps,zt=y.isVideoTexture!==!0,de=Mt.__version===void 0||et===!0,U=j.dataReady,ot=C(y,it);if(y.isDepthTexture)Lt=v(y.format===Ts,y.type),de&&(zt?e.texStorage2D(i.TEXTURE_2D,1,Lt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Lt,it.width,it.height,0,gt,Pt,null));else if(y.isDataTexture)if(jt.length>0){zt&&de&&e.texStorage2D(i.TEXTURE_2D,ot,Lt,jt[0].width,jt[0].height);for(let Y=0,tt=jt.length;Y<tt;Y++)_t=jt[Y],zt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,gt,Pt,_t.data):e.texImage2D(i.TEXTURE_2D,Y,Lt,_t.width,_t.height,0,gt,Pt,_t.data);y.generateMipmaps=!1}else zt?(de&&e.texStorage2D(i.TEXTURE_2D,ot,Lt,it.width,it.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,gt,Pt,it.data)):e.texImage2D(i.TEXTURE_2D,0,Lt,it.width,it.height,0,gt,Pt,it.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){zt&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Lt,jt[0].width,jt[0].height,it.depth);for(let Y=0,tt=jt.length;Y<tt;Y++)if(_t=jt[Y],y.format!==vn)if(gt!==null)if(zt){if(U)if(y.layerUpdates.size>0){const ut=ll(_t.width,_t.height,y.format,y.type);for(const dt of y.layerUpdates){const Ft=_t.data.subarray(dt*ut/_t.data.BYTES_PER_ELEMENT,(dt+1)*ut/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,dt,_t.width,_t.height,1,gt,Ft)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,it.depth,gt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Lt,_t.width,_t.height,it.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,_t.width,_t.height,it.depth,gt,Pt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Lt,_t.width,_t.height,it.depth,0,gt,Pt,_t.data)}else{zt&&de&&e.texStorage2D(i.TEXTURE_2D,ot,Lt,jt[0].width,jt[0].height);for(let Y=0,tt=jt.length;Y<tt;Y++)_t=jt[Y],y.format!==vn?gt!==null?zt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,gt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Lt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,_t.width,_t.height,gt,Pt,_t.data):e.texImage2D(i.TEXTURE_2D,Y,Lt,_t.width,_t.height,0,gt,Pt,_t.data)}else if(y.isDataArrayTexture)if(zt){if(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Lt,it.width,it.height,it.depth),U)if(y.layerUpdates.size>0){const Y=ll(it.width,it.height,y.format,y.type);for(const tt of y.layerUpdates){const ut=it.data.subarray(tt*Y/it.data.BYTES_PER_ELEMENT,(tt+1)*Y/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,it.width,it.height,1,gt,Pt,ut)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,Pt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,it.width,it.height,it.depth,0,gt,Pt,it.data);else if(y.isData3DTexture)zt?(de&&e.texStorage3D(i.TEXTURE_3D,ot,Lt,it.width,it.height,it.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,Pt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,it.width,it.height,it.depth,0,gt,Pt,it.data);else if(y.isFramebufferTexture){if(de)if(zt)e.texStorage2D(i.TEXTURE_2D,ot,Lt,it.width,it.height);else{let Y=it.width,tt=it.height;for(let ut=0;ut<ot;ut++)e.texImage2D(i.TEXTURE_2D,ut,Lt,Y,tt,0,gt,Pt,null),Y>>=1,tt>>=1}}else if(jt.length>0){if(zt&&de){const Y=bt(jt[0]);e.texStorage2D(i.TEXTURE_2D,ot,Lt,Y.width,Y.height)}for(let Y=0,tt=jt.length;Y<tt;Y++)_t=jt[Y],zt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,gt,Pt,_t):e.texImage2D(i.TEXTURE_2D,Y,Lt,gt,Pt,_t);y.generateMipmaps=!1}else if(zt){if(de){const Y=bt(it);e.texStorage2D(i.TEXTURE_2D,ot,Lt,Y.width,Y.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Pt,it)}else e.texImage2D(i.TEXTURE_2D,0,Lt,gt,Pt,it);g(y)&&p(Q),Mt.__version=j.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function st(R,y,H){if(y.image.length!==6)return;const Q=he(R,y),et=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const j=n.get(et);if(et.version!==j.__version||Q===!0){e.activeTexture(i.TEXTURE0+H);const Mt=ee.getPrimaries(ee.workingColorSpace),ht=y.colorSpace===oi?null:ee.getPrimaries(y.colorSpace),mt=y.colorSpace===oi||Mt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Zt=y.isCompressedTexture||y.image[0].isCompressedTexture,it=y.image[0]&&y.image[0].isDataTexture,gt=[];for(let tt=0;tt<6;tt++)!Zt&&!it?gt[tt]=_(y.image[tt],!0,s.maxCubemapSize):gt[tt]=it?y.image[tt].image:y.image[tt],gt[tt]=fe(y,gt[tt]);const Pt=gt[0],Lt=r.convert(y.format,y.colorSpace),_t=r.convert(y.type),jt=E(y.internalFormat,Lt,_t,y.colorSpace),zt=y.isVideoTexture!==!0,de=j.__version===void 0||Q===!0,U=et.dataReady;let ot=C(y,Pt);Vt(i.TEXTURE_CUBE_MAP,y);let Y;if(Zt){zt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,jt,Pt.width,Pt.height);for(let tt=0;tt<6;tt++){Y=gt[tt].mipmaps;for(let ut=0;ut<Y.length;ut++){const dt=Y[ut];y.format!==vn?Lt!==null?zt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut,0,0,dt.width,dt.height,Lt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut,jt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut,0,0,dt.width,dt.height,Lt,_t,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut,jt,dt.width,dt.height,0,Lt,_t,dt.data)}}}else{if(Y=y.mipmaps,zt&&de){Y.length>0&&ot++;const tt=bt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,jt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(it){zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,gt[tt].width,gt[tt].height,Lt,_t,gt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,jt,gt[tt].width,gt[tt].height,0,Lt,_t,gt[tt].data);for(let ut=0;ut<Y.length;ut++){const Ft=Y[ut].image[tt].image;zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut+1,0,0,Ft.width,Ft.height,Lt,_t,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut+1,jt,Ft.width,Ft.height,0,Lt,_t,Ft.data)}}else{zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Lt,_t,gt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,jt,Lt,_t,gt[tt]);for(let ut=0;ut<Y.length;ut++){const dt=Y[ut];zt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut+1,0,0,Lt,_t,dt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ut+1,jt,Lt,_t,dt.image[tt])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),j.__version=et.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function vt(R,y,H,Q,et,j){const Mt=r.convert(H.format,H.colorSpace),ht=r.convert(H.type),mt=E(H.internalFormat,Mt,ht,H.colorSpace),Zt=n.get(y),it=n.get(H);if(it.__renderTarget=y,!Zt.__hasExternalTextures){const gt=Math.max(1,y.width>>j),Pt=Math.max(1,y.height>>j);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,j,mt,gt,Pt,y.depth,0,Mt,ht,null):e.texImage2D(et,j,mt,gt,Pt,0,Mt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),qt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,et,it.__webglTexture,0,$t(y)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,et,it.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(R,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){const Q=y.depthTexture,et=Q&&Q.isDepthTexture?Q.type:null,j=v(y.stencilBuffer,et),Mt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=$t(y);qt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,j,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,R)}else{const Q=y.textures;for(let et=0;et<Q.length;et++){const j=Q[et],Mt=r.convert(j.format,j.colorSpace),ht=r.convert(j.type),mt=E(j.internalFormat,Mt,ht,j.colorSpace),Zt=$t(y);H&&qt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,mt,y.width,y.height):qt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,mt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,mt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const et=Q.__webglTexture,j=$t(y);if(y.depthTexture.format===_s)qt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(y.depthTexture.format===Ts)qt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ut(R){const y=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const Q=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){const et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",et)};Q.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=Q}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Dt(y.__webglFramebuffer,R)}else if(H){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),lt(y.__webglDepthbuffer[Q],R,!1);else{const et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),lt(y.__webglDepthbuffer,R,!1);else{const Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(R,y,H){const Q=n.get(R);y!==void 0&&vt(Q.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ut(R)}function Se(R){const y=R.texture,H=n.get(R),Q=n.get(y);R.addEventListener("dispose",A);const et=R.textures,j=R.isWebGLCubeRenderTarget===!0,Mt=et.length>1;if(Mt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,a.memory.textures++),j){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let mt=0;mt<y.mipmaps.length;mt++)H.__webglFramebuffer[ht][mt]=i.createFramebuffer()}else H.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)H.__webglFramebuffer[ht]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ht=0,mt=et.length;ht<mt;ht++){const Zt=n.get(et[ht]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&qt(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){const mt=et[ht];H.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);const Zt=r.convert(mt.format,mt.colorSpace),it=r.convert(mt.type),gt=E(mt.internalFormat,Zt,it,mt.colorSpace,R.isXRRenderTarget===!0),Pt=$t(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,gt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0)for(let mt=0;mt<y.mipmaps.length;mt++)vt(H.__webglFramebuffer[ht][mt],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else vt(H.__webglFramebuffer[ht],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ht=0,mt=et.length;ht<mt;ht++){const Zt=et[ht],it=n.get(Zt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),Vt(i.TEXTURE_2D,Zt),vt(H.__webglFramebuffer,R,Zt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),g(Zt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,Q.__webglTexture),Vt(ht,y),y.mipmaps&&y.mipmaps.length>0)for(let mt=0;mt<y.mipmaps.length;mt++)vt(H.__webglFramebuffer[mt],R,y,i.COLOR_ATTACHMENT0,ht,mt);else vt(H.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,ht,0);g(y)&&p(ht),e.unbindTexture()}R.depthBuffer&&Ut(R)}function Kt(R){const y=R.textures;for(let H=0,Q=y.length;H<Q;H++){const et=y[H];if(g(et)){const j=b(R),Mt=n.get(et).__webglTexture;e.bindTexture(j,Mt),p(j),e.unbindTexture()}}}const Ae=[],L=[];function sn(R){if(R.samples>0){if(qt(R)===!1){const y=R.textures,H=R.width,Q=R.height;let et=i.COLOR_BUFFER_BIT;const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(R),ht=y.length>1;if(ht)for(let mt=0;mt<y.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let mt=0;mt<y.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[mt]);const Zt=n.get(y[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,H,Q,0,0,H,Q,et,i.NEAREST),c===!0&&(Ae.length=0,L.length=0,Ae.push(i.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ae.push(j),L.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<y.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[mt]);const Zt=n.get(y[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function $t(R){return Math.min(s.maxSamples,R.samples)}function qt(R){const y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Et(R){const y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function fe(R,y){const H=R.colorSpace,Q=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==As&&H!==oi&&(ee.getTransfer(H)===ae?(Q!==vn||et!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=X,this.rebindTextures=Gt,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Kt,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=qt}function bg(i,t){function e(n,s=oi){let r;const a=ee.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===ir)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===oh)return i.RGB;if(n===vn)return i.RGBA;if(n===ch)return i.LUMINANCE;if(n===lh)return i.LUMINANCE_ALPHA;if(n===_s)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===hh)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===dh)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===Nr||n===Fr||n===Or||n===Br)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===po||n===mo||n===go||n===_o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xo||n===vo||n===yo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xo||n===vo)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mo||n===So||n===bo||n===wo||n===Eo||n===To||n===Ao||n===Ro||n===Co||n===Po||n===Do||n===Lo||n===Io||n===Uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===So)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===To)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Co)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Io)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zr||n===ko||n===No)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zr)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===Fo||n===Oo||n===Bo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const wg={type:"move"};class Wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Ag{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ye,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new di({vertexShader:Eg,fragmentShader:Tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new rr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rg extends Bi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null;const _=new Ag,g=e.getContextAttributes();let p=null,b=null;const E=[],v=[],C=new St;let T=null;const A=new ln;A.viewport=new Te;const P=new ln;P.viewport=new Te;const w=[A,P],x=new Xu;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=E[Z];return st===void 0&&(st=new Wa,E[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=E[Z];return st===void 0&&(st=new Wa,E[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=E[Z];return st===void 0&&(st=new Wa,E[Z]=st),st.getHandSpace()};function F(Z){const st=v.indexOf(Z.inputSource);if(st===-1)return;const vt=E[st];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,l||a),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function $(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<E.length;Z++){const st=v[Z];st!==null&&(v[Z]=null,E[Z].disconnect(st))}D=null,z=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,b=null,he.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",$),s.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let vt=null,lt=null,Dt=null;g.depth&&(Dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=g.stencil?Ts:_s,lt=g.stencil?Es:ki);const Ut={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Ni(f.textureWidth,f.textureHeight,{format:vn,type:qn,depthTexture:new Th(f.textureWidth,f.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const vt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ni(d.framebufferWidth,d.framebufferHeight,{format:vn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(Z){for(let st=0;st<Z.removed.length;st++){const vt=Z.removed[st],lt=v.indexOf(vt);lt>=0&&(v[lt]=null,E[lt].disconnect(vt))}for(let st=0;st<Z.added.length;st++){const vt=Z.added[st];let lt=v.indexOf(vt);if(lt===-1){for(let Ut=0;Ut<E.length;Ut++)if(Ut>=v.length){v.push(vt),lt=Ut;break}else if(v[Ut]===null){v[Ut]=vt,lt=Ut;break}if(lt===-1)break}const Dt=E[lt];Dt&&Dt.connect(vt)}}const W=new I,J=new I;function X(Z,st,vt){W.setFromMatrixPosition(st.matrixWorld),J.setFromMatrixPosition(vt.matrixWorld);const lt=W.distanceTo(J),Dt=st.projectionMatrix.elements,Ut=vt.projectionMatrix.elements,Gt=Dt[14]/(Dt[10]-1),Se=Dt[14]/(Dt[10]+1),Kt=(Dt[9]+1)/Dt[5],Ae=(Dt[9]-1)/Dt[5],L=(Dt[8]-1)/Dt[0],sn=(Ut[8]+1)/Ut[0],$t=Gt*L,qt=Gt*sn,Et=lt/(-L+sn),fe=Et*-L;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(fe),Z.translateZ(Et),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Dt[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const bt=Gt+Et,R=Se+Et,y=$t-fe,H=qt+(lt-fe),Q=Kt*Se/R*bt,et=Ae*Se/R*bt;Z.projectionMatrix.makePerspective(y,H,Q,et,bt,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function at(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let st=Z.near,vt=Z.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(vt=_.depthFar)),x.near=P.near=A.near=st,x.far=P.far=A.far=vt,(D!==x.near||z!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),D=x.near,z=x.far),A.layers.mask=Z.layers.mask|2,P.layers.mask=Z.layers.mask|4,x.layers.mask=A.layers.mask|P.layers.mask;const lt=Z.parent,Dt=x.cameras;at(x,lt);for(let Ut=0;Ut<Dt.length;Ut++)at(Dt[Ut],lt);Dt.length===2?X(x,A,P):x.projectionMatrix.copy(A.projectionMatrix),pt(Z,x,lt)};function pt(Z,st,vt){vt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ho*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let wt=null;function Vt(Z,st){if(h=st.getViewerPose(l||a),m=st,h!==null){const vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let lt=!1;vt.length!==x.cameras.length&&(x.cameras.length=0,lt=!0);for(let Ut=0;Ut<vt.length;Ut++){const Gt=vt[Ut];let Se=null;if(d!==null)Se=d.getViewport(Gt);else{const Ae=u.getViewSubImage(f,Gt);Se=Ae.viewport,Ut===0&&(t.setRenderTargetTextures(b,Ae.colorTexture,f.ignoreDepthValues?void 0:Ae.depthStencilTexture),t.setRenderTarget(b))}let Kt=w[Ut];Kt===void 0&&(Kt=new ln,Kt.layers.enable(Ut),Kt.viewport=new Te,w[Ut]=Kt),Kt.matrix.fromArray(Gt.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Gt.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(Se.x,Se.y,Se.width,Se.height),Ut===0&&(x.matrix.copy(Kt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),lt===!0&&x.cameras.push(Kt)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const Ut=u.getDepthInformation(vt[0]);Ut&&Ut.isValid&&Ut.texture&&_.init(t,Ut,s.renderState)}}for(let vt=0;vt<E.length;vt++){const lt=v[vt],Dt=E[vt];lt!==null&&Dt!==void 0&&Dt.update(lt,st,l||a)}wt&&wt(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}const he=new Ch;he.setAnimationLoop(Vt),this.setAnimationLoop=function(Z){wt=Z},this.dispose=function(){}}}const yi=new dn,Cg=new Me;function Pg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Mh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,E,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,b,E):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=t.get(p),E=b.envMap,v=b.envMapRotation;E&&(g.envMap.value=E,yi.copy(v),yi.x*=-1,yi.y*=-1,yi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),g.envMapRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(yi)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=E*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,E){const v=E.program;n.uniformBlockBinding(b,v)}function l(b,E){let v=s[b.id];v===void 0&&(m(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",g));const C=E.program;n.updateUBOMapping(b,C);const T=t.render.frame;r[b.id]!==T&&(f(b),r[b.id]=T)}function h(b){const E=u();b.__bindingPointIndex=E;const v=i.createBuffer(),C=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,v),v}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const E=s[b.id],v=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,A=v.length;T<A;T++){const P=Array.isArray(v[T])?v[T]:[v[T]];for(let w=0,x=P.length;w<x;w++){const D=P[w];if(d(D,T,w,C)===!0){const z=D.__offset,F=Array.isArray(D.value)?D.value:[D.value];let $=0;for(let K=0;K<F.length;K++){const W=F[K],J=_(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,z+$,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,$),$+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,E,v,C){const T=b.value,A=E+"_"+v;if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:C[A]=T.clone(),!0;{const P=C[A];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return C[A]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function m(b){const E=b.uniforms;let v=0;const C=16;for(let A=0,P=E.length;A<P;A++){const w=Array.isArray(E[A])?E[A]:[E[A]];for(let x=0,D=w.length;x<D;x++){const z=w[x],F=Array.isArray(z.value)?z.value:[z.value];for(let $=0,K=F.length;$<K;$++){const W=F[$],J=_(W),X=v%C,at=X%J.boundary,pt=X+at;v+=at,pt!==0&&C-pt<J.storage&&(v+=C-pt),z.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=J.storage}}}const T=v%C;return T>0&&(v+=C-T),b.__size=v,b.__cache={},this}function _(b){const E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=48,E.storage=48):b.isMatrix4?(E.boundary=64,E.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),E}function g(b){const E=b.target;E.removeEventListener("dispose",g);const v=a.indexOf(E.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Lg{constructor(t={}){const{canvas:e=lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const b=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=li,this.toneMappingExposure=1;const v=this;let C=!1,T=0,A=0,P=null,w=-1,x=null;const D=new Te,z=new Te;let F=null;const $=new Yt(0);let K=0,W=e.width,J=e.height,X=1,at=null,pt=null;const wt=new Te(0,0,W,J),Vt=new Te(0,0,W,J);let he=!1;const Z=new rc;let st=!1,vt=!1;this.transmissionResolutionScale=1;const lt=new Me,Dt=new Me,Ut=new I,Gt=new Te,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function Ae(){return P===null?X:1}let L=n;function sn(M,k){return e.getContext(M,k)}try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qo}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",dt,!1),L===null){const k="webgl2";if(L=sn(k,M),L===null)throw sn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let $t,qt,Et,fe,bt,R,y,H,Q,et,j,Mt,ht,mt,Zt,it,gt,Pt,Lt,_t,jt,zt,de,U;function ot(){$t=new Hm(L),$t.init(),zt=new bg(L,$t),qt=new km(L,$t,t,zt),Et=new Mg(L,$t),qt.reverseDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),fe=new Wm(L),bt=new cg,R=new Sg(L,$t,Et,bt,qt,zt,fe),y=new Fm(v),H=new zm(v),Q=new Ku(L),de=new Im(L,Q),et=new Vm(L,Q,fe,de),j=new Ym(L,et,Q,fe),Lt=new Xm(L,qt,R),it=new Nm(bt),Mt=new og(v,y,H,$t,qt,de,it),ht=new Pg(v,bt),mt=new hg,Zt=new gg($t),Pt=new Lm(v,y,H,Et,j,d,c),gt=new vg(v,j,qt),U=new Dg(L,fe,qt,Et),_t=new Um(L,$t,fe),jt=new Gm(L,$t,fe),fe.programs=Mt.programs,v.capabilities=qt,v.extensions=$t,v.properties=bt,v.renderLists=mt,v.shadowMap=gt,v.state=Et,v.info=fe}ot();const Y=new Rg(v,L);this.xr=Y,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const M=$t.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=$t.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(M){M!==void 0&&(X=M,this.setSize(W,J,!1))},this.getSize=function(M){return M.set(W,J)},this.setSize=function(M,k,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=M,J=k,e.width=Math.floor(M*X),e.height=Math.floor(k*X),V===!0&&(e.style.width=M+"px",e.style.height=k+"px"),this.setViewport(0,0,M,k)},this.getDrawingBufferSize=function(M){return M.set(W*X,J*X).floor()},this.setDrawingBufferSize=function(M,k,V){W=M,J=k,X=V,e.width=Math.floor(M*V),e.height=Math.floor(k*V),this.setViewport(0,0,M,k)},this.getCurrentViewport=function(M){return M.copy(D)},this.getViewport=function(M){return M.copy(wt)},this.setViewport=function(M,k,V,G){M.isVector4?wt.set(M.x,M.y,M.z,M.w):wt.set(M,k,V,G),Et.viewport(D.copy(wt).multiplyScalar(X).round())},this.getScissor=function(M){return M.copy(Vt)},this.setScissor=function(M,k,V,G){M.isVector4?Vt.set(M.x,M.y,M.z,M.w):Vt.set(M,k,V,G),Et.scissor(z.copy(Vt).multiplyScalar(X).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(M){Et.setScissorTest(he=M)},this.setOpaqueSort=function(M){at=M},this.setTransparentSort=function(M){pt=M},this.getClearColor=function(M){return M.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(M=!0,k=!0,V=!0){let G=0;if(M){let N=!1;if(P!==null){const nt=P.texture.format;N=nt===tc||nt===Qo||nt===Jo}if(N){const nt=P.texture.type,ct=nt===qn||nt===ki||nt===Qs||nt===Es||nt===Ko||nt===Zo,ft=Pt.getClearColor(),xt=Pt.getClearAlpha(),It=ft.r,kt=ft.g,At=ft.b;ct?(m[0]=It,m[1]=kt,m[2]=At,m[3]=xt,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=It,_[1]=kt,_[2]=At,_[3]=xt,L.clearBufferiv(L.COLOR,0,_))}else G|=L.COLOR_BUFFER_BIT}k&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Pt.dispose(),mt.dispose(),Zt.dispose(),bt.dispose(),y.dispose(),H.dispose(),j.dispose(),de.dispose(),U.dispose(),Mt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",xc),Y.removeEventListener("sessionend",vc),fi.stop()};function tt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const M=fe.autoReset,k=gt.enabled,V=gt.autoUpdate,G=gt.needsUpdate,N=gt.type;ot(),fe.autoReset=M,gt.enabled=k,gt.autoUpdate=V,gt.needsUpdate=G,gt.type=N}function dt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ft(M){const k=M.target;k.removeEventListener("dispose",Ft),be(k)}function be(M){Fe(M),bt.remove(M)}function Fe(M){const k=bt.get(M).programs;k!==void 0&&(k.forEach(function(V){Mt.releaseProgram(V)}),M.isShaderMaterial&&Mt.releaseShaderCache(M))}this.renderBufferDirect=function(M,k,V,G,N,nt){k===null&&(k=Se);const ct=N.isMesh&&N.matrixWorld.determinant()<0,ft=ed(M,k,V,G,N);Et.setMaterial(G,ct);let xt=V.index,It=1;if(G.wireframe===!0){if(xt=et.getWireframeAttribute(V),xt===void 0)return;It=2}const kt=V.drawRange,At=V.attributes.position;let Jt=kt.start*It,ie=(kt.start+kt.count)*It;nt!==null&&(Jt=Math.max(Jt,nt.start*It),ie=Math.min(ie,(nt.start+nt.count)*It)),xt!==null?(Jt=Math.max(Jt,0),ie=Math.min(ie,xt.count)):At!=null&&(Jt=Math.max(Jt,0),ie=Math.min(ie,At.count));const Re=ie-Jt;if(Re<0||Re===1/0)return;de.setup(N,G,ft,V,xt);let we,te=_t;if(xt!==null&&(we=Q.get(xt),te=jt,te.setIndex(we)),N.isMesh)G.wireframe===!0?(Et.setLineWidth(G.wireframeLinewidth*Ae()),te.setMode(L.LINES)):te.setMode(L.TRIANGLES);else if(N.isLine){let Ct=G.linewidth;Ct===void 0&&(Ct=1),Et.setLineWidth(Ct*Ae()),N.isLineSegments?te.setMode(L.LINES):N.isLineLoop?te.setMode(L.LINE_LOOP):te.setMode(L.LINE_STRIP)}else N.isPoints?te.setMode(L.POINTS):N.isSprite&&te.setMode(L.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)te.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))te.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ct=N._multiDrawStarts,Ne=N._multiDrawCounts,se=N._multiDrawCount,fn=xt?Q.get(xt).bytesPerElement:1,Gi=bt.get(G).currentProgram.getUniforms();for(let tn=0;tn<se;tn++)Gi.setValue(L,"_gl_DrawID",tn),te.render(Ct[tn]/fn,Ne[tn])}else if(N.isInstancedMesh)te.renderInstances(Jt,Re,N.count);else if(V.isInstancedBufferGeometry){const Ct=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ne=Math.min(V.instanceCount,Ct);te.renderInstances(Jt,Re,Ne)}else te.render(Jt,Re)};function re(M,k,V){M.transparent===!0&&M.side===Ue&&M.forceSinglePass===!1?(M.side=Je,M.needsUpdate=!0,lr(M,k,V),M.side=$n,M.needsUpdate=!0,lr(M,k,V),M.side=Ue):lr(M,k,V)}this.compile=function(M,k,V=null){V===null&&(V=M),p=Zt.get(V),p.init(k),E.push(p),V.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),M!==V&&M.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const G=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const nt=N.material;if(nt)if(Array.isArray(nt))for(let ct=0;ct<nt.length;ct++){const ft=nt[ct];re(ft,V,N),G.add(ft)}else re(nt,V,N),G.add(nt)}),E.pop(),p=null,G},this.compileAsync=function(M,k,V=null){const G=this.compile(M,k,V);return new Promise(N=>{function nt(){if(G.forEach(function(ct){bt.get(ct).currentProgram.isReady()&&G.delete(ct)}),G.size===0){N(M);return}setTimeout(nt,10)}$t.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let un=null;function Un(M){un&&un(M)}function xc(){fi.stop()}function vc(){fi.start()}const fi=new Ch;fi.setAnimationLoop(Un),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(M){un=M,Y.setAnimationLoop(M),M===null?fi.stop():fi.start()},Y.addEventListener("sessionstart",xc),Y.addEventListener("sessionend",vc),this.render=function(M,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,k,P),p=Zt.get(M,E.length),p.init(k),E.push(p),Dt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Z.setFromProjectionMatrix(Dt),vt=this.localClippingEnabled,st=it.init(this.clippingPlanes,vt),g=mt.get(M,b.length),g.init(),b.push(g),Y.enabled===!0&&Y.isPresenting===!0){const nt=v.xr.getDepthSensingMesh();nt!==null&&ha(nt,k,-1/0,v.sortObjects)}ha(M,k,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(at,pt),Kt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Kt&&Pt.addToRenderList(g,M),this.info.render.frame++,st===!0&&it.beginShadows();const V=p.state.shadowsArray;gt.render(V,M,k),st===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,N=g.transmissive;if(p.setupLights(),k.isArrayCamera){const nt=k.cameras;if(N.length>0)for(let ct=0,ft=nt.length;ct<ft;ct++){const xt=nt[ct];Mc(G,N,M,xt)}Kt&&Pt.render(M);for(let ct=0,ft=nt.length;ct<ft;ct++){const xt=nt[ct];yc(g,M,xt,xt.viewport)}}else N.length>0&&Mc(G,N,M,k),Kt&&Pt.render(M),yc(g,M,k);P!==null&&A===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(v,M,k),de.resetDefaultState(),w=-1,x=null,E.pop(),E.length>0?(p=E[E.length-1],st===!0&&it.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function ha(M,k,V,G){if(M.visible===!1)return;if(M.layers.test(k.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(k);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Z.intersectsSprite(M)){G&&Gt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Dt);const ct=j.update(M),ft=M.material;ft.visible&&g.push(M,ct,ft,V,Gt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Z.intersectsObject(M))){const ct=j.update(M),ft=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Gt.copy(M.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Gt.copy(ct.boundingSphere.center)),Gt.applyMatrix4(M.matrixWorld).applyMatrix4(Dt)),Array.isArray(ft)){const xt=ct.groups;for(let It=0,kt=xt.length;It<kt;It++){const At=xt[It],Jt=ft[At.materialIndex];Jt&&Jt.visible&&g.push(M,ct,Jt,V,Gt.z,At)}}else ft.visible&&g.push(M,ct,ft,V,Gt.z,null)}}const nt=M.children;for(let ct=0,ft=nt.length;ct<ft;ct++)ha(nt[ct],k,V,G)}function yc(M,k,V,G){const N=M.opaque,nt=M.transmissive,ct=M.transparent;p.setupLightsView(V),st===!0&&it.setGlobalState(v.clippingPlanes,V),G&&Et.viewport(D.copy(G)),N.length>0&&cr(N,k,V),nt.length>0&&cr(nt,k,V),ct.length>0&&cr(ct,k,V),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Mc(M,k,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ni(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?ir:qn,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const nt=p.state.transmissionRenderTarget[G.id],ct=G.viewport||D;nt.setSize(ct.z*v.transmissionResolutionScale,ct.w*v.transmissionResolutionScale);const ft=v.getRenderTarget();v.setRenderTarget(nt),v.getClearColor($),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),Kt&&Pt.render(V);const xt=v.toneMapping;v.toneMapping=li;const It=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),st===!0&&it.setGlobalState(v.clippingPlanes,G),cr(M,V,G),R.updateMultisampleRenderTarget(nt),R.updateRenderTargetMipmap(nt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let At=0,Jt=k.length;At<Jt;At++){const ie=k[At],Re=ie.object,we=ie.geometry,te=ie.material,Ct=ie.group;if(te.side===Ue&&Re.layers.test(G.layers)){const Ne=te.side;te.side=Je,te.needsUpdate=!0,Sc(Re,V,G,we,te,Ct),te.side=Ne,te.needsUpdate=!0,kt=!0}}kt===!0&&(R.updateMultisampleRenderTarget(nt),R.updateRenderTargetMipmap(nt))}v.setRenderTarget(ft),v.setClearColor($,K),It!==void 0&&(G.viewport=It),v.toneMapping=xt}function cr(M,k,V){const G=k.isScene===!0?k.overrideMaterial:null;for(let N=0,nt=M.length;N<nt;N++){const ct=M[N],ft=ct.object,xt=ct.geometry,It=G===null?ct.material:G,kt=ct.group;ft.layers.test(V.layers)&&Sc(ft,k,V,xt,It,kt)}}function Sc(M,k,V,G,N,nt){M.onBeforeRender(v,k,V,G,N,nt),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(v,k,V,G,M,nt),N.transparent===!0&&N.side===Ue&&N.forceSinglePass===!1?(N.side=Je,N.needsUpdate=!0,v.renderBufferDirect(V,k,G,N,M,nt),N.side=$n,N.needsUpdate=!0,v.renderBufferDirect(V,k,G,N,M,nt),N.side=Ue):v.renderBufferDirect(V,k,G,N,M,nt),M.onAfterRender(v,k,V,G,N,nt)}function lr(M,k,V){k.isScene!==!0&&(k=Se);const G=bt.get(M),N=p.state.lights,nt=p.state.shadowsArray,ct=N.state.version,ft=Mt.getParameters(M,N.state,nt,k,V),xt=Mt.getProgramCacheKey(ft);let It=G.programs;G.environment=M.isMeshStandardMaterial?k.environment:null,G.fog=k.fog,G.envMap=(M.isMeshStandardMaterial?H:y).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?k.environmentRotation:M.envMapRotation,It===void 0&&(M.addEventListener("dispose",Ft),It=new Map,G.programs=It);let kt=It.get(xt);if(kt!==void 0){if(G.currentProgram===kt&&G.lightsStateVersion===ct)return wc(M,ft),kt}else ft.uniforms=Mt.getUniforms(M),M.onBeforeCompile(ft,v),kt=Mt.acquireProgram(ft,xt),It.set(xt,kt),G.uniforms=ft.uniforms;const At=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(At.clippingPlanes=it.uniform),wc(M,ft),G.needsLights=id(M),G.lightsStateVersion=ct,G.needsLights&&(At.ambientLightColor.value=N.state.ambient,At.lightProbe.value=N.state.probe,At.directionalLights.value=N.state.directional,At.directionalLightShadows.value=N.state.directionalShadow,At.spotLights.value=N.state.spot,At.spotLightShadows.value=N.state.spotShadow,At.rectAreaLights.value=N.state.rectArea,At.ltc_1.value=N.state.rectAreaLTC1,At.ltc_2.value=N.state.rectAreaLTC2,At.pointLights.value=N.state.point,At.pointLightShadows.value=N.state.pointShadow,At.hemisphereLights.value=N.state.hemi,At.directionalShadowMap.value=N.state.directionalShadowMap,At.directionalShadowMatrix.value=N.state.directionalShadowMatrix,At.spotShadowMap.value=N.state.spotShadowMap,At.spotLightMatrix.value=N.state.spotLightMatrix,At.spotLightMap.value=N.state.spotLightMap,At.pointShadowMap.value=N.state.pointShadowMap,At.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=kt,G.uniformsList=null,kt}function bc(M){if(M.uniformsList===null){const k=M.currentProgram.getUniforms();M.uniformsList=Vr.seqWithValue(k.seq,M.uniforms)}return M.uniformsList}function wc(M,k){const V=bt.get(M);V.outputColorSpace=k.outputColorSpace,V.batching=k.batching,V.batchingColor=k.batchingColor,V.instancing=k.instancing,V.instancingColor=k.instancingColor,V.instancingMorph=k.instancingMorph,V.skinning=k.skinning,V.morphTargets=k.morphTargets,V.morphNormals=k.morphNormals,V.morphColors=k.morphColors,V.morphTargetsCount=k.morphTargetsCount,V.numClippingPlanes=k.numClippingPlanes,V.numIntersection=k.numClipIntersection,V.vertexAlphas=k.vertexAlphas,V.vertexTangents=k.vertexTangents,V.toneMapping=k.toneMapping}function ed(M,k,V,G,N){k.isScene!==!0&&(k=Se),R.resetTextureUnits();const nt=k.fog,ct=G.isMeshStandardMaterial?k.environment:null,ft=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:As,xt=(G.isMeshStandardMaterial?H:y).get(G.envMap||ct),It=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,kt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!V.morphAttributes.position,Jt=!!V.morphAttributes.normal,ie=!!V.morphAttributes.color;let Re=li;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Re=v.toneMapping);const we=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,te=we!==void 0?we.length:0,Ct=bt.get(G),Ne=p.state.lights;if(st===!0&&(vt===!0||M!==x)){const ze=M===x&&G.id===w;it.setState(G,M,ze)}let se=!1;G.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Ne.state.version||Ct.outputColorSpace!==ft||N.isBatchedMesh&&Ct.batching===!1||!N.isBatchedMesh&&Ct.batching===!0||N.isBatchedMesh&&Ct.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ct.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ct.instancing===!1||!N.isInstancedMesh&&Ct.instancing===!0||N.isSkinnedMesh&&Ct.skinning===!1||!N.isSkinnedMesh&&Ct.skinning===!0||N.isInstancedMesh&&Ct.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ct.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ct.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ct.instancingMorph===!1&&N.morphTexture!==null||Ct.envMap!==xt||G.fog===!0&&Ct.fog!==nt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==It||Ct.vertexTangents!==kt||Ct.morphTargets!==At||Ct.morphNormals!==Jt||Ct.morphColors!==ie||Ct.toneMapping!==Re||Ct.morphTargetsCount!==te)&&(se=!0):(se=!0,Ct.__version=G.version);let fn=Ct.currentProgram;se===!0&&(fn=lr(G,k,N));let Gi=!1,tn=!1,Us=!1;const ge=fn.getUniforms(),rn=Ct.uniforms;if(Et.useProgram(fn.program)&&(Gi=!0,tn=!0,Us=!0),G.id!==w&&(w=G.id,tn=!0),Gi||x!==M){Et.buffers.depth.getReversed()?(lt.copy(M.projectionMatrix),du(lt),uu(lt),ge.setValue(L,"projectionMatrix",lt)):ge.setValue(L,"projectionMatrix",M.projectionMatrix),ge.setValue(L,"viewMatrix",M.matrixWorldInverse);const je=ge.map.cameraPosition;je!==void 0&&je.setValue(L,Ut.setFromMatrixPosition(M.matrixWorld)),qt.logarithmicDepthBuffer&&ge.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ge.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,tn=!0,Us=!0)}if(N.isSkinnedMesh){ge.setOptional(L,N,"bindMatrix"),ge.setOptional(L,N,"bindMatrixInverse");const ze=N.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),ge.setValue(L,"boneTexture",ze.boneTexture,R))}N.isBatchedMesh&&(ge.setOptional(L,N,"batchingTexture"),ge.setValue(L,"batchingTexture",N._matricesTexture,R),ge.setOptional(L,N,"batchingIdTexture"),ge.setValue(L,"batchingIdTexture",N._indirectTexture,R),ge.setOptional(L,N,"batchingColorTexture"),N._colorsTexture!==null&&ge.setValue(L,"batchingColorTexture",N._colorsTexture,R));const an=V.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&Lt.update(N,V,fn),(tn||Ct.receiveShadow!==N.receiveShadow)&&(Ct.receiveShadow=N.receiveShadow,ge.setValue(L,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(rn.envMap.value=xt,rn.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&k.environment!==null&&(rn.envMapIntensity.value=k.environmentIntensity),tn&&(ge.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ct.needsLights&&nd(rn,Us),nt&&G.fog===!0&&ht.refreshFogUniforms(rn,nt),ht.refreshMaterialUniforms(rn,G,X,J,p.state.transmissionRenderTarget[M.id]),Vr.upload(L,bc(Ct),rn,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Vr.upload(L,bc(Ct),rn,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ge.setValue(L,"center",N.center),ge.setValue(L,"modelViewMatrix",N.modelViewMatrix),ge.setValue(L,"normalMatrix",N.normalMatrix),ge.setValue(L,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const ze=G.uniformsGroups;for(let je=0,da=ze.length;je<da;je++){const pi=ze[je];U.update(pi,fn),U.bind(pi,fn)}}return fn}function nd(M,k){M.ambientLightColor.needsUpdate=k,M.lightProbe.needsUpdate=k,M.directionalLights.needsUpdate=k,M.directionalLightShadows.needsUpdate=k,M.pointLights.needsUpdate=k,M.pointLightShadows.needsUpdate=k,M.spotLights.needsUpdate=k,M.spotLightShadows.needsUpdate=k,M.rectAreaLights.needsUpdate=k,M.hemisphereLights.needsUpdate=k}function id(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,k,V){bt.get(M.texture).__webglTexture=k,bt.get(M.depthTexture).__webglTexture=V;const G=bt.get(M);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,k){const V=bt.get(M);V.__webglFramebuffer=k,V.__useDefaultFramebuffer=k===void 0};const sd=L.createFramebuffer();this.setRenderTarget=function(M,k=0,V=0){P=M,T=k,A=V;let G=!0,N=null,nt=!1,ct=!1;if(M){const xt=bt.get(M);if(xt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(xt.__webglFramebuffer===void 0)R.setupRenderTarget(M);else if(xt.__hasExternalTextures)R.rebindTextures(M,bt.get(M.texture).__webglTexture,bt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const At=M.depthTexture;if(xt.__boundDepthTexture!==At){if(At!==null&&bt.has(At)&&(M.width!==At.image.width||M.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(M)}}const It=M.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ct=!0);const kt=bt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(kt[k])?N=kt[k][V]:N=kt[k],nt=!0):M.samples>0&&R.useMultisampledRTT(M)===!1?N=bt.get(M).__webglMultisampledFramebuffer:Array.isArray(kt)?N=kt[V]:N=kt,D.copy(M.viewport),z.copy(M.scissor),F=M.scissorTest}else D.copy(wt).multiplyScalar(X).floor(),z.copy(Vt).multiplyScalar(X).floor(),F=he;if(V!==0&&(N=sd),Et.bindFramebuffer(L.FRAMEBUFFER,N)&&G&&Et.drawBuffers(M,N),Et.viewport(D),Et.scissor(z),Et.setScissorTest(F),nt){const xt=bt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,xt.__webglTexture,V)}else if(ct){const xt=bt.get(M.texture),It=k;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,xt.__webglTexture,V,It)}else if(M!==null&&V!==0){const xt=bt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,V)}w=-1},this.readRenderTargetPixels=function(M,k,V,G,N,nt,ct){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ct!==void 0&&(ft=ft[ct]),ft){Et.bindFramebuffer(L.FRAMEBUFFER,ft);try{const xt=M.texture,It=xt.format,kt=xt.type;if(!qt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=M.width-G&&V>=0&&V<=M.height-N&&L.readPixels(k,V,G,N,zt.convert(It),zt.convert(kt),nt)}finally{const xt=P!==null?bt.get(P).__webglFramebuffer:null;Et.bindFramebuffer(L.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(M,k,V,G,N,nt,ct){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=bt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ct!==void 0&&(ft=ft[ct]),ft){const xt=M.texture,It=xt.format,kt=xt.type;if(!qt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=M.width-G&&V>=0&&V<=M.height-N){Et.bindFramebuffer(L.FRAMEBUFFER,ft);const At=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,At),L.bufferData(L.PIXEL_PACK_BUFFER,nt.byteLength,L.STREAM_READ),L.readPixels(k,V,G,N,zt.convert(It),zt.convert(kt),0);const Jt=P!==null?bt.get(P).__webglFramebuffer:null;Et.bindFramebuffer(L.FRAMEBUFFER,Jt);const ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await hu(L,ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,At),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,nt),L.deleteBuffer(At),L.deleteSync(ie),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,k=null,V=0){M.isTexture!==!0&&(cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,M=arguments[1]);const G=Math.pow(2,-V),N=Math.floor(M.image.width*G),nt=Math.floor(M.image.height*G),ct=k!==null?k.x:0,ft=k!==null?k.y:0;R.setTexture2D(M,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,ct,ft,N,nt),Et.unbindTexture()};const rd=L.createFramebuffer(),ad=L.createFramebuffer();this.copyTextureToTexture=function(M,k,V=null,G=null,N=0,nt=null){M.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,M=arguments[1],k=arguments[2],nt=arguments[3]||0,V=null),nt===null&&(N!==0?(cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=N,N=0):nt=0);let ct,ft,xt,It,kt,At,Jt,ie,Re;const we=M.isCompressedTexture?M.mipmaps[nt]:M.image;if(V!==null)ct=V.max.x-V.min.x,ft=V.max.y-V.min.y,xt=V.isBox3?V.max.z-V.min.z:1,It=V.min.x,kt=V.min.y,At=V.isBox3?V.min.z:0;else{const an=Math.pow(2,-N);ct=Math.floor(we.width*an),ft=Math.floor(we.height*an),M.isDataArrayTexture?xt=we.depth:M.isData3DTexture?xt=Math.floor(we.depth*an):xt=1,It=0,kt=0,At=0}G!==null?(Jt=G.x,ie=G.y,Re=G.z):(Jt=0,ie=0,Re=0);const te=zt.convert(k.format),Ct=zt.convert(k.type);let Ne;k.isData3DTexture?(R.setTexture3D(k,0),Ne=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),Ne=L.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),Ne=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);const se=L.getParameter(L.UNPACK_ROW_LENGTH),fn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Gi=L.getParameter(L.UNPACK_SKIP_PIXELS),tn=L.getParameter(L.UNPACK_SKIP_ROWS),Us=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,we.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,we.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,It),L.pixelStorei(L.UNPACK_SKIP_ROWS,kt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,At);const ge=M.isDataArrayTexture||M.isData3DTexture,rn=k.isDataArrayTexture||k.isData3DTexture;if(M.isDepthTexture){const an=bt.get(M),ze=bt.get(k),je=bt.get(an.__renderTarget),da=bt.get(ze.__renderTarget);Et.bindFramebuffer(L.READ_FRAMEBUFFER,je.__webglFramebuffer),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,da.__webglFramebuffer);for(let pi=0;pi<xt;pi++)ge&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(M).__webglTexture,N,At+pi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(k).__webglTexture,nt,Re+pi)),L.blitFramebuffer(It,kt,ct,ft,Jt,ie,ct,ft,L.DEPTH_BUFFER_BIT,L.NEAREST);Et.bindFramebuffer(L.READ_FRAMEBUFFER,null),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(N!==0||M.isRenderTargetTexture||bt.has(M)){const an=bt.get(M),ze=bt.get(k);Et.bindFramebuffer(L.READ_FRAMEBUFFER,rd),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,ad);for(let je=0;je<xt;je++)ge?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,an.__webglTexture,N,At+je):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,an.__webglTexture,N),rn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ze.__webglTexture,nt,Re+je):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ze.__webglTexture,nt),N!==0?L.blitFramebuffer(It,kt,ct,ft,Jt,ie,ct,ft,L.COLOR_BUFFER_BIT,L.NEAREST):rn?L.copyTexSubImage3D(Ne,nt,Jt,ie,Re+je,It,kt,ct,ft):L.copyTexSubImage2D(Ne,nt,Jt,ie,It,kt,ct,ft);Et.bindFramebuffer(L.READ_FRAMEBUFFER,null),Et.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else rn?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(Ne,nt,Jt,ie,Re,ct,ft,xt,te,Ct,we.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Ne,nt,Jt,ie,Re,ct,ft,xt,te,we.data):L.texSubImage3D(Ne,nt,Jt,ie,Re,ct,ft,xt,te,Ct,we):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,nt,Jt,ie,ct,ft,te,Ct,we.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,nt,Jt,ie,we.width,we.height,te,we.data):L.texSubImage2D(L.TEXTURE_2D,nt,Jt,ie,ct,ft,te,Ct,we);L.pixelStorei(L.UNPACK_ROW_LENGTH,se),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gi),L.pixelStorei(L.UNPACK_SKIP_ROWS,tn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Us),nt===0&&k.generateMipmaps&&L.generateMipmap(Ne),Et.unbindTexture()},this.copyTextureToTexture3D=function(M,k,V=null,G=null,N=0){return M.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,M=arguments[2],k=arguments[3],N=arguments[4]||0),cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,k,V,G,N)},this.initRenderTarget=function(M){bt.get(M).__webglFramebuffer===void 0&&R.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?R.setTextureCube(M,0):M.isData3DTexture?R.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?R.setTexture2DArray(M,0):R.setTexture2D(M,0),Et.unbindTexture()},this.resetState=function(){T=0,A=0,P=null,Et.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const Ul={type:"change"},cc={type:"start"},Uh={type:"end"},Ur=new nc,kl=new ai,Ig=Math.cos(70*cu.DEG2RAD),Pe=new I,Ke=2*Math.PI,ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xa=1e-6;class Ug extends qu{constructor(t,e=null){super(t,e),this.state=ce.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new In,this._lastTargetPosition=new I,this._quat=new In().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cl,this._sphericalDelta=new cl,this._scale=1,this._panOffset=new I,this._rotateStart=new St,this._rotateEnd=new St,this._rotateDelta=new St,this._panStart=new St,this._panEnd=new St,this._panDelta=new St,this._dollyStart=new St,this._dollyEnd=new St,this._dollyDelta=new St,this._dollyDirection=new I,this._mouse=new St,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ng.bind(this),this._onPointerDown=kg.bind(this),this._onPointerUp=Fg.bind(this),this._onContextMenu=Wg.bind(this),this._onMouseWheel=zg.bind(this),this._onKeyDown=Hg.bind(this),this._onTouchStart=Vg.bind(this),this._onTouchMove=Gg.bind(this),this._onMouseDown=Og.bind(this),this._onMouseMove=Bg.bind(this),this._interceptControlDown=Xg.bind(this),this._interceptControlUp=Yg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ul),this.update(),this.state=ce.NONE}update(t=null){const e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ke:n>Math.PI&&(n-=Ke),s<-Math.PI?s+=Ke:s>Math.PI&&(s-=Ke),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Pe.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ur.origin.copy(this.object.position),Ur.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ur.direction))<Ig?this.object.lookAt(this.target):(kl.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ur.intersectPlane(kl,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Xa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xa||this._lastTargetPosition.distanceToSquared(this.target)>Xa?(this.dispatchEvent(Ul),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ke/60*this.autoRotateSpeed*t:Ke/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Pe.copy(s).sub(this.target);let r=Pe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ke*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new St,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function kg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Ng(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Fg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Uh),this.state=ce.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Og(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ce.DOLLY;break;case ms.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}break;case ms.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(cc)}function Bg(i){switch(this.state){case ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function zg(i){this.enabled===!1||this.enableZoom===!1||this.state!==ce.NONE||(i.preventDefault(),this.dispatchEvent(cc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Uh))}function Hg(i){this.enabled!==!1&&this._handleKeyDown(i)}function Vg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ce.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ce.TOUCH_PAN;break;default:this.state=ce.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ce.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ce.TOUCH_DOLLY_ROTATE;break;default:this.state=ce.NONE}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(cc)}function Gg(i){switch(this._trackPointer(i),this.state){case ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ce.NONE}}function Wg(i){this.enabled!==!1&&i.preventDefault()}function Xg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ya={};function Hi(i,t){return Ya[i]||(Ya[i]=t()),Ya[i]}const ue=(i,t,e)=>Hi("b"+i+","+t+","+e,()=>new zi(i,t,e)),yt=(i,t=8)=>Hi("s"+i+","+t,()=>new Di(i,t,Math.max(5,t-2))),Bt=(i,t,e,n=8)=>Hi("c"+i+","+t+","+e+","+n,()=>new Rn(i,t,e,n)),le=(i,t,e=6)=>Hi("k"+i+","+t+","+e,()=>new vs(i,t,e)),ar=(i,t,e=16)=>Hi("t"+i+","+t+","+e,()=>new tr(i,t,6,e)),kh=i=>Hi("o"+i,()=>new ys(i,0)),$g=i=>Hi("d"+i,()=>new aa(i,0));function q(i,t={}){return new Ee({color:i,roughness:t.rough??.6,metalness:t.metal??.05,emissive:t.emissive??0,emissiveIntensity:t.ei??1,transparent:!!t.opacity&&t.opacity<1,opacity:t.opacity??1,side:t.side??$n,flatShading:t.flat??!0})}function O(i,t,e,n=0,s=0,r=0,a=null,o=null){const c=new Xt(t,e);return c.position.set(n,s,r),a&&c.rotation.set(a[0]||0,a[1]||0,a[2]||0),o&&c.scale.set(o[0],o[1],o[2]),c.castShadow=!0,i.add(c),c}const Vi=15845797,Nl=15979184,qg=1120295;function $e(i,t,e,n=.055,s=.026){const r=q(qg,{rough:.3});O(i,yt(s,6),r,-n,t,e),O(i,yt(s,6),r,n,t,e)}function Tn(i,t){const e=t.scale??1,n=q(t.legs??4144966),s=q(t.body,{emissive:t.bodyGlow??0,ei:.25}),r=q(t.skin??Vi),a=.2*e;for(const _ of[-.075,.075])O(i,Bt(.05*e,.058*e,a,6),n,_*e,.14+a/2,0),O(i,ue(.1*e,.05*e,.15*e),q(t.boots??2696484),_*e,.155,.02*e);const o=.34*e,c=.14+a+o/2;t.robe?O(i,Bt(.13*e,.25*e,.56*e,8),s,0,.14+.28*e,0):(O(i,Bt(.14*e,.17*e,o,7),s,0,c,0),t.belt&&O(i,Bt(.172*e,.172*e,.05*e,7),q(t.belt),0,.14+a+.04*e,0));const l=t.robe?.14+.52*e:c+o/2-.02*e,h=(t.headR??.135)*e,u=l+.05*e+h,f=O(i,yt(h,9),r,0,u,0);t.headScale&&f.scale.set(...t.headScale);const d=t.bareArms?r:s,m={};for(const _ of[-1,1]){const g=new pe;g.position.set(_*.18*e,l-.02*e,0),O(g,Bt(.04*e,.045*e,.28*e,6),d,0,-.13*e,0),O(g,yt(.045*e,6),r,0,-.28*e,0),g.rotation.z=_*(t.armOut??.18),i.add(g),m[_<0?"L":"R"]=g}return{s:e,shoulderY:l,headY:u,headR:h,head:f,arms:m,skinM:r,bodyM:s}}function ca(i,t,e=1,n=.72){const s=q(t,{side:Ue});return O(i,ue(.34*e,.5*e,.03),s,0,n-.25*e,-.15*e,[.12,0,0])}function lc(i,t,e,n,s=.5,r=-.2){const a=new pe;return a.position.set(t,e,n),a.rotation.z=r,O(a,ue(.045,s,.018),q(14870768,{metal:.7,rough:.3}),0,s/2,0),O(a,ue(.15,.035,.04),q(11817737),0,.02,0),O(a,Bt(.022,.022,.1,5),q(4528643),0,-.05,0),i.add(a),a}function jg(i,t,e,n,s,r=13358561){const a=new pe;return a.position.set(t,e,n),O(a,Bt(.15,.15,.035,6),q(r,{metal:.5}),0,0,0,[Math.PI/2,0,0]),O(a,Bt(.12,.12,.04,6),q(s),0,0,.005,[Math.PI/2,0,0]),i.add(a),a}function Kg(i,t,e=7877903,n=6333946,s=.95){return O(i,Bt(.022,.026,s,5),q(e),t,.14+s/2,.08),O(i,kh(.075),q(n,{emissive:n,ei:.9}),t,.14+s+.05,.08)}function Nh(i,t,e,n){const s=O(i,ar(.24,.022,12),q(9584654),t,e,n);return s.rotation.y=Math.PI/2,s.scale.set(1,1,1),O(i,ue(.008,.46,.008),q(16317180),t,e,n-0),O(i,Bt(.03,.03,.3,5),q(7877903),-t*.6,e-.05,-.14,[.2,0,0]),s}function Fh(i,t,e=1.05,n=14870768){O(i,Bt(.018,.02,e,5),q(8736014),t,.14+e/2,.06),O(i,le(.045,.16,5),q(n,{metal:.6}),t,.14+e+.07,.06)}function Zg(i,t){O(i,Bt(.02,.022,.7,5),q(7877903),t,.55,.06),O(i,ue(.2,.16,.03),q(13358561,{metal:.7,rough:.3}),t+.08,.84,.06)}function or(i,t){const e=q(t.color,{side:Ue,emissive:t.emissive??0,ei:.3,rough:.7}),n=t.membrane?q(t.membrane,{side:Ue}):null,s=r=>{const a=new pe;a.position.set(r*.1,t.y,t.z??-.1);const o=t.span??.55;if(t.bat){for(let c=0;c<3;c++){const l=O(a,le(.11-c*.015,o*(1-c*.18),3),n||e,r*o*(.42+c*.02),-c*.12,-c*.02,[0,0,r*(-Math.PI/2+.25-c*.25)],[1,1,.25]);l.castShadow=!1}O(a,Bt(.018,.022,o*.9,4),e,r*o*.45,.06,0,[0,0,r*-Math.PI/2])}else for(let c=0;c<4;c++){const l=o*(1-c*.13),h=O(a,yt(.5,7),e,r*(.12+l*.45),-c*.07,-c*.015,[0,0,r*(.15-c*.12)],[l,.13-c*.012,.035]);h.castShadow=!1}return a.rotation.z=r*(t.tilt??.35),a.rotation.y=r*(t.sweep??-.35),i.add(a),a};return{wL:s(-1),wR:s(1)}}function Jg(i,t,e=16638023){const n=O(i,ar(.15,.022,18),q(e,{emissive:e,ei:1.1,metal:.4}),0,t,0,[Math.PI/2,0,0]);return n.castShadow=!1,n}function Qg(i,t,e){const n=t.archer,s=Tn(i,{body:3112242,legs:5061412,belt:7877903,skin:Nl,scale:.98}),r=q(Nl);for(const a of[-1,1])O(i,le(.05,.3,4),r,a*(s.headR+.1),s.headY+.07,-.01,[0,0,a*-1.3]).scale.set(1,1,.5);return O(i,yt(s.headR*1.04,8),q(n?14267466:9067051),0,s.headY+.035,-.03,null,[1,.8,1]),$e(i,s.headY+.01,s.headR*.92),O(i,Bt(.15,.17,.06,7),q(2054692),0,s.shoulderY+.01,0),ca(i,2054692,.95,s.shoulderY+.02),n?Nh(i,.27,.62,.12):O(i,yt(.07,8),q(8843180,{emissive:2278750,ei:1.2}),.24,.5,.12),{top:s.headY+s.headR}}function t_(i,t,e){const s=q(t.skin??6989874),r=Tn(i,{body:t.cloth??8330525,legs:5978654,skin:t.skin??6989874,scale:.82,bareArms:!0,headR:.16,armOut:.35});for(const o of[-1,1])O(i,le(.075,.36,4),s,o*.22,r.headY+.07,-.01,[0,0,o*-1.4]).scale.set(1,1,.45);O(i,le(.035,.12,5),s,0,r.headY-.02,r.headR+.03,[Math.PI/2,0,0]);const a=q(16638023,{emissive:16436245,ei:.5});return O(i,yt(.03,6),a,-.06,r.headY+.03,r.headR*.85),O(i,yt(.03,6),a,.06,r.headY+.03,r.headR*.85),O(i,ue(.08,.02,.02),q(16710083),0,r.headY-.07,r.headR*.85),t.spear?Fh(i,.24,.95):lc(i,.24,.42,.08,.3,-.5).scale.setScalar(.9),{top:r.headY+r.headR+.02}}function e_(i,t,e){const n=Tn(i,{body:14427686,legs:8330525,belt:16096779,scale:.9});return O(i,yt(n.headR*1.02,8),q(1841431),0,n.headY+.03,-.02,null,[1,.75,1]),O(i,Bt(.03,.03,.12,5),q(1841431),0,n.headY+.12,-.05),$e(i,n.headY+.01,n.headR*.92),O(i,ue(.36,.06,.05),q(16096779),0,n.shoulderY-.2,.1,[0,0,-.6]),Fh(i,.25,1),{top:n.headY+n.headR+.1}}function n_(i){const t=q(7029795),e=q(4861463),n=q(13214334);O(i,yt(.3,9),t,0,.5,-.02,null,[1.05,1.1,.95]),O(i,yt(.2,8),q(9069120),0,.46,.14,null,[1,1.1,.6]);for(const s of[-.14,.14])O(i,Bt(.08,.1,.22,6),e,s,.25,.02);for(const s of[-1,1])O(i,Bt(.07,.085,.5,6),t,s*.31,.44,.06,[.15,0,s*.12]),O(i,yt(.09,6),e,s*.35,.19,.11,null,[1,.7,1.2]),O(i,yt(.12,7),t,s*.22,.68,0,null,[1,.9,1]);O(i,yt(.17,8),t,0,.86,.06),O(i,yt(.11,7),n,0,.82,.17,null,[1.1,.85,.7]),O(i,ue(.24,.05,.08),e,0,.92,.18),$e(i,.88,.21,.055,.025);for(const s of[-1,1])O(i,yt(.045,6),n,s*.17,.86,.05,null,[.5,1,1]);return{top:1.03}}function i_(i,t={}){const e=q(t.fur??10265519),n=q(t.furD??7041664),s=q(15067115);O(i,yt(.24,9),e,0,.46,-.04,null,[.85,.8,1.45]),O(i,yt(.17,7),s,0,.38,0,null,[.8,.55,1.3]);for(const[r,a]of[[-.11,.2],[.11,.2],[-.11,-.26],[.11,-.26]])O(i,Bt(.045,.05,.3,5),n,r,.28,a);O(i,yt(.17,7),e,0,.58,.2,null,[.9,1,.9]),O(i,yt(.15,8),e,0,.72,.3),O(i,le(.075,.22,6),n,0,.68,.47,[Math.PI/2,0,0]),O(i,yt(.035,6),q(1120295),0,.69,.58),$e(i,.76,.41,.065,.026);for(const r of[-1,1])O(i,le(.05,.15,4),n,r*.09,.88,.27,[0,0,r*-.15]);return O(i,Bt(.035,.07,.36,5),e,0,.52,-.42,[-.9,0,0]),{top:.96}}function s_(i){const t=q(5722958),e=q(4472892);O(i,yt(.2,8),t,0,.32,-.04,null,[.9,.75,1.35]);for(const[a,o]of[[-.1,.12],[.1,.12],[-.1,-.2],[.1,-.2]])O(i,yt(.05,5),e,a,.17,o,null,[1,.6,1.3]);O(i,yt(.13,7),t,0,.38,.22),O(i,le(.07,.2,6),q(7893356),0,.35,.37,[Math.PI/2,0,0]),O(i,yt(.03,5),q(16361684),0,.35,.47);const n=q(15680580,{emissive:14427686,ei:.8});O(i,yt(.026,6),n,-.06,.42,.31),O(i,yt(.026,6),n,.06,.42,.31);const s=q(16361684);for(const a of[-1,1])O(i,yt(.075,7),s,a*.1,.5,.18,null,[1,1,.3]);const r=O(i,Bt(.012,.03,.5,5),q(16361684),.04,.24,-.5,[1.35,0,.15]);return r.castShadow=!1,O(i,yt(.04,5),q(8702998),.1,.42,-.08,null,[1,.4,1]),O(i,yt(.035,5),q(8702998),-.09,.4,-.14,null,[1,.4,1]),{top:.6}}function r_(i){const t=q(9133620);O(i,$g(.3),t,0,.46,-.02,null,[1,.9,1.3]);for(const[n,s]of[[-.15,.2],[.15,.2],[-.15,-.24],[.15,-.24]])O(i,Bt(.06,.07,.26,5),q(5978654),n,.26,s);O(i,yt(.17,7),t,0,.62,.32),O(i,ue(.16,.12,.14),q(7029795),0,.57,.46),$e(i,.66,.45,.07);const e=q(16119284);for(const n of[-1,1])O(i,le(.045,.26,5),e,n*.13,.8,.3,[-.3,0,n*-.5]);return{top:.92}}function a_(i,t){const e=q(12131356,{emissive:4524554,ei:.3}),n=q(8330525),s=q(16096779);O(i,yt(.27,9),e,0,.56,-.05,null,[.95,.9,1.35]),O(i,yt(.19,7),s,0,.5,.1,null,[.8,.7,1]);for(const[c,l]of[[-.15,.16],[.15,.16],[-.16,-.26],[.16,-.26]])O(i,Bt(.06,.075,.3,5),n,c,.28,l);O(i,Bt(.09,.13,.36,6),e,0,.82,.2,[.5,0,0]),O(i,yt(.14,8),e,0,1,.32,null,[.9,.85,1.1]),O(i,ue(.15,.09,.2),e,0,.96,.48),O(i,ue(.13,.03,.16),q(4524554),0,.91,.49);const r=q(16638023,{emissive:16436245,ei:1});O(i,yt(.03,6),r,-.07,1.03,.42),O(i,yt(.03,6),r,.07,1.03,.42);const a=q(16708551);for(const c of[-1,1])O(i,le(.035,.22,5),a,c*.08,1.12,.24,[-.8,0,c*-.3]);for(let c=0;c<3;c++)O(i,le(.04,.12,4),a,0,.8-c*.02,-.02-c*.14);return O(i,le(.09,.6,6),n,0,.5,-.62,[-Math.PI/2-.25,0,0]),O(i,le(.06,.14,4),a,0,.58,-.92,[-Math.PI/2,0,0]),{top:1.24,flyer:!0,...or(i,{color:10033947,membrane:15764066,bat:!0,y:.76,z:-.08,span:.8,tilt:.5,sweep:-.2}),hover:.42}}function o_(i,t,e){const n=Tn(i,{body:16317180,robe:!0,legs:16317180,skin:Vi,scale:1.02});O(i,Bt(.252,.256,.05,8),q(16436245,{metal:.6,rough:.3}),0,.17,0),O(i,Bt(.15,.16,.05,8),q(16436245,{metal:.6,rough:.3}),0,.46,0),O(i,yt(n.headR*1.06,8),q(t.hair??16111470),0,n.headY+.03,-.035,null,[1,.85,1]),O(i,yt(n.headR*.9,7),q(t.hair??16111470),0,n.headY-.06,-.09,null,[1,1.3,.6]),$e(i,n.headY+.01,n.headR*.92),Jg(i,n.headY+n.headR+.14);const s=or(i,{color:16777215,y:n.shoulderY-.02,z:-.12,span:.72,tilt:.45,sweep:-.3});return lc(i,.27,.5,.1,.55,-.15),{top:n.headY+n.headR+.26,flyer:!0,...s,hover:.5}}function c_(i,t){const e=q(t.color??6333946),n=q(14412542);O(i,yt(.24,8),e,0,.5,0,null,[.95,1.15,.9]),O(i,yt(.16,7),n,0,.44,.12,null,[.85,.95,.5]),O(i,yt(.19,8),e,0,.82,.03);const s=q(16710083);for(const a of[-1,1])O(i,yt(.06,7),s,a*.075,.85,.17,null,[1,1,.4]),O(i,yt(.03,6),q(1120295),a*.075,.85,.2),O(i,le(.045,.12,4),e,a*.1,1,0,[0,0,a*-.3]);O(i,le(.04,.1,4),q(16096779),0,.79,.22,[Math.PI/2,0,0]);for(const a of[-.07,.07])O(i,Bt(.02,.02,.12,4),q(16096779),a,.2,.02);return O(i,le(.1,.22,4),e,0,.36,-.24,[-Math.PI/2-.5,0,0],[1,1,.3]),{top:1.08,flyer:!0,...or(i,{color:9684477,y:.6,z:-.04,span:.55,tilt:.3,sweep:-.3}),hover:.45}}function l_(i){const t=Tn(i,{body:7166858,legs:4144966,skin:14075824,scale:.95});$e(i,t.headY+.01,t.headR*.92);const e=or(i,{color:4995686,membrane:8152729,bat:!0,y:t.shoulderY,z:-.1,span:.58,tilt:.45});return{top:t.headY+t.headR,flyer:!0,...e,hover:.45}}function h_(i){const t=Tn(i,{body:2038564,legs:1118228,belt:8330525,skin:15196394,scale:1});ca(i,8330525,1.05,t.shoulderY+.04),O(i,ue(.36,.2,.03),q(8330525,{side:Ue}),0,t.shoulderY+.08,-.12,[-.2,0,0]),O(i,yt(t.headR*1.05,8),q(789001),0,t.headY+.035,-.03,null,[1,.8,1]);const e=q(15680580,{emissive:14427686,ei:.9});O(i,yt(.026,6),e,-.055,t.headY+.01,t.headR*.92),O(i,yt(.026,6),e,.055,t.headY+.01,t.headR*.92),O(i,ue(.012,.035,.012),q(16777215),-.025,t.headY-.07,t.headR*.9),O(i,ue(.012,.035,.012),q(16777215),.025,t.headY-.07,t.headR*.9);const n=or(i,{color:1841431,membrane:4995922,bat:!0,y:t.shoulderY,z:-.12,span:.72,tilt:.45});return{top:t.headY+t.headR,flyer:!0,...n,hover:.42}}function d_(i,t){const e=q(9146265,{rough:.9}),n=q(7041664,{rough:.9}),s=q(4937059,{rough:.95});O(i,ue(.86,.62,.3),s,0,.45,0);const r=[[.22,0],[.38,1],[.54,0],[.7,1]];for(const[a,o]of r)(o?[-.3,0,.3]:[-.32,-.1,.12,.33]).forEach((l,h)=>{O(i,ue(o?.27:h===0||h===3?.17:.2,.13,.33),(h+o)%2?e:n,l,a,0)});for(const a of[-.32,0,.32])O(i,ue(.2,.17,.34),e,a,.85,0);return O(i,ue(.2,.34,.02),q(t.color,{emissive:t.color,ei:.3}),0,.5,.175),O(i,le(.07,.1,3),q(t.color,{emissive:t.color,ei:.3}),0,.3,.176,[0,0,Math.PI],[1,1,.2]),O(i,ue(.1,.025,.02),q(16639626,{emissive:16498468,ei:1.2}),0,.56,.19),{top:.95}}function u_(i,t,e){const n=t.robe??2450411,s=Tn(i,{body:n,robe:!0,skin:Vi});return O(i,Bt(.252,.256,.04,8),q(16436245,{metal:.5}),0,.16,0),$e(i,s.headY+.01,s.headR*.92),O(i,le(.08,.22,6),q(t.beard??15067115),0,s.headY-.17,s.headR*.55,[Math.PI,0,0]),O(i,Bt(.22,.22,.025,10),q(t.hat??n),0,s.headY+s.headR-.02,0),O(i,le(.14,.36,8),q(t.hat??n),0,s.headY+s.headR+.16,-.01,[-.12,0,0]),O(i,Bt(.145,.15,.04,8),q(16436245,{metal:.5}),0,s.headY+s.headR+.02,0),Kg(i,.27,7877903,t.orb??9684477,.95),{top:s.headY+s.headR+.36}}function Oh(i,t,e){const n=Tn(i,{body:t.armor??6583435,legs:4144966,belt:7877903,skin:Vi});return $e(i,n.headY+.01,n.headR*.92),O(i,yt(n.headR*1.08,8),q(9741240,{metal:.6,rough:.35}),0,n.headY+.025,-.01,null,[1,.85,1]),O(i,ue(.03,.1,.2),q(9741240,{metal:.6}),0,n.headY-.02,.06),t.plume&&O(i,ue(.04,.1,.22),q(t.plume),0,n.headY+n.headR+.06,-.02),lc(i,.27,.46,.08,.5,-.2),jg(i,-.27,.5,.1,e.color),{top:n.headY+n.headR+(t.plume?.12:.02)}}function f_(i,t,e){return Oh(i,{armor:t.armor??10265519,plume:t.plume??e.color},e)}function Bh(i,t={}){const e=q(t.coat??7029795),n=q(t.mane??2824718);O(i,yt(.22,8),e,0,.5,-.02,null,[.85,.8,1.5]);for(const[s,r]of[[-.1,.2],[.1,.2],[-.1,-.24],[.1,-.24]])O(i,Bt(.04,.045,.34,5),e,s,.3,r),O(i,Bt(.046,.046,.06,5),n,s,.15,r);O(i,Bt(.07,.1,.34,6),e,0,.72,.26,[.55,0,0]),O(i,ue(.05,.3,.06),n,0,.76,.18,[.55,0,0]),O(i,yt(.1,7),e,0,.9,.38,null,[.8,.8,1.3]),O(i,ue(.1,.09,.1),n,0,.86,.5),$e(i,.93,.43,.07,.022);for(const s of[-1,1])O(i,le(.03,.1,4),e,s*.05,1,.33);return O(i,Bt(.03,.05,.3,5),n,0,.46,-.38,[-.5,0,0]),{coat:e}}function p_(i,t,e){Bh(i,{coat:t.coat??7029795,mane:t.mane??2824718});const n=new pe;n.position.set(0,.5,-.04),n.scale.setScalar(.78),i.add(n);const s=Tn(n,{body:t.armor??4144966,legs:2696484,skin:t.skin??Vi,armOut:.3});if($e(n,s.headY+.01,s.headR*.92),t.devil){for(const a of[-1,1])O(n,le(.03,.14,4),q(1841431),a*.08,s.headY+s.headR+.02,0,[0,0,a*-.4]);O(n,yt(s.headR*1.02,7),q(10033947),0,s.headY-.005,0,null,[1.01,1.01,1.01]),$e(n,s.headY+.01,s.headR*.95)}else O(n,yt(s.headR*1.08,8),q(t.helm??2042167,{metal:.4}),0,s.headY+.02,-.01,null,[1,.9,1]),t.hood&&O(n,le(.16,.26,6),q(t.hood),0,s.headY+.1,-.03);ca(n,t.cape??e.color,1,s.shoulderY+.02);const r=new pe;return r.position.set(.24,.55,.05),r.rotation.x=1.15,O(r,Bt(.018,.022,1,5),q(9584654),0,.2,0),O(r,le(.04,.14,5),q(14870768,{metal:.6}),0,.76,0),n.add(r),{top:.5+(s.headY+s.headR)*.78+.05}}function m_(i,t,e){Bh(i,{coat:8145441,mane:3875604});const n=new pe;n.position.set(0,.5,.2),n.scale.setScalar(.85),i.add(n);const s=q(11565647);O(n,Bt(.13,.16,.34,7),s,0,.3,0),O(n,Bt(.15,.17,.12,7),q(4153874),0,.36,0);for(const r of[-1,1])O(n,Bt(.045,.05,.28,6),s,r*.19,.3,.02,[0,0,r*.25]);O(n,yt(.13,8),s,0,.58,0),O(n,yt(.14,7),q(3875604),0,.62,-.03,null,[1,.85,1]),O(n,le(.07,.16,5),q(3875604),0,.45,.09,[Math.PI,0,0]),$e(n,.59,.12,.05);for(const r of[-1,1])O(n,le(.025,.1,4),q(16119284),r*.08,.72,0,[0,0,r*-.4]);return Zg(n,.27),{top:.5+.74*.85}}function g_(i,t,e){const n=t.chandra!==!1,s=Tn(i,{body:n?12131356:7153881,legs:4472892,belt:16096779,skin:n?14723192:Vi,scale:1.08,armOut:.35});for(const l of[-1,1])O(i,yt(.08,7),q(16096779,{metal:.6,rough:.3}),l*.19*1.08,s.shoulderY,0,null,[1,.7,1]);if(O(i,ue(.12,.14,.03),q(16096779,{metal:.6}),0,s.shoulderY-.12,.15),ca(i,n?8330525:4988309,1.1,s.shoulderY+.02),$e(i,s.headY+.01,s.headR*.92),n){const l=q(16347926,{emissive:15357964,ei:.7});O(i,yt(s.headR*1.05,8),l,0,s.headY+.03,-.03,null,[1,.85,1]);const h=[[0,.2,-.02,0],[-.09,.16,-.04,.5],[.09,.16,-.04,-.5],[-.05,.17,-.1,.2],[.06,.18,-.1,-.2]];for(const[u,f,d,m]of h)O(i,le(.045,.2,5),l,u,s.headY+f,d,[-.3,0,m]);O(i,ue(.2,.045,.04),q(7877903),0,s.headY+.07,s.headR*.85);for(const u of[-1,1])O(i,Bt(.035,.035,.03,8),q(6809849,{emissive:2282478,ei:.5}),u*.05,s.headY+.07,s.headR*.95,[Math.PI/2,0,0])}else O(i,yt(s.headR*1.05,8),q(2042167),0,s.headY+.03,-.03,null,[1,.85,1]);const r=n?16486972:10980346,a=.3,o=.78;O(i,yt(.07,7),q(r,{emissive:r,ei:1.3}),a,o,.06),O(i,le(.06,.18,6),q(16638023,{emissive:16436245,ei:1.2}),a,o+.12,.06);const c=O(i,ar(.4,.025,20),q(16436245,{emissive:16096779,ei:.8,metal:.5}),0,.16,0,[Math.PI/2,0,0]);return c.castShadow=!1,{top:s.headY+s.headR+(n?.24:.04),spin:c}}function __(i,t){O(i,Bt(.26,.32,.12,6),q(7893356),0,.2,0),O(i,Bt(.1,.14,.4,6),q(11051678),0,.45,0);const e=O(i,kh(.2),q(16436245,{emissive:13273604,ei:.6,metal:.5}),0,.86,0,null,[.85,1.6,.85]),n=O(i,ar(.26,.02,18),q(t.glow,{emissive:t.glow,ei:.8}),0,.86,0,[Math.PI/2,0,0]);return n.castShadow=!1,{top:1.2,spin:e}}function x_(i,t){O(i,Bt(.24,.3,.1,8),q(5722958),0,.19,0);const e=O(i,ar(.26,.06,18),q(16436245,{emissive:13273604,ei:.5,metal:.7,rough:.25}),0,.62,0);return O(i,yt(.07,7),q(t.glow,{emissive:t.glow,ei:.9}),0,.9,0),{top:1,spin:e}}const Fl=[["dragon",/dragon/],["angel",/angel/],["vampire",/vampire|nighthawk/],["rat",/\brats?\b/],["elf",/el(f|ves|vish)/],["goblin",/goblin/],["monk",/swiftspear|monk/],["wolf",/wolf|wolves/],["ape",/\bapes?\b|monkey|gorilla/],["centaur",/centaur|spellbreaker/],["rider",/rider|cavalry|knight errant|paladin.*mount|horseman/],["wall",/\bwall\b|defender/],["wizard",/wizard|sorcer|mage|shaman|warlock|druid|seer/],["bird",/bird|owl|drake|griffin|sphinx|faerie|pegasus|hawk|eagle|roc\b/],["knight",/knight|soldier|warrior|samurai|human/],["beast",/beast|bear|wurm|hydra|boar|cat|lion|spider|insect|elephant|dinosaur|hound|dog|ox|frog|lizard|crocodile|rhino|horror/]];function v_(i){if(!i)return"warrior";if(i.type==="planeswalker"||i.archetype==="planeswalker")return"planeswalker";if(i.archetype==="shrine"||i.type==="enchantment")return"shrine";if(i.archetype==="relic"||i.type==="artifact")return"relic";const t=(i.name||"").toLowerCase(),e=(i.typeLine||"").toLowerCase();if(t.includes("chandra"))return"planeswalker";if(t.includes("cloudkin"))return"bird";for(const[r,a]of Fl)if(a.test(t))return r;if(e){for(const[r,a]of Fl)if(a.test(e))return r}const n=i.keywords||[],s=i.archetype||"warrior";return s==="wall"||n.includes("defender")?"wall":s==="flyer"||n.includes("flying")?"batFlyer":s==="archer"?"archer":s==="mage"?"wizard":s==="beast"?"beast":"warrior"}function y_(i,t,e){const n=Tn(i,{body:4153874,legs:5061412,belt:7877903,skin:Vi});return O(i,le(.17,.2,7),q(3560212),0,n.headY+.06,-.01),$e(i,n.headY+.01,n.headR*.92),Nh(i,.27,.62,.12),{top:n.headY+n.headR+.08}}function M_(i,t){const e=v_(i),n=new pe;let s;switch(e){case"elf":s=Qg(n,{archer:/archer/i.test(i.name||"")||i.archetype==="archer"||(i.range||1)>1});break;case"goblin":s=t_(n,{spear:/spear/i.test(i.name||"")});break;case"monk":s=e_(n);break;case"ape":s=n_(n);break;case"wolf":s=i_(n);break;case"rat":s=s_(n);break;case"beast":s=r_(n);break;case"dragon":s=a_(n);break;case"angel":s=o_(n,{sword:(/baneslayer/i.test(i.name||""),!0)});break;case"bird":s=c_(n,{});break;case"batFlyer":s=l_(n);break;case"vampire":s=h_(n);break;case"wall":s=d_(n,t);break;case"wizard":s=u_(n,{robe:(i.colors||[]).includes("U")?2450411:7153881});break;case"archer":s=y_(n);break;case"knight":s=f_(n,{},t);break;case"rider":s=p_(n,{devil:/hellrider|devil/i.test((i.name||"")+(i.typeLine||"")),hood:/murderous/i.test(i.name||""),armor:/murderous/i.test(i.name||"")?2565930:8330525,coat:/hellrider/i.test(i.name||"")?2696484:7029795,cape:/murderous/i.test(i.name||"")?4144966:t.color},t);break;case"centaur":s=m_(n);break;case"planeswalker":s=g_(n,{chandra:/chandra/i.test(i.name||"")||(i.colors||[]).includes("R")});break;case"shrine":s=__(n,t);break;case"relic":s=x_(n,t);break;default:s=Oh(n,{},t)}return n.userData.figure=e,{group:n,figure:e,...s}}const Ol="hexmagic-sound-muted";let Vs=null;function S_(i){if(!Vs||Vs.sampleRate!==i.sampleRate){Vs=i.createBuffer(1,i.sampleRate*2,i.sampleRate);const e=Vs.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}const t=i.createBufferSource();return t.buffer=Vs,t.loop=!0,t}function Zr(i,t,e,n,s){const r=i.gain;r.cancelScheduledValues(t),r.setValueAtTime(1e-4,t),r.exponentialRampToValueAtTime(Math.max(n,2e-4),t+e),r.exponentialRampToValueAtTime(1e-4,t+e+s)}function _e(i,t,e,n){const{type:s="sine",f:r=440,f2:a=null,dur:o=.2,a:c=.005,peak:l=.3}=n,h=i.createOscillator();h.type=s,h.frequency.setValueAtTime(r,e),a!=null&&h.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+o);const u=i.createGain();return Zr(u,e,c,l,o),h.connect(u).connect(t),h.start(e),h.stop(e+c+o+.05),h}function Ve(i,t,e,n){const{dur:s=.1,peak:r=.3,filter:a="bandpass",f:o=2e3,f2:c=null,q:l=1,a:h=.002}=n,u=S_(i),f=i.createBiquadFilter();f.type=a,f.frequency.setValueAtTime(o,e),c!=null&&f.frequency.exponentialRampToValueAtTime(Math.max(30,c),e+s),f.Q.value=l;const d=i.createGain();return Zr(d,e,h,r,s),u.connect(f).connect(d).connect(t),u.start(e),u.stop(e+h+s+.05),u}const Gs=i=>440*Math.pow(2,(i-69)/12),$a={land(i,t,e){_e(i,t,e,{type:"sine",f:150,f2:55,dur:.22,peak:.55}),Ve(i,t,e,{dur:.09,peak:.35,filter:"lowpass",f:900}),_e(i,t,e+.05,{type:"triangle",f:330,dur:.18,peak:.08})},deploy(i,t,e){Ve(i,t,e,{dur:.22,peak:.22,filter:"bandpass",f:500,f2:2600,q:1.2,a:.08}),_e(i,t,e+.16,{type:"sine",f:120,f2:60,dur:.16,peak:.4}),[523,659,784].forEach((n,s)=>_e(i,t,e+.2+s*.055,{type:"triangle",f:n,dur:.22,peak:.13}))},cast(i,t,e){[659,880,1175,1568].forEach((n,s)=>_e(i,t,e+s*.06,{type:"sine",f:n,dur:.35,peak:.16})),Ve(i,t,e,{dur:.4,peak:.08,filter:"highpass",f:3e3,a:.15})},spellResolve(i,t,e){Ve(i,t,e,{dur:.3,peak:.3,filter:"bandpass",f:3500,f2:400,q:.8}),_e(i,t,e+.02,{type:"sawtooth",f:300,f2:90,dur:.28,peak:.12})},diceRoll(i,t,e,n=1){let s=e,r=.045;for(;s<e+n-.05;)Ve(i,t,s,{dur:.035,peak:.16+Math.random()*.1,filter:"bandpass",f:1800+Math.random()*2600,q:2.5}),_e(i,t,s,{type:"triangle",f:700+Math.random()*500,f2:300,dur:.03,peak:.06}),s+=r*(.8+Math.random()*.5),r*=1.07},diceSettle(i,t,e){for(let n=0;n<2;n++){const s=e+n*.07;Ve(i,t,s,{dur:.05,peak:.28,filter:"bandpass",f:2400-n*600,q:3}),_e(i,t,s,{type:"triangle",f:520-n*120,f2:260,dur:.06,peak:.14})}},hit(i,t,e){_e(i,t,e,{type:"sine",f:190,f2:60,dur:.18,peak:.6}),Ve(i,t,e,{dur:.09,peak:.45,filter:"lowpass",f:1800,f2:300}),Ve(i,t,e,{dur:.04,peak:.25,filter:"highpass",f:2500})},miss(i,t,e){Ve(i,t,e,{dur:.26,peak:.3,filter:"bandpass",f:700,f2:3200,q:1.4,a:.05}),_e(i,t,e+.12,{type:"sine",f:420,f2:300,dur:.12,peak:.05})},crit(i,t,e){_e(i,t,e,{type:"sine",f:220,f2:45,dur:.32,peak:.75}),Ve(i,t,e,{dur:.16,peak:.5,filter:"lowpass",f:3e3,f2:250}),[1319,1760,2093,2637].forEach((n,s)=>_e(i,t,e+.03+s*.045,{type:"triangle",f:n,dur:.3,peak:.14}))},death(i,t,e){_e(i,t,e,{type:"sawtooth",f:330,f2:70,dur:.55,peak:.16}),_e(i,t,e,{type:"triangle",f:247,f2:62,dur:.55,peak:.18}),Ve(i,t,e+.3,{dur:.25,peak:.22,filter:"lowpass",f:700,f2:150})},towerHit(i,t,e){_e(i,t,e,{type:"sine",f:95,f2:32,dur:.6,peak:.85}),Ve(i,t,e,{dur:.35,peak:.45,filter:"lowpass",f:600,f2:90}),_e(i,t,e+.01,{type:"triangle",f:1240,f2:1180,dur:.7,peak:.07}),_e(i,t,e+.01,{type:"triangle",f:1860,f2:1790,dur:.5,peak:.04})},counter(i,t,e){_e(i,t,e,{type:"square",f:1400,f2:180,dur:.32,peak:.1}),Ve(i,t,e,{dur:.3,peak:.3,filter:"bandpass",f:4e3,f2:500,q:1.5}),_e(i,t,e+.22,{type:"sine",f:300,f2:120,dur:.2,peak:.25})},move(i,t,e){Ve(i,t,e,{dur:.07,peak:.12,filter:"lowpass",f:700}),Ve(i,t,e+.12,{dur:.07,peak:.1,filter:"lowpass",f:650})},win(i,t,e){[523,659,784,1047].forEach((n,s)=>{const r=e+s*.15;_e(i,t,r,{type:"triangle",f:n,dur:s===3?1.1:.3,peak:.28}),_e(i,t,r,{type:"sine",f:n*2,dur:s===3?.9:.25,peak:.08})}),[523,659,784].forEach(n=>_e(i,t,e+.6,{type:"sawtooth",f:n,dur:1.2,peak:.05,a:.1}))},lose(i,t,e){[392,370,311,262].forEach((n,s)=>{const r=e+s*.24;_e(i,t,r,{type:"triangle",f:n,dur:s===3?1.2:.35,peak:.26}),_e(i,t,r,{type:"sine",f:n/2,dur:s===3?1.2:.35,peak:.12})})}},b_={diceRoll:300,diceSettle:120,hit:90,miss:90,crit:90,death:160,towerHit:140,move:200,land:150,deploy:150,cast:120,counter:200,spellResolve:150,win:2e3,lose:2e3},w_={win:5,lose:5,crit:4,towerHit:4,counter:4,death:3,hit:3,miss:2,diceSettle:2,diceRoll:2,deploy:2,cast:2,land:2,spellResolve:1,move:1},E_=76,si=60/E_,kr=si*4,T_=[[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64],[50,57,62,65],[46,53,58,62],[43,50,55,58],[45,52,57,61]],A_=[38,34,41,36,38,34,43,33],R_=[[0,0,74,1.5],[0,1.5,77,.5],[0,2,76,1],[0,3,74,1],[1,0,72,2],[1,2,70,1],[1,3,69,1],[2,0,69,1],[2,1,72,1],[2,2,77,2],[3,0,76,1.5],[3,1.5,74,.5],[3,2,72,2],[4,0,74,1],[4,1,77,1],[4,2,81,1.5],[4,3.5,79,.5],[5,0,77,2],[5,2,74,2],[6,0,70,1],[6,1,74,1],[6,2,79,2],[7,0,76,1],[7,1,73,1],[7,2,69,2]],C_=8;class P_{constructor(){this.ctx=null,this.muted=!1;try{this.muted=localStorage.getItem(Ol)==="1"}catch{}this.history=[],this.started=[],this.lastAt={},this.recentStarts=[],this.musicOn=!1,this.musicTimer=null,this.nextBarTime=0,this.barIndex=0}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;const e=new t;this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.muted?0:1,this.limiter=e.createDynamicsCompressor(),this.limiter.threshold.value=-10,this.limiter.knee.value=12,this.limiter.ratio.value=6,this.limiter.attack.value=.003,this.limiter.release.value=.2,this.master.connect(this.limiter).connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.8,this.sfxBus.connect(this.master),this.musicBus=e.createGain(),this.musicBus.gain.value=1e-4,this.musicFilter=e.createBiquadFilter(),this.musicFilter.type="lowpass",this.musicFilter.frequency.value=3200,this.delay=e.createDelay(1),this.delay.delayTime.value=si*.75,this.fb=e.createGain(),this.fb.gain.value=.28,this.wet=e.createGain(),this.wet.gain.value=.22,this.musicBus.connect(this.musicFilter).connect(this.master),this.musicFilter.connect(this.delay),this.delay.connect(this.fb).connect(this.delay),this.delay.connect(this.wet).connect(this.master)}return this.ctx.state!=="running"&&this.ctx.resume().then(()=>this.startMusic()).catch(()=>{}),this.startMusic(),!0}startMusic(){if(!this.ctx||this.musicOn||this.ctx.state!=="running")return;this.musicOn=!0;const t=this.ctx.currentTime;this.musicBus.gain.cancelScheduledValues(t),this.musicBus.gain.setValueAtTime(1e-4,t),this.musicBus.gain.exponentialRampToValueAtTime(.16,t+3),this.nextBarTime=t+.1,this.barIndex=0,this.scheduleMusic(),this.musicTimer=setInterval(()=>this.scheduleMusic(),250)}scheduleMusic(){if(this.ctx)for(;this.nextBarTime<this.ctx.currentTime+1.2;)this.scheduleBar(this.barIndex%C_,this.nextBarTime),this.nextBarTime+=kr,this.barIndex++}scheduleBar(t,e){const n=this.ctx,s=this.musicBus,r=T_[t];for(const o of r)for(const c of[-6,6]){const l=n.createOscillator();l.type="sawtooth",l.frequency.value=Gs(o),l.detune.value=c;const h=n.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.exponentialRampToValueAtTime(.045,e+.9),h.gain.setValueAtTime(.045,e+kr-.6),h.gain.exponentialRampToValueAtTime(1e-4,e+kr+.3),l.connect(h).connect(s),l.start(e),l.stop(e+kr+.4)}for(const o of[0,2]){const c=e+o*si,l=n.createOscillator();l.type="triangle",l.frequency.value=Gs(A_[t]);const h=n.createGain();Zr(h,c,.03,.22,si*1.8),l.connect(h).connect(s),l.start(c),l.stop(c+si*2)}const a=[0,1,2,3,2,1,2,3];for(let o=0;o<8;o++){const c=e+o*si*.5,l=r[a[o]]+12,h=n.createOscillator();h.type="triangle",h.frequency.value=Gs(l);const u=n.createGain();Zr(u,c,.004,.07,.55),h.connect(u).connect(s),h.start(c),h.stop(c+.6)}for(const[o,c,l,h]of R_){if(o!==t)continue;const u=e+c*si,f=h*si,d=n.createOscillator();d.type="sine",d.frequency.value=Gs(l);const m=n.createOscillator();m.frequency.value=5.2;const _=n.createGain();_.gain.value=4,m.connect(_).connect(d.detune);const g=n.createOscillator();g.type="triangle",g.frequency.value=Gs(l);const p=n.createGain();p.gain.setValueAtTime(1e-4,u),p.gain.exponentialRampToValueAtTime(.11,u+.08),p.gain.setValueAtTime(.11,u+Math.max(.1,f-.12)),p.gain.exponentialRampToValueAtTime(1e-4,u+f+.05);const b=n.createGain();b.gain.value=.25,d.connect(p),g.connect(b).connect(p),p.connect(s),d.start(u),g.start(u),m.start(u),d.stop(u+f+.1),g.stop(u+f+.1),m.stop(u+f+.1)}}setMuted(t){this.muted=!!t;try{localStorage.setItem(Ol,this.muted?"1":"0")}catch{}if(this.ctx){const e=this.ctx.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(this.muted?0:1,e,.03)}return this.muted}toggleMute(){return this.setMuted(!this.muted)}play(t,e={}){const n={name:t,played:!1,reason:"",t:Math.round(performance.now()),delay:e.delay||0};if(this.history.push(n),this.history.length>300&&this.history.shift(),!$a[t])return n.reason="unknown",!1;if(!this.ctx)return n.reason="locked",!1;if(this.ctx.state!=="running")return n.reason="suspended",this.ctx.resume().catch(()=>{}),!1;if(this.muted)return n.reason="muted",!1;const s=performance.now(),r=b_[t]??80;if(!e.delay&&this.lastAt[t]!=null&&s-this.lastAt[t]<r)return n.reason="throttled",!1;this.recentStarts=this.recentStarts.filter(c=>s-c.t<140);const a=w_[t]??2;if(this.recentStarts.length>=4&&a<5){const c=Math.min(...this.recentStarts.map(l=>l.pr));if(a<=c)return n.reason="crowded",!1}this.lastAt[t]=s,this.recentStarts.push({t:s,pr:a});const o=this.ctx.currentTime+.01+(e.delay||0)/1e3;try{t==="diceRoll"?$a.diceRoll(this.ctx,this.sfxBus,o,(e.dur||1e3)/1e3):$a[t](this.ctx,this.sfxBus,o)}catch{return n.reason="error",!1}return n.played=!0,this.started.push(n),this.started.length>300&&this.started.shift(),!0}debug(){return{hasContext:!!this.ctx,state:this.ctx?this.ctx.state:"none",muted:this.muted,musicOn:this.musicOn,masterGain:this.master?+this.master.gain.value.toFixed(3):null,musicGain:this.musicBus?+this.musicBus.gain.value.toFixed(3):null,history:this.history.slice(-80),played:this.started.slice(-80).map(t=>t.name)}}}const ne=new P_,_n=1,Mi=.24;function Ge(i,t){const e=_n*1.54*i,n=_n*Math.sqrt(3)*1.03*(t+.5*(i&1)),s=_n*1.54*3,r=_n*Math.sqrt(3)*1.03*(3+.5);return new I(e-s,0,n-r)}function Si(i,t="#0f172a",e="#94a3b8",n="#f8fafc",s=1.1){const r=document.createElement("canvas");r.width=320,r.height=104;const a=r.getContext("2d");a.clearRect(0,0,320,104),a.fillStyle=t,a.strokeStyle=e,a.lineWidth=7,a.beginPath(),a.roundRect(10,12,300,80,20),a.fill(),a.stroke(),a.fillStyle=n,a.font="800 32px system-ui, -apple-system, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(i,160,53);const o=new sa(r);o.needsUpdate=!0;const c=new wh({map:o,transparent:!0,depthTest:!1}),l=new Fu(c);return l.scale.set(s*1.55,s*.5,1),l.renderOrder=20,l}function D_(i,t){const e=Math.min(255,Math.round((i>>16&255)*t)),n=Math.min(255,Math.round((i>>8&255)*t)),s=Math.min(255,Math.round((i&255)*t));return e<<16|n<<8|s}function Bl(i=1){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");let n=i*9973+17;const s=()=>(n=n*16807%2147483647,(n-1)/2147483646);e.fillStyle="#6fad45",e.fillRect(0,0,128,128);for(let a=0;a<900;a++){const o=s()*128,c=s()*128,l=120+Math.floor(s()*80);e.fillStyle=`rgba(${40+Math.floor(s()*40)}, ${l}, ${30+Math.floor(s()*30)}, ${.25+s()*.45})`,e.fillRect(o,c,1+s()*2,2+s()*4)}for(let a=0;a<18;a++)e.fillStyle=s()>.5?"rgba(244, 214, 90, 0.75)":"rgba(236, 240, 220, 0.7)",e.beginPath(),e.arc(s()*128,s()*128,1.1,0,Math.PI*2),e.fill();const r=new sa(t);return r.wrapS=r.wrapT=Yr,r.colorSpace=Xe,r.needsUpdate=!0,r}function L_(){const i=document.createElement("canvas");i.width=16,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#7eb6e6"),e.addColorStop(.45,"#b7d7ef"),e.addColorStop(.72,"#e7efc8"),e.addColorStop(1,"#c5d89a"),t.fillStyle=e,t.fillRect(0,0,16,256);const n=new sa(i);return n.colorSpace=Xe,n.needsUpdate=!0,n}const qa=new Map;function zl(i,t="normal"){const e=i+":"+t;if(qa.has(e))return qa.get(e);const n=document.createElement("canvas");n.width=128,n.height=128;const s=n.getContext("2d"),r=t==="crit"?"#fef3c7":t==="hit"?"#dcfce7":t==="miss"?"#e2e8f0":"#f8fafc",a=t==="crit"?"#d97706":t==="hit"?"#16a34a":t==="miss"?"#64748b":"#94a3b8",o=t==="crit"?"#b45309":t==="hit"?"#15803d":t==="miss"?"#475569":"#0f172a";s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle=a,s.lineWidth=10,s.beginPath(),s.roundRect(7,7,114,114,18),s.stroke();const c={1:[[64,64]],2:[[36,36],[92,92]],3:[[36,36],[64,64],[92,92]],4:[[36,36],[92,36],[36,92],[92,92]],5:[[36,36],[92,36],[64,64],[36,92],[92,92]],6:[[36,32],[92,32],[36,64],[92,64],[36,96],[92,96]]};s.fillStyle=o;for(const[h,u]of c[i]||[])s.beginPath(),s.arc(h,u,i===1?14:11,0,Math.PI*2),s.fill();const l=new sa(n);return l.colorSpace=Xe,l.needsUpdate=!0,qa.set(e,l),l}const Hl=[3,4,1,6,2,5];function I_(i,t=0){const e=new dn(0,0,0,"XYZ");i===1?e.set(0,0,0):i===6?e.set(Math.PI,0,0):i===2?e.set(-Math.PI/2,0,0):i===5?e.set(Math.PI/2,0,0):i===3?e.set(0,0,Math.PI/2):i===4&&e.set(0,0,-Math.PI/2);const n=new In().setFromEuler(e);return new In().setFromAxisAngle(new I(0,1,0),t).multiply(n)}class U_{constructor(t,e){this.container=t,this.onHexClick=e,this.scene=new ku,this.scene.background=L_(),this.scene.fog=new sc(13229488,28,62);const n=t.clientWidth||800,s=t.clientHeight||600;this.camera=new ln(42,n/s,.1,120),this.renderer=new Lg({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(n,s),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=th,t.appendChild(this.renderer.domElement),this.controls=new Ug(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.maxPolarAngle=Math.PI*.45,this.controls.minDistance=6,this.controls.maxDistance=44,this.resetCamera();const r=new Vu(15267071,7049018,1.25);this.scene.add(r);const a=new sl(16775149,1.45);a.position.set(8,18,10),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.near=2,a.shadow.camera.far=45,a.shadow.camera.left=-12,a.shadow.camera.right=12,a.shadow.camera.top=12,a.shadow.camera.bottom=-12,this.scene.add(a);const o=new sl(16770992,.45);o.position.set(-10,10,-8),this.scene.add(o);const c=new rr(46,36),l=new Ee({map:Bl(7),color:16777215,roughness:.95,metalness:0}),h=new Xt(c,l);h.rotation.x=-Math.PI/2,h.position.y=-.18,h.receiveShadow=!0,this.scene.add(h),this.hexMeshes=new Map,this.hexPickables=[],this.unitGroup=new pe,this.stackGroup=new pe,this.vfxGroup=new pe,this.towerGroup=new pe,this.battleDiceGroup=new pe,this.scene.add(this.unitGroup,this.stackGroup,this.vfxGroup,this.towerGroup,this.battleDiceGroup),this.leylineRefs=[],this.battleCam={active:!1,saved:null,camTween:null,focusMid:null,camSide:null},this.battleDice=[],this.towerRefs=[null,null],this.unitViews=new Map,this.ghosts=new Map,this.fxTweens=[],this.pendingAttacks=new Map,this.fxEngine=null,this.fxRestoredAt=0,this.fxLayer=document.getElementById("fx-layer"),this.fxLayer||(this.fxLayer=document.createElement("div"),this.fxLayer.id="fx-layer",document.body.appendChild(this.fxLayer)),this.vfxParticles=[],this.animatedUnits=[],this.animatedStack=[],this.buildBoard(),this.buildScenery(),this.buildTowers(),this.setupPointer(),window.addEventListener("resize",()=>this.onResize()),this.clock=new Yu,this.animate()}isPortraitView(){const t=this.container.clientWidth||800,e=this.container.clientHeight||600;return t/e<.92}resetCamera(){const t=this.container.clientWidth||800,e=this.container.clientHeight||600,n=t/e;if(n<.92){this.camera.fov=44,this.camera.aspect=n,this.camera.updateProjectionMatrix();const a=Math.tan(44*Math.PI/360),c=5.45/(a*n),l=10.5/a,h=Math.max(c,l,22)*1.2,u=0,f=1.06;this.camera.position.set(0,Math.sin(f)*h,u-Math.cos(f)*h),this.controls.target.set(0,.2,u)}else{this.camera.fov=42,this.camera.aspect=n,this.camera.updateProjectionMatrix();const a=Math.tan(42*Math.PI/360),c=6.4/(a*n),l=10.2/a,h=Math.max(c,l,22),u=.98,f=-.35;this.camera.position.set(0,Math.sin(u)*h,f-Math.cos(u)*h),this.controls.target.set(0,.2,f)}this.camera.lookAt(this.controls.target),this.controls.update()}buildBoard(){const t=new Rn(_n*.96,_n*.99,Mi,6);t.rotateY(Math.PI/6);const e=new ds(_n*.72,_n*.88,6);e.rotateX(-Math.PI/2);for(let n=0;n<Wr;n++)for(let s=0;s<Xr;s++){if(!ri(n,s))continue;const r=Ge(n,s),a=Yn.some(m=>m.c===n&&m.r===s),o=Tt({c:n,r:s},Ks),c=Tt({c:n,r:s},Zs);let l=8172354;o<=2?l=6989903:c<=2&&(l=9419866),(n+s)%2===0&&(l=D_(l,.92)),a&&(l=4168312);const h=new Ee({map:Bl(n*13+s*7+3),color:l,roughness:.92,metalness:0,emissive:new Yt(0),emissiveIntensity:.45}),u=new Ee({color:7031338,roughness:.95,metalness:0}),f=[u,h,u],d=new Xt(t,f);if(d.position.set(r.x,0,r.z),d.receiveShadow=!0,d.userData={c:n,r:s,baseColor:l,isLey:a,topMat:h},this.scene.add(d),this.hexMeshes.set(`${n},${s}`,d),this.hexPickables.push(d),a){const m=new pe;m.position.set(r.x,Mi/2,r.z);const _=new An({color:3003583,side:Ue,transparent:!0,opacity:.9}),g=new Xt(e,_);g.position.y=.018,m.add(g);const p=new An({color:1357990,transparent:!0,opacity:.34,side:Ue}),b=new Xt(new ac(_n*.72,6),p);b.rotation.x=-Math.PI/2,b.rotation.z=Math.PI/6,b.position.y=.014,m.add(b);const E=new An({color:6220500,transparent:!0,opacity:0,side:Ue}),v=new Xt(new ds(_n*.65,_n*.82,6),E);v.rotation.x=-Math.PI/2,v.position.y=.03,m.add(v);const C=new pe,T=[],A=new ys(.19,0);for(let w=0;w<3;w++){const x=w*Math.PI*2/3+.4,D=new Ee({color:6220500,emissive:1357990,emissiveIntensity:.85,roughness:.15,metalness:.2}),z=new Xt(A,D);z.scale.set(.85,1.5,.85),z.position.set(Math.cos(x)*.74,.42,Math.sin(x)*.74),C.add(z),T.push({mesh:z,mat:D,phase:w*2.1})}m.add(C);const P=Si("💎 +1 MANA","#042f2e","#2dd4bf","#ccfbf1",.86);P.position.set(0,.56,-.78),m.add(P),this.scene.add(m),this.leylineRefs.push({c:n,r:s,grp:m,rMat:_,poolMat:p,pulseRing:v,pulseMat:E,crystalOrbit:C,crystals:T,label:P,lastOwner:-2})}}}buildScenery(){const t=new pe,e=new Ee({color:7029795,roughness:.9}),n=[new Ee({color:3107634,roughness:.85}),new Ee({color:4028984,roughness:.85}),new Ee({color:2382892,roughness:.85})],s=new Ee({color:9276026,roughness:.95}),r=new Ee({color:4160820,roughness:.9}),a=new Ee({color:7313992,roughness:1}),o=(u,f,d,m)=>{const _=new pe,g=new Xt(new Rn(.12,.18,.7,6),e);g.position.y=.35,g.castShadow=!0,_.add(g);const p=new Xt(new vs(.62,1.35,7),n[m%3]);p.position.y=1.25,p.castShadow=!0,_.add(p);const b=new Xt(new vs(.46,.95,7),n[(m+1)%3]);b.position.y=1.85,b.castShadow=!0,_.add(b),_.position.set(u,-.05,f),_.scale.setScalar(d),t.add(_)},c=(u,f,d)=>{const m=new Xt(new aa(.38*d,0),s);m.position.set(u,.12*d,f),m.rotation.set(.4,d,.2),m.castShadow=!0,t.add(m)},l=(u,f,d)=>{const m=new Xt(new Di(.38*d,7,6),r);m.position.set(u,.22*d,f),m.scale.y=.7,m.castShadow=!0,t.add(m)};[[-7.4,-5.6,1.15,0],[-8.2,-2.4,.95,1],[-7.8,1.2,1.25,2],[-8.4,4.4,1,0],[-6.6,6.6,1.1,1],[-3.2,7.4,.9,2],[.4,7.8,1.2,0],[3.6,7.3,1,1],[6.8,6.4,1.15,2],[8.2,3.6,.95,0],[7.6,.2,1.2,1],[8.4,-3.2,1.05,2],[7.2,-6,1.1,0],[3.8,-7.2,.95,1],[.2,-7.6,1.2,2],[-3.4,-7,1,0]].forEach(([u,f,d,m])=>o(u,f,d,m)),[[-6.4,-4.2],[6.5,4.8],[-6.8,3.4],[6.2,-4.6],[-5.2,6.2],[5.4,-6.4]].forEach(([u,f],d)=>c(u,f,.8+d%3*.25)),[[-6,.4],[6.1,-1.2],[-4.6,-6.2],[4.8,6.4],[-7.2,-.6],[7,1.8]].forEach(([u,f],d)=>l(u,f,.85+d%2*.3)),[[-16,-8,5.5],[15,6,6.2],[-14,10,4.8],[13,-12,5.2],[0,16,7]].forEach(([u,f,d])=>{const m=new Xt(new Di(d,12,8),a);m.position.set(u,-d*.62,f),m.scale.y=.45,t.add(m)}),this.scene.add(t)}buildTowers(){[Ks,Zs].forEach((t,e)=>{const n=Ge(t.c,t.r),s=new pe;s.position.set(n.x,Mi/2,n.z);const r=e===0?3900150:15680580,a=e===0?6333946:16281969,o=new Ee({color:4674921,roughness:.65,metalness:.25}),c=new Ee({color:r,emissive:r,emissiveIntensity:.25,roughness:.35,metalness:.4}),l=new Ee({color:a,emissive:a,emissiveIntensity:.9,roughness:.2}),h=new Xt(new Rn(.68,.8,.55,6),o);h.position.y=.275,h.castShadow=!0,s.add(h);const u=new Xt(new Rn(.45,.56,1.05,6),o);u.position.y=1.05,u.castShadow=!0,s.add(u);const f=new Xt(new Rn(.56,.56,.16,6),c);f.position.y=1.58,s.add(f);const d=new Xt(new ys(.34,0),l);d.position.y=2.18,s.add(d);const m=new pe;s.add(m);const g=Si(e===0?"YOU · 20 HP":"VEX · 20 HP",e===0?"#1e3a8a":"#7f1d1d",e===0?"#60a5fa":"#f87171","#ffffff",1.28);g.position.y=3.05,s.add(g),this.towerGroup.add(s),this.towerRefs[e]={grp:s,crystal:d,manaGroup:m,hpSprite:g,lastHp:20,lastLands:0,lastName:e===0?"YOU":"VEX"}})}updateTowers(t){t.forEach((e,n)=>{const s=this.towerRefs[n];if(!s)return;const r=e.name.toUpperCase();if((s.lastHp!==e.hp||s.lastName!==r)&&(s.lastHp=e.hp,s.lastName=r,s.grp.remove(s.hpSprite),s.hpSprite.material.map.dispose(),s.hpSprite.material.dispose(),s.hpSprite=Si(`${r} · ${Math.max(0,e.hp)} HP`,n===0?"#1e3a8a":"#7f1d1d",n===0?"#60a5fa":"#f87171","#ffffff",1.28),s.hpSprite.position.y=3.05,s.grp.add(s.hpSprite)),s.lastLands!==e.lands){for(s.lastLands=e.lands;s.manaGroup.children.length;)s.manaGroup.remove(s.manaGroup.children[0]);const a=Math.min(e.lands,10),o=n===0?3718648:16486972,c=new Ee({color:o,emissive:o,emissiveIntensity:.6});for(let l=0;l<a;l++){const h=l/Math.max(a,6)*Math.PI*2,u=new Xt(new vs(.09,.36,5),c);u.position.set(Math.cos(h)*.78,.24,Math.sin(h)*.78),s.manaGroup.add(u)}}})}buildUnitModel(t,e,n,s=!1){const r=new pe,a=t.owner===0?2450411:14427686,o=t.owner===0?6333946:16281969;t.owner;const c=new Ee({color:a,emissive:a,emissiveIntensity:t.sick?.05:.22,roughness:.4,metalness:.25});new Ee({color:15857145,roughness:.28,metalness:.72}),new Ee({color:3359061,roughness:.65}),new Ee({color:16436245,emissive:13273604,emissiveIntensity:.4,metalness:.6,roughness:.25});const l=new Xt(new Rn(.5,.56,.14,18),c);l.position.y=.07,l.castShadow=!0,r.add(l);const h=new Xt(new ds(.52,.64,24),new An({color:s?4906624:o,side:Ue,transparent:!0,opacity:s?.95:.75}));h.rotation.x=-Math.PI/2,h.position.y=.02,r.add(h),s&&this.animatedUnits.push({type:"pulse",obj:h,phase:t.id});const u=M_(t.card,{color:a,glow:o}),f=u.group;if(f.scale.set(1.95,1.8,1.95),f.rotation.y=t.owner===0?Math.PI*.84:-Math.PI*.84,r.add(f),u.flyer&&u.wL&&u.wR){const d=u.hover??.45;f.position.y=d,this.animatedUnits.push({type:"flyer",obj:f,wL:u.wL,wR:u.wR,phase:t.id*1.3,baseY:d,wLz:u.wL.rotation.z,wRz:u.wR.rotation.z})}if(u.spin&&this.animatedUnits.push({type:"spin",obj:u.spin,phase:t.id}),t.tapped&&(f.rotation.y+=Math.PI/4,f.rotation.z=-.22),t.pacified){const d=new Xt(new tr(.46,.045,6,16),new An({color:14870768}));d.rotation.x=Math.PI/2,d.position.y=.42,r.add(d)}if(t.isCombatant){const d=[];t.keywords.includes("flying")?d.push("✦"):t.range>1&&d.push("◎"),t.keywords.includes("deathtouch")&&d.push("☠"),t.keywords.includes("first_strike")&&d.push("⚡"),t.keywords.includes("lifelink")&&d.push("♥"),t.keywords.includes("defender")&&d.push("🛡");const m=d.length?" "+d.slice(0,2).join(""):"",_=Math.max(0,n-t.damage),g=t.card.type==="planeswalker"?`PW ${_}${m}`:`${e}/${_}${m}`,p=t.sick?"#334155":t.owner===0?"#1d4ed8":"#b91c1c",b=t.tapped?"#64748b":t.movedDist>=2?"#facc15":s?"#4ade80":t.owner===0?"#93c5fd":"#fca5a5",E=Si(g,p,b,"#ffffff",.72);E.position.set(0,.36,-.32),r.add(E)}else{const d=Si(t.card.type==="artifact"?"RELIC":"SHRINE","#422006","#facc15","#fef08a",.66);d.position.set(0,.42,-.32),r.add(d)}return r}updateLeylines(t){for(const e of this.leylineRefs){const n=t.units.find(h=>h.isCombatant&&h.c===e.c&&h.r===e.r),s=n?n.owner:null;if(e.lastOwner===s)continue;e.lastOwner=s;const r=s===0?3718648:s===1?16281969:3003583,a=s===0?165063:s===1?14427686:1357990;e.rMat.color.setHex(r),e.poolMat.color.setHex(r),e.poolMat.opacity=s!==null?.52:.34,e.pulseMat.color.setHex(r);for(const h of e.crystals)h.mat.color.setHex(r),h.mat.emissive.setHex(a),h.mat.emissiveIntensity=s!==null?1.15:.85;e.grp.remove(e.label),e.label.material.map&&e.label.material.map.dispose(),e.label.material.dispose();const o=s===0?"💎 +1 MANA · YOU":s===1?"💎 +1 MANA · VEX":"💎 +1 MANA",c=s===0?"#0c4a6e":s===1?"#7f1d1d":"#042f2e",l=s===0?"#38bdf8":s===1?"#f87171":"#2dd4bf";e.label=Si(o,c,l,"#f0fdfa",.84),e.label.position.set(0,.56,-.78),e.grp.add(e.label)}}syncState(t,e={}){this.updateTowers(t.players),this.updateLeylines(t);const n={deploy:2278750,move:3718648,attack:15680580,spell:16096779,selected:16436245,declared:16486972,target:15680580,attacker:15680580,blocker:4906624,blockable:16020150,blocking:3718648,opp:16638023,oppfrom:16498468,opptarget:16478597};for(const[l,h]of this.hexMeshes.entries()){const u=e[l],f=h.userData.topMat||h.material;u&&n[u]?(f.emissive.setHex(n[u]),f.emissiveIntensity=u==="selected"||u==="opp"||u==="oppfrom"||u==="opptarget"?.95:.65):(f.emissive.setHex(0),f.emissiveIntensity=0)}const s=t.fxEvents?t.fxEvents.splice(0):[],r=this.fxEngine!==t||this.fxRestoredAt!==(t.restoredAt||0);r&&(this.fxEngine=t,this.fxRestoredAt=t.restoredAt||0,this.clearFx());const a=new Set;if(!r)for(const l of s)l.type==="attack"&&(l.defDied&&l.targetUnitId!=null&&a.add(l.targetUnitId),l.attDied&&a.add(l.attackerId));const o=new Set(t.units.map(l=>l.id)),c=this.unitViews||new Map;for(;this.unitGroup.children.length;)this.unitGroup.remove(this.unitGroup.children[0]);this.animatedUnits=[],this.unitViews=new Map;for(const[l,h]of c.entries())o.has(l)||this.ghosts.has(l)||(this.vfxGroup.add(h.group),this.ghosts.set(l,{group:h.group,c:h.c,r:h.r,held:a.has(l)}));for(const l of t.units){const h=Ge(l.c,l.r),u=t.winner===null&&t.stack.length===0&&(l.owner===t.activePlayer&&(t.mode!=="ai"||l.owner===0)||t.phase==="COMBAT"&&t.combat&&t.combat.step==="block"&&l.owner===1-t.activePlayer&&!(t.mode==="ai"&&l.owner===1))&&l.isCombatant&&!l.tapped&&!l.pacified&&(!l.sick||t.combat&&t.combat.step==="block")&&(t.phase==="MOVE"&&l.moveLeft>0||t.phase==="COMBAT"&&!l.attacked&&t.getAttackableTargets(l).length>0||t.phase==="COMBAT"&&t.combat&&t.combat.step==="block"&&l.owner===1-t.activePlayer&&t.legalBlocksFor(l.id).length>0),f=this.buildUnitModel(l,t.getUnitPower(l),t.getUnitToughness(l),u);f.position.set(h.x,Mi/2,h.z),f.userData.unitId=l.id,this.unitGroup.add(f),this.unitViews.set(l.id,{group:f,c:l.c,r:l.r})}for(r||this.playFxEvents(s);this.stackGroup.children.length;)this.stackGroup.remove(this.stackGroup.children[0]);for(this.animatedStack=[],t.stack.forEach((l,h)=>{const u=l.target&&l.target.c!=null?l.target:t.players[l.caster].tower,f=Ge(u.c,u.r),d=new pe;d.position.set(f.x,Mi/2+1.1+h*.45,f.z);const m=l.card.effect==="counter"?3718648:l.card.effect==="burn"?16347926:l.card.effect==="aoe_wrath"?16777215:12616956,_=new Ee({color:m,emissive:m,emissiveIntensity:.9,transparent:!0,opacity:.9}),g=new Xt(new ys(.32,0),_),p=new Xt(new tr(.54,.045,8,22),_);p.rotation.x=Math.PI/2,d.add(g,p);const b=Si(`⚡ ${l.card.name}`,"#2e1065","#c084fc","#f3e8ff",1.12);b.position.y=.72,d.add(b),this.stackGroup.add(d),this.animatedStack.push({grp:d,orb:g,ring:p,phase:h*1.4})});t.lastVfx.length>0;){const l=t.lastVfx.shift();l.hex&&l.hex.c!=null&&this.spawnBurst(l.hex.c,l.hex.r,l.color||16096779)}}spawnBurst(t,e,n){const s=Ge(t,e),r=new Di(.09,6,6),a=new An({color:n,transparent:!0,opacity:1});for(let o=0;o<14;o++){const c=new Xt(r,a.clone());c.position.set(s.x,.7,s.z);const l=Math.random()*Math.PI*2,h=1.6+Math.random()*2.4,u=1.5+Math.random()*2.5;this.vfxGroup.add(c),this.vfxParticles.push({mesh:c,vx:Math.cos(l)*h,vy:u,vz:Math.sin(l)*h,life:.65})}}setupPointer(){const t=new $u,e=new St;let n=0,s=0;const r=this.renderer.domElement;r.addEventListener("pointerdown",a=>{n=a.clientX,s=a.clientY}),r.addEventListener("pointerup",a=>{if(Math.hypot(a.clientX-n,a.clientY-s)>10)return;const c=r.getBoundingClientRect();e.x=(a.clientX-c.left)/c.width*2-1,e.y=-((a.clientY-c.top)/c.height)*2+1,t.setFromCamera(e,this.camera);const l=t.intersectObjects(this.hexPickables,!1);if(l.length>0){const{c:h,r:u}=l[0].object.userData;this.onHexClick&&this.onHexClick(h,u)}})}onResize(){const t=this.container.clientWidth||800,e=this.container.clientHeight||600;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.battleCam.active||this.resetCamera()}clearFx(){for(const t of this.ghosts.values())this.vfxGroup.remove(t.group);this.ghosts.clear(),this.fxTweens=[],this.pendingAttacks.clear(),this.fxLayer&&(this.fxLayer.innerHTML="")}addTween(t,e,n){this.fxTweens.push({t0:performance.now(),dur:t,update:e,done:n})}updateFxTweens(){const t=performance.now();for(let e=this.fxTweens.length-1;e>=0;e--){const n=this.fxTweens[e],s=Math.min(1,(t-n.t0)/n.dur);try{n.update(s)}catch{}if(s>=1&&(this.fxTweens.splice(e,1),n.done))try{n.done()}catch{}}}hexScreen(t,e,n=1.6){const s=Ge(t,e);s.y=n,s.project(this.camera);const r=this.renderer.domElement.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(-s.y+1)/2*r.height}}floatText(t,e,n,s="",r=0){if(!this.fxLayer)return;const a=document.createElement("div");a.className=("dmg-float "+s).trim(),a.textContent=n;const o=this.hexScreen(t,e,1.9);a.style.left=o.x+"px",a.style.top=o.y+"px",a.style.animationDelay=r+"ms",this.fxLayer.appendChild(a),setTimeout(()=>a.remove(),1200+r)}flashObject(t,e=16726843,n=3){if(!t)return;const s=[];t.traverse(r=>{r.isMesh&&r.material&&!Array.isArray(r.material)&&r.material.emissive&&s.push({m:r.material,e:r.material.emissive.getHex(),i:r.material.emissiveIntensity})}),s.length&&this.addTween(480,r=>{const a=r<1&&Math.floor(r*n*2)%2===0;for(const o of s)a?(o.m.emissive.setHex(e),o.m.emissiveIntensity=1.8):(o.m.emissive.setHex(o.e),o.m.emissiveIntensity=o.i)},()=>{for(const r of s)r.m.emissive.setHex(r.e),r.m.emissiveIntensity=r.i})}shakeObject(t){if(!t)return;const e=t.position.x;this.addTween(420,n=>{t.position.x=e+Math.sin(n*Math.PI*6)*.13*(1-n)},()=>{t.position.x=e})}viewGroup(t){const e=this.unitViews.get(t);if(e)return e.group;const n=this.ghosts.get(t);return n?n.group:null}lunge(t,e,n,s){const r=this.viewGroup(t);if(!r||!e||!n)return;const a=Ge(e.c,e.r),o=Ge(n.c,n.r),c=o.x-a.x,l=o.z-a.z,h=s?.12:.45,u=r.position.y;this.flashObject(r,16775086,1),this.addTween(s?300:380,f=>{const d=f<.4?f/.4:1-(f-.4)/.6;r.position.x=a.x+c*h*d,r.position.z=a.z+l*h*d,r.position.y=u+(s?0:.18*d)},()=>{r.position.x=a.x,r.position.z=a.z,r.position.y=u}),s&&this.spawnShot(e,n)}spawnShot(t,e){const n=Ge(t.c,t.r),s=Ge(e.c,e.r),r=new Xt(new Di(.13,8,8),new An({color:16638023}));r.position.set(n.x,1,n.z),this.vfxGroup.add(r),this.addTween(220,a=>{r.position.set(n.x+(s.x-n.x)*a,1+Math.sin(a*Math.PI)*.4,n.z+(s.z-n.z)*a)},()=>{this.vfxGroup.remove(r),r.material.dispose()})}slideUnit(t,e,n){const s=this.unitViews.get(t);if(!s||!e||e.c==null)return;ne.play("move");const r=s.group,a=Ge(e.c,e.r),o=Ge(n.c,n.r),c=r.position.y;r.position.x=a.x,r.position.z=a.z,this.addTween(300,l=>{const h=1-Math.pow(1-l,3);r.position.x=a.x+(o.x-a.x)*h,r.position.z=a.z+(o.z-a.z)*h,r.position.y=c+Math.sin(l*Math.PI)*.22},()=>{r.position.x=o.x,r.position.z=o.z,r.position.y=c})}releaseGhost(t,e=0){const n=this.ghosts.get(t);n&&(n.held=!1,n.scheduled=!0,setTimeout(()=>this.fadeGhost(t),e))}fadeGhost(t){const e=this.ghosts.get(t);if(!e||e.fading)return;e.fading=!0,ne.play("death");const n=e.group,s=[];n.traverse(o=>{const c=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(const l of c)l.transparent=!0,s.push({m:l,o:l.opacity})});const r=n.position.y,a=Math.random()<.5?1:-1;this.addTween(620,o=>{n.rotation.z=a*o*1.45,n.position.y=r-o*.35;for(const c of s)c.m.opacity=c.o*(1-o)},()=>{this.vfxGroup.remove(n),this.ghosts.delete(t)})}hitTower(t,e,n,s,r,a=0,o="towerHit"){setTimeout(()=>{const c=this.towerRefs[t];c&&(this.flashObject(c.grp,s>0?16726843:16777215,3),s>0&&this.shakeObject(c.grp)),s>0?ne.play(o):o!=="towerHit"&&ne.play("miss"),this.spawnBurst(e,n,s>0?15680580:9741240),s>0?(this.floatText(e,n,"-"+s,"tower-hit"),r!=null&&this.floatText(e,n,Math.max(0,r)+" HP left","hp-left",280)):this.floatText(e,n,"MISS","miss")},a)}hitUnit(t,e,n,s,r={}){const a=r.delay||0,o=r.label||null;setTimeout(()=>{const c=this.viewGroup(t);r.sfx!==!1&&ne.play(s>0?"hit":"miss"),s>0?(this.flashObject(c,16726843,3),this.shakeObject(c),this.spawnBurst(e,n,16347926),this.floatText(e,n,"-"+s,"unit-hit"),o&&this.floatText(e,n,o,"hp-left",260)):this.floatText(e,n,"MISS","miss")},a)}playFxEvents(t){const e=new Set;for(const n of t)n.type==="attack"&&(n.defDied&&n.targetUnitId!=null&&e.add(n.targetUnitId),n.attDied&&e.add(n.attackerId));for(const n of t)if(n.type==="move")this.slideUnit(n.unitId,n.from,n.to);else if(n.type==="damage")n.kind==="tower"?this.hitTower(n.owner,n.c,n.r,n.amount,n.hpAfter):this.hitUnit(n.unitId,n.c,n.r,n.amount);else if(n.type==="death")e.has(n.unitId)||this.releaseGhost(n.unitId,260);else if(n.type==="attack"){const s=n.counterDmg!=null;this.pendingAttacks.set(n.fxId,{ev:n,attackDone:!1,counterDone:!s}),setTimeout(()=>this.finishAttackFx(n.fxId),7e3)}for(const[n,s]of this.ghosts.entries())!s.held&&!s.fading&&!s.scheduled&&this.releaseGhost(n,200)}onAttackDiceSettled(t){const e=this.pendingAttacks.get(t);if(!e||e.attackDone)return;e.attackDone=!0;const n=e.ev,s=n.attackerHex&&n.targetHex&&Tt(n.attackerHex,n.targetHex)>1;this.lunge(n.attackerId,n.attackerHex,n.targetHex,s);const r=160;{const a=!!n.crits;if(n.targetKind!=="tower"){const o=n.dmg>0?a?"crit":"hit":"miss";setTimeout(()=>ne.play(o),r)}}n.targetKind==="tower"?this.hitTower(n.targetOwner,n.targetHex.c,n.targetHex.r,n.dmg,n.hpAfter,r,n.crits?"crit":"towerHit"):(this.hitUnit(n.targetUnitId,n.targetHex.c,n.targetHex.r,n.dmg,{sfx:!1,delay:r,label:n.lethal&&n.dmg>0?"Deathtouch":null}),n.defDied&&setTimeout(()=>this.releaseGhost(n.targetUnitId,420),r),n.trample&&this.hitTower(n.trample.owner,n.trample.c,n.trample.r,n.trample.amount,n.trample.hpAfter,r+350)),e.counterDone&&this.completeAttack(t)}onCounterDiceSettled(t){const e=this.pendingAttacks.get(t);if(!e||e.counterDone)return;e.counterDone=!0;const n=e.ev;e.attackDone||this.onAttackDiceSettled(t),this.lunge(n.targetUnitId,n.targetHex,n.attackerHex,!1),this.hitUnit(n.attackerId,n.attackerHex.c,n.attackerHex.r,n.counterDmg||0,{sfx:!1,delay:160}),setTimeout(()=>ne.play((n.counterDmg||0)>0?n.counterCrits?"crit":"hit":"miss"),160),n.attDied&&setTimeout(()=>this.releaseGhost(n.attackerId,460),160),this.completeAttack(t)}finishAttackFx(t){const e=this.pendingAttacks.get(t);e&&(e.attackDone||this.onAttackDiceSettled(t),e.counterDone||this.onCounterDiceSettled(t),this.completeAttack(t))}completeAttack(t){const e=this.pendingAttacks.get(t);!e||!e.attackDone||!e.counterDone||this.pendingAttacks.delete(t)}isBattleCameraActive(){return!!this.battleCam.active}tweenCameraTo(t,e,n,s=360,r=null){const a=this.camera.position.clone(),o=this.controls.target.clone(),c=this.camera.fov,l=t.clone(),h=e.clone(),u=n;this.battleCam.camTween={t0:performance.now(),dur:s,update:f=>{const d=f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;this.camera.position.lerpVectors(a,l,d),this.controls.target.lerpVectors(o,h,d),this.camera.fov=c+(u-c)*d,this.camera.updateProjectionMatrix(),this.camera.lookAt(this.controls.target)},done:r}}enterBattleCamera(t){const e=this.pendingAttacks.get(t);if(!e||!e.ev||!e.ev.attackerHex||!e.ev.targetHex)return!1;const n=e.ev;this.battleCam.active||(this.battleCam.saved={pos:this.camera.position.clone(),target:this.controls.target.clone(),fov:this.camera.fov}),this.battleCam.active=!0,this.controls.enabled=!1;const s=Ge(n.attackerHex.c,n.attackerHex.r),r=Ge(n.targetHex.c,n.targetHex.r),a=s.clone().add(r).multiplyScalar(.5),o=r.clone().sub(s);o.y=0;const c=Math.max(1.2,o.length());o.lengthSq()<.001&&o.set(0,0,1),o.normalize();const l=this.viewGroup(n.attackerId);if(l&&(l.rotation.y=Math.atan2(o.x,o.z)),n.targetKind!=="tower"&&n.targetUnitId!=null){const v=this.viewGroup(n.targetUnitId);v&&(v.rotation.y=Math.atan2(-o.x,-o.z))}const h=new I(-o.z,0,o.x),u=new I(o.z,0,-o.x),f=this.camera.position.clone().sub(a);f.y=0;const d=f.dot(h)>=f.dot(u)?h:u,m=this.isPortraitView(),_=(m?8.2:6)+Math.min(2.4,(c-1.5)*.8),g=m?3.55:2.65,p=m?44:38,b=a.clone().addScaledVector(d,_);b.y=g;const E=a.clone();return E.y=.82,this.battleCam.focusMid=a.clone(),this.battleCam.camSide=d.clone(),this.battleCam.fightDir=o.clone(),this.tweenCameraTo(b,E,p,340),!0}exitBattleCamera(t=!1){if(this.clearBattleDice(),!this.battleCam.active)return;this.battleCam.active=!1;const e=this.battleCam.saved;if(this.battleCam.saved=null,t||!e){this.battleCam.camTween=null,this.controls.enabled=!0,this.resetCamera();return}this.tweenCameraTo(e.pos,e.target,e.fov,360,()=>{this.controls.enabled=!0,this.controls.update()})}clearBattleDice(){for(const t of this.battleDice)this.battleDiceGroup.remove(t.mesh),t.halo&&this.battleDiceGroup.remove(t.halo),t.mesh.geometry.dispose(),Array.isArray(t.mesh.material)&&t.mesh.material.forEach(e=>e.dispose()),t.halo&&(t.halo.geometry.dispose(),t.halo.material.dispose());this.battleDice=[]}rollBattleDice(t,e=!1,n=820){if(this.clearBattleDice(),!t||t.length===0)return;const s=this.battleCam.focusMid?this.battleCam.focusMid.clone():new I(0,0,0),r=this.battleCam.camSide?this.battleCam.camSide.clone():new I(0,0,-1),a=this.battleCam.fightDir?this.battleCam.fightDir.clone():new I(1,0,0),o=Math.min(t.length,8),c=o>5?.36:.44,l=c*1.38,h=s.clone().addScaledVector(r,1.15),u=performance.now();for(let f=0;f<o;f++){const d=t[f],m=(f-(o-1)/2)*l,_=h.clone().addScaledVector(a,m);_.y=Mi/2+c/2+.04;const g=new zi(c,c,c),p=Hl.map(w=>new Ee({map:zl(w,"normal"),roughness:.32,metalness:.05})),b=new Xt(g,p);b.castShadow=!0;const E=_.clone();E.y+=2.1+f%3*.25,E.addScaledVector(r,-.5),b.position.copy(E);const v=Math.atan2(r.x,r.z)+(Math.random()-.5)*.22,C=I_(d.val,v),T=d.crit?16436245:d.hit?2278750:6583435,A=new An({color:T,transparent:!0,opacity:0,side:Ue}),P=new Xt(new ds(c*.56,c*.84,24),A);P.rotation.x=-Math.PI/2,P.position.set(_.x,Mi/2+.025,_.z),this.battleDiceGroup.add(b,P),this.battleDice.push({mesh:b,halo:P,haloMat:A,d,startPos:E,landPos:_,targetQuat:C,t0:u+f*45,dur:Math.max(480,n-f*30),spin:new I((Math.random()>.5?1:-1)*(10+Math.random()*6),(Math.random()>.5?1:-1)*(8+Math.random()*5),(Math.random()>.5?1:-1)*(9+Math.random()*6)),settled:!1})}}settleOneDie(t){if(t.settled)return;t.settled=!0,t.mesh.position.copy(t.landPos),t.mesh.quaternion.copy(t.targetQuat);const e=t.d.crit?"crit":t.d.hit?"hit":"miss",n=Hl.indexOf(t.d.val);n>=0&&Array.isArray(t.mesh.material)&&(t.mesh.material[n].map=zl(t.d.val,e),t.mesh.material[n].emissive=new Yt(t.d.crit?16096779:t.d.hit?1483594:0),t.mesh.material[n].emissiveIntensity=t.d.crit?.35:t.d.hit?.22:0,t.mesh.material[n].needsUpdate=!0),t.haloMat.opacity=t.d.hit?.92:.45}skipBattleDice(){for(const t of this.battleDice)this.settleOneDie(t)}updateBattleDice(t){for(const e of this.battleDice){if(e.settled)continue;const n=t-e.t0;if(n<0)continue;const s=Math.min(1,n/e.dur);if(s>=1){this.settleOneDie(e);continue}const r=1-Math.pow(1-s,2.2);e.mesh.position.x=e.startPos.x+(e.landPos.x-e.startPos.x)*r,e.mesh.position.z=e.startPos.z+(e.landPos.z-e.startPos.z)*r;let a=0;if(s<.52){const c=s/.52;a=(1-c*c)*2.1}else if(s<.8){const c=(s-.52)/.28;a=Math.sin(c*Math.PI)*.62}else{const c=(s-.8)/.2;a=Math.sin(c*Math.PI)*.16}e.mesh.position.y=e.landPos.y+a;const o=new In().setFromEuler(new dn(e.spin.x*s,e.spin.y*s,e.spin.z*s));if(s<.72)e.mesh.quaternion.copy(o);else{const c=(s-.72)/.28;e.mesh.quaternion.copy(o).slerp(e.targetQuat,c*c*(3-2*c))}}}animate(){requestAnimationFrame(()=>this.animate());const t=Math.min(this.clock.getDelta(),.05),e=this.clock.elapsedTime;for(const s of this.towerRefs)s&&(s.crystal.rotation.y=e*1.1,s.crystal.position.y=2.18+Math.sin(e*2.2)*.08);for(const s of this.animatedUnits)if(s.type==="flyer")s.obj.position.y=s.baseY+Math.sin(e*3+s.phase)*.08,s.wL.rotation.z=s.wLz+Math.sin(e*6.5+s.phase)*.22,s.wR.rotation.z=s.wRz-Math.sin(e*6.5+s.phase)*.22;else if(s.type==="spin")s.obj.rotation.y=e*1.4+s.phase;else if(s.type==="pulse"){const r=1+Math.sin(e*4.5+s.phase)*.08;s.obj.scale.set(r,r,1)}for(const s of this.animatedStack)s.orb.rotation.y=e*2.5+s.phase,s.ring.rotation.z=-e*1.8;for(let s=this.vfxParticles.length-1;s>=0;s--){const r=this.vfxParticles[s];r.life-=t,r.mesh.position.x+=r.vx*t,r.mesh.position.y+=r.vy*t,r.mesh.position.z+=r.vz*t,r.vy-=6.5*t,r.mesh.material.opacity=Math.max(0,r.life/.65),r.life<=0&&(this.vfxGroup.remove(r.mesh),r.mesh.material.dispose(),this.vfxParticles.splice(s,1))}for(const s of this.leylineRefs){s.crystalOrbit.rotation.y=e*(s.lastOwner!==null?1.5:.75);for(const r of s.crystals)r.mesh.position.y=.42+Math.sin(e*2.6+r.phase)*.07,r.mesh.rotation.y=e*1.8+r.phase;if(s.lastOwner!==null){const r=e*.85%1,a=.9+r*.55;s.pulseRing.scale.set(a,a,1),s.pulseRing.position.y=.03+r*.55,s.pulseMat.opacity=(1-r)*.75}else s.pulseMat.opacity=0}const n=performance.now();if(this.battleCam.camTween){const s=this.battleCam.camTween,r=Math.min(1,(n-s.t0)/s.dur);s.update(r),r>=1&&(this.battleCam.camTween=null,s.done&&s.done())}this.battleDice.length>0&&this.updateBattleDice(n),this.updateFxTweens(),!this.battleCam.active&&!this.battleCam.camTween&&this.controls.update(),this.renderer.render(this.scene,this.camera)}}const zh=[{icon:"🏰",title:"Two towers, 20 HP each",text:"Your blue tower is at the bottom, Vex's red tower is at the top. Destroy the enemy tower to win."},{icon:"🌲",title:"Play lands, cast with mana",text:"In a Main Phase, tap a land in your hand to preview and play it (one land per turn). Lands give you mana to cast creatures and spells."},{icon:"💎",title:"Fight for the Leylines",text:"The two glowing crystal hexes on the sides are Leylines. Have a creature standing on one at the start of your turn for +1 extra mana (up to +2 for both)."},{icon:"🛡️",title:"Deploy near your tower",text:"Cast creatures onto a glowing empty hex within 2 hexes of your tower. New creatures can't move or attack until your next turn, unless they have Haste."},{icon:"👣",title:"Move about 2 hexes",text:"In the Move phase, tap one of your ready creatures, then a glowing hex. Most creatures move up to 2 hexes, and ground units stop when they step next to an enemy."},{icon:"⚔️",title:"Declare attackers",text:"In Combat, tap your creatures to declare attacks, then press Confirm Attackers. If nobody attacks, combat is skipped."},{icon:"🛡️",title:"Defender assigns blockers",text:"After attackers are confirmed, the defender can block. A blocked attack hits the blocker instead of its target. When Vex attacks, you choose the blocks."},{icon:"🎲",title:"3D battle dice decide hits",text:"Each fight zooms in and rolls 1d6 per Power. Melee hits on 3+, a 2-hex charge hits on 2+, and ranged shots hit on 4+. Every 6 is a crit for 2 damage."},{icon:"🔁",title:"You're ready!",text:"Each turn goes Main 1 → Move → Combat → Main 2, then Vex takes a turn. You can skip this tutorial anytime and replay it later from the menu (Tutorial)."}],Hh="hexmagic.tutorialSeen",k_=i=>i.replace(/^\[T\d+\]\s*/,"");function N_(i,t){for(let e=0;e<=t.length;e++){const n=t.slice(e);if(n.length<=i.length&&n.every((s,r)=>s===i[r]))return t.slice(0,e).reverse()}return[]}function Cs(i){return{log:i.log.slice(),units:i.units.map(t=>({id:t.id,name:t.card.name,owner:t.owner,c:t.c,r:t.r,tapped:t.tapped})),stack:i.stack.map(t=>({id:t.id,caster:t.caster,name:t.card.name,type:t.card.type,target:t.target?{...t.target}:null})),attacks:(i.combat&&i.combat.attacks||[]).map(t=>({attackerId:t.attackerId,blockerId:t.blockerId,target:{...t.target}})),active:i.activePlayer,phase:i.phase,turn:i.turn,hp:i.players.map(t=>t.hp)}}function Vh(i){return i===0?"your Tower":"Vex's Tower"}function ls(i,t,e){const n=i.players[0].tower,s=i.players[1].tower;if(t===n.c&&e===n.r)return"on your Tower";if(t===s.c&&e===s.r)return"on Vex's Tower";if(Yn.some(o=>o.c===t&&o.r===e))return"on a Leyline";const r=Tt({c:t,r:e},n),a=Tt({c:t,r:e},s);return a===1?"right next to Vex's Tower":r===1?"right next to your Tower":a===2?"near Vex's Tower":r===2?"near your Tower":"in the middle of the board"}function Gh(i,t){for(const e of i){const n=e.find(t);if(n)return n}return null}function F_(i,t,e,n){const s=t&&t.target;if(!s)return{words:"",hexes:[]};if(s.kind==="tower")return{words:"targeting "+Vh(s.owner??(s.c===i.players[0].tower.c&&s.r===i.players[0].tower.r?0:1)),hexes:[[s.c,s.r]]};if(s.kind==="unit"||s.unitId!=null){const r=Gh([n.units,e.units],o=>o.id===s.unitId);return{words:"targeting "+(r?(r.owner===0?"your ":"its own ")+r.name:"a unit"),hexes:[[s.c,s.r]]}}if(s.kind==="stack"){const r=e.stack[e.stack.length-1];return{words:r?"to counter "+r.name:"to counter a spell",hexes:[]}}return s.kind==="hex"&&(t.type==="creature"||t.type==="planeswalker"||t.type==="artifact"||t.type==="enchantment")?{words:"",hexes:[[s.c,s.r]]}:s.kind==="hex"?{words:"aimed at a spot "+ls(i,s.c,s.r),hexes:[[s.c,s.r]]}:{words:"",hexes:[]}}function O_(i,t,e={}){const n=Cs(i),s=N_(t.log,n.log).map(k_),r=[],a=[n.units,t.units],o=(u,f)=>Gh(a,d=>d.name===u&&(f==null||d.owner===f)),c=u=>u?[[u.c,u.r]]:[];let l=t.active===1?"gb":"you";for(const u of s){const f=u;let d;if(d=f.match(/^(.+) played (.+) \((\d+) lands\)\.$/)){if(d[1]!=="Vex")continue;r.push({by:"gb",text:"Vex played a land: "+d[2]+" ("+d[3]+" land"+(d[3]==="1"?"":"s")+" now).",hexes:[],kind:"land"})}else if(d=f.match(/^Vex tapped (.+) for \+1 mana\.$/)){const m=o(d[1],1);r.push({by:"gb",text:"Vex tapped "+d[1]+" for +1 mana.",hexes:c(m),kind:"mana"})}else if(d=f.match(/^(.+) cast (.+) → on the Stack!$/)){if(d[1]!=="Vex")continue;const m=n.stack.find(g=>g.caster===1&&g.name===d[2])||t.stack.find(g=>g.caster===1&&g.name===d[2]),_=F_(i,m,t,n);r.push({by:"gb",text:"Vex cast "+d[2]+(_.words?" "+_.words:"")+".",hexes:_.hexes,kind:"cast"})}else if(d=f.match(/^(.+) countered (.+)!$/))r.push({by:"gb",text:d[1]+" countered "+d[2]+", so "+d[2]+" did nothing.",hexes:[],kind:"spell"});else if(d=f.match(/^(.+) deployed at \((\d+),(\d+)\)\.$/)){const m=+d[2]-1,_=+d[3]-1,g=n.units.find(p=>p.c===m&&p.r===_);if(g&&g.owner!==1)continue;r.push({by:"gb",text:"Vex deployed "+d[1]+" "+ls(i,m,_)+".",hexes:[[m,_]],kind:"deploy"})}else if(d=f.match(/^Vex drew a card from (.+)\.$/))r.push({by:"gb",text:"Vex drew a card from "+d[1]+".",hexes:[],kind:"minor"});else if(d=f.match(/^(.+) resolved as a 3D (Relic|Shrine)!$/)){const m=n.units.find(_=>_.name===d[1]&&_.owner===1);if(!m&&!t.stack.some(_=>_.name===d[1]&&_.caster===1))continue;r.push({by:"gb",text:"Vex put "+d[1]+" ("+d[2]+") on the board"+(m?" "+ls(i,m.c,m.r):"")+".",hexes:c(m),kind:"deploy"})}else if(d=f.match(/^(.+) resolved (.+) \(drew (\d+)\)\.$/)){if(d[1]!=="Vex")continue;r.push({by:"gb",text:d[2]+" resolved: Vex drew "+d[3]+" card"+(d[3]==="1"?"":"s")+".",hexes:[],kind:"spell"})}else if(d=f.match(/^(.+) got \+(\d+)\/\+(\d+)!$/)){const m=o(d[1]);r.push({by:"gb",text:d[1]+" got +"+d[2]+"/+"+d[3]+".",hexes:c(m),kind:"spell"})}else if(d=f.match(/^(.+) enchanted (.+) \(/)){const m=o(d[2]);r.push({by:"gb",text:d[1]+" enchanted "+d[2]+".",hexes:c(m),kind:"spell"})}else if(d=f.match(/^(.+) was Pacified!$/)){const m=o(d[1]);r.push({by:"gb",text:d[1]+" was Pacified and can't attack or block.",hexes:c(m),kind:"spell"})}else if(d=f.match(/^(.+) removed (.+)!$/)){const m=t.units.find(_=>_.name===d[2]);r.push({by:"gb",text:d[1]+" removed "+d[2]+" from the board.",hexes:c(m),kind:"spell"})}else if(d=f.match(/^(.+) dealt (\d+) damage to (.+)'s Tower \((\d+) HP\)!$/)){const m=d[3]==="You"?0:1,_=i.players[m].tower;r.push({by:"gb",text:d[1]+" dealt "+d[2]+" damage to "+Vh(m)+" ("+d[4]+" HP left).",hexes:[[_.c,_.r]],kind:"damage"})}else if(d=f.match(/^(.+) burned (.+) for (\d+) \(destroyed\)!$/)){const m=t.units.find(_=>_.name===d[2]);r.push({by:"gb",text:d[1]+" burned "+d[2]+" for "+d[3]+" and destroyed it.",hexes:c(m),kind:"damage"})}else if(d=f.match(/^(.+) dealt (\d+) to (.+)\.$/)){const m=o(d[3]);r.push({by:"gb",text:d[1]+" dealt "+d[2]+" damage to "+d[3]+".",hexes:c(m),kind:"damage"})}else if(d=f.match(/^(.+) blasted radius (\d+) at \((\d+),(\d+)\) — (\d+) units destroyed!$/)){const m=+d[3]-1,_=+d[4]-1;r.push({by:"gb",text:d[1]+" blasted the area "+ls(i,m,_)+": "+d[5]+" unit"+(d[5]==="1"?"":"s")+" destroyed.",hexes:[[m,_]],kind:"damage"})}else if(d=f.match(/^(.+) moved to \((\d+),(\d+)\)( \[CHARGED!\])?\.$/)){const m=+d[2]-1,_=+d[3]-1,g=n.units.find(A=>A.c===m&&A.r===_&&A.name===d[1]);if(g&&g.owner!==1)continue;const p=g?t.units.find(A=>A.id===g.id):t.units.find(A=>A.name===d[1]&&A.owner===1),b=p?ls(i,p.c,p.r):null,E=ls(i,m,_),v=A=>A.startsWith("near ")?"a spot "+A:A.startsWith("on ")?"a hex "+A:A.startsWith("in ")?A.slice(3):A;let C="Vex moved "+d[1]+(b&&b!==E?" from "+v(b):"")+" to "+v(E)+".";d[4]&&(C+=" It charged!");const T=[[m,_]];p&&T.push([p.c,p.r]),r.push({by:"gb",text:C,hexes:T,from:p?[p.c,p.r]:null,kind:"move"})}else if(d=f.match(/^(.+) attacks (.+) \(declared\)\.$/)){const m=n.attacks.find(b=>{const E=n.units.find(v=>v.id===b.attackerId);return E&&E.name===d[1]}),_=o(d[1]);if(_&&_.owner!==1&&t.active!==1)continue;const g=d[2]==="Your Tower"?"your Tower":d[2],p=c(_);m&&p.push([m.target.c,m.target.r]),r.push({by:"gb",text:"Vex's "+d[1]+" declared an attack on "+g+".",hexes:p,kind:"attack"})}else if(!/assign blockers\.$/.test(f))if(d=f.match(/^(.+)'s attack on (.+) fizzled/))r.push({by:t.active===1?"gb":"you",text:d[1]+"'s attack on "+d[2]+" fizzled because the target was already destroyed.",hexes:[],kind:"minor"});else if(d=f.match(/^🛡 (.+) blocks (.+)!/)){const m=o(d[1]),_=o(d[2]),g=m&&m.owner===1?"Vex's ":"Your ";r.push({by:m&&m.owner===1?"gb":"you",text:g+d[1]+" blocks "+d[2]+", so the attack hits "+d[1]+" instead.",hexes:[...c(m),...c(_)],kind:"block"})}else if(d=f.match(/^(.+?) (CHARGED )?attacked (.+) for (\d+) dmg \((\d+) HP left\)!$/)){const m=o(d[1]),_=d[3]==="Your Tower"?"your Tower":d[3],g=c(m),p=d[3]==="Your Tower"?i.players[0].tower:d[3]==="Vex's Tower"?i.players[1].tower:null;p&&g.push([p.c,p.r]);const b=m?m.owner===1?"Vex's ":"Your ":"";r.push({by:m?m.owner===1?"gb":"you":"gb",text:b+d[1]+(d[2]?" charged and":"")+" hit "+_+" for "+d[4]+" damage ("+d[5]+" HP left).",hexes:g,kind:"damage"})}else if(d=f.match(/^(.+?) (CHARGED )?hit (.+) for (\d+)( \(Deathtouch!\))?( \| Counter: (\d+))?$/)){const m=o(d[1]),_=o(d[3]);let p=(m?m.owner===1?"Vex's ":"Your ":"")+d[1]+(d[2]?" charged and":"")+" hit "+d[3]+" for "+d[4]+" damage"+(d[5]?" (Deathtouch)":"")+".";d[7]!=null&&(p+=" "+d[3]+" struck back for "+d[7]+"."),r.push({by:m?m.owner===1?"gb":"you":"gb",text:p,hexes:[...c(m),...c(_)],kind:"damage"})}else(d=f.match(/^(.+) was destroyed!$/))?r.push({by:l,text:d[1]+" was destroyed.",hexes:[],kind:"damage"}):(d=f.match(/^(.+) fell to the counter-strike!$/))?r.push({by:l,text:d[1]+" was destroyed by the counter-strike.",hexes:[],kind:"damage"}):(d=f.match(/^Trample dealt (\d+) excess damage to (.+)'s Tower \((\d+) HP\)!$/))?r.push({by:l,text:"Trample dealt "+d[1]+" extra damage to "+(d[2]==="You"?"your":d[2]+"'s")+" Tower ("+d[3]+" HP left).",hexes:[],kind:"damage"}):(d=f.match(/^Vex gained \+(\d+) Leyline mana!$/))?r.push({by:"gb",text:"Vex gained +"+d[1]+" mana from a Leyline.",hexes:Yn.map(m=>[m.c,m.r]),kind:"minor"}):/WINS!|decked out/.test(f)&&r.push({by:/^You /.test(f.replace(/🏆\s*/,""))?"you":"gb",text:f.replace(/🏆\s*/,""),hexes:[],kind:"damage"})}{let u=t.active===1?"gb":"you";for(const f of r)if(f.kind!=="block"){if(/ was destroyed/.test(f.text)||/^Trample/.test(f.text)){f.by=u;continue}(f.kind==="damage"||f.kind==="attack")&&(u=f.by)}}const h=r.some(u=>u.kind!=="minor");return{events:r,meaningful:h,after:n,phaseChanged:n.phase!==t.phase||n.active!==t.active}}let S=null,Qt=null,ve=null,la=null,xe=null,Ze=null,Li=[],ye=null,Nt=null,bi=Gr("Gruul Aggro"),wi=Gr("Azorius Control"),Ws="ai";const B=i=>document.getElementById(i);function Ln(){Li=[]}function Xn(){!S||S.winner!==null||S.mode==="ai"&&S.activePlayer!==0||(Li.push(S.snapshot()),Li.length>20&&Li.shift())}function Vl(){if(Li.length===0||!S)return;Ze&&clearTimeout(Ze),ye=null,ve=null,xe=null,Nt=null;const i=Li.pop();S.restore(i),ui(),qe(!1),Rt()}function ja(i,t,e){Ze&&clearTimeout(Ze),ve=null,xe=null,ye=null,Nt=null,Ln(),S=new yd(i,t,e),ox(),B("victory-modal").classList.add("hidden"),Q_(),ta=!1,Ms=null,qe(!1),B("p1-name").textContent=e==="ai"?"You":"Player 1",B("p2-name").textContent=e==="ai"?"Vex":"Player 2",Wh(),Rt()}function hc(){return!!S&&S.winner===null&&S.phase==="COMBAT"&&S.combatStep()==="block"}function jn(){return hc()&&!S.defenderIsAi()}function Kn(){return S.declaredAttacks()}function Is(){return jn()?S.defenderIdx():S.mode==="ai"?0:S.stack.length>0?S.priorityPlayer:S.activePlayer}function Wh(){const i=new Set;for(const t of S.players)for(const e of t.hand)i.add(e.name);for(const t of S.units)i.add(t.card.name);i.forEach(t=>{na(t)||to(t).then(()=>dc())})}function B_(){const i={},t=Is();if(ve!==null){const e=S.players[t].hand[ve];if(e&&e.type!=="land"){const n=S.getValidSpellTargets(t,e);for(const s of n)if(s.c!=null){const r=e.type==="creature"||e.type==="planeswalker"||e.type==="artifact"||e.type==="enchantment"&&e.effect==="anthem"?"deploy":"spell";i[`${s.c},${s.r}`]=r}}return i}if(hc()){const e=Kn();for(const n of e){const s=S.units.find(r=>r.id===n.attackerId);if(s&&(i[`${s.c},${s.r}`]="attacker"),i[`${n.target.c},${n.target.r}`]="target",n.blockerId!=null){const r=S.units.find(a=>a.id===n.blockerId);r&&(i[`${r.c},${r.r}`]="blocking")}}if(jn())if(Nt&&Nt.kind==="blocker"){const n=S.units.find(s=>s.id===Nt.id);n&&(i[`${n.c},${n.r}`]="selected");for(const s of S.legalBlocksFor(Nt.id)){const r=S.units.find(a=>a.id===s);r&&(i[`${r.c},${r.r}`]="blockable")}}else if(Nt&&Nt.kind==="attacker"){const n=S.units.find(s=>s.id===Nt.id);n&&(i[`${n.c},${n.r}`]="selected");for(const s of S.legalBlockersFor(Nt.id)){const r=S.units.find(a=>a.id===s);r&&!e.some(a=>a.blockerId===s)&&(i[`${r.c},${r.r}`]="blocker")}}else for(const n of S.units)n.owner===S.defenderIdx()&&(e.some(s=>s.blockerId===n.id)||S.legalBlocksFor(n.id).length>0&&(i[`${n.c},${n.r}`]="blocker"));return i}if(S.phase==="COMBAT"&&S.combatStep()==="declare")for(const e of Kn()){const n=S.units.find(s=>s.id===e.attackerId);n&&(i[`${n.c},${n.r}`]="declared"),i[`${e.target.c},${e.target.r}`]||(i[`${e.target.c},${e.target.r}`]="target")}if(xe!==null){const e=S.units.find(n=>n.id===xe);if(e&&(i[`${e.c},${e.r}`]="selected",e.owner===S.activePlayer&&S.stack.length===0&&(S.mode!=="ai"||e.owner===0))){if(S.phase==="MOVE")for(const n of S.getReachableHexes(e))i[`${n.c},${n.r}`]="move";else if(S.phase==="COMBAT")for(const n of S.getAttackableTargets(e))i[`${n.c},${n.r}`]="attack"}}return cx(i),i}function Gl(i,{urgent:t=!1,actions:e=[]}={}){const n=B("hint-banner"),s=B("hint-text"),r=B("hint-actions");if(!i){n.classList.add("hidden"),n.classList.remove("urgent"),r.innerHTML="";return}s.textContent=i,n.classList.toggle("urgent",t),r.innerHTML="";for(const a of e){const o=document.createElement("button");o.className=a.cls||"btn-accent",o.textContent=a.label,o.addEventListener("click",a.onClick),r.appendChild(o)}n.classList.remove("hidden")}function z_(){if(S.winner!==null)return null;if(ye){if(ye.kind==="stack"&&S.stack.length>0){const t=S.stack[S.stack.length-1];return{text:`⚡ ${S.players[t.caster].name} cast ${t.card.name}! Tap a glowing Instant to respond, or let it resolve.`,urgent:!0,actions:[{label:"✓ Let Resolve",cls:"btn-accent",onClick:Jr}]}}if(ye.kind==="before_combat")return{text:"⚡ Vex is entering Combat! Tap a glowing Instant to respond, or continue.",urgent:!0,actions:[{label:"✓ Continue",cls:"btn-accent",onClick:Jr}]}}if(jn()){const t=Kn(),e=t.filter(a=>a.blockerId!=null).length,n={label:e>0?`✓ Confirm Blocks (${e})`:"✓ No Blocks",cls:"btn-accent",onClick:jh};let s;if(Nt&&Nt.kind==="blocker"){const a=S.units.find(o=>o.id===Nt.id);s=`🛡 Tap a glowing attacker for ${a?a.card.name:"this unit"} to block.`}else if(Nt&&Nt.kind==="attacker"){const a=S.units.find(o=>o.id===Nt.id);s=`🛡 Tap a glowing unit to block ${a?a.card.name:"this attacker"}.`}else s=`🛡 Vex declared ${t.length} attack${t.length===1?"":"s"}! Tap your glowing unit, then the attacker it blocks.`;const r=[n];return Nt&&r.push({label:"Cancel",cls:"btn-mini",onClick:()=>{Nt=null,Rt()}}),{text:s,urgent:!0,actions:r}}const i=Is();if(ve!==null){const t=S.players[i].hand[ve];if(t){const e=[{label:"Cancel",cls:"btn-mini",onClick:()=>{ve=null,Rt()}}];return t.effect==="counter"||t.effect==="draw"?(e.unshift({label:`Cast ${t.name}`,cls:"btn-accent",onClick:()=>$h(i,ve)}),{text:`Ready to cast ${t.name} (${t.cmc} mana).`,actions:e}):{text:`Tap a glowing hex on the board to ${t.type==="creature"||t.type==="planeswalker"||t.type==="artifact"?"deploy":"target"} ${t.name}.`,actions:e}}}if(S.mode==="ai"&&S.activePlayer===1)return Ui?{text:`🤖 ${Ui}`}:{text:`🤖 Vex is taking its ${S.phase} phase...`};if(S.stack.length>0)return{text:`⚡ ${S.stack[S.stack.length-1].card.name} is on the Stack.`,actions:[{label:"Resolve",cls:"btn-accent",onClick:Xo}]};if(S.phase==="MAIN1"||S.phase==="MAIN2"){const t=S.players[i];return!t.landPlayedThisTurn&&t.hand.some(s=>s.type==="land")?{text:"Tap a glowing Land in your hand to play it, then cast spells or advance."}:t.hand.some(s=>s.type!=="land"&&s.cmc<=t.mana&&S.getValidSpellTargets(i,s).length>0)?{text:"Tap a glowing card in your hand to cast it, or advance to the next phase."}:{text:S.phase==="MAIN1"?"Tap Move → to move your units.":"Tap End Turn → to pass to Vex."}}if(S.phase==="MOVE"){if(xe!==null){const e=S.units.find(n=>n.id===xe);if(e&&e.owner===i)return{text:`Tap a glowing blue hex to move ${e.card.name} (2 hexes = Charge 2+!).`}}const t=S.units.filter(e=>e.owner===i&&e.isCombatant&&!e.sick&&!e.tapped&&!e.pacified&&e.moveLeft>0);return t.length>0?{text:`Tap a green-ringed unit on the board to move (${t.length} ready), or tap Combat →.`}:{text:"No units left to move. Tap Combat → to attack!"}}if(S.phase==="COMBAT"){const t=S.combatStep()==="declare"?Kn():[];if(t.length>0&&S.combatStep()==="declare"){const n={label:`✓ Confirm Attackers (${t.length})`,cls:"btn-accent",onClick:qh};if(xe!==null){const s=S.units.find(r=>r.id===xe);if(s&&s.owner===i&&t.some(r=>r.attackerId===s.id))return{text:`${s.card.name} is declared as an attacker.`,urgent:!0,actions:[{label:"Undo this attack",cls:"btn-mini",onClick:()=>{Xn(),S.undeclareAttack(s.id),xe=null,Rt()}},n]};if(s&&s.owner===i&&S.getAttackableTargets(s).length>0)return{text:`Tap a red-highlighted target to attack with ${s.card.name}, or confirm your attackers.`,urgent:!0,actions:[n]}}return{text:`${t.length} attack${t.length===1?"":"s"} declared. Add more, or confirm attackers so blocks can be assigned.`,urgent:!0,actions:[n]}}if(S.combatStep()==="resolved")return{text:"Combat resolved. Tap Main 2 → to continue."};if(xe!==null){const n=S.units.find(s=>s.id===xe);if(n&&n.owner===i)return{text:`Tap a red-highlighted target to attack with ${n.card.name}!`}}const e=S.units.filter(n=>n.owner===i&&n.isCombatant&&!n.sick&&!n.tapped&&!n.pacified&&!n.attacked&&S.getAttackableTargets(n).length>0);return e.length>0?{text:`Tap a green-ringed unit to attack (${e.length} ready), or tap Main 2 →.`}:{text:"No attacks available. Tap Main 2 → to continue."}}return null}let ii=null,Ms=null;function H_(i,t){for(let e=0;e<=t.length;e++){const n=t.slice(e);if(n.length<=i.length&&n.every((s,r)=>s===i[r]))return t.slice(0,e).reverse()}return[]}function Xh(){if(!Ms)return;const i=Ms;Ms=null,setTimeout(()=>ne.play(i),350)}function V_(){if(!S)return;const i=S.restoredAt||0,t=!ii||ii.engine!==S||ii.restored!==i,e=S.log.slice();if(t){ii={engine:S,restored:i,log:e,winner:S.winner},Ms=null;return}const n=H_(ii.log,e);ii.log=e;for(const s of n)/ played .+ \(\d+ lands\)\.$/.test(s)?ne.play("land"):/ cast .+ on the Stack!$/.test(s)?ne.play("cast"):/ deployed at /.test(s)?ne.play("deploy"):/ countered /.test(s)?ne.play("counter"):(/ resolved as a 3D /.test(s)||/ got \+/.test(s)||/ enchanted /.test(s)||/ was Pacified!$/.test(s))&&ne.play("spellResolve");S.winner!==null&&ii.winner===null&&(Ms=(S.mode==="ai"?S.winner===0:!0)?"win":"lose",fc()||Xh()),ii.winner=S.winner}function Rt(){V_(),hx();const i=S.players[0],t=S.players[1];B("p1-hp").textContent=Math.max(0,i.hp),B("p1-mana").textContent=`${i.mana}/${i.lands+i.manaRocks}`,B("p2-hp").textContent=Math.max(0,t.hp),B("p2-mana").textContent=`${t.mana}/${t.lands+t.manaRocks}`,B("p1-pill").classList.toggle("active-turn",S.activePlayer===0),B("p2-pill").classList.toggle("active-turn",S.activePlayer===1);const e=B("p1-compact-name"),n=B("p2-compact-name");e&&(e.textContent=`${i.name} · `),n&&(n.textContent=`${t.name} · `);const s=S.mode==="ai"?S.activePlayer===0?"Your Turn":"Vex":S.players[S.activePlayer].name;B("turn-label").textContent=`Turn ${S.turn} · ${s}`;const r={MAIN1:"Main 1",MOVE:"Move",COMBAT:"Combat",MAIN2:"Main 2"},a=B("turn-compact");a&&(a.textContent=`Turn ${S.turn} · ${r[S.phase]||S.phase}`),document.querySelectorAll("#phase-pills span").forEach(f=>{f.classList.toggle("active",f.dataset.p===S.phase)});const o=Li.length===0||S.mode==="ai"&&S.activePlayer===1||S.winner!==null;B("btn-undo").disabled=o;const c=B("m-btn-undo");c&&(c.disabled=o);const l=B("btn-next");if(ye)l.textContent=ye.kind==="stack"?"✓ Let Resolve":"✓ Continue",l.disabled=!1;else if(jn()){const f=Kn().filter(d=>d.blockerId!=null).length;l.textContent=f>0?"✓ Confirm Blocks":"✓ No Blocks",l.disabled=!1}else if(S.phase==="COMBAT"&&S.combatStep()==="declare"&&Kn().length>0&&!(S.mode==="ai"&&S.activePlayer===1))l.textContent="✓ Confirm Attackers",l.disabled=!1;else if(S.mode==="ai"&&S.activePlayer===1)l.textContent="Vex...",l.disabled=!0;else{l.disabled=S.winner!==null;const f={MAIN1:"Move →",MOVE:"Combat →",COMBAT:"Main 2 →",MAIN2:"End Turn →"};l.textContent=S.stack.length>0?"Resolve Stack":f[S.phase]||"Next →"}const h=B("stack-panel");S.stack.length>0?(h.classList.remove("hidden"),B("stack-items").innerHTML=S.stack.slice().reverse().map((f,d)=>`<div class="stack-item"><strong>#${S.stack.length-d} ${f.card.name}</strong><br/><span style="color:#cbd5e1">${S.players[f.caster].name}</span></div>`).join("")):h.classList.add("hidden"),B("log-lines").innerHTML=S.log.slice(0,40).map(f=>`<div>${f}</div>`).join("");const u=z_();if(u?Gl(u.text,u):Gl(""),dc(),Qt.syncState(S,B_()),S.winner!==null){Ze&&clearTimeout(Ze),ye=null;const f=S.players[S.winner];B("victory-title").textContent=S.mode==="ai"?S.winner===0?"🏆 You Beat Vex!":"🤖 Vex Wins!":`🏆 ${f.name} Wins!`,B("victory-sub").textContent=`Match finished on Turn ${S.turn}. Your Tower: ${Math.max(0,i.hp)} HP · ${t.name}'s Tower: ${Math.max(0,t.hp)} HP.`,fc()?ta=!0:B("victory-modal").classList.remove("hidden")}}function Yh(i,t){if(S.winner!==null)return!1;const e=S.players[i];return t.type==="land"?i===S.activePlayer&&(S.phase==="MAIN1"||S.phase==="MAIN2")&&!e.landPlayedThisTurn&&S.stack.length===0:e.mana<t.cmc||!(t.type==="instant"||(t.keywords||[]).includes("flash"))&&(i!==S.activePlayer||S.phase!=="MAIN1"&&S.phase!=="MAIN2"||S.stack.length>0)?!1:S.getValidSpellTargets(i,t).length>0}function dc(){const i=Is(),t=S.players[i],e=t.hand.length;B("hand-title").innerHTML=`<span class="hand-badge">${e}</span> ${i===0&&S.mode==="ai"?"Hand":t.name+"'s Hand"} · <strong>Mana: ${t.mana}</strong>`;const n=B("hand-cards");n.innerHTML="";const s=e<=3?"6px":e<=5?"-14px":e<=7?"-22px":"-28px";n.style.setProperty("--mob-overlap",s),t.hand.forEach((r,a)=>{const o=Yh(i,r),c=document.createElement("div"),l=o&&ye&&r.type==="instant",h=ve===a||la===a;c.className="card-tile"+(l?" instant-ready":o?" playable":" unplayable")+(h?" selected":"");const u=a-(e-1)/2,f=Math.max(-14,Math.min(14,u*(e>5?3.2:4.2))),d=Math.min(16,Math.abs(u)*Math.abs(u)*1.15);c.style.setProperty("--fan-rot",f.toFixed(2)+"deg"),c.style.setProperty("--fan-y",d.toFixed(1)+"px"),c.style.zIndex=String(h?50+a:a+1);const m=na(r.name),_=r.type==="creature"?`<span class="card-pt">${r.power}/${r.toughness}</span>`:r.type==="planeswalker"?`<span class="card-pt">PW ${r.loyalty||r.toughness}</span>`:"";c.innerHTML=`
      ${m?`<img class="card-bg" src="${m}" alt="" />`:""}
      <div class="card-top">
        <span class="card-name">${r.name}</span>
        ${r.type!=="land"?`<span class="card-cmc">${r.cmc}</span>`:""}
      </div>
      <div class="card-foot">
        <span class="card-type">${r.type}</span>
        ${_}
      </div>
    `,c.addEventListener("click",()=>X_(a)),n.appendChild(c)})}function $h(i,t){const e=S.players[i].hand[t];e&&(e.effect==="counter"?(Xn(),S.castSpell(i,t,{kind:"stack"}).ok&&(ve=null,Wo())):e.effect==="draw"&&(Xn(),S.castSpell(i,t,{kind:"self",c:S.players[i].tower.c,r:S.players[i].tower.r}).ok&&(ve=null,Wo())))}function ui(){la=null;const i=B("card-preview");i&&i.classList.add("hidden"),document.body.classList.remove("preview-open")}function G_(i,t){const e=S.players[i];if(S.mode==="ai"&&S.activePlayer===1&&!ye)return"Wait for your turn";if(t.type==="land")return S.phase!=="MAIN1"&&S.phase!=="MAIN2"?"Main Phase only":e.landPlayedThisTurn?"Already played a land":S.stack.length>0?"Resolve stack first":"Not playable now";if(e.mana<t.cmc)return`Need ${t.cmc} mana (have ${e.mana})`;const n=t.type==="instant"||(t.keywords||[]).includes("flash");return!n&&S.phase!=="MAIN1"&&S.phase!=="MAIN2"?"Main Phase only":!n&&S.stack.length>0?"Resolve stack first":"No valid targets"}function W_(i,t){const e=Is();la=t,qe(!1);const n=na(i.name);B("cp-art-wrap").innerHTML=n?`<img class="cp-art" src="${n}" alt="${nr(i.name)}" />`:`<div class="cp-art-fallback">${nr(i.name)}</div>`,B("cp-name").textContent=i.name,B("cp-cmc").textContent=i.type==="land"?"LAND":String(i.cmc);const s=i.type==="creature"?` · ${i.power}/${i.toughness}`:i.type==="planeswalker"?` · Loyalty ${i.loyalty||i.toughness}`:"",r=(i.keywords||[]).length?` · ${i.keywords.join(", ")}`:"";B("cp-sub").textContent=`${i.type.toUpperCase()}${s}${r}`,B("cp-text").textContent=i.text||(i.type==="land"?"Tap to add 1 mana to your pool each turn.":"");const a=B("cp-actions");if(a.innerHTML="",Yh(e,i)&&!(S.mode==="ai"&&S.activePlayer===1&&!ye)){const l=document.createElement("button");l.id="cp-btn-play",l.className="btn-primary cp-play-btn",l.type="button",l.textContent=i.type==="land"?"▶ Play Land":i.type==="creature"?"▶ Deploy Creature":"▶ Cast Spell",l.onclick=()=>{ui(),i.type==="land"?(Xn(),S.playLand(e,t).ok&&(ve=null,Rt())):i.effect==="counter"||i.effect==="draw"?$h(e,t):(xe=null,ve=t,Rt())},a.appendChild(l)}else{const l=document.createElement("span");l.className="cp-reason",l.textContent=G_(e,i),a.appendChild(l)}const c=document.createElement("button");c.id="cp-btn-close",c.className="btn-cancel cp-close-btn",c.type="button",c.textContent="Close",c.onclick=()=>{ui(),ve===t&&(ve=null),Rt()},a.appendChild(c),B("card-preview").classList.remove("hidden"),document.body.classList.add("preview-open"),dc()}function X_(i){if(S&&S.activePlayer===0&&_c(),S.winner!==null)return;const t=Is(),e=S.players[t].hand[i];if(e){if(la===i){ui(),ve=null,Rt();return}xe=null,W_(e,i)}}function Wo(){if(qe(!1),ye){const i=ye.kind;ye=null,S.mode==="ai"&&S.aiMayRespondToStack(1)&&Ln(),Rt(),Y_(i);return}if(S.mode==="ai"){const i=Cs(S);if(S.aiMayRespondToStack(1)){er(i,{defense:!0}),Ln(),Rt(),S.getPlayableInstants(0).length>0?(ye={kind:"stack"},Rt()):Ze=setTimeout(()=>{for(;S.stack.length>0&&S.winner===null;)S.resolveTopOfStack();Rt()},750);return}Rt(),Ze=setTimeout(()=>{S.stack.length>0&&S.winner===null&&(S.resolveTopOfStack(),Rt())},420)}else Rt()}function Y_(i){Ze=setTimeout(()=>{for(;S.stack.length>0&&S.winner===null;)S.resolveTopOfStack();Rt(),S.winner===null&&S.mode==="ai"&&S.activePlayer===1&&En()},650)}function Jr(){if(!ye)return;const i=ye.kind;if(ye=null,ve=null,i==="stack"){for(;S.stack.length>0&&S.winner===null;)S.resolveTopOfStack();Rt(),S.winner===null&&S.mode==="ai"&&S.activePlayer===1&&En()}else i==="before_combat"&&(Rt(),S.winner===null&&S.mode==="ai"&&S.activePlayer===1&&En())}function $_(i,t){if(S&&S.activePlayer===0&&_c(),S.winner!==null)return;const e=Is();if(ve!==null){const s=S.players[e].hand[ve],a=S.getValidSpellTargets(e,s).find(o=>o.c===i&&o.r===t);if(a){Xn(),S.castSpell(e,ve,a).ok&&(ve=null,Wo());return}else{ve=null,Rt();return}}if(hc()){if(jn())q_(i,t);else{const s=S.getUnitAt(i,t);s&&Ii(s)}return}if(S.mode==="ai"&&S.activePlayer===1){ui();const s=S.getUnitAt(i,t);s?Ii(s):Yn.some(r=>r.c===i&&r.r===t)&&Wl(i,t);return}if(xe!==null&&S.stack.length===0){const s=S.units.find(r=>r.id===xe);if(s&&s.owner===S.activePlayer){if(S.phase==="MOVE"){if(S.getReachableHexes(s).find(a=>a.c===i&&a.r===t)){Xn(),S.moveUnit(s.id,i,t),s.moveLeft<=0&&(xe=null),Rt();return}}else if(S.phase==="COMBAT"&&S.combatStep()==="declare"){const r=S.getAttackableTargets(s).find(a=>a.c===i&&a.r===t);if(r){Xn(),S.declareAttack(s.id,r),xe=null,qe(!1),Rt();return}}}}ui();const n=S.getUnitAt(i,t);n?(xe=n.id,Ii(n),Rt()):Yn.some(s=>s.c===i&&s.r===t)?(xe=null,Wl(i,t),Rt()):(xe=null,qe(!1),Rt())}function q_(i,t){const e=S.defenderIdx(),n=Kn(),s=S.getUnitAt(i,t),r=s?n.find(a=>a.attackerId===s.id):null;if(Nt&&Nt.kind==="blocker"){if(r&&S.legalBlocksFor(Nt.id).includes(r.attackerId)){S.assignBlock(Nt.id,r.attackerId),Nt=null,Rt();return}}else if(Nt&&Nt.kind==="attacker"&&s&&s.owner===e&&S.legalBlocksFor(s.id).includes(Nt.id)){S.assignBlock(s.id,Nt.id),Nt=null,Rt();return}if(s&&s.owner===e){if(n.find(o=>o.blockerId===s.id)&&!(Nt&&Nt.kind==="blocker"&&Nt.id===s.id)){S.unassignBlock(s.id),Nt=null,Rt();return}if(S.legalBlocksFor(s.id).length>0){Nt=Nt&&Nt.kind==="blocker"&&Nt.id===s.id?null:{kind:"blocker",id:s.id},Ii(s),Rt();return}}if(r){Nt=Nt&&Nt.kind==="attacker"&&Nt.id===s.id?null:{kind:"attacker",id:r.attackerId},Ii(s),Rt();return}Nt=null,s?Ii(s):qe(!1),Rt()}function uc(i){for(const t of i||[])Z_(t)}function qh(){if(!S||S.phase!=="COMBAT"||S.combatStep()!=="declare"||S.mode==="ai"&&S.activePlayer!==0||S.stack.length>0||Kn().length===0)return;xe=null,ve=null,qe(!1);const i=Cs(S),t=S.finishDeclarations();er(i,{defense:!0}),t.waitingForBlocks||Ln(),Rt(),t.waitingForBlocks||uc(t.rolls)}function jh(){if(!jn())return;Nt=null,xe=null,qe(!1);const i=Cs(S),t=S.confirmBlocks();er(i),Ln(),Rt(),uc(t.rolls),S.winner===null&&S.mode==="ai"&&S.activePlayer===1&&En()}function qe(i){B("inspector").classList.toggle("hidden",!i),document.body.classList.toggle("insp-open",!!i)}function Ii(i){const t=na(i.card.name);B("insp-img-wrap").innerHTML=t?`<img src="${t}" alt="${i.card.name}" />`:"";const e=S.getUnitPower(i),n=S.getUnitToughness(i),s=[i.sick?"Summoning Sick":"Ready",i.tapped?"Tapped":null,i.pacified?"Pacified":null,i.movedDist>=2?"CHARGED (2+)":null].filter(Boolean).join(" · "),r=i.isCombatant&&Yn.some(c=>c.c===i.c&&c.r===i.r);B("insp-meta").innerHTML=`
    <strong>${i.card.name}</strong> <span class="insp-sub">(${S.players[i.owner].name})</span><br/>
    ${i.isCombatant?`<strong>${e}/${n-i.damage}</strong> · Move ${i.moveLeft}/${i.move} · Range ${i.range} · `:""}<em>${s}</em>
    ${r?'<br/><span class="insp-ley">💎 Holding Leyline (+1 mana at turn start)</span>':""}
  `;const a=B("insp-actions");if(a.innerHTML="",i.owner===S.activePlayer&&(S.mode!=="ai"||i.owner===0)&&!i.sick&&!i.tapped&&!i.pacified&&i.keywords.includes("mana_dork")&&(S.phase==="MAIN1"||S.phase==="MAIN2")){const c=document.createElement("button");c.className="btn-accent btn-strip-act",c.type="button",c.textContent="+1 Mana",c.onclick=()=>{Xn(),S.tapManaDork(i.id),Rt(),Ii(i)},a.appendChild(c)}const o=document.createElement("button");o.className="btn-cancel",o.type="button",o.textContent="Close",o.onclick=()=>{xe=null,qe(!1),Rt()},a.appendChild(o),qe(!0)}function Wl(i,t){const e=S.units.find(a=>a.isCombatant&&a.c===i&&a.r===t),n=e?`Controlled by ${S.players[e.owner].name} (+1 mana at turn start)`:"Uncontrolled — move a creature here to claim it!";B("insp-img-wrap").innerHTML='<div class="insp-ley-icon">💎</div>',B("insp-meta").innerHTML=`
    <strong>💎 Leyline (Mana Well)</strong><br/>
    Stand a creature here at the start of your turn for <strong>+1 extra mana</strong> (+2 for both).<br/>
    <span class="insp-ley">${n}</span>
  `;const s=B("insp-actions");s.innerHTML="";const r=document.createElement("button");r.className="btn-cancel",r.type="button",r.textContent="Close",r.onclick=()=>{qe(!1),Rt()},s.appendChild(r),qe(!0)}const Xs=850,Ys=750,j_=1250;let yn=[],wn=null;function K_(i){const t={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},e=new Set(t[i]||[]);let n="";for(let s=0;s<9;s++)n+='<i class="'+(e.has(s)?"on":"")+'"></i>';return n}function Ri(i,t){return i.dice.map(e=>{const n=t?e.val:1+Math.floor(Math.random()*6),s=t?e.crit?"crit":e.hit?"hit":"miss":"rolling",r=t?e.crit?"CRIT":e.hit?"HIT":"MISS":"&nbsp;";return'<span class="die-wrap"><span class="die '+s+'"><span class="pips">'+K_(n)+"</span><b>"+n+'</b></span><span class="die-label '+(t?s:"")+'">'+r+"</span></span>"}).join("")}function Qr(i){return!i||!i.dice||i.dice.length===0?"":i.dice.map(t=>{const e=t.crit?"crit":t.hit?"hit":"miss",n=t.crit?"CRIT":t.hit?"HIT":"MISS";return'<span class="b-pill '+e+'"><strong>'+t.val+"</strong> "+n+"</span>"}).join("")}function Xl(i){return i.isRanged?"Ranged · Hits on 4+":i.charged?"Charge! Melee · Hits on 2+":"Melee · Hits on 3+"}function Hn(i){const t=i.dice.length;if(t===0)return"No dice (0 Power)";let n=(i.hits||0)+" of "+t+" hit · <strong>"+i.dmg+" damage</strong>";return i.crits&&(n+=" · "+i.crits+" crit"+(i.crits>1?"s":"")+" (6 = 2 dmg)"),i.lethal&&(n+=" · ☠ Deathtouch!"),n}function fs(i,t,e,n,s,r,a=""){const o=B(i);if(!o)return;const c=r>0?Math.max(0,Math.min(100,Math.round(s/r*100))):0,l=e===0?"p-you":"p-vex",h=e===0?S.mode==="ai"?"YOU":"P1":S.mode==="ai"?"VEX":"P2";o.className="battle-plate "+l,o.innerHTML='<div class="bp-top"><span class="bp-who">'+h+"</span>"+(a?'<span class="bp-badge">'+nr(a)+"</span>":"")+'</div><div class="bp-name">'+nr(t)+'</div><div class="bp-bar-wrap"><div class="bp-bar" style="width:'+c+'%"></div></div><div class="bp-stats"><span>♥ '+Math.max(0,s)+"/"+r+"</span>"+(n>0?"<span>⚔ "+n+"</span>":"")+"</div>"}function fc(){return!!wn||yn.length>0}function Z_(i){i&&(yn.push(i),wn||Kh())}function pc(i){if(i){for(const t of i.timers)clearInterval(t),clearTimeout(t);i.timers=[]}}function Kh(){const i=B("dice-tray"),t=B("battle-hud");if(yn.length===0){wn=null;return}ui(),qe(!1);const e=yn.shift(),n=!!(e.fxId!=null&&Qt&&Qt.enterBattleCamera(e.fxId)),s={roll:e,timers:[],settledAttack:!1,settledCounter:!1,battleCam:n};wn=s;const r=e.attackerOwner===0?S.mode==="ai"?"You":"Player 1":S.mode==="ai"?"Vex":"Player 2",a=!!e.counterRoll;if(n&&t){i.classList.add("hidden"),document.body.classList.remove("dice-open"),document.body.classList.add("battle-open"),t.classList.remove("hidden"),t.classList.toggle("ai-roll",e.attackerOwner===1);const l=e.charged?"CHARGE 2+":e.isRanged?"RANGED 4+":"ATTACK",h=e.blocked?"🛡 BLOCKED":e.targetKind==="tower"?"TOWER":"DEFENDER";fs("battle-att-plate",e.attackerName,e.attackerOwner,e.attackerPower??e.attRoll.dice.length,e.attackerHpBefore??1,e.attackerMaxHp??1,l),fs("battle-def-plate",e.targetName,e.targetOwner??1-e.attackerOwner,e.targetPower??0,e.targetHpBefore??20,e.targetMaxHp??20,h),B("battle-thresh").textContent=e.attackerName+" → "+e.targetName+" · "+Xl(e)+" · 6 = Crit (2 dmg)",B("battle-result").textContent="Rolling 3D dice…",B("battle-pills").innerHTML="";const u=B("btn-battle-skip");u&&(u.textContent="Skip ⏭"),Qt.rollBattleDice(e.attRoll.dice,!1,Xs),ne.play("diceRoll",{dur:Xs}),s.timers.push(setTimeout(()=>{Qt.skipBattleDice(),s.settledAttack=!0,B("battle-result").innerHTML=Hn(e.attRoll),B("battle-pills").innerHTML=Qr(e.attRoll),fs("battle-def-plate",e.targetName,e.targetOwner??1-e.attackerOwner,e.targetPower??0,e.targetHpAfter??0,e.targetMaxHp??20,h),ne.play("diceSettle"),e.fxId!=null&&Qt&&Qt.onAttackDiceSettled(e.fxId),a?s.timers.push(setTimeout(()=>{B("battle-thresh").textContent="Counter-strike: "+e.targetName+" → "+e.attackerName+" · Melee · Hits on 3+",B("battle-result").textContent="Rolling counter-strike…",B("battle-pills").innerHTML="",Qt.rollBattleDice(e.counterRoll.dice,!0,Ys),ne.play("diceRoll",{dur:Ys}),s.timers.push(setTimeout(()=>{Qt.skipBattleDice(),s.settledCounter=!0,B("battle-result").innerHTML="Counter: "+Hn(e.counterRoll),B("battle-pills").innerHTML=Qr(e.counterRoll),fs("battle-att-plate",e.attackerName,e.attackerOwner,e.attackerPower??e.attRoll.dice.length,e.attackerHpAfter??0,e.attackerMaxHp??1,l),ne.play("diceSettle"),e.fxId!=null&&Qt&&Qt.onCounterDiceSettled(e.fxId),u&&(u.textContent=yn.length>0?"Next ⏭":"Done ✓"),js(s)},Ys))},320)):(u&&(u.textContent=yn.length>0?"Next ⏭":"Done ✓"),js(s))},Xs));return}i.className="rolling-tray"+(e.attackerOwner===1?" ai-roll":""),document.body.classList.add("dice-open"),i.innerHTML='<div class="dice-who">'+r+' attacks</div><div class="dice-title">'+e.attackerName+" → "+e.targetName+(e.blocked?" 🛡 blocked"+(e.declaredTargetName?" (was → "+e.declaredTargetName+")":""):"")+'</div><div class="dice-thresh">'+Xl(e)+' · 1d6 per Power · 6 = crit (2 dmg)</div><div class="dice-cols"><div class="dice-col"><div class="dice-row" id="dice-att-row">'+Ri(e.attRoll,!1)+'</div><div class="dice-sub" id="dice-att-res">Rolling…</div></div>'+(a?'<div class="dice-counter dice-col hidden" id="dice-counter-block"><div class="dice-sub dice-counter-head">Counter-strike: '+e.targetName+' · Melee, hits on 3+</div><div class="dice-row" id="dice-ctr-row">'+Ri(e.counterRoll,!1)+'</div><div class="dice-sub" id="dice-ctr-res">Rolling…</div></div>':"")+'</div><div class="dice-dismiss">Tap to dismiss</div>';const o=(l,h)=>{const u=B(l);u&&(u.innerHTML=Ri(h,!1))};ne.play("diceRoll",{dur:Xs});const c=setInterval(()=>o("dice-att-row",e.attRoll),90);s.timers.push(c),s.timers.push(setTimeout(()=>{clearInterval(c);const l=B("dice-att-row");l&&(l.innerHTML=Ri(e.attRoll,!0));const h=B("dice-att-res");h&&(h.innerHTML=Hn(e.attRoll)),i.classList.add("settled"),s.settledAttack=!0,ne.play("diceSettle"),e.fxId!=null&&Qt&&Qt.onAttackDiceSettled(e.fxId),a?s.timers.push(setTimeout(()=>{const u=B("dice-counter-block");u&&u.classList.remove("hidden");const f=setInterval(()=>o("dice-ctr-row",e.counterRoll),90);s.timers.push(f),ne.play("diceRoll",{dur:Ys}),s.timers.push(setTimeout(()=>{clearInterval(f);const d=B("dice-ctr-row");d&&(d.innerHTML=Ri(e.counterRoll,!0));const m=B("dice-ctr-res");m&&(m.innerHTML="Counter: "+Hn(e.counterRoll)),s.settledCounter=!0,ne.play("diceSettle"),e.fxId!=null&&Qt&&Qt.onCounterDiceSettled(e.fxId),js(s)},Ys))},300)):js(s)},Xs))}function js(i){i.timers.push(setTimeout(()=>Zh(i,!1),j_))}function Zh(i,t){if(!i||wn!==i)return;pc(i);const e=i.roll;if(e.fxId!=null&&Qt&&Qt.finishAttackFx(e.fxId),wn=null,t||yn.length===0){B("dice-tray").classList.add("hidden"),document.body.classList.remove("dice-open");const n=B("battle-hud");n&&n.classList.add("hidden"),document.body.classList.remove("battle-open"),Qt&&Qt.exitBattleCamera(!1)}yn.length>0?setTimeout(()=>{wn||Kh()},220):(tx(),Xh())}function Ka(){const i=wn;if(!i){B("dice-tray").classList.add("hidden"),document.body.classList.remove("dice-open");const t=B("battle-hud");t&&t.classList.add("hidden"),document.body.classList.remove("battle-open"),Qt&&Qt.exitBattleCamera(!1);return}if(!i.settledAttack||i.roll.counterRoll&&!i.settledCounter){J_(i);return}Zh(i,yn.length===0)}function J_(i){pc(i);const t=i.roll;if(i.settledAttack=!0,t.counterRoll&&(i.settledCounter=!0),i.battleCam){Qt&&Qt.skipBattleDice();const e=t.charged?"CHARGE 2+":t.isRanged?"RANGED 4+":"ATTACK",n=t.blocked?"🛡 BLOCKED":t.targetKind==="tower"?"TOWER":"DEFENDER";fs("battle-def-plate",t.targetName,t.targetOwner??1-t.attackerOwner,t.targetPower??0,t.targetHpAfter??0,t.targetMaxHp??20,n),t.counterRoll?(fs("battle-att-plate",t.attackerName,t.attackerOwner,t.attackerPower??t.attRoll.dice.length,t.attackerHpAfter??0,t.attackerMaxHp??1,e),B("battle-result").innerHTML=Hn(t.attRoll)+" · Counter: "+Hn(t.counterRoll),B("battle-pills").innerHTML=Qr(t.attRoll)):(B("battle-result").innerHTML=Hn(t.attRoll),B("battle-pills").innerHTML=Qr(t.attRoll));const s=B("btn-battle-skip");s&&(s.textContent=yn.length>0?"Next ⏭":"Done ✓")}else{const e=B("dice-tray"),n=B("dice-att-row");n&&(n.innerHTML=Ri(t.attRoll,!0));const s=B("dice-att-res");if(s&&(s.innerHTML=Hn(t.attRoll)),e.classList.add("settled"),t.counterRoll){const r=B("dice-counter-block");r&&r.classList.remove("hidden");const a=B("dice-ctr-row");a&&(a.innerHTML=Ri(t.counterRoll,!0));const o=B("dice-ctr-res");o&&(o.innerHTML="Counter: "+Hn(t.counterRoll))}}t.fxId!=null&&Qt&&Qt.finishAttackFx(t.fxId),ne.play("diceSettle"),js(i)}function Q_(){wn&&pc(wn),wn=null,yn=[],B("dice-tray").classList.add("hidden"),document.body.classList.remove("dice-open");const i=B("battle-hud");i&&i.classList.add("hidden"),document.body.classList.remove("battle-open"),Qt&&Qt.exitBattleCamera(!0)}let ta=!1;function tx(){ta&&(ta=!1,S&&S.winner!==null&&B("victory-modal").classList.remove("hidden"))}function Xo(){if(ye){Jr();return}S.resolveTopOfStack(),Rt(),S.mode==="ai"&&S.activePlayer===1&&S.winner===null&&En()}let Yl=0;function En(i){Ze&&clearTimeout(Ze),!(S.winner!==null||S.mode!=="ai"||S.activePlayer!==1)&&(Ze=setTimeout(()=>{var a;if(S.winner!==null||S.activePlayer!==1)return;if(fc()&&!ye){En();return}Ln();const t=S.phase,e=((a=S.lastDiceRoll)==null?void 0:a.ts)||0,n=Cs(S),s=S.runAiPhaseStep(1);er(n);const r=(S.combatRollSeq||0)!==Yl?(Yl=S.combatRollSeq||0,S.lastCombatRolls||[]):S.lastDiceRoll&&S.lastDiceRoll.ts!==e?[S.lastDiceRoll]:[];if(r.length>0&&(Rt(),uc(r)),s==="blocks"){Nt=null,Rt();return}if(s==="cast"&&S.stack.length>0){if(Rt(),S.getPlayableInstants(0).length>0){ye={kind:"stack"},Rt();return}Ze=setTimeout(()=>{if(S.stack.length>0&&S.winner===null){const o=Cs(S);S.resolveTopOfStack(),er(o),Rt()}S.winner===null&&S.activePlayer===1&&En(jl())},$o);return}if(t==="MOVE"&&S.phase==="COMBAT"&&S.winner===null&&S.getPlayableInstants(0).length>0){ye={kind:"before_combat"},Rt();return}Rt(),S.winner===null&&S.activePlayer===1?En(jl()):S.winner===null&&S.activePlayer===0&&(Wh(),Rt())},i??ax))}function $l(){const i=B("btn-sound");i&&(i.innerHTML=ne.muted?'🔇<span class="snd-word"> Muted</span>':'🔊<span class="snd-word"> Sound</span>',i.classList.toggle("muted",ne.muted),i.setAttribute("aria-pressed",ne.muted?"true":"false"),i.title=ne.muted?"Sound is off. Tap to turn music and effects on":"Sound is on. Tap to mute music and effects");const t=B("m-btn-sound");t&&(t.textContent=ne.muted?"🔇 Muted":"🔊 Sound",t.setAttribute("aria-pressed",ne.muted?"true":"false"))}window.addEventListener("DOMContentLoaded",()=>{Qt=new U_(B("canvas-wrap"),$_);const i=()=>{ne.unlock()};window.addEventListener("pointerdown",i,{capture:!0,passive:!0}),window.addEventListener("touchend",i,{capture:!0,passive:!0}),window.addEventListener("keydown",i,{capture:!0}),$l();const t=r=>{r.stopPropagation(),ne.unlock(),ne.toggleMute(),$l()};B("btn-sound").addEventListener("click",t);const e=B("btn-menu"),n=B("mobile-menu"),s=r=>{!n||!e||(n.classList.toggle("hidden",!r),e.setAttribute("aria-expanded",r?"true":"false"))};e&&n&&(e.addEventListener("click",r=>{r.stopPropagation(),s(n.classList.contains("hidden"))}),document.addEventListener("click",r=>{!n.classList.contains("hidden")&&!n.contains(r.target)&&r.target!==e&&s(!1)}),B("m-btn-undo").addEventListener("click",()=>{Vl(),s(!1)}),B("m-btn-log").addEventListener("click",()=>{B("log-drawer").classList.toggle("hidden"),s(!1)}),B("m-btn-decks").addEventListener("click",()=>{B("btn-decks").click(),s(!1)}),B("m-btn-rules").addEventListener("click",()=>{B("btn-rules").click(),s(!1)}),B("m-btn-tutorial").addEventListener("click",()=>{s(!1),ea("menu")}),B("m-btn-sound").addEventListener("click",r=>{t(r),s(!1)}),B("m-btn-cam").addEventListener("click",()=>{Qt.resetCamera(),s(!1)})),window.__hexmagic={getEngine:()=>S,audio:()=>ne.debug(),scene:()=>Qt,hexToScreen:(r,a)=>{const o=Ge(r,a);o.y=.14,o.project(Qt.camera);const c=Qt.renderer.domElement.getBoundingClientRect();return{x:c.left+(o.x+1)/2*c.width,y:c.top+(-o.y+1)/2*c.height}}},B("btn-next").addEventListener("click",()=>{if(S&&S.activePlayer===0&&!jn()&&_c(),ye){Jr();return}if(S.winner!==null)return;if(jn()){jh();return}if(S.phase==="COMBAT"&&S.combatStep()==="declare"&&Kn().length>0&&!(S.mode==="ai"&&S.activePlayer===1)){qh();return}if(ve=null,xe=null,qe(!1),S.stack.length>0){Xo();return}const r=S.phase;if(Xn(),S.mode==="ai"&&S.activePlayer===0&&r==="MOVE"){if(S.nextPhase(),S.aiMayCastOpponentTurnInstant("before_combat",1)){Ln(),Rt(),S.getPlayableInstants(0).length>0?(ye={kind:"stack"},Rt()):Ze=setTimeout(()=>{for(;S.stack.length>0&&S.winner===null;)S.resolveTopOfStack();Rt()},700);return}Rt();return}if(S.mode==="ai"&&S.activePlayer===0&&r==="MAIN2"){if(S.aiMayCastOpponentTurnInstant("end_of_turn",1))for(Ln();S.stack.length>0&&S.winner===null;)S.resolveTopOfStack();Ln(),S.nextPhase(),Rt(),S.winner===null&&S.activePlayer===1&&En();return}S.nextPhase(),Rt(),S.mode==="ai"&&S.activePlayer===1&&S.winner===null&&(Ln(),En())}),B("btn-resolve-stack").addEventListener("click",Xo),B("btn-undo").addEventListener("click",Vl),B("btn-cam").addEventListener("click",()=>Qt.resetCamera()),B("dice-tray").addEventListener("click",Ka),B("btn-battle-skip")&&B("btn-battle-skip").addEventListener("click",r=>{r.stopPropagation(),Ka()}),B("battle-bar")&&B("battle-bar").addEventListener("click",Ka),B("cp-backdrop")&&B("cp-backdrop").addEventListener("click",()=>{ui(),Rt()}),B("btn-log").addEventListener("click",()=>B("log-drawer").classList.toggle("hidden")),B("btn-close-log").addEventListener("click",()=>B("log-drawer").classList.add("hidden")),B("btn-toggle-hand").addEventListener("click",()=>{const r=B("hand-drawer");r.classList.toggle("collapsed"),B("btn-toggle-hand").textContent=r.classList.contains("collapsed")?"▲ Show":"▼ Hide"}),B("btn-close-insp").addEventListener("click",()=>B("inspector").classList.add("hidden")),B("btn-decks").addEventListener("click",()=>{B("sel-mode").value=Ws,B("import-status").textContent="",B("import-status").classList.remove("err"),B("deck-modal").classList.remove("hidden")}),B("btn-rules").addEventListener("click",()=>B("rules-modal").classList.remove("hidden")),B("btn-tutorial").addEventListener("click",()=>ea("menu")),sx(),B("btn-rematch").addEventListener("click",()=>ja(bi,wi,Ws)),B("btn-change-decks").addEventListener("click",()=>{B("victory-modal").classList.add("hidden"),B("deck-modal").classList.remove("hidden")}),document.querySelectorAll("[data-close]").forEach(r=>{r.addEventListener("click",()=>B(r.dataset.close).classList.add("hidden"))}),B("btn-start-decks").addEventListener("click",async()=>{const r=B("import-status"),a=B("btn-start-decks");a.disabled=!0,r.classList.remove("err");try{const o=B("txt-p1-import").value.trim(),c=B("txt-p2-import").value.trim();if(Ws=B("sel-mode").value,o?bi=await Tc(o,(l,h,u)=>{r.textContent=`Importing Your Deck (${l}/${h}): ${u}...`}):bi=Gr(B("sel-p1-deck").value),c?wi=await Tc(c,(l,h,u)=>{r.textContent=`Importing Vex's Deck (${l}/${h}): ${u}...`}):wi=Gr(B("sel-p2-deck").value),!bi||bi.length<7||!wi||wi.length<7){r.classList.add("err"),r.textContent="Each deck needs at least 7 cards.",a.disabled=!1;return}r.textContent="",B("deck-modal").classList.add("hidden"),ja(bi,wi,Ws)}catch(o){r.classList.add("err"),r.textContent=o.message||"Import failed."}finally{a.disabled=!1}}),ja(bi,wi,Ws),document.body.classList.add("splash-open")});let cn=0,Jh=!1;function ex(){try{return localStorage.getItem(Hh)==="1"}catch{return!1}}function nx(){try{localStorage.setItem(Hh,"1")}catch{}}function Qh(){const i=B("splash");return!!i&&!i.classList.contains("gone")}function Yo(){const i=zh;cn=Math.max(0,Math.min(cn,i.length-1));const t=i[cn];B("tut-icon").textContent=t.icon||"",B("tut-title").textContent=t.title||"",B("tut-text").textContent=t.text||"",B("tut-count").textContent=`${cn+1} / ${i.length}`,B("tut-dots").innerHTML=i.map((n,s)=>`<i class="${s===cn?"on":""}"></i>`).join(""),B("tut-back").disabled=cn===0;const e=cn===i.length-1;B("tut-next").textContent=e?Qh()?"▶ Start Game":"✓ Let's Play":"Next →"}function ea(i){Jh=i==="splash",cn=0,Yo(),B("tutorial").classList.remove("hidden")}function Za(){B("tutorial").classList.add("hidden"),nx()}function td(){const i=B("splash");!i||i.classList.contains("gone")||(i.classList.add("leaving"),setTimeout(()=>{i.classList.add("gone"),i.classList.remove("leaving"),document.body.classList.remove("splash-open")},280))}function ix(){const i=!ex();td(),i&&ea("launch")}function sx(){B("splash-start").addEventListener("click",ix),B("splash-tutorial").addEventListener("click",()=>ea("splash")),B("tut-back").addEventListener("click",()=>{cn--,Yo()}),B("tut-skip").addEventListener("click",()=>Za()),B("tut-next").addEventListener("click",()=>{if(cn<zh.length-1){cn++,Yo();return}const i=Jh&&Qh();Za(),i&&td()}),window.addEventListener("keydown",i=>{B("tutorial").classList.contains("hidden")||(i.key==="Escape"?Za():i.key==="ArrowRight"?B("tut-next").click():i.key==="ArrowLeft"&&cn>0&&B("tut-back").click())})}const $o=2e3,Ja=1300,rx=450,ax=800;let Ui="",Mn=[],Fi=[],mc=null,Oi=!1,Ps=!1,ql=null;function ox(){Ui="",Mn=[],Fi=[],mc=null,Oi=!1,Ps=!1,gc()}function er(i,t={}){if(!S||!i||S.mode!=="ai")return null;const e=O_(S,i,t);mc=e;const n=e.events.filter(s=>s.by!=="you");if(t.defense&&n.length===0)return e;if(n.length>0){for(const r of n)Mn.push(r);Mn.length>30&&(Mn=Mn.slice(-30)),Ui=n.slice(-2).map(r=>r.text).join(" "),Ui.length>150&&(Ui=n[n.length-1].text);const s=[];for(const r of n)(r.hexes||[]).forEach((a,o)=>{if(!a||a[0]==null)return;let c="opp";r.kind==="move"&&r.from&&o===1&&(c="oppfrom"),(r.kind==="attack"||r.kind==="cast")&&o>0&&(c="opptarget"),r.kind==="block"&&o>0&&(c="opptarget"),s.push({c:a[0],r:a[1],mode:c})});Fi=s,Oi=!0,S.activePlayer===1||(Ps=!0)}else e.after.active,i.active;return e}function jl(){const i=mc;return i?i.events.length===0?i.after&&i.phaseChanged?Ja:rx:i.events.some(t=>t.kind==="damage")?Ja:i.meaningful?$o:Ja:$o}function cx(i){if(!(!Oi||Fi.length===0))for(const t of Fi){const e=`${t.c},${t.r}`;jn()&&i[e]||(i[e]=t.mode)}}function lx(){return!(!S||S.mode!=="ai"||!Oi||Mn.length===0)}function gc(){const i=B("opp-feed");if(!i)return;const t=lx();if(i.classList.toggle("hidden",!t),!t)return;const e=B("opp-feed-title"),n=S.activePlayer===1;e.textContent=n?"🤖 Vex's turn":"🤖 Vex's last actions";const s=B("opp-feed-list");let r=Math.min(Mn.length,6);const a=B("opp-feed-more"),o=()=>{const c=Mn.slice(-r);s.innerHTML=c.map((h,u)=>`<li class="${u===c.length-1?"latest":""} k-${h.kind}">${nr(h.text)}</li>`).join("");const l=Mn.length-r;a&&(a.textContent=l>0?`+${l} earlier`:"",a.classList.toggle("hidden",l===0))};for(o();r>1&&s.scrollHeight>s.clientHeight+1;)r--,o()}function nr(i){return String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}let Qa=null;function hx(){S&&(ql!==S&&(ql=S,Qa=S.activePlayer),S.activePlayer!==Qa&&(S.activePlayer===1?(Mn=[],Ui="",Fi=[],Oi=!1,Ps=!1):(Mn.length>0&&(Ps=!0,Oi=!0),Fi=[]),Qa=S.activePlayer),gc())}function _c(){Ps&&S&&S.activePlayer===0&&(Oi=!1,Fi=[],Ps=!1,gc())}
