/* Kamar contoh: denah 2D, model 3D, interior, dan volume RAB dari satu ukuran yang sama. */
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const EN=()=>document.documentElement.lang==='en',t=(a,b)=>EN()?b:a,nf=(v,d=1)=>v.toLocaleString(EN()?'en-US':'id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});
const H=2.7,BL=2.2,BW=1.7,TB=.1,TW=.15,DM=.9,DK=.75,SW=10.6,SH=7.7,OY=-.07;
const st={L:6,W:4,step:0,tema:0,hl:'',cur:{L:6,W:4},p:calm?1:0};
const win=(W=st.W)=>Math.min(2.2,W-1.6);
const TEMA=[['Terakota','Terracotta',['#f4e3cd','#c9694a','#c59263']],['Daun','Leaf',['#e6eedb','#6f9a70','#d6ae7f']],['Laut','Ocean',['#dfebf3','#3d6fae','#b98a5f']]];
/* every number comes from the drawing */
const rab=()=>{const{L,W}=st,k=2*(L+W),j=win(W)*1.6,a=(BL+TB)*(BW+TB),n=Math.round((L*W-a)/5),x=(...v)=>v.map(q=>nf(q)).join(' × ');return[
['partisi','Partisi kamar mandi','Bathroom partition',(BL+BW)*H-DK*2.05,'m²',t(`panjang ${nf(BL+BW)} m, tinggi ${nf(H)} m, dikurangi pintu`,`${nf(BL+BW)} m long, ${nf(H)} m high, minus the door`)],
['ubin','Keramik kamar mandi','Bathroom tiles',BL*BW+2*(BL+BW)*2.1-DK*2.05,'m²',t(`lantai ${x(BL,BW)} m dan dinding setinggi 2,1 m`,`floor ${x(BL,BW)} m and walls up to 2.1 m`)],
['lantai','Lantai kayu','Wood floor',L*W-a,'m²',t(`${x(L,W)} m, dikurangi kamar mandi`,`${x(L,W)} m, minus the bathroom`)],
['cat','Cat dinding','Wall paint',k*H-DM*2.1-DK*2.05-j,'m²',t(`keliling ${nf(k)} m, tinggi ${nf(H)} m, dikurangi pintu dan jendela`,`${nf(k)} m around, ${nf(H)} m high, minus doors and window`)],
['plafon','Plafon','Ceiling',L*W,'m²',t(`${x(L,W)} m`,`${x(L,W)} m`)],
['plint','Plint lantai','Skirting',k-DM-DK,'m',t(`keliling ${nf(k)} m, dikurangi lebar pintu`,`${nf(k)} m around, minus the door widths`)],
['lampu','Titik lampu','Light points',n+3,t('titik','pcs'),t(`2 gantung, 1 kamar mandi, ${n} di plafon`,`2 pendants, 1 bathroom, ${n} in the ceiling`),0],
['kabinet','Lemari dan panel ranjang','Wardrobe and bed panel',1.2*2.2+(L-BL-TB)*1.15,'m²',t(`lemari ${x(1.2,2.2)} m, panel ${x(L-BL-TB,1.15)} m`,`wardrobe ${x(1.2,2.2)} m, panel ${x(L-BL-TB,1.15)} m`)]]};

/* ---------- the drawing, one pen stroke after another. Origin is the middle of the sheet, 1 unit = 1 m */
const spot=(L,W)=>{const x0=-L/2,z0=-W/2,bx=x0+BL+TB,bed=Math.min(bx+(L-BL-TB)/2,L/2-1.5);return{x0,z0,x1:L/2,z1:W/2,bx,bz:z0+BW+TB,bed,kursi:L>=6.3}};
const denah=(L,W)=>{const s=spot(L,W),{x0,z0,x1,z1,bx,bz,bed}=s,A=[],ink='#26332c',bl='#2f62c4',w=win(W);
 const l=(p,k=.035,c=ink,d)=>A.push({p,k,c,d}),r=(x,z,a,b,k,c,d)=>l([[x,z],[x+a,z],[x+a,z+b],[x,z+b],[x,z]],k,c,d),f=(x,z,a,b,c=ink)=>A.push({f:[x,z,a,b],c}),tx=(s,x,z,h=.26,c=ink,ro=0,al='center')=>A.push({s,x,z,h,c,ro,al});
 const arc=(x,z,R,a,b,k=.02,c=ink)=>l([...Array(15)].map((_,i)=>{const q=a+(b-a)*i/14;return[x+Math.cos(q)*R,z+Math.sin(q)*R]}),k,c);
 /* grid lines first, then walls */
 [x0,bx,x1].forEach((x,i)=>{l([[x,z0-.8],[x,z1+.35]],.014,'#c43a18',1);arc(x,z0-.98,.18,0,6.2832,.02,'#c43a18');tx('ABC'[i],x,z0-.98,.24,'#c43a18')});
 const o=TW;f(x0-o,z0-o,L+2*o,o);f(x0-o,z1,L+2*o,o);f(x0-o,z0,o,W-DM-.2);f(x0-o,z1-.2,o,.2);f(x1,z0,o,(W-w)/2);f(x1,(w)/2,o,(W-w)/2);
 const kp=x0+1.15;f(x0,z0+BW,kp-x0,TB);f(kp+DK,z0+BW,bx-kp-DK,TB);f(bx-TB,z0,TB,BW);
 [0,.5,1].forEach(q=>l([[x1+o*q,-w/2],[x1+o*q,w/2]],.022));
 const d=z1-.2;l([[x0,d-DM],[x0+DM,d-DM]],.035);arc(x0,d-DM,DM,0,1.5708);l([[kp,z0+BW],[kp,z0+BW-DK]],.03);arc(kp,z0+BW,DK,-1.5708,0);
 /* furniture */
 const m='#55614f';r(bed-.8,z0+.12,1.6,2,.03,m);r(bed-.7,z0+.2,.62,.42,.02,m);r(bed+.08,z0+.2,.62,.42,.02,m);l([[bed-.8,z0+.95],[bed+.8,z0+.95]],.02,m);[-1.1,1.1].forEach(q=>{r(bed+q-.23,z0+.12,.46,.42,.024,m);arc(bed+q,z0+.33,.12,0,6.2832,.018,m)});
 r(bed-.75,z1-.5,1.5,.48,.026,m);r(bed-.24,z1-1.0,.48,.46,.022,m);r(x0+1.15,z1-.57,1.2,.55,.026,m);l([[x0+1.15,z1-.57],[x0+2.35,z1-.02]],.016,m);l([[x0+2.35,z1-.57],[x0+1.15,z1-.02]],.016,m);
 if(s.kursi){r(x1-.95,z1-1.05,.7,.7,.026,m);arc(x1-.6,z1-1.5,.25,0,6.2832,.022,m)}
 r(x0+.1,z0+.55,.45,.7,.024,m);arc(x0+.32,z0+.9,.15,0,6.2832,.018,m);r(x0+.78,z0+.05,.42,.2,.022,m);arc(x0+.99,z0+.42,.2,0,6.2832,.022,m);r(x0+1.38,z0+.05,.8,.85,.018,m,1);
 /* dimensions */
 const dim=(a,b,z,s2)=>{l([[a,z],[b,z]],.018,bl);[a,b].forEach(x=>l([[x-.07,z+.07],[x+.07,z-.07]],.035,bl));tx(s2,(a+b)/2,z-.17,.26,bl)};
 dim(x0,bx,z0-.46,nf(BL+TB));dim(bx,x1,z0-.46,nf(L-BL-TB));dim(x0,x1,z1+.72,nf(L)+' m');
 const vx=x0-.72;l([[vx,z0],[vx,z1]],.018,bl);[z0,z1].forEach(z=>l([[vx-.07,z+.07],[vx+.07,z-.07]],.035,bl));tx(nf(W)+' m',vx-.18,0,.26,bl,-1.5708);
 tx(t('Kamar tidur','Bedroom'),bed,z0+2.48,.3);tx(nf(L*W-(BL+TB)*(BW+TB))+' m²',bed,z0+2.8,.22,m);tx(t('Mandi','Bath'),x0+.5,z0+1.47,.23);
 /* title block */
 const bz2=SH/2-.2-OY,bx2=SW/2-.25;l([[-bx2,-SH/2+.2-OY],[bx2,-SH/2+.2-OY],[bx2,bz2],[-bx2,bz2],[-bx2,-SH/2+.2-OY]],.02);r(bx2-3.5,bz2-.6,3.5,.6,.024);l([[bx2-1.05,bz2-.6],[bx2-1.05,bz2]],.02);
 tx(t('Kamar contoh','Sample room'),bx2-3.36,bz2-.3,.27,ink,0,'left');tx('1 : 50',bx2-.525,bz2-.3,.24);
 return A};
let tip=null;
const gambar=(c,L,W,p,small)=>{const x=c.getContext('2d'),u=c.width/SW,A=denah(L,W),n=A.length;x.setTransform(1,0,0,1,0,0);x.fillStyle='#fffdf3';x.fillRect(0,0,c.width,c.height);x.setTransform(u,0,0,u,c.width/2,c.height/2+OY*u);x.lineJoin=x.lineCap='round';tip=null;
 A.forEach((a,i)=>{const q=p>=1?1:Math.max(0,Math.min(1,(p*(n+5)-i)/5));if(!q)return;x.setLineDash([]);
  if(a.f){const[X,Z,w,h]=a.f,b=w>h;x.fillStyle=a.c;x.fillRect(X,Z,b?w*q:w,b?h:h*q);if(q<1)tip=[X+(b?w*q:0),Z+(b?0:h*q)];return}
  if(a.s){x.globalAlpha=q;x.save();x.translate(a.x,a.z);x.rotate(a.ro);x.scale(.01,.01);x.fillStyle=a.c;x.textAlign=a.al;x.textBaseline='middle';x.font=`${a.h*(small?146:118)}px Hand,"Plus Jakarta Sans",sans-serif`;x.fillText(a.s,0,2);x.restore();x.globalAlpha=1;return}
  let T=0;const P=a.p,D=P.slice(1).map((v,k)=>{const d=Math.hypot(v[0]-P[k][0],v[1]-P[k][1]);T+=d;return d});let m=T*q;x.strokeStyle=a.c;x.lineWidth=a.k*(small?1.35:1);if(a.d)x.setLineDash([.13,.08]);x.beginPath();x.moveTo(...P[0]);let e=P[0];
  for(let k=0;k<D.length&&m>0;k++){const z=Math.min(1,m/(D[k]||1));e=[P[k][0]+(P[k+1][0]-P[k][0])*z,P[k][1]+(P[k+1][1]-P[k][1])*z];x.lineTo(...e);m-=D[k]}x.stroke();if(q<1)tip=e})};

/* ---------- controls and the RAB sheet */
let S3=null,tim=[],rows=[],flat=null,sentuh=0;
const stop=()=>{tim.forEach(clearTimeout);tim=[]},lanjut=(a,b)=>tim.push(setTimeout(()=>ke(1),a),setTimeout(()=>ke(2),b));
const kertas=()=>{if(S3||!flat)return;const w=Math.min(flat.clientWidth,flat.clientHeight*SW/SH),d=Math.min(2,devicePixelRatio||1),W=Math.round(w*d);if(!w)return;if(flat.width!==W){flat.width=W;flat.height=Math.round(W*SH/SW)}gambar(flat,st.L,st.W,st.p,w<560)};
const tulis=()=>{const R=rab();rows.forEach((b,i)=>{const[k,a,e,v,s]=R[i];b.children[0].textContent=t(a,e);b.children[1].textContent=nf(v,R[i][6]??1)+' '+s;b.setAttribute('aria-pressed',st.hl===k)});
 const r=R.find(q=>q[0]===st.hl);$('#ds-why').textContent=r?t('Asalnya: ','From: ')+r[5]+'.':t('Klik satu baris untuk melihat asal angkanya.','Click a row to see where its number comes from.');
 for(const[k,n]of[['L','p'],['W','l']]){$('#ds-'+n+'v').textContent=nf(st[k])+' m';const i=$('#ds-'+n);i.value=st[k];i.setAttribute('aria-valuetext',nf(st[k])+' m');i.style.setProperty('--k',(st[k]-i.min)/(i.max-i.min))}
 $('#ds-tema').querySelectorAll('button').forEach((b,i)=>{b.lastChild.textContent=TEMA[i][EN()?1:0];b.setAttribute('aria-pressed',i===st.tema)})};
const ke=(n,user)=>{if(user){stop();st.p=1;sentuh=1}st.step=n;if(n<3)st.hl='';$('#ds-tab').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));$('#desain').dataset.s=n;tulis();kertas();
 if(n===3&&user){const R=rab();R.forEach((r,i)=>tim.push(setTimeout(()=>{st.hl=r[0];tulis()},calm?0:i*420)));tim.push(setTimeout(()=>{st.hl='';tulis()},calm?1:R.length*420+300))}};
