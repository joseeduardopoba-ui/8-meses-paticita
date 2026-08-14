const photos = [
  "foto1.jpg","foto2.jpg","foto3.jpg","foto4.jpg",
  "foto5.jpg","foto6.jpg","foto7.jpg","foto8.jpg",
  "foto9.jpg","foto10.jpg","foto11.jpg","foto12.jpg"
];

const gallery = document.querySelector("#gallery");
const selector = document.querySelector("#selector");
const counter = document.querySelector("#counter");
const makeBtn = document.querySelector("#makeBtn");
const modal = document.querySelector("#modal");
const canvas = document.querySelector("#resultCanvas");
const ctx = canvas.getContext("2d");
let selected = [];

function card(filename, i, selectable=false){
  const b=document.createElement("button");
  b.className="photo";
  b.innerHTML=`<img src="assets/${filename}" alt="Recuerdo ${i+1}" onerror="this.src='assets/placeholder.svg'"><span class="num">${i+1}</span>`;
  if(selectable){
    b.onclick=()=>{
      if(selected.includes(i)){
        selected=selected.filter(x=>x!==i);
        b.classList.remove("selected");
      } else if(selected.length<2){
        selected.push(i); b.classList.add("selected");
      }
      counter.textContent=`${selected.length} / 2 seleccionadas`;
      makeBtn.disabled=selected.length!==2;
    };
  }
  return b;
}
photos.forEach((p,i)=>{gallery.appendChild(card(p,i)); selector.appendChild(card(p,i,true));});

makeBtn.onclick=async()=>{
  if(selected.length!==2)return;
  const imgs=await Promise.all(selected.map(i=>loadImage(`assets/${photos[i]}`)));
  const W=1080,H=1920;
  canvas.width=W; canvas.height=H;
  ctx.fillStyle="#f7eee9";ctx.fillRect(0,0,W,H);
  ctx.fillStyle="#191919";ctx.textAlign="center";
  ctx.font="72px Georgia";ctx.fillText("8 meses contigo ♾️",W/2,105);
  ctx.font="34px Arial";ctx.fillStyle="#6b625e";ctx.fillText("14 · 10 · 2026",W/2,155);
  drawCover(imgs[0],60,230,W-120,650);
  drawCover(imgs[1],60,920,W-120,650);
  ctx.fillStyle="#191919";ctx.font="bold 38px Arial";ctx.fillText("Mi lugar favorito siempre será a tu lado. ❤️",W/2,1660);
  ctx.font="30px Arial";ctx.fillStyle="#777";ctx.fillText("Paticita + Eduardo",W/2,1720);
  ctx.font="24px Arial";ctx.fillStyle="#999";ctx.fillText("8 = ∞",W/2,1800);
  modal.classList.add("show"); modal.setAttribute("aria-hidden","false");
};
function loadImage(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src;});}
function drawCover(img,x,y,w,h){
  const r=Math.max(w/img.width,h/img.height), nw=img.width*r, nh=img.height*r;
  const sx=x+(w-nw)/2, sy=y+(h-nh)/2;
  ctx.save();ctx.beginPath();roundRect(ctx,x,y,w,h,28);ctx.clip();ctx.drawImage(img,sx,sy,nw,nh);ctx.restore();
}
function roundRect(c,x,y,w,h,r){c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
document.querySelector("#closeModal").onclick=()=>modal.classList.remove("show");
document.querySelector("#downloadBtn").onclick=()=>{
  const a=document.createElement("a");a.download="nuestro-estado-8-meses.png";a.href=canvas.toDataURL("image/png");a.click();
};
document.querySelector("#shareBtn").onclick=async()=>{
  canvas.toBlob(async blob=>{
    const file=new File([blob],"nuestro-estado-8-meses.png",{type:"image/png"});
    if(navigator.canShare && navigator.canShare({files:[file]})) await navigator.share({files:[file],title:"8 meses contigo ♾️"});
    else alert("Tu navegador no permite compartir directamente. Guarda la imagen y súbela a tu Estado de WhatsApp.");
  },"image/png");
};
