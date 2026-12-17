const car=(key,name,accent,edition,text,pairs,views)=>({key,name,accent,edition,text,pairs,views,group:'Vehicles',motion:false})
const model=(key,name,group,text,views={},motion=true)=>({key,name,group,text,views,motion})
const projects = [
 {...model('vault','Legendary Vault','Props','An animated crate-opening vault for revealing a legendary car.',{},true),page:'vault.html'},
 {...car('regency','Regency Imperial','#e2c38c','Legendary','A full-size classic coupe with claret lacquer and gold wire wheels.',{},{}),page:'regency.html'},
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
  item.innerHTML='<div class="picture"><img loading="lazy" src="card-'+p.key+'.webp" alt="">'+(p.motion?'<svg aria-hidden="true"><use href="#play"/></svg>':'')+'</div><h3>'+p.name+'</h3><small>'+p.group.slice(0,-1)+(p.page?' · Full breakdown':p.motion?' · Animation':' · Material comparison')+'</small>'
  item.onclick=()=>p.page?location.href=p.page:visit(p,item)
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
  const grid='<section class="detailSection"><div class="overline">Form</div><h2>Studio views</h2><p>Open any image at full size in a new tab.</p><div class="stills">'+frames.map(v=>'<a href="'+v.base+'.webp" target="_blank" rel="noopener" aria-label="Open '+v.label+' at full size in a new tab"><img loading="lazy" src="'+v.base+'.webp" alt="'+title+' — '+v.label+'"><span>'+v.label+'</span></a>').join('')+'</div></section>'
  detail.innerHTML=top+heading+'<div class="frame"></div>'+controls+'<p class="copy"></p>'+(isReel?'':grid+'<button class="return">Back to work</button>')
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
  if(p&&p.page)return location.replace(p.page)
  if(p)return renderStudy(p)
  if(detail.hidden)return
  detail.querySelector('video')?.pause()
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
