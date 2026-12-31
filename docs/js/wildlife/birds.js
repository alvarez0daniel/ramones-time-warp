import { ink, dot, visits } from './shared.js';

const birds = visits(16);

// Gulls glide, swallows dive in pairs, and a crow climbs alone.
export function drawFlock(ctx,horizon,t,night,flutter) {
  const {type,age,flip,altitude} = birds(t);
  const p = age / [12,8,10][type];
  if (p<0 || p>1) return;
  const direction = (type===1 ? -1 : 1)*(flip ? -1 : 1);
  const width = ctx.canvas.width;
  const edge = night>.6 ? '#998bbd' : '#352b49';
  for (let i=0;i<3-type;i++) {
    const x = p*(width+100)-16-i*29;
    const wave = Math.sin(p*Math.PI*4+i);
    const y = horizon*altitude + [0,9,-4][i] +
      [4*wave, 10*(1+wave), (1-p)*horizon*.28][type];
    ctx.save();
    ctx.translate(Math.round(direction===1?x:width-x),Math.round(y));
    ctx.scale(direction,1);
    const body = ['#fff9ec','#416197','#30263e'][type];
    const tips = [edge,'#25304f',night>.6?'#8474b1':'#211934'][type];
    const span = [8,6,10][type];
    const wing = Math.sin(flutter*Math.PI*[2,3,1.5][type]+i);
    dot(ctx,-5,0,10,4,edge);
    dot(ctx,-4,1,8,2,body);
    dot(ctx,1,-2,5,5,edge);
    dot(ctx,2,-1,3,3,body);
    dot(ctx,4,0,1,1,type===0?ink:'#fff8de');
    dot(ctx,6,1,3,1,type===2?tips:'#ffac42');
    if(type===1) {
      dot(ctx,-8,-1,4,2,tips);
      dot(ctx,-8,3,4,2,tips);
      dot(ctx,1,2,4,2,'#ff7954');
    }
    for(const side of [-1,1]) {
      for(let j=0;j<span;j+=2) {
        const dy = -2 + wing*j*.72;
        dot(ctx,-2+side*j,dy,3,3,tips);
        if(j<span-2) dot(ctx,-2+side*j,dy+1,2,1,type===2?'#60557b':body);
      }
    }
    ctx.restore();
  }
}
