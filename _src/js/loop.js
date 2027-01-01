// The glass loop of the first SeptaSpark site. Each [data-pose] section gives it a place, size, turn, colour and strength:
// side (-1 left to 1 right), height, size, turn, colour, opacity, a height shift for phones, and 0 to hide the pale ball.
import {Scene,PerspectiveCamera,WebGLRenderer,AmbientLight,DirectionalLight,PointLight,Group,TorusKnotGeometry,MeshPhysicalMaterial,Mesh,SphereGeometry,BufferGeometry,BufferAttribute,PointsMaterial,Points,Color,PMREMGenerator,BackSide,FrontSide} from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const el=document.getElementById('gl'),still=!!window.__still;
const small=matchMedia('(pointer: coarse) and (max-width: 899px)').matches; // real phones only, not narrow windows: a lighter shape, and half the frames while nothing moves
const scene=new Scene(),cam=new PerspectiveCamera(42,1,.1,100);cam.position.z=6.6;
const gl=new WebGLRenderer({canvas:el,antialias:true,alpha:true,powerPreference:'high-performance'});gl.setPixelRatio(Math.min(devicePixelRatio,small?1.5:2));
const pm=new PMREMGenerator(gl);scene.environment=pm.fromScene(new RoomEnvironment(),.03).texture;scene.environmentIntensity=.6;
scene.add(new AmbientLight(0xfff7ed,1.1));const d=new DirectionalLight(0xffffff,2.2);d.position.set(4,6,5);scene.add(d);
const p1=new PointLight(0xfb923c,30,18);p1.position.set(2.5,1.5,3.5);scene.add(p1);const p2=new PointLight(0xfda4af,24,18);p2.position.set(-3,-1,3);scene.add(p2);
const g=new Group();scene.add(g);
const geo=new TorusKnotGeometry(1.45,.38,small?180:360,small?24:48,2,3);
const mk=(side,o)=>new MeshPhysicalMaterial({color:0xfdb474,emissive:0xfb923c,emissiveIntensity:.1,roughness:.13,metalness:0,clearcoat:1,clearcoatRoughness:.05,iridescence:.16,iridescenceIOR:1.3,transparent:true,opacity:o,side,depthWrite:side===FrontSide});
const mb=mk(BackSide,.55),mf=mk(FrontSide,.66);const a=new Mesh(geo,mb),b=new Mesh(geo,mf);a.renderOrder=1;b.renderOrder=2;const knot=new Group();knot.add(a,b);g.add(knot);
const balls=[[.42,-2.25,1.3,-.6,0xf97316],[.26,2,-1.45,.5,0xfb7185],[.5,-3.1,-1.2,-1.6,0xfdba74]].map(([r,x,y,z,c])=>{const m=new Mesh(new SphereGeometry(r,small?22:40,small?22:40),new MeshPhysicalMaterial({color:c,roughness:.12,clearcoat:1,transparent:true,opacity:.72}));m.position.set(x,y,z);m.userData.y=y;g.add(m);return m});
if(window.__bare)balls.forEach(m=>m.visible=false);
const N=110,P=new Float32Array(N*3);for(let i=0;i<N;i++){P[i*3]=(Math.random()-.5)*13;P[i*3+1]=(Math.random()-.5)*8;P[i*3+2]=(Math.random()-.5)*4-1}const pg=new BufferGeometry();pg.setAttribute('position',new BufferAttribute(P,3));const dm=new PointsMaterial({color:0xea580c,size:.045,transparent:true,opacity:.4});const dots=new Points(pg,dm);scene.add(dots);
// One pose per section: side (-1 left, 1 right, 0 middle), size, spin, colour
const K=[...document.querySelectorAll('[data-pose]')].map(s=>{const[x,y,k,ry,c,o,m=0,b=1]=s.dataset.pose.split(',');return{s,x:+x,y:+y,n:+m,b:+b,k:+k,ry:+ry,c:new Color(c),o:+o}});
let W,H;const size=()=>{W=innerWidth;H=innerHeight;cam.aspect=W/H;cam.updateProjectionMatrix();gl.setSize(W,H,false)};size();addEventListener('resize',size);
let tx=0,ty=0,mx=0,my=0,cur=null,last=0;addEventListener('pointermove',e=>{tx=e.clientX/W*2-1;ty=e.clientY/H*2-1},{passive:true});
const ease=t=>t*t*(3-2*t);
function pose(){const c=scrollY+H/2;let i=0;const mid=K.map(k=>k.s.offsetTop+k.s.offsetHeight/2);while(i<K.length-2&&c>mid[i+1])i++;const t=ease(Math.min(1,Math.max(0,(c-mid[i])/(mid[i+1]-mid[i])))),A=K[i],B=K[i+1],m=(u,v)=>u+(v-u)*t;return{x:m(A.x,B.x),y:m(A.y,B.y),n:m(A.n,B.n),b:m(A.b,B.b),k:m(A.k,B.k),ry:m(A.ry,B.ry),o:m(A.o,B.o),c:A.c.clone().lerp(B.c,t)}}
let prev=0,moved=0;addEventListener('scroll',()=>moved=performance.now(),{passive:true});addEventListener('touchmove',()=>moved=performance.now(),{passive:true});
function draw(ms){if(small&&!still&&ms-prev<24&&ms-moved>600){requestAnimationFrame(draw);return}prev=ms;const t=ms/1000,dt=Math.min(.05,t-last);last=t;const p=pose(),f=still?1:1-Math.exp(-dt*6);if(!cur)cur=p;for(const k of['x','y','n','b','k','ry','o'])cur[k]+=(p[k]-cur[k])*f;cur.c.lerp(p.c,f);mx+=(tx-mx)*.05;my+=(ty-my)*.05;
const vh=2*Math.tan(21*Math.PI/180)*6.6,vw=vh*cam.aspect,nar=W<900,q=still?0:t;
g.position.set(nar?cur.x*vw*.12:cur.x*vw/2,(nar?cur.y+.28+cur.n:cur.y)*vh/2+Math.sin(q*.6)*.1,0);g.scale.setScalar(cur.k*(nar?.62:1));
knot.rotation.set(q*.11+my*.25+.2,q*.16+cur.ry+mx*.3,0);mf.color.copy(cur.c);mb.color.copy(cur.c);mf.opacity=cur.o;mb.opacity=cur.o*.8;balls[2].material.opacity=.72*cur.b;balls.forEach((m,i)=>m.position.y=m.userData.y+Math.sin(q*.9+i*1.4)*.18);dots.rotation.y=q*.03+mx*.06;dm.color.copy(cur.c);
gl.render(scene,cam);if(!still)requestAnimationFrame(draw)}
requestAnimationFrame(draw);if(still)addEventListener('scroll',()=>draw(0),{passive:true});
addEventListener('visibilitychange',()=>{if(!document.hidden)last=performance.now()/1000});
requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.add('loop-on')));
