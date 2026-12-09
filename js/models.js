// Concept model. All measurements are in metres.
const modelCanvas = document.querySelector('#room-model');
const modelContext = modelCanvas.getContext('2d');
const modelPage = document.querySelector('#modelos');
const modelLayout = document.querySelector('#model-layout');
const modelReadout = document.querySelector('#model-readout');
const modelViews = document.querySelectorAll('button[data-view]');
const layoutNames = {lesson: 'Three rows of five', teams: 'Three groups of five', show: 'Chairs on both sides with a clear centre'};
const modelLabels = {teacherDesk:'Teacher’s desk', teacherChair:'Teacher’s chair', cubbies:'Bag compartments', storage:'Materials cupboard', cart:'Teacher’s trolley', instructions:'Instructions panel', magnetic:'Magnetic wall', projection:'Front screen', gallery:'Display gallery'};
const roomSize = {width:10.8, depth:9};
const rearAccess={left:8.20,right:9.50};
let view = '3d';
let angle = .48;
let geometry;
let partFocus = '';
let drawerOpen = true;
const furnitureChoice = document.querySelector('#furniture-choice');
const drawerTools = document.querySelector('#drawer-tools');
const drawerToggle = document.querySelector('#drawer-toggle');
const teacherId = document.querySelector('#teacher-id');
const partsGuide = document.querySelector('#parts-guide');
const partsButtons = document.querySelector('#parts-buttons');
const partDescription = document.querySelector('#part-description');
const furnitureParts = {
  desk: {
    tablet:['Writing tablet','Holds a notebook or tablet.'],
    backrest:['Ventilated backrest','Supports the back and allows airflow.'],
    seat:['Seat','Supports the student while seated.'],
    tray:['Lower tray','Stores a school bag under the seat.'],
    base:['Base','Supports the seat and connects the castors.'],
    wheels:['Castors','Allow the chairs to be rearranged.'],
    cup:['Cup holder','Keeps a drink bottle off the writing tablet.']
  },
  storage: {
    cabinetShell:['Cupboard frame','Supports the internal divisions.'],
    upperShelf:['Top shelf','Holds lightweight boxes and spare materials.'],
    verticalDivider:['Vertical divider','Separates folders from teaching kits.'],
    kitShelf:['Kit shelf','Keeps frequently used trays and materials within reach.'],
    drawer:['Lockable teacher’s drawer','Stores a laptop or tablet and accessories.'],
    idPlate:['Teacher ID plate','Shows whose drawer it is.'],
    bottomShelf:['Lower compartment','Holds boxes and bulky resources.']
  },
  cubbies: {
    cubbyFrame:['Storage unit frame','Holds five open compartments.'],
    cubbyDivider:['Dividers','Give each student a separate space.'],
    cubbyBase:['Compartment base','Keeps bags and supplies off the floor.']
  },
  cart: {
    cartTop:['Top tray','Carries resources for the current activity.'],
    cartMiddle:['Middle tray','Keeps prepared group materials separate.'],
    cartBottom:['Lower tray','Holds spare supplies.'],
    cartFrame:['Frame and handle','Help steer the trolley while handing out resources.'],
    cartWheels:['Castors','Let the trolley roll between stations.']
  },
  magnetic:{magnetic:['Magnetic panels','Hold cards that can be moved during the lesson.']},
  teacherDesk:{
    teacherWorktop:['Worktop','Holds a laptop, lesson plans and teaching resources.'],
    teacherFrame:['Frame and modesty panel','Support the worktop and define the teacher’s station.'],
    teacherDrawer:['Stationery drawer','Stores adaptors, notebooks and frequently used accessories.'],
    teacherCable:['Cable guide','Keeps power and video cables tidy.']
  },
  teacherChair:{
    teacherSeat:['Seat','Supports the teacher while preparing lessons and checking student work.'],
    teacherBack:['Backrest','Supports the back.'],
    teacherArms:['Armrests','Support the forearms.'],
    teacherChairBase:['Wheeled base','Allows the chair to roll towards or under the desk.']
  },
  projection:{
    wallClock:['Digital clock','Displays local time in 24-hour format to help manage lesson timings.'],
    projector:['Projector','Shows slides, images and videos to the whole group.'],
    screenFrame:['Screen frame','Defines the projection area.'],
    projection:['Matt screen','Receives the projected image.'],
    instructions:['Interactive side panel','Keeps instructions and digital notes visible.'],
    markerRail:['Shelf','Keeps accessories beside the panel.'],
    markerDock:['Charging dock','Stores and recharges all three pens.'],
    smartMarkers:['Rechargeable smart pens','Write on the compatible panel and can be reused without ink or disposable cartridges.']
  },
  gallery:{gallery:['Display panel','Displays posters and student work.']}
};

