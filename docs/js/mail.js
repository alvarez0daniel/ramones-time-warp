const target = document.querySelector('#mail');
const letter = document.querySelector('dialog');
target.onclick = () => { letter.showModal(); letter.scrollTop = 0; };
letter.onclick = e => {
  const box = letter.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right ||
      e.clientY < box.top || e.clientY > box.bottom) letter.close();
};

const palette = {
  k:'#241a39', b:'#334575', a:'#507cc2', l:'#90c6ed', y:'#ffbe45',
  g:'#57c182', h:'#a5ec87', d:'#259178', p:'#ff9693', w:'#fff7da',
  r:'#c45239', t:'#ef9951'
};
const carrier = [
  '.......kkkkkk.......',
  '.....kklaaaaakk.....',
  '....klaaaaaayaak....',
  '....kaaaaaaywyak....',
  '....kbbbbbbbybbkkkk.',
  '...kkkkkkkkkkkkbbbk.',
  '..khhhhgghhhhhhkkk..',
  '.khhhhhhhhhhhhhhhgk.',
  '.khhhkkhhhhhhhkkhgk.',
  'khhhhkwkhhhhhhkwhhgk',
  'khhhhkkhhhhhhhkkhhgk',
  'khhpphhhhhhhhhhhhpgk',
  '.kghhhhkhhhhhhkhhgk.',
  '..kdghhhkkkkkkhhgk..',
  '...kkdgggggggggdkk..',
  '....kktkwwkykwwkk...',
  '...klaatkwwkwwkaak..',
  '...kaaataktkkaabbk..',
  '...kbbbaatakyabkk...',
  '...kggktttttkkbk....',
  '....kktttttttkyk....',
  '.....krttytttkbk....',
  '.....krrrrrrrkak....',
  '......kkkkkkkkk.....'
];
let start;
const clamp = n => Math.min(1,Math.max(0,n));
// Tint only the postal sprites, leaving the baked scenery untouched.
const mailLayer = document.createElement('canvas');
const boxX = 221;
const stopX = boxX - 43;
const distance = stopX + 32; // Start beyond the left edge.
const walkSeconds = 5;
const arrival = .8 + walkSeconds;
const delivery = arrival + .7;
const departure = delivery + .75;
mailLayer.width = boxX + 32;
mailLayer.height = 180;
const c = mailLayer.getContext('2d');
const offsetY = -53;