const main=()=>{stop();if(calm)return ke(S3?2:0);st.p=0;ke(0);const t0=performance.now();const f=n=>{if(st.step||st.p>=1)return;st.p=Math.min(1,(n-t0)/1700);if(S3)S3.kotor=1;else kertas();requestAnimationFrame(f)};requestAnimationFrame(f);if(S3)lanjut(1900,3300)};
let mulai=0;
export function siap(){const box=$('#ds-gb');flat=document.createElement('canvas');flat.className='ds-2d';flat.setAttribute('role','img');flat.setAttribute('aria-label','Denah kamar contoh dengan ukuran');box.append(flat);
 $('#ds-rab').innerHTML=rab().map(()=>'<button><span></span><b></b></button>').join('');rows=[...$('#ds-rab').children];rows.forEach((b,i)=>b.onclick=()=>{const k=rab()[i][0];stop();st.p=1;sentuh=1;if(st.step<1&&S3)ke(2);st.hl=st.hl===k?'':k;tulis()});
 $('#ds-tema').innerHTML=TEMA.map(m=>`<button><i>${m[2].map(c=>`<em style="background:${c}"></em>`).join('')}</i><span></span></button>`).join('');[...$('#ds-tema').children].forEach((b,i)=>b.onclick=()=>{st.tema=i;ke(2,1)});
 $('#ds-tab').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>ke(i,1));$('#ds-ul').onclick=()=>main();
 for(const[k,n]of[['L','p'],['W','l']])$('#ds-'+n).oninput=e=>{stop();st.p=1;sentuh=1;st[k]=+e.target.value;tulis();kertas()};
 new MutationObserver(()=>{tulis();if(S3)S3.kotor=1;else kertas()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});new ResizeObserver(kertas).observe(box);
 (document.fonts?document.fonts.load('40px Hand'):Promise.resolve()).then(()=>{if(S3)S3.kotor=1;else kertas()});
 ke(0);let lihat=0;new IntersectionObserver(e=>{lihat=e.at(-1).isIntersecting;if(lihat&&!mulai){mulai=1;setTimeout(main,S3||calm?0:500)}},{threshold:.45}).observe(box);tulis()}