function buildTeacherDesk(add) {
  add(0,0,.72,1.17,.50,.048,'#d5af7b','teacherWorktop');
  for (const x of [.035,1.075]) for (const y of [.045,.405]) {
    add(x,y,.012,.055,.055,.72,'#506d60','teacherFrame');
  }
  add(.105,.04,.32,.95,.032,.35,'#769384','teacherFrame');
  add(.75,.065,.602,.36,.405,.107,'#a48560','teacherDrawer');
  add(.86,.472,.644,.14,.025,.021,'#3e5149','teacherDrawer');
  add(.092,.075,.769,.22,.082,.014,'#53625b','teacherCable');
}

function buildTeacherChair(add) {
  add(.045,.045,.43,.40,.38,.071,'#6c8994','teacherSeat');
  add(.053,.392,.53,.385,.068,.37,'#6c8994','teacherBack');
  for (const x of [.016,.427]) {
    add(x,.11,.49,.057,.044,.185,'#506570','teacherArms');
    add(x,.10,.663,.055,.31,.045,'#506570','teacherArms');
  }
  add(.22,.199,.068,.063,.065,.37,'#46565c','teacherChairBase');
  add(0,.203,.05,.50,.056,.045,'#46565c','teacherChairBase');
  add(.219,0,.05,.059,.46,.045,'#46565c','teacherChairBase');
  for (const [x,y] of [[.008,.20],[.448,.20],[.221,0],[.221,.413]]) {
    add(x,y,0,.053,.058,.068,'#343c43','teacherChairBase');
  }
}

function buildProjection(add) {
  add(3.85,.014,1.35,.94,.12,.18,'#304840','wallClock');
  add(3.89,.137,1.373,.86,.015,.135,'#172d27','wallClockDisplay');
  add(0,0,0,3.47,.085,1.38,'#47645e','screenFrame');
  add(.06,.09,.065,3.35,.026,1.25,'#edf0ec','projection');
  add(.12,.12,.10,.52,.012,.031,'#769da6','projection');
  add(3.59,0,.04,1.46,.09,1.26,'#9dc6bd','instructions');
  add(3.61,.092,.42,.08,.013,.56,'#397e75','instructions');
  add(3.81,.092,1.05,.86,.013,.043,'#397e75','instructions');
  for (const z of [.88,.72,.56]) add(3.83,.092,z,.96,.013,.033,'#6c9e95','instructions');
  add(3.60,.02,.01,1.43,.23,.045,'#5f7871','markerRail');
  add(3.71,.10,.057,.60,.13,.09,'#354f49','markerDock');
  for (const [index,color] of ['#236caf','#317d52','#ad4867'].entries()) {
    const x=3.77+index*.16;
    add(x,.15,.14,.10,.038,.026,color,'smartMarkers');
    add(x+.10,.155,.145,.028,.028,.018,'#e5eaea','smartMarkers');
  }
  add(1.40,.035,1.42,.62,.42,.13,'#678379','projector');
  add(1.62,.459,1.455,.19,.026,.062,'#35464e','projector');
}

