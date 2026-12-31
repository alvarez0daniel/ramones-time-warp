import { ink, dot } from './shared.js';

export function drawInsects(ctx, t, night, flutter) {
  // Butterflies above the planters give way to fireflies at dusk.
  for (let i=0;i<3;i++) {
    const angle = t*Math.PI/6 + i*2;
    const x = [64,318,384][i]+30*Math.sin(angle);
    const y = [114,97,116][i]+10*Math.cos(2*angle)+3*Math.sin(5*angle);
    ctx.globalAlpha = 1-night;
    const w = 2+Math.round(Math.sin(flutter*Math.PI*5+i));
    for (const side of [-1,1]) {
      const dx = x + (side<0 ? -w : 1);
      dot(ctx,dx,y-3,w,5,ink);
      dot(ctx,dx,y-2,w,3,i===1?'#ff97ac':'#ffb448');
    }
    dot(ctx,x,y-2,1,5,ink);
    ctx.globalAlpha = night*(.7+.3*Math.sin(flutter*Math.PI*7/6 + i*14));
    dot(ctx,x-3,y-3,8,8,'#ffc94935');
    dot(ctx,x-1,y-1,4,4,'#ffbe5688');
    dot(ctx,x,y,2,2,'#fff9a5');
  }
}
