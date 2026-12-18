const car=(key,name,accent,edition,text,pairs,views)=>({key,name,accent,edition,text,pairs,views,group:'Vehicles',motion:false})
const model=(key,name,group,text,views={},motion=true)=>({key,name,group,text,views,motion})
const projects = [
 model('vault','Legendary Vault','Props','An armoured vault for revealing a legendary car. The emblem wakes, the locking ring lights up segment by segment, the doors swing open and the chamber lights up bay by bay. It then seals itself again and returns to standby. Turn the sound on in the animation.'),
 car('regency','Regency Imperial','#e2c38c','Legendary','A full-size classic coupe with claret metallic lacquer, an ivory vinyl roof, gold pinstripes and gold wire wheels on whitewall tyres. The Legendary Vault was lit around this car.',{},{}),
 car('gt','Thunderstrike GT','#ff982c','Legendary','Orange light traces the lower edges of the bodywork and the wheel rims. The clay view shows the air channels that run from the front arches to the doors.',{Rear:'rear',Headlight:'light','Front wheel':'wheel'},{}),
 model('bow','Void Bow & Arrow','Props','A crystal bow and matching arrow. Small violet shards float around the curved silhouette.',{Arrow:'arrow',Crystal:'detail'}),
 model('crown','Void Crown','Props','Faceted amethyst spires rise above a band of dark metal. Chains drape between the points and catch the light as the crown wakes up.',{Crystal:'crystal',Chain:'chain'}),
 model('guardian','Ancient Guardian','Characters','A floating halo and glowing chest core draw the eye to the center of this stone guardian. Its armor shifts with each breath.',{Armor:'armor',Back:'back'}),
 car('phoenix','Phoenix GT','#ff64b3','GT','Pink light strips follow the front splitter and cut into the side panels. The clay view shows how the curves meet the low, angular body.',{Rear:'rear'},{'Front bumper':'zoom'}),
 model('dragon','Inferno','Creatures','A voxel dragon with ember-red wings and a glowing tail. The portrait shows the small blocks that shape the horns, eyes, and teeth.',{Portrait:'face',Rear:'back'}),
 model('heli','Void Helicopter','Vehicles','Violet light runs along the rotor blades and skids. The dark glass reflects the same purple as the floating shards.',{Cockpit:'cockpit',Side:'side'}),
 car('ravager','Ravager XR','#ff5064','XR','A broad hood scoop, red streaks, and a deep front grille give the Ravager its silhouette. Compare the headlight recesses with and without their bright white accents.',{Headlight:'light',Rear:'rear'},{}),
 model('knight','Void Knight','Characters','A crystal crown and broad shoulder plates frame a narrow violet visor. Slide between the finished model and the clay render to see the layers of armor.',{Rear:'back'}),
 car('terrain','Valkyrie Trailhawk','#ffb549','Legendary','A tall roof rack, wide fenders, and amber running lights define this off-roader. The close-up shows the shapes around the grille and front bumper.',{Rear:'rear','Front bumper':'bumper'},{}),
 model('reaper','Plague Reaper','Characters','A hooded figure surrounded by floating green skulls. Strips of bright green break up the dark folds of the cloak.',{Portrait:'face',Back:'back'}),
 model('lantern','Plague Lantern','Props','A suspended green crystal shines through a dark metal cage. Watch the glow pulse in the idle loop.',{Glow:'glow'}),
 model('polearm','Plague Polearm','Props','A crescent of green light and a trail of floating fragments tie this piece to the Plague Reaper.',{}),
 car('blaze','Blaze Revenant','#ff7045','Secret','Flames sweep over the hood and flare across the rear arches. Strip away the color to see the stepped body panels and raised engine intake.',{Rear:'rear'},{Livery:'zoom'}),
 model('violet','Violet','Creatures','The violet dragon pairs charcoal scales with purple wings. Watch how the blocky silhouette changes in flight.'),
 model('reaver','Void Reaver','Props','A floating crystal sits above a dark, segmented form. The animation carries a violet glow down its edge.'),
 model('strike','Void Strike','Vehicles','A narrow, angular jet with swept wings and glowing violet edges. The rear view shows the paired fins.',{Rear:'rear'}),
 car('sport','Rare Sports Car','#bc8aff','Rare','Wide wheel arches and a high rear wing frame the purple body. The flat panels keep the silhouette clear at a distance.',{},{Rear:'rear'}),
 car('lime','Lime Rally Hatchback','#acfb63','Rally','A hood scoop, square lamps, and a dark spoiler give this compact hatchback a rally profile. The cabin continues the simple shapes of the exterior.',{},{Rear:'rear',Interior:'zoom'}),
 model('cargo','Cargo Container','Props','A corrugated turquoise container with double doors. Switch views to see the interior and the door detailing.',{Open:'open',Doors:'doors'}),
 car('jeep','Rare Offroad Jeep','#ff7066','Rare','Red trim picks out the squared hood and roof lights. The large tires sit outside the narrow cabin.',{},{Rear:'rear',Interior:'zoom'}),
 model('minigun','Void Minigun','Props','A science-fiction game prop in dark purple with floating crystals and luminous rings.',{}),
]
const details={
 vault:{accent:'#ff8a2a',
  viewList:[['','Front three-quarter'],['rear','Rear three-quarter'],['open','Doors open'],['lock','Lock assembly'],['side','Side insignia'],['interior','Interior']],
  facts:[['Footprint','16 × 8 × 4 studs'],['Triangles','82,824'],['Materials','19 PBR'],['Open / close','3.6 s / 3.0 s'],['Effects','10 emitters'],['Sound','9 original cues']],
  films:[{src:'vault',label:'Front view · open, reveal, hold, close',meta:'9.7 s · sound'},{src:'vault-sequence-34',label:'Three-quarter view · with optional camera shake',meta:'9.7 s · sound'}],
  sections:[
   {title:'Effects and sound',text:'Every effect is built to Roblox\u2019s own particle, beam and light rules, so the same timing carries straight into the game. Vapour vents from the seams when the seal breaks, warm light spills onto the floor and light shafts fill the chamber bay by bay. The reserved space for the car stays completely clear, and all nine sound cues are original.',
    shots:[['vault-fx-activate','Activation · energy pulse around the emblem'],['vault-fx-vapour','Seal break · hydraulic vapour at the seams'],['vault-fx-reveal','Reveal · golden flash and light shafts'],['vault-fx-lock','Lock confirmation pulse']],pairs:true},
   {title:'The reveal chamber',text:'Inside, a ceiling wash and amber side strips lead the eye to the crowned emblem on the rear wall. Diamond tread and flush floor inlays give the car a stage to sit on.',
    shots:[['vault-entry','Approach through the door frame'],['vault-floor','Flush floor inlay'],['vault-emblem','Rear wall · crowned wing emblem'],['vault-reveal','Lighting test · the Regency Imperial at full scale']]}],
  notes:[['Geometry','46 mesh objects, 82,824 triangles. The doors, locking rods and emblem are separate parts, so they can move on their own.'],
   ['Materials','19 materials across nine PBR texture sets (eight at 2K, hardware at 1K), with emission masks for the light inserts.'],
   ['Rig','Rigid part rig with true hinge pivots on both doors and separate pivots for the locking rods and emblem. Checked for collisions on every frame.'],
   ['Animation','3.6 s opening and 3.0 s closing. The closing is its own animation, not the opening played backwards. Movement and lighting are separate tracks, baked frame by frame for Roblox.'],
   ['Effects','10 particle emitters, 12 light beams and 3 lights. At most 41 particles are on screen at once, and everything resets cleanly on every cycle.'],
   ['Sound','9 original cues, from activation hum to the final lock chime, each controllable on its own.']]},
 regency:{
  viewList:[['','Front three-quarter'],['rear','Rear three-quarter'],['side','Side profile'],['front','Front'],['back','Rear'],['top','Top']],
  facts:[['Meshes','242'],['Triangles','69,176'],['Materials','28'],['Texture sets','3 × 2K PBR']],
  sections:[
   {title:'Surface details',text:'Three 2K texture sets carry the finish: coachwork, brightwork and wheels. The paint has a clear coat over a metallic base, the vinyl has a fine grain, and the lamp lenses have their own optical patterns.',
    shots:[['regency-paint','Claret lacquer and gold lining'],['regency-vinyl','Ivory vinyl and glass seal'],['regency-wheel','Gold wire wheel and whitewall'],['regency-grille','Polished grille and bumper'],['regency-headlight','Ribbed front optics'],['regency-taillight','Segmented rear optics']],pairs:true},
   {title:'Lighting checks',text:'The same finishes checked under bright daylight and in a dark studio.',shots:[['regency-day','Daylight'],['regency-dark','Dark studio']],pairs:true},
   {title:'In the Legendary Vault',text:'The vault\u2019s chamber was lit and sized around this car at its original scale. <a href="#model/vault">See the vault open</a>.',shots:[['vault-reveal','Revealed inside the vault chamber']]}],
  notes:[['Geometry','242 meshes, 69,176 triangles.'],['Materials','28 materials: claret lacquer, ivory vinyl, chrome and gold brightwork, glass, lenses, rubber.'],
   ['Textures','Coachwork, Brightwork and Wheel sets at 2K: colour, metalness, roughness and normal, plus an emission mask for the lamps. Ready to use as Roblox SurfaceAppearance.'],
   ['UVs','All four wheels share one texture set, the lens islands get extra resolution for their optical patterns, and no islands overlap by mistake.']]},
 /* measured */
 dragon:{"facts":[["Triangles","27,320"],["Parts","360"],["Materials","2"],["Textures","2 · up to 1K"],["Rig","48 bones"],["Animation","9 clips"]],"notes":[["Geometry","27,320 triangles across 360 mesh parts."],["Materials","2 materials, 1 of them emissive for the glowing details. 2 image textures at up to 1024 px, packed into a shared atlas."],["Rig","48-bone armature, plus 342 animated pieces for the effects."],["Animation","Idle (4 s), Walk (2 s), Fly (1.3 s), Eat (4 s), Roar (4 s), Attack (1.8 s), Claw swipe (1.7 s), Tail whip (2 s), Furnace-breath idle (4 s). The video on this page runs 37.3 s."]],"videoSec":37.3},
 violet:{"facts":[["Triangles","27,320"],["Parts","360"],["Materials","2"],["Textures","2 · up to 1K"],["Rig","48 bones"],["Animation","9 clips"]],"notes":[["Geometry","27,320 triangles across 360 mesh parts."],["Materials","2 materials, 1 of them emissive for the glowing details. 2 image textures at up to 1024 px, packed into a shared atlas."],["Rig","48-bone armature, plus 342 animated pieces for the effects."],["Animation","Idle (4 s), Walk (2 s), Fly (1.3 s), Eat (4 s), Roar (4 s), Attack (1.8 s), Claw swipe (1.7 s), Tail whip (2 s), Furnace-breath idle (4 s). The video on this page runs 6.7 s."]],"videoSec":6.7},
 guardian:{"facts":[["Triangles","166,580"],["Parts","114"],["Materials","14"],["Textures","Procedural"],["Rig","31 bones"],["Animation","7 s loop"]],"notes":[["Geometry","166,580 triangles across 114 mesh parts."],["Materials","14 materials, 8 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","31-bone armature."],["Animation","Idle (7 s). The video on this page runs 7 s."]],"videoSec":7},
 crown:{"facts":[["Triangles","185,728"],["Parts","497"],["Materials","98"],["Textures","Procedural"],["Rig","Rigid parts"],["Animation","2 clips"]],"notes":[["Geometry","185,728 triangles across 497 mesh parts, including the floating crystals and effect pieces you see in the renders."],["Materials","98 materials, 91 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","No armature: 329 separate pieces are animated on their own pivots."],["Animation","Awakening (7 s), Idle (10 s). The video on this page runs 7 s."]],"videoSec":7},
 bow:{"facts":[["Triangles","204,024"],["Parts","408"],["Materials","16"],["Textures","Procedural"],["Rig","Rigid parts"],["Animation","4 clips"]],"notes":[["Geometry","204,024 triangles across 408 mesh parts, including the floating crystals and effect pieces you see in the renders."],["Materials","16 materials, 9 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","No armature: 227 separate pieces are animated on their own pivots."],["Animation","Idle (10 s), Draw (3 s), Shoot (2 s), Void Rift (5 s). The video on this page runs 20 s."]],"videoSec":20},
 reaper:{"facts":[["Triangles","214,072"],["Parts","228"],["Materials","25"],["Textures","Procedural"],["Rig","137 bones"],["Animation","10 s loop"]],"notes":[["Geometry","214,072 triangles across 228 mesh parts, including the floating crystals and effect pieces you see in the renders."],["Materials","25 materials, 16 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","137-bone armature, plus 21 animated pieces for the effects."],["Animation","Idle (10 s). The video on this page runs 10 s."]],"videoSec":10},
 lantern:{"facts":[["Triangles","204,812"],["Parts","159"],["Materials","20"],["Textures","Procedural"],["Rig","Rigid parts"],["Animation","10 s loop"]],"notes":[["Geometry","204,812 triangles across 159 mesh parts, including the floating crystals and effect pieces you see in the renders."],["Materials","20 materials, 12 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","No armature: 258 separate pieces are animated on their own pivots."],["Animation","Idle (10 s). The video on this page runs 10 s."]],"videoSec":10},
 polearm:{"facts":[["Triangles","148,520"],["Parts","277"],["Materials","41"],["Textures","Procedural"],["Rig","Rigid parts"],["Animation","3 clips"]],"notes":[["Geometry","148,520 triangles across 277 mesh parts, including the floating crystals and effect pieces you see in the renders."],["Materials","41 materials, 32 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","No armature: 602 separate pieces are animated on their own pivots."],["Animation","Idle (10 s), Attack (3.6 s), Burst (3 s). The video on this page runs 10 s."]],"videoSec":10},
 heli:{"facts":[["Triangles","49,198"],["Parts","114"],["Materials","26"],["Textures","Procedural"],["Rig","9 bones"],["Animation","5 clips"]],"notes":[["Geometry","49,198 triangles across 114 mesh parts, including the floating crystals and effect pieces you see in the renders."],["Materials","26 materials, 14 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","9-bone armature, plus 129 animated pieces for the effects."],["Animation","Idle (4 s), Takeoff (3.6 s), Fly (4 s), Turn (2 s), Land (3.8 s). The video on this page runs 17.4 s."]],"videoSec":17.4},
 strike:{"facts":[["Triangles","42,258"],["Parts","147"],["Materials","21"],["Textures","Procedural"],["Rig","Rigid parts"],["Animation","3 clips"]],"notes":[["Geometry","42,258 triangles across 147 mesh parts, including the floating crystals and effect pieces you see in the renders."],["Materials","21 materials, 11 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","No armature: 152 separate pieces are animated on their own pivots."],["Animation","Hover (4 s), Launch (3.2 s), Flight (4 s). The video on this page runs 11.2 s."]],"videoSec":11.2},
 reaver:{"facts":[["Triangles","63,576"],["Parts","448"],["Materials","19"],["Textures","Procedural"],["Rig","Rigid parts"],["Animation","3 clips"]],"notes":[["Geometry","63,576 triangles across 448 mesh parts, including the floating crystals and effect pieces you see in the renders."],["Materials","19 materials, 12 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","No armature: 398 separate pieces are animated on their own pivots."],["Animation","Idle (10 s), Void Slash (3.6 s), Void Burst (4 s). The video on this page runs 10 s."]],"videoSec":10},
 minigun:{"facts":[["Triangles","48,300"],["Parts","94"],["Materials","35"],["Textures","Procedural"],["Rig","3 bones"],["Animation","6 clips"]],"notes":[["Geometry","48,300 triangles across 94 mesh parts, including the floating crystals and effect pieces you see in the renders."],["Materials","35 materials, 27 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","3-bone armature, plus 109 animated pieces for the effects."],["Animation","Idle (3 s), Spin up (2 s), Active (3 s), Overcharge (3 s), Spin down (2 s), Inspect (5 s). The video on this page runs 18 s."]],"videoSec":18},
 knight:{"facts":[["Triangles","50,938"],["Parts","234"],["Materials","36"],["Textures","Procedural"],["Rig","70 bones"],["Animation","8 s loop"]],"notes":[["Geometry","50,938 triangles across 234 mesh parts, including the floating crystals and effect pieces you see in the renders."],["Materials","36 materials, 19 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","70-bone armature, plus 161 animated pieces for the effects."],["Animation","Idle (8 s). The video on this page runs 8 s."]],"videoSec":8},
 cargo:{"facts":[["Triangles","5,866"],["Parts","24"],["Materials","14"],["Textures","Procedural"],["Rig","Rigid parts"],["Animation","3.3 s door swing"]],"notes":[["Geometry","5,866 triangles across 24 mesh parts."],["Materials","14 materials. The finishes are procedural, with no image textures."],["Rig","No armature: 6 separate pieces are animated on their own pivots."],["Animation","Door swing (3.3 s). The video on this page runs 3.3 s."]],"videoSec":3.3},
 gt:{"facts":[["Triangles","21,932"],["Parts","197"],["Materials","30"],["Textures","14 · up to 2K"],["Rig","Rigid parts"],["Animation","Static"]],"notes":[["Geometry","21,932 triangles across 197 mesh parts."],["Materials","30 materials, 5 of them emissive for the glowing details. 14 image textures at up to 2048 px."],["Rig","Built as separate rigid parts, with no armature."]]},
 phoenix:{"facts":[["Triangles","13,990"],["Parts","231"],["Materials","18"],["Textures","Procedural"],["Rig","Rigid parts"],["Animation","Static"]],"notes":[["Geometry","13,990 triangles across 231 mesh parts."],["Materials","18 materials, 3 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","Built as separate rigid parts, with no armature."]]},
 ravager:{"facts":[["Triangles","13,642"],["Parts","236"],["Materials","2"],["Textures","5 · up to 2K"],["Rig","Rigid parts"],["Animation","Static"]],"notes":[["Geometry","13,642 triangles across 236 mesh parts."],["Materials","2 materials. 5 image textures at up to 2048 px, packed into a shared atlas."],["Rig","Built as separate rigid parts, with no armature."]]},
 blaze:{"facts":[["Triangles","17,956"],["Parts","250"],["Materials","20"],["Textures","4 · up to 2K"],["Rig","Rigid parts"],["Animation","Static"]],"notes":[["Geometry","17,956 triangles across 250 mesh parts."],["Materials","20 materials, 5 of them emissive for the glowing details. 4 image textures at up to 2048 px."],["Rig","Built as separate rigid parts, with no armature."]]},
 terrain:{"facts":[["Triangles","24,582"],["Parts","536"],["Materials","1"],["Textures","4 · up to 2K"],["Rig","Rigid parts"],["Animation","Static"]],"notes":[["Geometry","24,582 triangles across 536 mesh parts."],["Materials","1 material. 4 image textures at up to 2048 px, packed into a shared atlas."],["Rig","Built as separate rigid parts, with no armature."]]},
 sport:{"facts":[["Triangles","6,000"],["Parts","64"],["Materials","18"],["Textures","Procedural"],["Rig","Rigid parts"],["Animation","Static"]],"notes":[["Geometry","6,000 triangles across 64 mesh parts."],["Materials","18 materials, 3 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","Built as separate rigid parts, with no armature."]]},
 lime:{"facts":[["Triangles","3,976"],["Parts","46"],["Materials","20"],["Textures","Procedural"],["Rig","Rigid parts"],["Animation","Static"]],"notes":[["Geometry","3,976 triangles across 46 mesh parts."],["Materials","20 materials, 3 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","Built as separate rigid parts, with no armature."]]},
 jeep:{"facts":[["Triangles","26,632"],["Parts","308"],["Materials","19"],["Textures","Procedural"],["Rig","Rigid parts"],["Animation","Static"]],"notes":[["Geometry","26,632 triangles across 308 mesh parts."],["Materials","19 materials, 4 of them emissive for the glowing details. The finishes are procedural, with no image textures."],["Rig","Built as separate rigid parts, with no armature."]]}
}
for(const p of projects)Object.assign(p,details[p.key]||{})
const $ = selector => document.querySelector(selector)
const extraViews={
  "gt": "front back left right top bottom",
  "phoenix": "front back left right top",
  "ravager": "front back left right top bottom",
  "blaze": "front back left right top",
  "terrain": "front back left right top bottom",
  "sport": "front back side top",
  "lime": "front back left right top bottom",
  "jeep": "side bottom wheel",
  "bow": "front back side angled",
  "crown": "front back side top",
  "guardian": "front angled side face",
  "heli": "front nose",
  "knight": "front side angled face",
  "reaper": "front side angled chest",
  "lantern": "front side back angled",
  "polearm": "front side back angled",
  "minigun": "front side back top",
  "strike": "top",
  "dragon": "front fullside raised profile side",
  "violet": "front fullside raised profile side back",
  "reaver": "angled side back"
}
const colors={dragon:'#ff795e',guardian:'#ffbc56',reaper:'#9ee864',polearm:'#99e563',lantern:'#92ed5b',cargo:'#54dadb'}
const labels={front:'Front',back:'Back',left:'Left profile',right:'Right profile',fullside:'Side',side:'Side',raised:'Rear',profile:'Portrait',angled:'Three-quarter',top:'Top',bottom:'Underside',nose:'Nose',wheel:'Wheel',face:'Face',chest:'Chest'}
const getProject=key=>projects.find(p=>p.key===key)
const reel=['heli','crown','bow','guardian','dragon','reaper'].map(getProject)
function viewsFor(p){
  if(p.viewList)return p.viewList.map(([id,label])=>({id,label,base:p.key+(id?'-'+id:''),compare:true}))
  const dragon=p.key==='dragon'||p.key==='violet'
  const names=new Map([['',p.pairs?'Front three-quarter':p.key==='reaver'?'Front':'Overview']])
  if(p.pairs)names.set('rear','Rear three-quarter')
  for(const id of (extraViews[p.key]||'').split(' ').filter(Boolean)){
    let label=labels[id]
    if(p.pairs && id==='back')label='Rear'
    if(p.key==='guardian'&&id==='angled')label='Rear three-quarter'
    if(p.key==='heli'&&id==='front')label='Front detail'
    if(dragon && id==='side')label='Tail'
    if(dragon && id==='profile')label='Head profile'
    if(dragon && id==='back')label='Rear three-quarter'
    names.set(id,label)
  }
  for(const [label,id] of Object.entries({...p.pairs,...p.views}))
    if(!names.has(id))names.set(id,dragon&&id==='back'?'Rear three-quarter':label)
  return Array.from(names,([id,label])=>({id,label,base:p.key+(id?'-'+id:''),compare:id!=='wire'}))
}
const cards={}
for(const p of projects){
  const item=document.createElement('button')
  item.className='card'
  item.dataset.group=p.group
  item.style.setProperty('--poster','url("'+p.key+'.webp")')
  if(['bow','reaver','crown','lantern','polearm','reaper','guardian','knight'].includes(p.key)){
    item.classList.add('compact')
    item.style.setProperty('--matte',({guardian:'#19191b',reaper:'#010709',polearm:'#010709',lantern:'#010709',knight:'#100c18'})[p.key]||'#04020e')
  }
  if(['heli','strike','gt','minigun','cargo'].includes(p.key))item.classList.add('wide')
  item.innerHTML='<div class="picture"><img loading="lazy" src="card-'+p.key+'.webp" alt="">'+(p.motion?'<svg aria-hidden="true"><use href="#play"/></svg>':'')+'</div><h3>'+p.name+'</h3><small>'+p.group.slice(0,-1)+(p.motion?' · Animation':' · Material comparison')+'</small>'
  item.onclick=()=>visit(p,item)
  cards[p.key]=item
  $('#gallery').append(item)
}
const filters=document.querySelectorAll('.filters button')
filters.forEach(btn=>{
  const group=btn.textContent.trim()
  const count=group==='All'?projects.length:projects.filter(p=>p.group===group).length
  btn.dataset.filter=group
  btn.innerHTML=group+'<span class="count">'+count+'</span>'
  btn.onclick=()=>{
    filters.forEach(f=>f.setAttribute('aria-pressed',f===btn))
    for(const item of $('#gallery').children) item.hidden=group!=='All' && item.dataset.group!==group
  }
})
const links=document.querySelectorAll('nav a')
function highlight(){
  const bottom=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4
  const id=bottom||$('#about').getBoundingClientRect().top<150?'#about':$('#work').getBoundingClientRect().top<150?'#work':'#home'
  links.forEach(link=>link.hash===id?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'))
}
window.addEventListener('scroll',highlight,{passive:true})
highlight()


const detail=$('#study')
let from=null
const picker=(list)=>'<label class="picker">View <span><select aria-label="Choose a view">'+list.map((v,i)=>'<option value="'+i+'">'+v.label+'</option>').join('')+'</select></span></label>'
function visit(p,card){
  from={scroll:scrollY,card}
  const path=p?(p.pairs?'car/':'model/')+p.key:'showreel'
  history.pushState({study:true},'','#'+path)
  renderStudy(p)
}
$('#watch').onclick=$('#replay').onclick=e=>visit(null,e.currentTarget)
$('#featured').onclick=e=>visit(getProject('heli'),e.currentTarget)
function backToWork(){
  if(history.state?.study&&from) history.back()
  else location.hash='work'
}

function caseBody(p,title,frames){
  let n=0,sec=0
  const shot=(base,label)=>'<figure class="shot"><a href="'+base+'.webp" target="_blank" rel="noopener" aria-label="Open '+label+' at full size in a new tab"><img loading="lazy" src="'+base+'.webp" alt="'+title+' \u2014 '+label+'"></a><figcaption><span><i>'+String(++n).padStart(2,'0')+'</i>'+label+'</span><span aria-hidden="true">\u2197</span></figcaption></figure>'
  const lay=(list,pairs)=>{
    if(pairs)return '<div class="pair">'+list.map(s=>shot(...s)).join('')+'</div>'
    let h=shot(...list[0]),rest=list.slice(1),last=rest.length%2?rest.pop():null
    if(rest.length)h+='<div class="pair">'+rest.map(s=>shot(...s)).join('')+'</div>'
    return h+(last?shot(...last):'')
  }
  const section=(t,text,body)=>'<section class="caseSection"><h2><em>'+String(++sec).padStart(2,'0')+'</em>'+t+'</h2>'+(text?'<p>'+text+'</p>':'')+body+'</section>'
  let h=p.facts?'<div class="facts">'+p.facts.map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div>':''
  const films=p.films||(p.motion?[{src:p.key,label:'Animation',meta:p.videoSec?p.videoSec+' s':'Loop'}]:[])
  if(films.length)h+=section('Animation',p.films?'Open, reveal, hold and close in one take. Sound is off by default \u2014 use the video controls to hear it.':'',
    films.map((v,i)=>'<figure class="shot film"><video src="'+v.src+'.mp4" poster="'+v.src+'.webp" controls muted playsinline '+(p.films?'':'loop ')+'preload="none" aria-label="'+title+' \u2014 '+v.label+'"></video><figcaption><span><i>'+'ABCD'[i]+'</i>'+v.label+'</span><span>'+v.meta+'</span></figcaption></figure>').join(''))
  h+=section('Studio renders','Open any image at full size in a new tab.',lay(frames.map(v=>[v.base,v.label])))
  for(const s of p.sections||[])h+=section(s.title,s.text,lay(s.shots,s.pairs))
  if(p.notes)h+=section('Build notes','','<table class="spec">'+p.notes.map(([k,v])=>'<tr><th>'+k+'</th><td>'+v+'</td></tr>').join('')+'</table>')
  const next=projects[(projects.indexOf(p)+1)%projects.length]
  h+='<a class="next" href="#'+(next.pairs?'car/':'model/')+next.key+'" data-key="'+next.key+'"><img loading="lazy" src="card-'+next.key+'.webp" alt=""><div><small>Next project</small><strong>'+next.name+'</strong><span>'+next.group.slice(0,-1)+(next.motion?' \u00b7 Animation':' \u00b7 Material comparison')+'</span></div></a>'
  return h
}
function renderStudy(p){
  const isReel=!p
  const title=p?.name||'Animation showreel'
  const category=p?.pairs?p.edition+' &nbsp; / &nbsp; Exterior':p?'Nightshard Studio &nbsp; / &nbsp; '+p.group:'Nightshard Studio'
  const slides=isReel?reel.map(m=>({label:m.name,base:m.key,video:true})):viewsFor(p)
  const frames=slides.filter(v=>!v.video)
  document.body.classList.add('studying')
  detail.hidden=false
  document.title=title+' — Nightshard Studio'
  detail.style.setProperty('--accent',p?.accent||colors[p?.key]||'#bd98ff')
  const top='<div class="studyHeader"><div class="overline">'+category+' &nbsp; / &nbsp; '+(isReel?'Motion':'3D model')+'</div><button class="return">Back to work</button></div>'
  const heading='<div class="headline"><h1 tabindex="-1">'+title+'</h1>'+picker(slides)+'</div>'
  const controls='<div class="adjust"><div class="modes"><button data-value="100">Textured</button><button data-value="50">Compare</button><button data-value="0">Untextured</button>'+(p?.motion?'<button class="animation" aria-pressed="false"><svg aria-hidden="true"><use href="#play"/></svg>Animation</button>':'')+'</div><span>Drag the divider to compare finishes</span></div>'
  const grid=isReel?'':caseBody(p,title,frames)
  detail.innerHTML=top+heading+'<div class="frame"></div>'+controls+'<p class="copy"></p>'+(isReel?'':grid+'<button class="return">Back to work</button>')
  detail.querySelectorAll('.next').forEach(a=>a.onclick=e=>{
    e.preventDefault()
    const next=getProject(a.dataset.key)
    history.replaceState({study:true},'','#'+(next.pairs?'car/':'model/')+next.key)
    if(from)from.card=cards[next.key]
    detail.querySelectorAll('video').forEach(v=>v.pause())
    renderStudy(next)
  })
  detail.querySelectorAll('.return').forEach(b=>b.onclick=backToWork)
  const frame=detail.querySelector('.frame'),select=detail.querySelector('select'),adjust=detail.querySelector('.adjust')
  const modes=detail.querySelectorAll('[data-value]')
  let cut=p?.pairs?80:62
  const animation=adjust.querySelector('.animation')
  const hint=adjust.querySelector('span')
  function show(index,playing=false){
    const still=slides[index]
    const view=playing?{base:p.key,label:'Animation',video:true}:still
    select.value=String(index)
    adjust.hidden=isReel || (!still.compare && !animation)
    hint.textContent=playing?'Select Animation again to return to '+still.label:still.compare?'Drag the divider to compare finishes':''
    if(animation){
      animation.setAttribute('aria-pressed',String(playing))
      animation.onclick=()=>show(index,!playing)
    }
    modes.forEach(btn=>{
      btn.hidden=!still.compare
      btn.setAttribute('aria-pressed','false')
      btn.onclick=()=>{cut=Number(btn.dataset.value);show(index)}
    })
    detail.querySelector('.copy').textContent=isReel?reel[index].text:p.text
    frame.classList.toggle('portrait-frame',!!p && ['guardian','crown','bow','reaper','polearm','lantern','reaver','knight'].includes(p.key))
    const alt=title+' — '+view.label
    frame.querySelector('video')?.pause()
    frame.replaceChildren()
    frame.style.setProperty('--bg','url("'+view.base+'.webp")')
    if(view.video){
      const media=document.createElement('video')
      media.controls=true
      media.muted=true
      media.playsInline=true
      media.loop=!isReel
      media.setAttribute('aria-label',alt)
      media.src=view.base+'.mp4'
      media.poster=view.base+'.webp'
      if(isReel&&index+1<slides.length)media.onended=()=>show(index+1)
      frame.append(media)
      media.play().catch(()=>{})
      return
    }
    if(!view.compare){
      const image=new Image()
      image.src=view.base+'.webp'
      image.alt=alt
      frame.append(image)
      return
    }
    frame.innerHTML='<div class="split"><img src="'+view.base+'-clay.webp" alt="'+alt+' in untextured clay" draggable="false"><img class="paint" src="'+view.base+'.webp" alt="'+alt+' with textures" draggable="false"><span class="divider"><i></i></span><input type="range" min="0" max="100" aria-label="Textured percentage for '+alt+'"></div>'
    const split=frame.firstElementChild
    const range=split.querySelector('input')
    const photo=split.querySelector('.paint')
    function fit(){
      if(photo.naturalWidth)split.style.setProperty('--ratio',photo.naturalWidth/photo.naturalHeight)
    }
    photo.onload=fit
    fit()
    function update(value){
      cut=Number(value)
      range.value=String(cut)
      split.style.setProperty('--cut',cut+'%')
      range.setAttribute('aria-valuetext',cut+'% textured, '+(100-cut)+'% untextured')
      modes.forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.value==='50'?cut>0&&cut<100:Number(btn.dataset.value)===cut))
    }
    range.oninput=()=>update(range.value)
    modes.forEach(btn=>btn.onclick=()=>update(btn.dataset.value))
    update(cut)
  }
  select.onchange=()=>show(Number(select.value))
  show(0)
  window.scrollTo({top:0,behavior:'instant'})
  detail.querySelector('h1').focus({preventScroll:true})
}
function route(){
  const path=location.hash.slice(1)
  if(path==='showreel')return renderStudy(null)
  const p=/^(car|model)\//.test(path)&&getProject(path.split('/')[1])
  if(p)return renderStudy(p)
  if(detail.hidden)return
  detail.querySelectorAll('video').forEach(v=>v.pause())
  detail.hidden=true
  detail.replaceChildren()
  document.body.classList.remove('studying')
  document.title='Nightshard Studio — 3D Artist & Animator'
  if(from&&from.card.isConnected){
    window.scrollTo({top:from.scroll,behavior:'instant'})
    from.card.focus({preventScroll:true})
    from=null
  }else $('#work').scrollIntoView({behavior:'instant'})
  highlight()
}
window.addEventListener('popstate',route)
document.addEventListener('keydown',e=>{
  if(!detail.hidden && e.key==='Escape' && !document.fullscreenElement && e.target.tagName!=='SELECT')backToWork()
})
route()


/* hero video: respect reduced-motion, pause when off screen */
;(()=>{const v=document.querySelector('.hero-video');if(!v)return
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){v.removeAttribute('autoplay');v.pause();return}
  new IntersectionObserver(([e])=>{e.isIntersecting?v.play().catch(()=>{}):v.pause()},{threshold:.1}).observe(v)})()