function buildCabinet(add,open=0) {
  const wood='#638a76', light='#86a28c', dark='#405d50';
  add(0,0,.06,.88,.04,1.79,dark,'cabinetShell');
  for (const x of [0,.835]) add(x,0,.06,.045,.52,1.79,wood,'cabinetShell');
  add(0,0,1.81,.88,.52,.045,wood,'cabinetShell');
  add(.045,.04,.08,.79,.47,.065,wood,'bottomShelf');
  add(.045,.04,.53,.79,.46,.04,light,'bottomShelf');
  add(.045,.04,1.48,.79,.46,.04,light,'upperShelf');
  add(.425,.04,.79,.035,.45,.69,dark,'verticalDivider');
  add(.46,.04,1.12,.375,.46,.04,light,'kitShelf');
  const front=.455+open;
  add(.075,.035+open,.58,.73,.445,.034,'#b18d59','drawer');
  for (const x of [.075,.775]) add(x,.035+open,.614,.03,.445,.10,'#af946b','drawer');
  add(.075,.035+open,.614,.73,.03,.10,'#af946b','drawer');
  add(.065,front,.58,.75,.047,.198,'#9d7447','drawer');
  add(.20,front+.048,.645,.46,.012,.078,'#f4dfac','idPlate');
  add(.701,front+.048,.66,.034,.018,.034,'#38413b','drawer');
}

function buildCubbies(add) {
  add(0,.36,.05,1.85,.035,.55,'#446957','cubbyFrame');
  add(0,0,.56,1.85,.395,.045,'#789988','cubbyFrame');
  add(0,0,.05,1.85,.395,.05,'#789988','cubbyBase');
  for (let i=0;i<=5;i++) add(i*.361,0,.05,.045,.395,.55,'#698a78',i===0||i===5?'cubbyFrame':'cubbyDivider');
}

function buildCart(add) {
  for (const [z,name] of [[.14,'cartBottom'],[.48,'cartMiddle'],[.82,'cartTop']]) {
    add(0,0,z,.70,.40,.046,'#779b8a',name);
    for (const x of [0,.67]) add(x,0,z+.045,.03,.40,.036,'#587b6c',name);
  }
  for (const x of [.02,.64]) for (const y of [.02,.34]) {
    add(x,y,.062,.045,.045,.85,'#4b645e','cartFrame');
    add(x,y,0,.053,.06,.063,'#353d44','cartWheels');
  }
  add(.02,.35,.90,.67,.04,.04,'#4b645e','cartFrame');
}

const tooltip = document.querySelector('#model-tooltip');
const hoverLabels = {
  ...modelLabels, 'front-wall':'Front wall', 'side-wall':'Side wall', floor:'Classroom floor',
  'chair-example':'Chair with writing tablet · 1 of 15', tablet:'Writing tablet',
  backrest:'Ventilated backrest', seat:'Seat', tray:'Under-seat bag tray',
  base:'Base frame', wheels:'Castors', cup:'Side cup holder'
};
const hitSurfaces = [];

function containsPoint(polygon,x,y) {
  let inside = false;
  for (let i=0,j=polygon.length-1;i<polygon.length;j=i++) {
    const [xi,yi]=polygon[i];
    const [xj,yj]=polygon[j];
    if ((yi>y)!==(yj>y) && x<(xj-xi)*(y-yi)/(yj-yi)+xi) inside=!inside;
  }
  return inside;
}

function showModelTooltip(event) {
  const rect=modelCanvas.getBoundingClientRect();
  const x=event.clientX-rect.left;
  const y=event.clientY-rect.top;
  let index=hitSurfaces.length-1;
  while (index>=0 && !containsPoint(hitSurfaces[index].screen,x,y)) index--;
  const hit=hitSurfaces[index];
  tooltip.hidden=!hit?.label;
  if (tooltip.hidden) return;
  tooltip.textContent=hit.label;
  tooltip.style.left=Math.max(4,Math.min(x+13,rect.width-tooltip.offsetWidth-4))+'px';
  tooltip.style.top=Math.max(4,Math.min(y+12,rect.height-tooltip.offsetHeight-4))+'px';
}