/* small plan inside the office room */
export function mini(el,hidup){const c=el.querySelector('canvas'),i=el.querySelector('input'),b=el.querySelector('b'),n=el.querySelector('.ds-n');let t0=performance.now();const g=()=>{const w=Math.min(700,Math.round((c.clientWidth||340)*Math.min(2,devicePixelRatio||1)));if(c.width!==w){c.width=w;c.height=Math.round(w*SH/SW)}};
 const isi=()=>{b.textContent=nf(st.L)+' m';n.innerHTML=[1,2,3,4].map(k=>rab()[k]).map(r=>`<div>${t(r[1],r[2])}<b>${nf(r[3])} ${r[4]}</b></div>`).join('')};i.value=st.L;isi();
 const f=q=>{if(!hidup()||!c.isConnected)return;const p=calm?1:Math.min(1,(q-t0)/1900);g();gambar(c,st.L,st.W,p,true);if(p<1)requestAnimationFrame(f)};document.fonts.load('40px Hand').finally(()=>requestAnimationFrame(f));
 i.oninput=()=>{st.L=+i.value;t0=-1e9;isi();g();gambar(c,st.L,st.W,1,true);if(rows.length){tulis();kertas()}}}

/* ---------- the same room as a paper model */
export function tiga(K){const{T,stage,add,grp,box,cyl,sph,tor,damp,ease,back,small,dark}=K,gb=$('#ds-gb'),cv=document.createElement('canvas');cv.className='c3';cv.setAttribute('role','img');cv.setAttribute('aria-label','Model 3D kamar contoh di atas kertas denah. Geser untuk memutar.');gb.append(cv);
 const S=stage(cv,{fov:28,span:7.4,sun:[-6,12,7]}),R=grp(S.scene),pc=document.createElement('canvas');pc.width=small?1240:1720;pc.height=Math.round(pc.width*SH/SW);gambar(pc,st.L,st.W,1,small);const pt=new T.CanvasTexture(pc);pt.colorSpace=T.SRGBColorSpace;pt.anisotropy=8;
 /* sheet, its shadow and curled tape */
 const sc=document.createElement('canvas');sc.width=sc.height=128;const sx=sc.getContext('2d');sx.filter='blur(7px)';sx.fillStyle='#04190f';sx.fillRect(14,14,100,100);const sh=add(R,new T.PlaneGeometry(SW*1.29,SH*1.29).rotateX(-1.5708),new T.MeshBasicMaterial({map:new T.CanvasTexture(sc),transparent:true,opacity:.55,depthWrite:false}),.12,-.03,.2,false);sh.receiveShadow=false;
 add(R,new T.PlaneGeometry(SW,SH).rotateX(-1.5708),new T.MeshLambertMaterial({map:pt}),0,0,0,false);
 [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{const m=add(R,new T.PlaneGeometry(1.15,.36).rotateX(-1.5708),new T.MeshLambertMaterial({color:0xf1e2b0,transparent:true,opacity:.85}),a*(SW/2-.08),.012,b*(SH/2-.08),false);m.rotation.y=a*b*.785});
 const G=grp(R,0,.004,OY);
 /* colours: white card first, then the chosen board */
 const PUTIH=new T.Color(0xfbf7ea),cols={},M=(k,c,o={})=>{if(cols[k])return cols[k].m;const m=new T.MeshLambertMaterial({color:0xfbf7ea,...o});cols[k]={m,c:[].concat(c).map(q=>new T.Color(q))};return m};
 const ink=new T.MeshLambertMaterial({color:0x26332c}),cat=M('cat',[0xf6e7d2,0xe9f0df,0xe3edf4]),par=M('partisi',[0xf6e7d2,0xe9f0df,0xe3edf4]),aks=M('kabinet',[0xc9694a,0x6f9a70,0x3d6fae]),kayu=M('kayu',[0xc59263,0xd6ae7f,0xb98a5f]),kain=M('kain',0xfffaf0),sel=M('sel',[0xe3a23c,0xf0bd57,0xee8b6a]),kar=M('kar',[0xecd6b3,0xd3dfc4,0xcadcec]),ubin=M('ubin',[0x9dbba8,0xf0c6b2,0x7fbcc0]),put=M('put',0xffffff),hit=M('hit',0x39453d),daun=M('daun',0x4f9a38),pot=M('pot',[0xf5efda,0xd8472a,0xf8cf4f]),kaca=new T.MeshLambertMaterial({color:0xbfe2f2,transparent:true,opacity:.42}),tir=M('tir',[0xf3dcb8,0xf6f1dc,0xf2f6f8]);
 const lc=document.createElement('canvas');lc.width=lc.height=256;const lx=lc.getContext('2d');lx.fillStyle='#fff';lx.fillRect(0,0,256,256);for(let i=0;i<8;i++){lx.fillStyle=['#fff','#f1ece4','#f8f4ee','#ebe5dc'][i*3%4];lx.fillRect(0,i*32,256,32);lx.fillStyle='#b9ac9a';lx.fillRect(0,i*32,256,2);lx.fillRect((i*97)%256,i*32,2,32)}
 const lt=new T.CanvasTexture(lc);lt.colorSpace=T.SRGBColorSpace;lt.wrapS=lt.wrapT=T.RepeatWrapping;lt.anisotropy=8;const lan=M('lantai',[0xd7a878,0xe2c094,0xc99e73],{map:lt,transparent:true,opacity:0});
 const uc=document.createElement('canvas');uc.width=uc.height=64;const ux=uc.getContext('2d');ux.fillStyle='#fff';ux.fillRect(0,0,64,64);ux.fillStyle='#c9d2c8';ux.fillRect(0,0,64,3);ux.fillRect(0,0,3,64);const ut=new T.CanvasTexture(uc);ut.colorSpace=T.SRGBColorSpace;ut.wrapS=ut.wrapT=T.RepeatWrapping;ut.repeat.set(7,5.4);const ulan=M('ubin2',[0x9dbba8,0xf0c6b2,0x7fbcc0],{map:ut,transparent:true,opacity:0});
 const U=box(1,1,1).translate(0,.5,0),P1=new T.PlaneGeometry(1,1).rotateX(-1.5708);
 const fl=add(G,P1,lan,0,.012,0,false),bf=add(G,P1,ulan,0,.02,0,false),pf=add(G,new T.PlaneGeometry(1,1).rotateX(1.5708),new T.MeshBasicMaterial({color:0xf8cf4f,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}),0,H,0,false);pf.receiveShadow=false;
 const dd=(g,m)=>add(g,U,[m,m,ink,m,m,m]),A=[0,1,2,3].map(()=>grp(G)),B=grp(G);/* left, right, back, front, bathroom */
 const w={l:[0,1,2].map(()=>dd(A[0],cat)),r:[0,1,2,3].map(()=>dd(A[1],cat)),b:[dd(A[2],cat)],f:[dd(A[3],cat)],p:[0,1,2,3].map(()=>dd(B,par))},gl=add(A[1],U,kaca,0,0,0,false),fr=[0,1,2,3,4].map(()=>add(A[1],U,kayu));
 const pl=M('plint',[0xb07d50,0xb98f62,0x9b7350]),PL=[0,1,2,3].map(()=>add(G,U,pl,0,0,0,false));
 const pin=grp(G);add(pin,box(DM-.04,2.05,.05).translate(DM/2,1.03,0),kayu);add(pin,sph(.045,10,8),sel,DM-.12,1,.05);pin.rotation.y=-.55;
 /* furniture, each piece knows when to pop up */
 const F=[],it=(n)=>{const g=grp(G);g.userData.n=n;F.push(g);return g};
 const bd=it(1);add(bd,K.slab(1.68,2.06,.24,.06),kayu,0,.06,1.05);add(bd,K.slab(1.6,1.98,.26,.1),kain,0,.3,1.03);add(bd,K.slab(1.66,1.3,.13,.09),kain,0,.5,1.42);add(bd,K.slab(1.68,.5,.05,.06,.02),sel,0,.62,1.7);[-.4,.4].forEach(x=>{const p=add(bd,K.slab(.66,.42,.2,.1),kain,x,.56,.36);p.rotation.x=.35;add(bd,K.slab(.42,.3,.16,.08),aks,x,.66,.62).rotation.x=.55});
 const pn=it(0),pan=add(pn,U,aks),rib=[...Array(13)].map(()=>add(pn,U,aks,0,0,0,false));
 const nk=[-1.1,1.1].map(()=>{const g=it(2);add(g,K.slab(.46,.4,.42,.05),kayu,0,.08,.2);add(g,sph(.025,8,6),sel,0,.32,.41);return g});
 const lm=M('lampu',0xffd98a,{emissive:0xffb84d,emissiveIntensity:0}),LG=[-1.1,1.1].map(()=>{const g=it(5);add(g,cyl(.008,.008,1.25,6),hit,0,2.07,0,false);add(g,sph(.15,18,12),lm,0,1.36,0);return g});
 const rg=it(1);add(rg,K.slab(2.5,1.7,.025,.12,.01),kar,0,.014,0);
 const mj=it(3);add(mj,K.slab(1.5,.48,.05,.04),kayu,0,.7,0);[-.68,.68].forEach(x=>add(mj,box(.05,.7,.42),hit,x,.35,0));add(mj,K.slab(.42,.28,.02,.02,.006),hit,.1,.76,0);add(mj,box(.42,.27,.02).translate(0,.135,0),hit,.1,.77,.14).rotation.x=.25;add(mj,cyl(.05,.045,.1,14),aks,-.42,.8,0);
 const ku=it(4);add(ku,K.slab(.46,.44,.07,.08),aks,0,.42,0);add(ku,K.plate(.44,.4,.06,.1),aks,0,.72,-.2);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>add(ku,cyl(.018,.014,.42,8),kayu,a*.18,.21,b*.17));
 const lr=it(3);[-.58,.58].forEach(x=>add(lr,box(.04,2.2,.52),kayu,x,1.1,0));[[2.18],[.1],[1.82]].forEach(([y])=>add(lr,box(1.18,.04,.52),kayu,0,y,0));add(lr,cyl(.014,.014,1.12,8).rotateZ(1.5708),hit,0,1.66,0);[[-.42,.85,aks],[-.27,.7,kain],[-.12,.95,sel],[.03,.74,daun],[.18,.88,kain],[.36,.66,aks]].forEach(([x,h,c])=>add(lr,K.slab(.07,.36,h,.03,.015),c,x,1.6-h,0));add(lr,K.slab(.4,.34,.2,.05),aks,-.28,1.84,0);add(lr,K.slab(.46,.32,.26,.06),sel,.2,.12,0);add(lr,K.slab(.3,.34,.1,.03),kain,.3,1.84,0);
 const sf=it(6);add(sf,K.slab(.74,.7,.3,.12),sel,0,.14,0);add(sf,K.slab(.2,.7,.5,.09),sel,.3,.2,0);[-.31,.31].forEach(z=>add(sf,K.slab(.6,.13,.42,.06),sel,0,.18,z));add(sf,K.slab(.34,.34,.12,.06),kain,.02,.44,0);
 const mt=it(7);add(mt,cyl(.25,.25,.035,26),put,0,.46,0);add(mt,cyl(.025,.025,.45,8),hit,0,.23,0);add(mt,cyl(.15,.15,.02,18),hit,0,.012,0);add(mt,cyl(.045,.04,.09,12),aks,.05,.52,.03);
 const tn=it(7);add(tn,cyl(.19,.15,.34,18),pot,0,.17,0);for(let i=0;i<9;i++){const l=add(tn,sph(.16,12,8),daun,Math.cos(i*2.4)*.17,.62+i*.075,Math.sin(i*2.4)*.17);l.scale.set(.75,1.5,.4);l.rotation.set(.3*Math.sin(i),i*2.4,.45*Math.cos(i))}add(tn,cyl(.02,.025,.8,6),kayu,0,.6,0);
 const sn=it(5);[[-.42,.62,aks],[.28,.5,sel]].forEach(([x,q,c])=>{add(sn,box(q,q*1.2,.035),kayu,x,1.95,0);add(sn,box(q-.08,q*1.2-.08,.01),kain,x,1.95,.02,false);const s=add(sn,sph(q*.2,18,12),c,x,1.98,.022,false);s.scale.z=.12});
 const tr=[0,1].map(()=>{const g=it(4);for(let i=0;i<4;i++)add(g,cyl(.05,.06,2.25,10),tir,0,1.2,(i-1.5)*.095);return g}),bt=it(4);add(bt,cyl(.02,.02,1,8).rotateX(1.5708),sel,0,2.36,0);
 const km=it(3);add(km,K.slab(.45,.75,.09,.04),put,.33,.74,.9);add(km,box(.4,.7,.66),kayu,.32,.4,.9);add(km,cyl(.15,.12,.05,20),kain,.33,.85,.9);add(km,cyl(.012,.012,.18,8),sel,.16,.92,.9);
 const kl=it(4);add(kl,K.slab(.42,.2,.42,.05),put,0,.4,.13);const kd=add(kl,cyl(.2,.13,.4,22),put,0,.2,.42);kd.scale.z=1.25;add(kl,cyl(.21,.21,.04,22),put,0,.42,.42).scale.z=1.25;
 const pc2=it(5);add(pc2,box(.02,1.9,.85),kaca,-.42,.97,.42,false);add(pc2,cyl(.012,.012,1.9,8),sel,.34,.97,.06);const sp=add(pc2,cyl(.11,.11,.02,18),sel,.2,1.9,.2);sp.rotation.z=.1;
 /* window light on the floor, and the pencil that draws */
 const gc=document.createElement('canvas');gc.width=gc.height=64;const gx=gc.getContext('2d'),gr=gx.createLinearGradient(64,0,0,0);gr.addColorStop(0,'#ffe7a8');gr.addColorStop(1,'#000');gx.fillStyle=gr;gx.fillRect(0,0,64,64);const cahaya=add(G,P1,new T.MeshBasicMaterial({map:new T.CanvasTexture(gc),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}),0,.035,0,false);cahaya.receiveShadow=false;
 const pen=grp(G),pb=grp(pen);pb.rotation.set(.5,0,-.62);add(pb,new T.CylinderGeometry(.085,.085,1.5,6).translate(0,1.05,0),new T.MeshLambertMaterial({color:0xf0b429}));add(pb,new T.ConeGeometry(.085,.3,6).rotateX(3.1416).translate(0,.15,0),new T.MeshLambertMaterial({color:0xf0d5ae}));add(pb,new T.ConeGeometry(.03,.1,6).rotateX(3.1416).translate(0,.05,0),ink);add(pb,cyl(.09,.09,.14,12),new T.MeshLambertMaterial({color:0xcfd4d0}),0,1.86,0);add(pb,cyl(.085,.085,.16,12),new T.MeshLambertMaterial({color:0xee8b9f}),0,2.0,0);pb.scale.setScalar(.8);
 const put_=(m,x,y,z,a,b,c)=>{m.position.set(x,y,z);m.scale.set(Math.max(.001,a),Math.max(.001,b),Math.max(.001,c))};
 const tata=(L,W)=>{const s=spot(L,W),{x0,z0,x1,z1,bx,bed}=s,o=TW,j=win(W),d=z1-.2,kp=x0+1.15;
  A[0].position.x=x0-o/2;A[1].position.x=x1+o/2;A[2].position.z=z0-o/2;A[3].position.z=z1+o/2;
  put_(w.l[0],0,0,(z0+d-DM)/2,o,H,d-DM-z0);put_(w.l[1],0,0,(d+z1)/2,o,H,.2);put_(w.l[2],0,2.1,d-DM/2,o,H-2.1,DM);
  put_(w.r[0],0,0,(z0-j/2)/2,o,H,W/2-j/2);put_(w.r[1],0,0,(z1+j/2)/2,o,H,W/2-j/2);put_(w.r[2],0,0,0,o,.6,j);put_(w.r[3],0,2.2,0,o,H-2.2,j);put_(gl,0,.6,0,.02,1.6,j);
  [[.6,j/2],[.6,-j/2],[.6,0]].forEach(([y,z],i)=>put_(fr[i],0,y,z*(1-.03/j),.07,1.6,.05));put_(fr[3],0,.58,0,.22,.05,j+.06);put_(fr[4],0,2.17,0,.07,.05,j);
  put_(w.b[0],0,0,0,L+2*o,H,o);put_(w.f[0],0,0,0,L+2*o,H,o);
  const q=z0+BW+TB/2;put_(w.p[0],(x0+kp)/2,0,q,kp-x0,H,TB);put_(w.p[1],(kp+DK+bx)/2,0,q,bx-kp-DK,H,TB);put_(w.p[2],kp+DK/2,2.05,q,DK,H-2.05,TB);put_(w.p[3],bx-TB/2,0,z0+BW/2,TB,H,BW);
  put_(fl,0,.012,0,L,1,W);lt.repeat.set(L/2.4,W/1.5);put_(bf,x0+BL/2,.02,z0+BW/2,BL,1,BW);put_(pf,0,H+.02,0,L,1,W);
  put_(PL[0],(bx+x1)/2,0,z0+.015,x1-bx,.1,.03);put_(PL[1],x1-.015,0,0,.03,.1,W);put_(PL[2],0,0,z1-.015,L,.1,.03);put_(PL[3],bx+.015,0,z0+BW/2,.03,.1,BW+TB);
  pin.position.set(x0,0,d-DM);bd.position.set(bed,0,z0+.1);pn.position.set(0,0,0);put_(pan,(bx+x1)/2,.1,z0+.03,x1-bx,1.15,.05);rib.forEach((r,i)=>put_(r,bx+(x1-bx)*(i+.5)/13,.1,z0+.065,.05,1.17,.05));
  nk.forEach((g,i)=>g.position.set(bed+(i?1.1:-1.1),0,z0+.12));LG.forEach((g,i)=>g.position.set(bed+(i?1.1:-1.1),0,z0+.36));rg.position.set(bed,0,z0+1.75);mj.position.set(bed,0,z1-.28);ku.position.set(bed,0,z1-.78);ku.rotation.y=3.3;lr.position.set(x0+1.75,0,z1-.3);
  sf.position.set(x1-.6,0,z1-.7);sf.rotation.y=.35;mt.position.set(x1-.62,0,z1-1.5);tn.position.set(x1-.32,0,z0+.42);sn.position.set(bed,0,z0+.04);tr.forEach((g,i)=>g.position.set(x1-.09,0,(i?1:-1)*(j/2+.16)));bt.position.set(x1-.09,0,0);bt.scale.z=j+.75;bt.userData.z=j+.75;
  km.position.set(x0,0,z0);kl.position.set(x0+.99,0,z0+.02);pc2.position.set(x0+1.82,0,z0+.02);cahaya.position.set(x1-1.15,.035,.25);cahaya.scale.set(2.2,1,j)};
 const muat=(k,ph,up)=>{const tg=.24933,[cx,cy,cz,a,e]=k,D=[Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)],Rx=[Math.cos(a),0,-Math.sin(a)],Uy=[-Math.sin(a)*Math.sin(e),Math.cos(e),-Math.cos(a)*Math.sin(e)],dot=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2];let d=0;const pt3=(x,y,z,h,v)=>{const p=[x-cx,y-cy,z-cz],q=dot(p,D);if(h)d=Math.max(d,q+Math.abs(dot(p,Rx))/(tg*ph)*h);if(v)d=Math.max(d,q+Math.abs(dot(p,Uy))/tg*v)};
  const X=ku2.L/2+TW,Z=ku2.W/2+TW,w0=cv.clientWidth,hh=up?(w0>520?1.32:1.1):Math.max(1.02,w0/Math.max(1,gb.clientWidth)*1.01);[-1,1].forEach(i=>[-1,1].forEach(j=>{pt3(i*SW/2,0,j*SH/2,up?0:hh,up?1.01:1.05);if(up){pt3(i*X,H,j*Z+OY,hh,1.04);pt3(i*X,0,j*Z+OY,hh,0)}}));return d};
 tata(st.L,st.W);let rise=0,tint=0,op=1,lastP=-1,lk='';const cur=[0,0,OY,0,1.53,20],tw=[1,1,1,1],hv={},c0=new T.Color(),c1=new T.Color(),ku2=st.cur;
 S.st=st;S.tick=dt=>{const ph=S.w/S.h,moving=Math.abs(ku2.L-st.L)+Math.abs(ku2.W-st.W)>.004;
  if(moving){ku2.L=damp(ku2.L,st.L,10,dt);ku2.W=damp(ku2.W,st.W,10,dt);if(Math.abs(ku2.L-st.L)+Math.abs(ku2.W-st.W)<=.004){ku2.L=st.L;ku2.W=st.W}tata(ku2.L,ku2.W);S.kotor=1}
  if(S.kotor||lastP!==st.p){S.kotor=0;lastP=st.p;gambar(pc,ku2.L,ku2.W,st.p,small);pt.needsUpdate=true}
  if(tip&&st.p<1){pen.position.x=tip[0];pen.position.z=tip[1];pen.position.y=0;pb.visible=true}else{pen.position.y=damp(pen.position.y,3,3,dt);pen.position.x+=dt*4;pb.visible=pen.position.y<2.4}
  const up=st.step>0?1:0,ti=st.step>1?1:0;rise=calm?up:Math.max(0,Math.min(1,rise+(up?1:-1.6)*dt/1.25));tint=calm?ti:damp(tint,ti,4.5,dt);
  /* camera */
  const bh=gb.clientHeight||1,lebar=cv.clientHeight>bh+9,to=up?[ku2.L*.02,.42,OY+.1,-.31,.69,0]:[0,0,0,0,1.53,0];if(lebar&&!up){const q=SH*1.06/bh;to[0]=30*q;to[2]=-20*q}if(lebar&&up)to[0]+=.35;to[5]=muat(to,ph,up);for(let i=0;i<6;i++)cur[i]=lk?damp(cur[i],to[i],up?3:4,dt):to[i];lk='x';S.look(cur);
  const az=cur[3]+S.yaw+S.mx*.06,nx=Math.sin(az),nz=Math.cos(az),face=[-nx,nx,-nz,nz],vert=cur[4]>1.25;
  A.forEach((g,i)=>{tw[i]=damp(tw[i],face[i]>.12&&!vert?.12:1,6,dt);const k=ease(rise*2.4-i*.18);g.scale.y=Math.max(.001,k*tw[i]);g.visible=k>.002});B.scale.y=Math.max(.001,ease(rise*2.4-.7)*.44);B.visible=B.scale.y>.002;PL.forEach((m,i)=>m.visible=rise>.4&&!(i===2&&tw[3]<.3)&&!(i===1&&tw[1]<.3));
  pin.scale.y=Math.max(.001,ease(rise*2.4-.6)*tw[0]);pin.visible=rise>.3;lan.opacity=ulan.opacity=ease(rise*2.2);fl.visible=bf.visible=rise>.01;
  F.forEach(g=>{let k=back(Math.min(1,Math.max(0,rise*2.6-.75-g.userData.n*.14)));if((g===sf||g===mt))g.userData.k=damp(g.userData.k??1,ku2.L>=6.25?1:0,9,dt),k*=g.userData.k;g.visible=k>.004;k=Math.max(.001,k);g.scale.set(k,k,g===bt?k*g.userData.z:k)});
  const lowR=tw[1]<.4,lowB=tw[2]<.4;tr.forEach(g=>{g.visible=g.visible&&!lowR});bt.visible=bt.visible&&!lowR;sn.visible=sn.visible&&!lowB;
  /* colours and the highlighted RAB row */
  const N=S.night;for(const k in cols){const q=cols[k];c0.copy(q.c[st.tema]||q.c[0]);c1.copy(PUTIH).lerp(c0,.09+.91*tint);q.v=q.v||c1.clone();calm?q.v.copy(c1):q.v.lerp(c1,1-Math.exp(-dt*7));q.m.color.copy(q.v)}
  const pul=.55+.45*Math.sin(S.idle*5);for(const[k,ks]of[['partisi',['partisi']],['ubin',['ubin','ubin2']],['lantai',['lantai']],['cat',['cat']],['plint',['plint']],['kabinet',['kabinet','kayu']]]){hv[k]=damp(hv[k]||0,st.hl===k?1:0,9,dt);ks.forEach(n=>{const m=cols[n].m;m.emissive.setHex(0xffa800);m.emissiveIntensity=hv[k]*(calm?.6:.38+pul*.34)})}
  hv.p=damp(hv.p||0,st.hl==='plafon'?1:0,9,dt);pf.material.opacity=hv.p*(calm?.5:.36+pul*.18);pf.visible=hv.p>.01;hv.t=damp(hv.t||0,st.hl==='lampu'?1:0,9,dt);lm.emissiveIntensity=tint*(.55+N*.5)+hv.t*(1+pul);LG.forEach(g=>{const s=1+hv.t*(.25+pul*.3);if(g.visible)g.children[1].scale.setScalar(s)});
  cahaya.material.opacity=tint*.34*(1-N*.8)*(tw[1]>.4?1:0);cahaya.visible=cahaya.material.opacity>.01};
 S3=S;const beres=()=>{if(!S.ok)return setTimeout(beres,120);cv.classList.add('on');flat.classList.add('off');$('#desain').classList.add('d3');if(mulai&&!sentuh)calm?ke(2):lanjut(st.p<1?1500:300,st.p<1?2900:1700)};beres();return S}
export const status=()=>st;
