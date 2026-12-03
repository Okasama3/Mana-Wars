// SPDX-License-Identifier: AGPL-3.0-only
import {execFileSync} from "node:child_process";
import {existsSync, readFileSync, writeFileSync, mkdirSync} from "node:fs";
import {resolve,dirname} from "node:path";
import {fileURLToPath} from "node:url";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const dest=resolve(root,"upstream");
const ref="973f3d6cfc447b281b8d811f6c31d18c1ad4ff8e";
const git=(...args)=>execFileSync("git",args,{cwd:root,stdio:"inherit"});
if(existsSync(dest)) throw Error("upstream already exists; preserve your work and move it aside before preparing again.");
git("clone","--no-checkout","--filter=blob:none","https://github.com/openfrontio/OpenFrontIO.git",dest);
git("-C",dest,"sparse-checkout","init","--no-cone");
git("-C",dest,"sparse-checkout","set","/*","!/proprietary/");
git("-C",dest,"checkout","--detach",ref);
const path=resolve(dest,"resources/lang/en.json");
const lang=JSON.parse(readFileSync(path,"utf8"));
const rules=[
["hydrogen bombs","Meteors"],["hydrogen bomb","Meteor"],["atom bombs","Fireballs"],["atom bomb","Fireball"],["MIRV warhead","Apocalypse impact"],["MIRVs","Apocalypse spells"],["MIRV","Apocalypse"],["missile silos","Arcane Towers"],["missile silo","Arcane Tower"],["silos","Arcane Towers"],["silo","Arcane Tower"],["SAM launchers","Arcane Wards"],["SAM launcher","Arcane Ward"],["defense posts","Mana-Infused Walls"],["defense post","Mana-Infused Walls"],["warships","Mana Galleons"],["warship","Mana Galleon"],["factories","Farms"],["factory","Farm"],["cities","Castles"],["city","Castle"],["ports","Dockyards"],["port","Dockyard"],["train tracks","roads"],["railroads","roads"],["railroad","road"],["trains","horses"],["train","horse"],["nuclear strikes","magical strikes"],["incoming missiles","incoming spells"],["nukes","spells"],["nuke","spell"],["gold","Siphoned Mana"],["troops","Infantry"]];
const dict=new Map(rules.map(([a,b])=>[a.toLowerCase(),b]));
const pattern=new RegExp("\\b(?:"+rules.map(([a])=>a).join("|")+")\\b","gi");
// Preserve ICU argument names and selectors. In plural messages only replace
// explicit text by hand rather than risk changing the message grammar.
export function translate(s){
 if(/\{[^{}]*,\s*(plural|select|selectordinal)\b/.test(s)) return s;
 return s.split(/(\{[^{}]*\}|\[P\d+\])/g).map((part,i)=>i%2?part:part.replace(pattern,m=>dict.get(m.toLowerCase()))).join("");
}
const sections=["build_menu","chat","effects","events_display","game_info_modal","game_settings","graphics_setting","help_modal","leaderboard","onboarding","player_panel","scenario_editor","send_gold_modal","tutorial","unit_type","user_setting"];
function walk(o){for(const k of Object.keys(o)){if(typeof o[k]==="string")o[k]=translate(o[k]);else if(o[k]&&typeof o[k]==="object")walk(o[k]);}}
for(const section of sections)if(lang[section])walk(lang[section]);
lang.main.title="Medieval Front (DRAFT)";
if(lang.onboarding){lang.onboarding.intro_title="Welcome to Medieval Front";lang.onboarding.intro_body="Expand your kingdom, gather Siphoned Mana and conquer rival realms.";}
writeFileSync(path,JSON.stringify(lang,null,2)+"\n");
const shader=resolve(dest,"src/client/render/gl/shaders/railroad/railroad.frag.glsl");
let glsl=readFileSync(shader,"utf8");
if(!glsl.includes("bool detailMode = uZoom >= uRailDetailZoom;"))throw Error("Unexpected upstream railroad shader");
glsl=glsl.replace("bool detailMode = uZoom >= uRailDetailZoom;","bool detailMode = false;").replace("if (highlighted) railColor =","railColor = vec3(0.52, 0.39, 0.24);\n    if (highlighted) railColor =").replace("vec3 bridgeColor = vec3(0.773, 0.271, 0.282);","vec3 bridgeColor = vec3(0.43, 0.31, 0.20);");
writeFileSync(shader,glsl);
const html=resolve(dest,"index.html");
writeFileSync(html,readFileSync(html,"utf8").replace("OpenFront (ALPHA)","Medieval Front (DRAFT)"));
mkdirSync(resolve(dest,"proprietary"),{recursive:true}); // empty directory only; no restricted assets
console.log("Prepared draft. Upstream license and credits remain intact. Missing asset references and service isolation still need integration work.");