function classroom(layout) {
  const boxes = [];
  const add = (x,y,z,w,d,h,color,group = '') => boxes.push({x,y,z,w,d,h,color,group});
  const {width, depth} = roomSize;
  add(0,0,-.12,width,depth,.12,'#dee7f5','floor');
  add(0,0,0,width,.10,2.55,'#bacced','front-wall');
  add(0,0,0,.10,depth,2.55,'#ccd9f1','side-wall');
  for (let i=0;i<3;i++) {
    add(.12,.63+i*1.2,1.12,.08,1.1,1.12,'#7cad9b','magnetic');
    add(.21,.79+i*1.2,1.54,.02,.24,.25,'#f4cd79','magnetic');
    add(.21,1.15+i*1.2,1.72,.02,.23,.22,'#f2b4ac','magnetic');
  }
  add(.13,5.11,1.11,.07,2.12,.95,'#c9a7b8','gallery');
  for (let i=0;i<4;i++) add(.21,5.30+i*.44,1.34,.02,.29,.48,'#f9edc9','gallery');
  const placement = (x,y,group) => (dx,dy,z,w,d,h,color) => add(x+dx,y+dy,z,w,d,h,color,group);
  for (const x of [.65,3.05,5.45]) buildCubbies(placement(x,depth-.49,'cubbies'));
  buildProjection((x,y,z,w,d,h,color,group)=>add(3.1+x,.12+y,1+z,w,d,h,color,group));
  buildTeacherDesk(placement(.91,1.64,'teacherDesk'));
  // Turn the chair 180° to face the group from behind the desk.
  buildTeacherChair((x,y,z,w,d,h,color)=>add(1.75-x-w,1.41-y-d,z,w,d,h,color,'teacherChair'));
  // The right-wall cupboard opens towards the room.
  buildCabinet((x,y,z,w,d,h,color)=>add(width-.28-y-d,2.15+x,z,d,w,h,color,'storage'));
  buildCart(placement(width-1.18,5.96,'cart'));
  const pupils = [];
  if (layout === 'lesson') {
    for (let row=0;row<3;row++) for (let col=0;col<5;col++) pupils.push([2.10+1.43*col,3.00+1.61*row,false]);
  } else if (layout === 'teams') {
    for (const x of [1.48,4.31,7.14]) {
      pupils.push([x+.41,4.02,true],[x+1.23,4.02,true]);
      for (let col=0;col<3;col++) pupils.push([x+col*.82,4.70,false]);
    }
  } else {
    for (let row=0;row<5;row++) for (const x of [1.32,2.64,7.64]) pupils.push([x,2.78+row*1.06,false]);
  }
  // Only the first student chair carries the shared label.
  pupils.forEach(([x,y,reverse],index) => buildChair(add,x,y,reverse,index===0));
  return {boxes,pupils};
}

function buildChair(add,x,y,reverse=false,representative=false,detailed=false) {
  const shell = representative && !detailed ? '#748e9a' : '#9295a0';
  const base = '#68707c';
  const metal = '#777e89';
  function part(dx,dy,z,w,d,h,color,component) {
    const depth = reverse ? .45-dy-d : dy;
    const group = detailed ? component : representative ? 'chair-example' : 'chair';
    add(x+dx,y+depth,z,w,d,h,color,group);
  }
  part(.075,.35,.43,.43,.37,.075,shell,'seat');
  part(.085,.32,.075,.44,.43,.035,base,'tray');
  for (const dx of [.085,.49]) {
    part(dx,.32,.11,.035,.43,.053,base,'tray');
    part(dx,.45,.15,.045,.23,.29,metal,'base');
  }
  for (const dy of [.32,.715]) part(.11,dy,.11,.38,.035,.045,base,'tray');
  for (const dx of [.115,.445]) for (const dy of [.34,.675]) {
    part(dx,dy,0,.058,.064,.065,'#303746','wheels');
    if (detailed) part(dx+.013,dy-.004,.019,.031,.072,.028,'#555b67','wheels');
  }
  part(.075,.65,.505,.43,.07,.19,shell,'backrest');
  if (detailed) {
    for (let i=0;i<=8;i++) part(.075+i*.051,.678,.695,.018,.045,.29,shell,'backrest');
    for (const z of [.76,.85,.965]) part(.075,.678,z,.426,.045,.023,shell,'backrest');
  } else {
    part(.075,.66,.695,.43,.062,.28,shell,'backrest');
  }
  part(.52,.306,.49,.055,.073,.28,metal,'tablet');
  part(.105,.105,.735,.51,.29,.04,'#a4a7b0','tablet');
  part(.16,.09,.775,.38,.025,.017,'#888e99','tablet');
  part(.512,.42,.57,.10,.105,.075,'#777f8a','cup');
  part(.508,.415,.645,.105,.115,.023,'#9095a0','cup');
}

