// Earring posts in each 112 x 134 pose. A raised sleeve hides the far hoop.
const posts = [
  [[20,79],[80,84]],
  [[22,75],[81,83]],
  [[77,84]],
  [[18,77],[79,84]],
  [[79,83]]
];
const silver = {
  k:'#170f20', h:'#fffefa', l:'#e4f2ff', m:'#a3b5cc', s:'#68758e'
};
const hoop = [
  '....khk....',
  '..kkhlmkk..',
  '.khlkkksmk.',
  'khlk...kmlk',
  'khlk...kmlk',
  'khlk...ksmk',
  'klmk...ksmk',
  'klmk...ksmk',
  'kmsk...kmlk',
  'kmsk...klhk',
  'ksmlkkkmlhk',
  '.kmlkkklmk.',
  '..ksmlhsk..',
  '...kkkkk...'
];

// Bake the accessory once so it follows every pose without per-frame work.
export function withHoops(sheet) {
  const canvas = document.createElement('canvas');
  canvas.width = sheet.width;
  canvas.height = sheet.height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(sheet,0,0);
  posts.forEach((pair,pose) => {
    for (const [x,y] of pair) {
      const left = 112*pose+x-5;
      // Braid showing through the open center in place of the old drop.
      ctx.fillStyle = '#211623';
      ctx.fillRect(left+2,y+3,7,9);
      ctx.fillStyle = '#302234';
      ctx.fillRect(left+3,y+5,3,4);
      hoop.forEach((row,j) => {
        for (let i=0; i<row.length; i++) {
          if (row[i]==='.') continue;
          ctx.fillStyle = silver[row[i]];
          ctx.fillRect(left+i,y+j,1,1);
        }
      });
    }
  });
  return canvas;
}
