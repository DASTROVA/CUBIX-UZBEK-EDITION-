// Qutilardan yasalgan modellar: biom bosslari va ot (oldi -z tomonda)
import * as THREE from './lib/three.module.js';
const geos={};
export function box(w,h,d,color,x=0,y=0,z=0){
  const g=geos[w+','+h+','+d]||=(()=>{
    const g=new THREE.BoxGeometry(w,h,d),shade=[.8,.8,1,.55,.68,.68].flatMap(v=>Array(4).fill([v,v,v])).flat();
    g.setAttribute('color',new THREE.Float32BufferAttribute(shade,3));return g;
  })();
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,color}));m.position.set(x,y,z);m.userData.base=m.material.color.clone();return m;
}
// oyoqning aylanish nuqtasi tepada bo'ladi
const build=(parts,legs=[])=>{
  const g=new THREE.Group();parts.forEach(p=>g.add(box(...p)));
  for(const [sign,w,h,c,x,y,z] of legs){const m=box(w,h,w,c,x,y,z);m.geometry=geos['leg'+w+','+h]||=m.geometry.clone().translate(0,-h/2,0);m.userData.leg=sign;g.add(m);}
  return g;
};
export const iceGiant=()=>build([
  [1.5,1.3,.8,'#9fdcf0',0,1.75,0],[1.1,.35,.9,'#e8f8ff',0,2.45,0],[.8,.7,.7,'#c8eefa',0,2.9,0],
  [.16,.12,.05,'#1b3fd0',-.18,2.98,-.37],[.16,.12,.05,'#1b3fd0',.18,2.98,-.37],
  [.45,1.4,.45,'#7cc4e4',-1,1.55,0],[.45,1.4,.45,'#7cc4e4',1,1.55,0],[.2,.6,.2,'#e8f8ff',-.6,2.75,0],[.2,.6,.2,'#e8f8ff',.6,2.75,0]
],[[1,.5,1.1,'#6ab0d6',-.4,1.1,0],[-1,.5,1.1,'#6ab0d6',.4,1.1,0]]);
export const sandWorm=()=>{
  const g=build([[1,.9,.9,'#d9a441',0,1,-1],[.7,.2,.1,'#5a1a10',0,.75,-1.46],[.18,.16,.06,'#111111',-.25,1.25,-1.47],[.18,.16,.06,'#111111',.25,1.25,-1.47],
    [.12,.35,.12,'#fff1c0',-.25,.65,-1.48],[.12,.35,.12,'#fff1c0',.25,.65,-1.48]]);
  for(let i=0;i<5;i++){const s=.85-i*.11;g.add(box(s,s,.6,i%2?'#c48c30':'#e0b050',0,.9-i*.12,-.35+i*.55));}
  return g;
};
export const jungleSpider=()=>{
  const g=build([[1.3,.7,1.1,'#2f5a22',0,.85,.35],[.9,.6,.7,'#3f7a2c',0,.8,-.55],[.3,.12,.3,'#e8d23a',0,1.25,.35],
    [.16,.14,.05,'#ff2020',-.22,.95,-.92],[.16,.14,.05,'#ff2020',.22,.95,-.92],[.1,.1,.05,'#ff2020',-.06,1.05,-.92],[.1,.1,.05,'#ff2020',.06,1.05,-.92],[.1,.3,.1,'#e8e4d0',-.2,.45,-.9],[.1,.3,.1,'#e8e4d0',.2,.45,-.9]]);
  for(const side of [-1,1])[-.6,-.2,.25,.7].forEach((z,i)=>{
    const top=box(.8,.14,.14,'#1f3a16',side*.95,.95,z);top.rotation.z=side*.25;g.add(top);
    const low=box(.14,1,.14,'#1f3a16',side*1.35,.5,z);low.userData.leg=(i%2?1:-1)*side*.5;g.add(low);
  });
  return g;
};
export const horse=()=>build([
  [.7,.65,1.35,'#8a5430',0,1.05,.05],[.36,.75,.36,'#8a5430',0,1.4,-.6],[.34,.34,.62,'#97603a',0,1.68,-.86],[.3,.22,.14,'#d8c0a0',0,1.62,-1.2],
  [.08,.2,.08,'#5a3420',-.12,1.93,-.66],[.08,.2,.08,'#5a3420',.12,1.93,-.66],[.1,.55,.45,'#2a1a10',0,1.62,-.42],[.14,.6,.14,'#2a1a10',0,.95,.8],
  [.74,.1,.55,'#b8322c',0,1.42,.1],[.6,.1,.4,'#e8c33c',0,1.49,.1],[.06,.08,.04,'#111111',-.18,1.74,-1.02],[.06,.08,.04,'#111111',.18,1.74,-1.02]
],[[1,.18,.75,'#5a3420',-.23,.75,-.45],[-1,.18,.75,'#5a3420',.23,.75,-.45],[-1,.18,.75,'#5a3420',-.23,.75,.55],[1,.18,.75,'#5a3420',.23,.75,.55]]);