function furnitureAngle() {
  if (furnitureChoice.value==='desk') return 2.25;
  if (furnitureChoice.value==='cubbies') return 2.55;
  if (furnitureChoice.value==='projection') return .14;
  return .38;
}

function modelSelection(next) {
  view=next;
  partFocus='';
  angle=next==='desk'?furnitureAngle():.48;
  modelCanvas.dataset.view=view;
  modelViews.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.view===view)));
  document.querySelector('#layout-label').hidden=view==='desk';
  document.querySelector('#furniture-label').hidden=view!=='desk';
  document.querySelector('#camera-tools').hidden=view==='plan';
  drawerTools.hidden=view!=='desk'||furnitureChoice.value!=='storage';
  partsGuide.hidden=view!=='desk';
  if (view==='desk') refreshParts();
  updateModel();
}

function refreshParts() {
  const parts=furnitureParts[furnitureChoice.value];
  partsButtons.replaceChildren();
  partDescription.textContent='Select a part to highlight it and see what it does.';
  for (const [key,[name,use]] of Object.entries(parts)) {
    const button=document.createElement('button');
    button.type='button';
    button.className='mode';
    button.textContent=name;
    button.setAttribute('aria-pressed','false');
    button.addEventListener('click',()=>{
      partFocus=key;
      for (const other of partsButtons.children) other.setAttribute('aria-pressed',String(other===button));
      partDescription.textContent=name+' · '+use;
      drawModel();
    });
    partsButtons.append(button);
  }
}

function updateModel() {
  geometry=classroom(modelLayout.value);
  modelReadout.textContent=view==='desk'
    ? 'Rotate the model or select a part to see what it does.'
    : '15 seats · '+layoutNames[modelLayout.value]+' · '+(view==='plan'?'The arrow shows the direction the teacher faces. The entrance is at the rear right.':'Hover over an item to identify it.');
  drawModel();
}

function drawModel() {
  tooltip.hidden=true;
  hitSurfaces.length=0;
  if (modelPage.hidden || !modelContext || !geometry) return;
  const {width:w,height:h}=modelCanvas.getBoundingClientRect();
  if (!w || !h) return;
  const dpr=window.devicePixelRatio||1;
  modelCanvas.width=Math.round(w*dpr);
  modelCanvas.height=Math.round(h*dpr);
  modelContext.setTransform(dpr,0,0,dpr,0,0);
  modelContext.fillStyle='#e9f0fc';
  modelContext.fillRect(0,0,w,h);
  if (view==='plan') paintPlan(w,h);
  else paintPerspective(w,h);
}

function paintPlan(w,h) {
  const ctx=modelContext;
  const {width,depth}=roomSize;
  const scale=Math.min((w-56)/width,(h-64)/depth);
  const ox=(w-width*scale)/2;
  const oy=(h-depth*scale)/2;
  const rect=(x,y,dx,dy)=>ctx.fillRect(ox+x*scale,oy+y*scale,dx*scale,dy*scale);
  ctx.fillStyle='#fbfcff';
  rect(0,0,width,depth);
  const groups=['front-wall','side-wall','projection','instructions','screenFrame','markerRail','markerDock','smartMarkers','projector','wallClock','wallClockDisplay','magnetic','gallery','cubbies','storage','cart','teacherDesk','teacherChair'];
  for (const b of geometry.boxes.filter(b=>groups.includes(b.group))) {
    ctx.fillStyle=b.color;
    rect(b.x,b.y,b.w,b.d);
  }
  for (const [i,[x,y,reverse]] of geometry.pupils.entries()) {
    ctx.fillStyle=i===0?'#748e9a':'#9295a0';
    rect(x+.075,y+(reverse?-.27:.35),.43,.37);
    ctx.fillStyle='#657280';
    rect(x+.105,y+(reverse?.055:.105),.51,.29);
    ctx.fillStyle='#fff';
    ctx.font=Math.min(scale*.27,14)+'px system-ui';
    ctx.textAlign='center';
    ctx.fillText(i+1,ox+(x+.30)*scale,oy+(y+(reverse?.27:.32))*scale);
  }
  ctx.strokeStyle='#536f64';
  ctx.beginPath();
  ctx.moveTo(ox+rearAccess.left*scale,oy+depth*scale);
  ctx.lineTo(ox+rearAccess.right*scale,oy+depth*scale);
  ctx.stroke();
  ctx.fillStyle='#23443b';
  ctx.font='12px system-ui';
  ctx.textAlign='center';
  ctx.fillText(width.toFixed(2)+' m · front wall',w/2,oy-8);
  ctx.fillText(depth.toFixed(2)+' m deep · rear entrance',w/2,oy+depth*scale+18);
  // Arrow showing which way the teacher faces.
  const arrowX=ox+1.50*scale;
  const arrowY=oy+2.28*scale;
  ctx.strokeStyle='#295d51';
  ctx.beginPath();
  ctx.moveTo(arrowX,arrowY);
  ctx.lineTo(arrowX,arrowY+.34*scale);
  ctx.lineTo(arrowX-.10*scale,arrowY+.24*scale);
  ctx.moveTo(arrowX,arrowY+.34*scale);
  ctx.lineTo(arrowX+.10*scale,arrowY+.24*scale);
  ctx.stroke();
}