export function drawMail(world, layout, now, reduced, { gold, night }, displayWidth) {
  c.clearRect(0,0,mailLayer.width,mailLayer.height);
  start ??= now;
  const t = reduced ? departure + walkSeconds : (now-start)/1000;
  const delivered = t >= delivery;
  c.save();

  sidewalk(c);
  c.translate(0,offsetY);
  const ink = palette.k;
  function rect(x,y,w,h,color) {
    c.fillStyle=color;
    c.fillRect(Math.round(x),Math.round(y),w,h);
  }
  function panel(x,y,w,h,color) {
    rect(x,y,w,h,ink);
    rect(x+2,y+2,w-4,h-4,color);
  }
  function envelope(x,y,s) {
    c.save(); c.translate(Math.round(x),Math.round(y)); c.scale(s,s);
    rect(-7,-5,15,11,ink); rect(-6,-4,13,9,'#fff7cc');
    for(let i=0;i<6;i++) {
      rect(-6+i,-4+i,1,1,'#d58767'); rect(6-i,-4+i,1,1,'#d58767');
    }
    rect(-2,-1,5,2,'#eb3453'); rect(-1,1,3,1,'#eb3453');
    rect(0,2,1,1,'#eb3453'); rect(0,-1,1,1,'#fff7cc');
    c.restore();
  }
  // Enamel post box on the sidewalk.
  c.save(); c.translate(boxX-95,0);
  rect(75,216,40,4,'#291c5066');
  panel(90,186,10,31,'#793958'); rect(92,193,2,20,'#d78266');
  panel(82,211,26,7,'#ab4054');
  panel(78,165,34,30,'#c63750');
  panel(81,161,28,8,'#ff846d');
  rect(80,168,30,4,'#ed5656'); rect(81,169,3,20,'#ff8771');
  rect(105,169,5,24,'#97294a'); rect(82,173,26,6,ink);
  rect(83,172,24,2,'#ffbc79'); panel(88,182,14,9,'#ffe5ad');
  rect(92,186,6,1,'#a95156');
  c.restore();
  if(t < departure + walkSeconds) {
    const returning = t > departure;
    const progress = clamp((t - (returning ? departure : .8))/walkSeconds);
    const travel = progress*distance;
    const x = Math.round(returning ? stopX-travel : -32+travel);
    // Fifteen 14-pixel steps. The supporting foot cancels the body's travel.
    const phase = (travel/14 + .5) % 2;
    const bob = Math.round(2*Math.sin(Math.PI*(phase%1))**2);
    c.save(); c.translate(x,218); if(returning)c.scale(-1,1);
    rect(-16,-1,32,3,'#291c504d');
    rect(-11,-1,22,2,'#291c5055');
    for(const side of [-1,1]) {
      const stride = (phase + (side===1 ? 1 : 0)) % 2;
      const foot = side*5 + 7 - 14*Math.min(stride,2-stride);
      const lift = stride>1 ? Math.round(5*Math.sin(Math.PI*(stride-1))) : 0;
      rect(side*5-4,-13-bob,8,10+bob,ink);
      rect((foot+side*5)/2-4,-9-lift/2,8,6,ink);
      panel(foot-5,-7-lift,13,8,palette.g);
    }
    carrier.forEach((row,j)=>[...row].forEach((key,i)=>{
      if(key!=='.')rect(i*2-20,j*2-54-bob,2,2,palette[key]);
    }));
    const reach = clamp((t-arrival)/.48)-clamp((t-delivery)/.42);
    rect(12,-31-2*reach-bob,9+7*reach,13+2*reach,ink);
    rect(14,-29-2*reach-bob,5+7*reach,9+2*reach,palette.a);
    panel(15+7*reach,-32-reach-bob,10,10,palette.h);
    c.restore();
    if(!delivered) {
      const pass=clamp((t-arrival)/.7);
      envelope(x+21+22*pass,185-bob-9*pass,1);
    }
  }
  if(delivered) {
    const y = 176-30*clamp((t-delivery)*2)+(reduced?0:Math.round(2*Math.sin(t*3)));
    envelope(boxX,y,2);
    for(const side of [-1,1]){
      const dy=y+side*6;
      rect(boxX+side*20-3,dy,7,2,'#ffce53');
      rect(boxX+side*20,dy-3,1,8,'#fffacd');
    }
    target.hidden=false;
    const scale=displayWidth/layout.width;
    target.style.left='calc(50% - '+((layout.width/2-boxX)*scale)+'px)';
    // Cover both the floating envelope and the whole mailbox.
    target.style.top=(layout.top+120)/layout.height*100+'%';
    target.style.width=Math.max(48,48*scale)+'px';
    target.style.height=100/layout.height*100+'%';
  }
  c.restore();
  c.save();
  c.globalCompositeOperation = 'source-atop';
  c.fillStyle = 'rgba(255,131,84,' + gold*.21 + ')';
  c.fillRect(0,0,mailLayer.width,mailLayer.height);
  c.fillStyle = 'rgba(24,30,105,' + night*.54 + ')';
  c.fillRect(0,0,mailLayer.width,mailLayer.height);
  c.restore();
  world.drawImage(mailLayer,0,layout.top);
}
// The bike and rack are baked into the scenery. Keep those pixels in
// front of the delivery by clipping the sidewalk around their silhouettes.
function sidewalk(c) {
  c.beginPath();
  c.rect(0,0,443,220);
  c.moveTo(19,131);
  c.lineTo(21,129); c.lineTo(26,129); c.lineTo(28,132);
  c.lineTo(41,133); c.lineTo(42,135); c.lineTo(39,142);
  c.lineTo(61,166); c.lineTo(72,136); c.lineTo(67,136);
  c.lineTo(66,133); c.lineTo(84,132); c.lineTo(85,135);
  c.lineTo(76,136); c.lineTo(75,141); c.lineTo(93,162);
  c.lineTo(91,166); c.lineTo(63,166); c.lineTo(62,171);
  c.lineTo(55,171); c.lineTo(55,164); c.lineTo(58,161);
  c.lineTo(38,146); c.lineTo(28,164); c.lineTo(24,163);
  c.lineTo(34,143); c.lineTo(24,141); c.lineTo(23,135);
  c.lineTo(19,135); c.closePath();
  c.moveTo(28,136);c.lineTo(36,136);c.lineTo(34,140);c.lineTo(28,138);c.closePath();
  c.moveTo(74,146);c.lineTo(87,162);c.lineTo(65,162);c.closePath();
  c.clip('evenodd');
  for (const x of [27,88]) {
    c.beginPath(); c.rect(0,0,443,220);
    for(const radius of [20,16]) {
      c.moveTo(x+radius,162); c.arc(x,162,radius,0,2*Math.PI);
    }
    c.clip('evenodd');
  }
  c.beginPath(); c.rect(0,0,443,220);
  c.moveTo(81,179);c.lineTo(81,141);c.lineTo(84,139);c.lineTo(107,139);
  c.lineTo(111,143);c.lineTo(111,179);c.lineTo(107,179);c.lineTo(107,144);
  c.lineTo(105,142);c.lineTo(85,142);c.lineTo(84,179);c.closePath();
  c.clip('evenodd');
}
