(()=>{'use strict';
const palettes={
 male:{skin:'#f0bd8b',hair:'#493326',shirt:'#3f8f78',trim:'#e8c875',pants:'#405c78',shoe:'#49382c'},
 female:{skin:'#f0bd8b',hair:'#4a3029',shirt:'#c66e76',trim:'#f1d28b',pants:'#4e6680',shoe:'#49382c'}
};
const outfits={
 starter:{shirt:null,trim:null,pants:null},
 scholar:{shirt:'#496c9e',trim:'#e8d18d',pants:'#35465f'},
 inventor:{shirt:'#b36c36',trim:'#f0d27d',pants:'#465d55'},
 outfit_royal:{shirt:'#354f91',trim:'#f1d36f',pants:'#283c68'},
 outfit_forest:{shirt:'#356b4d',trim:'#d7c879',pants:'#344e3c'},
 outfit_sky:{shirt:'#4c91ad',trim:'#f3df9b',pants:'#3b627b'}
};
function draw(avatar){
 const a=avatar||{gender:'male',hair:'short',glasses:'round'};
 const gender=a.gender==='female'?'female':'male',p={...palettes[gender]},hair=a.hair||(gender==='female'?'ponytail':'short'),glasses=a.glasses||'round';
 const outfit=outfits[a.outfit]||outfits.starter;
 if(outfit.shirt)p.shirt=outfit.shirt;if(outfit.trim)p.trim=outfit.trim;if(outfit.pants)p.pants=outfit.pants;
 if(a.hair_color)p.hair=a.hair_color;
 const c=document.createElement('canvas');c.width=32;c.height=40;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
 const r=(color,px,py,w,h)=>{x.fillStyle=color;x.fillRect(px,py,w,h);};
 r('#0004',7,37,18,2);r(p.pants,10,28,5,7);r(p.pants,18,28,5,7);r(p.shoe,8,34,8,3);r(p.shoe,17,34,8,3);
 r(p.shirt,7,18,18,11);r(p.trim,13,18,6,3);r(p.skin,5,19,3,8);r(p.skin,24,19,3,8);r(p.trim,8,27,16,2);
 r(p.skin,13,14,6,5);r(p.skin,9,6,14,11);r('#382d28',11,11,2,2);r('#382d28',19,11,2,2);r('#b66e62',14,15,4,1);
 r(p.hair,8,4,16,5);r(p.hair,7,7,3,5);r(p.hair,22,7,3,5);
 if(hair==='spiky'){r(p.hair,9,1,3,4);r(p.hair,14,0,4,5);r(p.hair,20,2,3,3);}
 else if(hair==='side'){r(p.hair,8,2,13,4);r(p.hair,17,5,7,3);}
 else if(hair==='bob'){r(p.hair,7,5,4,11);r(p.hair,21,5,4,11);r(p.hair,11,3,11,3);}
 else if(hair==='long'){r(p.hair,7,5,4,19);r(p.hair,21,5,4,19);r(p.hair,10,2,12,4);}
 else if(hair==='ponytail'){r(p.hair,22,7,5,13);r(p.hair,9,3,14,4);r(p.hair,7,6,4,7);}
 if(glasses!=='none'){
   const style=String(a.glasses_style||'');
   const color=style==='gold'?'#d4a83d':style==='emerald'?'#26856d':'#263c43';
   x.strokeStyle=color;x.lineWidth=1.5;
   if(glasses==='square'){x.strokeRect(9,10,5,4);x.strokeRect(18,10,5,4);}
   else{x.beginPath();x.arc(11.5,12,2.6,0,Math.PI*2);x.stroke();x.beginPath();x.arc(20.5,12,2.6,0,Math.PI*2);x.stroke();}
   r(color,14,11,4,1);
 }
 r(p.trim,14,22,4,3);return c;
}
window.WQAvatarRenderer={draw};
})();