function paintPerspective(w,h,preview=null) {
  const ctx=preview?.context||modelContext;
  const deskOnly=!preview&&view==='desk';
  const item=furnitureChoice.value;
  const detailBoxes=[];
  const add=(x,y,z,w,d,h,color,group)=>detailBoxes.push({x,y,z,w,d,h,color,group});
  if (deskOnly) {
    if (item==='desk') buildChair(add,0,0,false,false,true);
    else if (item==='storage') buildCabinet(add,drawerOpen?.19:0);
    else if (item==='cubbies') buildCubbies(add);
    else if (item==='cart') buildCart(add);
    else if (item==='teacherDesk') buildTeacherDesk(add);
    else if (item==='teacherChair') buildTeacherChair(add);
    else if (item==='projection') buildProjection(add);
    else detailBoxes.push(...geometry.boxes.filter(box=>box.group===item));
  }
  const boxes=preview?.boxes||(deskOnly?detailBoxes:geometry.boxes);
  const cameraAngle=preview?.angle??angle;
  const sin=Math.sin(cameraAngle),cos=Math.cos(cameraAngle);
  const project=([x,y,z])=>{
    const depth=x*sin+y*cos;
    return [x*cos-y*sin,depth*.45-z*.89,depth*.89+z*.45];
  };
  const vertices=b=>[
    [b.x,b.y,b.z],[b.x+b.w,b.y,b.z],[b.x+b.w,b.y+b.d,b.z],[b.x,b.y+b.d,b.z],
    [b.x,b.y,b.z+b.h],[b.x+b.w,b.y,b.z+b.h],[b.x+b.w,b.y+b.d,b.z+b.h],[b.x,b.y+b.d,b.z+b.h]
  ].map(project);
  const faces=[
    {v:[4,5,6,7],n:[0,0,1],shade:0},
    {v:[0,1,5,4],n:[0,-1,0],shade:.16},
    {v:[1,2,6,5],n:[1,0,0],shade:.11},
    {v:[2,3,7,6],n:[0,1,0],shade:.18},
    {v:[3,0,4,7],n:[-1,0,0],shade:.12}
  ];
  const surfaces=[];
  const extrema=boxes.flatMap(vertices);
  const minX=Math.min(...extrema.map(p=>p[0])),maxX=Math.max(...extrema.map(p=>p[0]));
  const minY=Math.min(...extrema.map(p=>p[1])),maxY=Math.max(...extrema.map(p=>p[1]));
  const scale=Math.min((w-38)/(maxX-minX),(h-35)/(maxY-minY),deskOnly?460:78);
  const offsetX=w/2-(maxX+minX)*scale/2;
  const offsetY=h/2-(maxY+minY)*scale/2;
  for (const box of boxes) {
    // Hide walls that would block the view after rotation.
    if (box.group==='front-wall' && cos<0 || box.group==='side-wall' && sin<0) continue;
    const points=vertices(box);
    for (const face of faces) {
      const [nx,ny,nz]=face.n;
      if ((nx*sin+ny*cos)*.89+nz*.45<=0) continue;
      const polygon=face.v.map(index=>points[index]);
      const depth=polygon.reduce((sum,p)=>sum+p[2],0)/4;
      const layer=box.group==='floor'?-2:box.group.endsWith('-wall')?-1:0;
      surfaces.push({polygon,depth,layer,group:box.group,clock:box.group==='wallClockDisplay'&&ny===1,badge:deskOnly&&box.group==='idPlate'&&ny===1,shade:face.shade,color:(box.group===partFocus||box.group==='wallClockDisplay'&&partFocus==='wallClock')?'#efad64':box.color});
    }
  }
  surfaces.sort((a,b)=>a.layer-b.layer||a.depth-b.depth);
  for (const {polygon,shade,color,group,badge,clock} of surfaces) {
    const screen = polygon.map(([x,y])=>[offsetX+x*scale,offsetY+y*scale]);
    const labelGroup=group==='wallClockDisplay'?'wallClock':group;
    const part=deskOnly?furnitureParts[item][labelGroup]:null;
    if (!preview) hitSurfaces.push({screen, label:part?part.join(' · '):(furnitureParts.projection[labelGroup]?.[0]||hoverLabels[labelGroup])});
    ctx.beginPath();
    screen.forEach(([x,y],index)=>{
      ctx[index?'lineTo':'moveTo'](x,y);
    });
    ctx.closePath();
    ctx.fillStyle=color;
    ctx.fill();
    if (shade) {
      ctx.fillStyle='rgba(17,47,46,'+shade+')';
      ctx.fill();
    }
    ctx.strokeStyle='rgba(25,52,44,.20)';
    ctx.lineWidth=.55;
    ctx.stroke();
    if (badge || clock) {
      const centre=screen.reduce(([sx,sy],[x,y])=>[sx+x/4,sy+y/4],[0,0]);
      ctx.fillStyle=clock && partFocus!=='wallClock'?'#dbfaad':'#26362e';
      ctx.font=clock?'700 '+Math.max(6,Math.min(35,scale*.105))+'px monospace':'700 '+Math.max(8,Math.min(15,scale*.044))+'px system-ui';
      ctx.textAlign='center';
      ctx.textBaseline='middle';
      const badgeWidth=Math.hypot(screen[1][0]-screen[0][0],screen[1][1]-screen[0][1]);
      ctx.fillText(clock?wallTime:teacherId.value.trim()||'TEACHER ID',centre[0],centre[1],badgeWidth*.85);
      ctx.textBaseline='alphabetic';
    }
  }
}

const homePage=document.querySelector('#home-page');
const tabLinks=document.querySelectorAll('a[data-page]');
function showPage() {
  const modeling=location.hash==='#modelos';
  homePage.hidden=modeling;
  modelPage.hidden=!modeling;
  for (const link of tabLinks) {
    if ((link.dataset.page==='modelos')===modeling) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  if (modeling) updateModel();
  else drawHeroModel();
}
window.addEventListener('hashchange',showPage);
modelViews.forEach(button=>button.addEventListener('click',()=>modelSelection(button.dataset.view)));
modelLayout.addEventListener('change',()=>{
  updateModel();
  if (modelLayout.value==='teams') document.dispatchEvent(new CustomEvent('classroom-challenge',{detail:'demo'}));
});
furnitureChoice.addEventListener('change',()=>modelSelection('desk'));
teacherId.addEventListener('input',drawModel);
drawerToggle.addEventListener('click',()=>{
  drawerOpen=!drawerOpen;
  drawerToggle.setAttribute('aria-pressed',String(drawerOpen));
  drawerToggle.textContent=drawerOpen?'Close drawer':'Open drawer';
  drawModel();
});
document.querySelectorAll('[data-focus]').forEach(button=>button.addEventListener('click',()=>{
  furnitureChoice.value=button.dataset.focus;
  modelSelection('desk');
  document.querySelector('.model-stage').scrollIntoView({block:'nearest'});
}));
document.querySelectorAll('[data-camera]').forEach(button=>button.addEventListener('click',()=>{
  const command=button.dataset.camera;
  if (command==='reset') angle=view==='desk'?furnitureAngle():.48;
  else angle+=command==='left'?-.32:.32;
  drawModel();
}));
let dragX=null;
modelCanvas.addEventListener('pointerdown',event=>{
  if (view==='plan' || event.button!==0) return;
  tooltip.hidden=true;
  dragX=event.clientX;
  modelCanvas.setPointerCapture(event.pointerId);
});
modelCanvas.addEventListener('pointermove',event=>{
  if (dragX===null) {
    if (view!=='plan') showModelTooltip(event);
    return;
  }
  angle+=(event.clientX-dragX)*.012;
  dragX=event.clientX;
  drawModel();
});
modelCanvas.addEventListener('pointerleave',()=>{tooltip.hidden=true;});
modelCanvas.addEventListener('lostpointercapture',()=>{dragX=null;});
// The home preview and plans share the same geometry.
const heroModel=document.querySelector('#hero-model');
const heroContext=heroModel.getContext('2d');
const heroRoom=classroom('lesson');
function drawHeroModel() {
  if (!heroContext || homePage.hidden) return;
  const {width,height}=heroModel.getBoundingClientRect();
  if (!width||!height) return;
  const ratio=window.devicePixelRatio||1;
  heroModel.width=Math.round(width*ratio);
  heroModel.height=Math.round(height*ratio);
  heroContext.setTransform(ratio,0,0,ratio,0,0);
  paintPerspective(width,height,{context:heroContext,boxes:heroRoom.boxes,angle:.60});
}
const wallClock=document.querySelector('#wall-clock');
let wallTime='';
function updateWallClock() {
  const now=new Date();
  const format=number=>String(number).padStart(2,'0');
  const time=format(now.getHours())+':'+format(now.getMinutes());
  if (wallTime===time) return;
  wallTime=time;
  wallClock.textContent=time;
  wallClock.setAttribute('datetime',time);
  if (view==='3d' || view==='desk' && furnitureChoice.value==='projection') drawModel();
  drawHeroModel();
}
updateWallClock();
modelSelection('3d');
showPage();
window.setInterval(updateWallClock,1000);
window.addEventListener('resize',()=>{drawModel();drawHeroModel();});
// Interactive panel simulation.
const inkCanvas=document.querySelector('#annotation-canvas');
const inkContext=inkCanvas.getContext('2d');
const inkButtons=document.querySelectorAll('[data-ink]');
const inkStatus=document.querySelector('#ink-status');
let inkColor='#236caf';
let penPointer=null;
let penPoint=null;
let annotationChallengeDone=false;
function inkPoint(event) {
  const rect=inkCanvas.getBoundingClientRect();
  return [(event.clientX-rect.left)*inkCanvas.width/rect.width,(event.clientY-rect.top)*inkCanvas.height/rect.height];
}
inkButtons.forEach(button=>button.addEventListener('click',()=>{
  inkColor=button.dataset.ink;
  inkButtons.forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
  inkStatus.textContent='Pen: '+button.textContent.toLowerCase()+' selected.';
}));
inkCanvas.addEventListener('pointerdown',event=>{
  if (!inkContext||penPointer!==null||event.button!==0) return;
  penPointer=event.pointerId;
  penPoint=inkPoint(event);
  inkCanvas.setPointerCapture(event.pointerId);
});
inkCanvas.addEventListener('pointermove',event=>{
  if (event.pointerId!==penPointer) return;
  const point=inkPoint(event);
  inkContext.strokeStyle=inkColor;
  inkContext.lineWidth=4;
  inkContext.lineCap='round';
  inkContext.beginPath();
  inkContext.moveTo(...penPoint);
  inkContext.lineTo(...point);
  inkContext.stroke();
  if (!annotationChallengeDone) {
    annotationChallengeDone=true;
    document.dispatchEvent(new CustomEvent('classroom-challenge',{detail:'anotacion'}));
  }
  penPoint=point;
});
inkCanvas.addEventListener('lostpointercapture',event=>{
  if (event.pointerId===penPointer) {
    penPointer=null;
    penPoint=null;
  }
});
document.querySelector('#clear-ink').addEventListener('click',()=>{
  inkContext?.clearRect(0,0,inkCanvas.width,inkCanvas.height);
  inkStatus.textContent='Annotations cleared.';
});
