import{S as Et,V,E as jt,m as ft,a as kt,C as Ht,T as Qt,b as Ct,c as te,P as rt,B as K,F as At,d as Ot,e as ot,f as $,g as ee,h as oe,i as j,M as lt,j as Pt,k as se,G as It,l as G,O as ae,W as ne,L as ie,n as Nt,o as Y,D as st,A as re,p as _t,q as zt,I as le,r as ce,s as Yt,t as ue,u as mt,v as he,H as vt,U as fe,w as me,x as ve,y as pe,z as de,Q as xe,J as Xt,R as Dt,K as Rt,N as Vt,X as we,Y as ge}from"./BufferGeometryUtils-C1hihLRq.js";import{A as Bt,a as ye}from"./index-KUSGaZd-.js";function F(c,t,e=0,o=0){const s=c.index?c.toNonIndexed():c;s.deleteAttribute("uv");const a=s.attributes.position.count,n=new ot(t),i=new Float32Array(a*3),r=new Float32Array(a*2);for(let l=0;l<a;l++)i.set([n.r,n.g,n.b],l*3),r.set([e,o],l*2);return s.setAttribute("color",new $(i,3)),s.setAttribute("mat",new $(r,2)),s}const B=(c,t,e,o,s,a,n,i=0,r=0)=>F(new Ot(c,t,e).translate(o,s,a),n,i,r),Me=c=>{const t=c.clone().applyMatrix4(new lt().makeScale(-1,1,1));for(const e of Object.keys(t.attributes)){const o=t.attributes[e];for(let s=0;s<o.count;s+=3)for(let a=0;a<o.itemSize;a++){const n=o.getComponent(s+1,a);o.setComponent(s+1,a,o.getComponent(s+2,a)),o.setComponent(s+2,a,n)}}return t};function pt(c,t=28){const e=[],o=[],s=(i,r)=>{const l=i*(c.length-1),u=Math.min(c.length-2,Math.floor(l)),f=l-u,[w,m,h,g]=[c[Math.max(0,u-1)],c[u],c[u+1],c[Math.min(c.length-1,u+2)]].map(d=>d[r]);return m+.5*f*(h-w+f*(2*w-5*m+4*h-g+f*(3*(m-h)+g-w)))},a=(c.length-1)*4;for(let i=0;i<=a;i++){const[r,l,u,f,w,m]=[0,1,2,3,4,5].map(h=>s(i/a,h));for(let h=0;h<t;h++){const g=h/t*Math.PI*2,d=Math.cos(g),C=Math.sin(g);if(e.push(l+Math.sign(d)*Math.abs(d)**(2/m)*Math.max(.005,f),u+Math.sign(C)*Math.abs(C)**(2/m)*Math.max(.005,w),r),i<a){const S=i*t+h,D=i*t+(h+1)%t;o.push(S,D,S+t,D,D+t,S+t)}}}const n=new K;return n.setAttribute("position",new At(e,3)),n.setIndex(o),n.computeVertexNormals(),n}function tt(c){const t=[[0,0],[.04,.55],[.16,.95],[.38,1],[.68,.6],[1,.03]],e=[...t.map(([r,l])=>[r,l]),...t.slice(1).reverse().map(([r,l])=>[r,-l])],o=[],s=[];c.forEach(([r,l,u,f],w)=>{for(const[m,h]of e)o.push(r,h*f*.5,l+(u-l)*m);w&&e.forEach((m,h)=>{const g=(h+1)%e.length,d=(w-1)*e.length,C=w*e.length;s.push(d+h,C+h,d+g,d+g,C+h,C+g)})});const a=(c.length-1)*e.length;for(let r=1;r<e.length-1;r++)s.push(a,a+r+1,a+r);const n=new K;n.setAttribute("position",new At(o,3)),n.setIndex(s);const i=n.toNonIndexed();return i.computeVertexNormals(),i}const be=c=>{const t=c.index?c.toNonIndexed():c;for(const o of["position","normal"]){const s=t.attributes[o];for(let a=0;a<s.count;a+=3)for(let n=0;n<3;n++){const i=s.getComponent(a+1,n);s.setComponent(a+1,n,s.getComponent(a+2,n)),s.setComponent(a+2,n,i)}}const e=t.attributes.normal;for(let o=0;o<e.count;o++)e.setXYZ(o,-e.getX(o),-e.getY(o),-e.getZ(o));return t},H={x:.98,y:.02,z:5.35},ht={x:5,y:.05,z:2.6},Zt=c=>c.rotateZ(Math.PI/2-.33).translate(1.42,.4,0);function Se(){const c="#565d68",t="#454b55",e="#17191c",o="#d8391f",s=[];s.push(F(pt([[-8,0,-.1,.01,.01,2],[-7.3,0,-.08,.17,.16,2],[-6.2,0,-.03,.38,.36,2],[-4.9,0,.04,.58,.55,2.1],[-3.4,0,.12,.72,.7,2.3],[-1.6,0,.12,.88,.68,2.5],[.4,0,.1,1.05,.56,2.6],[2.6,0,.06,1,.44,2.5],[4.4,0,.04,.62,.26,2.3],[5.7,0,.04,.3,.07,2]]),c,.5)),s.push(F(pt([[-3.4,0,.62,.3,.3,2],[-2.2,0,.72,.4,.36,2],[-.4,0,.62,.42,.28,2],[2.4,0,.42,.3,.16,2],[4.2,0,.26,.1,.05,2]],16),c,.5)),s.push(F(pt([[-5.9,0,.32,.02,.02,2],[-5.3,0,.52,.27,.26,2],[-4.4,0,.7,.38,.42,2],[-3.4,0,.74,.39,.42,2],[-2.3,0,.72,.3,.3,2]],20),"#1b150c",1));for(const l of[-4.95,-3.5])s.push(F(new Qt(.4,.028,5,18,Math.PI).scale(1,1.05,1.4).translate(0,l<-4?.6:.74,l),e,.4));s.push(F(new Ct(.018,.03,.9,6).rotateX(Math.PI/2).translate(0,-.1,-8.35),"#8a8d92",.6));const a=[];a.push(F(pt([[-2.5,1.06,-.12,.42,.5,5],[-1.4,1.06,-.1,.48,.55,4.5],[.4,1.04,-.06,.6,.6,3.2],[2.4,1,-.01,.68,.64,2.4],[4,.98,.02,.66,.65,2],[4.5,.98,.02,.63,.63,2]]),t,.5)),a.push(B(.78,.92,.04,1.06,-.12,-2.49,"#08090a"));const n=18;for(let l=0;l<n;l++){const u=l/n*Math.PI*2,f=(w,m,h,g,d,C)=>a.push(F(new Ot(w,.045,m).rotateX(C).translate(0,h,d).rotateZ(u).translate(H.x,H.y,0),g,.55));f(.205,.55,.625,l%2?"#2f3033":"#26272a",4.7,.1),f(.185,.6,.56,l%2?"#4a4038":"#393129",5.2,.2)}a.push(F(be(new Ct(.5,.55,1,24,1,!0).rotateX(Math.PI/2).translate(H.x,H.y,4.95)),"#a83408",0,.55)),[[.55,"#7a1d04",.8],[.5,"#b93a08",.9],[.45,"#e0560f",1],[.4,"#f27a22",1.1],[.35,"#e8691a",1.2],[.3,"#ff9c45",1.3],[.24,"#ffba70",1.5],[.17,"#ffd9a6",1.8],[.1,"#fff0d8",2.2]].forEach(([l,u,f],w)=>a.push(F(new te(l,24).translate(H.x,H.y,4.5+w*.012),u,0,f))),a.push(F(tt([[.5,-4.4,.5,.1],[.95,-3.1,.5,.12],[1.5,-1.5,.8,.14]]),c,.5)),a.push(F(tt([[1.1,-1.7,3.1,.3],[2.6,-.1,3,.2],[4.1,1.45,2.95,.12]]),c,.5)),a.push(F(tt([[4.1,1.45,2.95,.125],[4.45,1.82,2.94,.11]]),o,.45),F(tt([[4.45,1.82,2.94,.11],[5,2.4,2.92,.07]]),c,.5)),a.push(F(tt([[1.45,3.7,5.7,.14],[3.35,5.35,6.3,.06]]),t,.5));const r=(l,u,f,w=0)=>{const m=h=>[h,1.9+h*.98,4.75+h*.36,.15-h*.035+w];a.push(F(Zt(tt([m(l),m(u)])),f,.5))};r(0,1.55,t),r(1.55,1.82,o),r(1.82,1.95,"#e9e6dd"),r(1.95,2.2,"#1f3f8c"),r(2.2,2.65,t),a.push(F(new kt(.07,8,6).translate(ht.x,ht.y,2.6),"#8dffc0",0,2.4));for(const l of a)s.push(l,Me(Q(l)));return ft(s.map(Q))}function Gt(c){const t=new rt(1.5,.56),e=t.attributes.position;for(let o=0;o<e.count;o++)e.setXYZ(o,.95+e.getY(o),.13,4.3+(c?1:-1)*e.getX(o));return Zt(t),t}function ke(c,t,e){const o=new Ct(1,1,1,40,34,!0),s=o.attributes.position,a=(n,i)=>Math.sin(n*3+e+i*.05)*.12+Math.sin(n*7+e*2.1-i*.09)*.07+(1-Math.abs(Math.sin(n*5.5+e*5+Math.sin(i*.16)*.7)))*.14+Math.sin(i*.55+n*2)*.03+Math.sin(i*.21+e)*.05;for(let n=0;n<s.count;n++){const i=s.getY(n)+.5,r=Math.round(Math.atan2(s.getZ(n),s.getX(n))/(Math.PI*2)*40)*(Math.PI*2/40),l=-6+i*(t+6),u=i>.82?Math.sqrt(Math.max(0,1-((i-.82)/.18)**2)):1,f=c*(1.18-.34*i+a(r,l))*u+.02;s.setXYZ(n,Math.cos(r)*f+Math.sin(i*3+e)*1.2,l+Math.sin(r*4+e)*2*i,Math.sin(r)*f)}return o.deleteAttribute("uv"),o.computeVertexNormals(),o}function Ce(c,t){const s=[],a=[];for(let i=0;i<=44;i++){const r=-.16+i/44*(Math.PI+.32),l=Math.sin(r*5)*.9+Math.sin(r*11+1)*.6;for(let u=0;u<20;u++){const f=u/20*Math.PI*2,w=6.2+2.4*Math.abs(Math.cos(r))+Math.sin(f*3+r*7)*.7+(1-Math.abs(Math.sin(f*2.5+r*9)))*1.1,m=w+Math.cos(f)*w+(Math.cos(f)>0?l:0);if(s.push(Math.cos(r)*(c+m),Math.sin(r)*(t+m*.9),Math.sin(f)*w*.95),i<44){const h=i*20+u,g=i*20+(u+1)%20;a.push(h,h+20,g,g,h+20,g+20)}}}const n=new K;return n.setAttribute("position",new At(s,3)),n.setIndex(a),n.computeVertexNormals(),n}function Q(c){const t=c.index?c.toNonIndexed():c;for(const e of Object.keys(t.attributes))["position","normal","color","mat"].includes(e)||t.deleteAttribute(e);return t}function Ae(){const c=new Et([new V(-3,0),new V(3,0),new V(0,2.1)]),t=new jt(c,{depth:7,bevelEnabled:!1}).translate(0,0,-3.5).rotateY(Math.PI/2).translate(0,4,0),e=[B(5.6,1.8,4,0,.6,0,"#9a4a2a"),B(5.6,2.6,4,0,2.8,0,"#d9cbb0"),F(t,"#3a3b42"),B(1,1.7,.1,0,.8,2.03,"#3a2212"),B(6,.14,1.1,0,1.6,2.5,"#5a3a22"),B(6,.1,.08,0,2.3,3,"#5a3a22")];for(const o of[-2.9,-1,1,2.9])e.push(B(.12,3.9,.12,o,1.9,3,"#5a3a22"));for(const o of[-1.7,0,1.7])for(const s of[2.03,-2.03])e.push(B(.8,1,.1,o,2.9,s,"#ffbf66",0,1));for(const o of[-1,1])for(const s of[2.83,-2.83])e.push(B(.1,1,.8,s,2.9,o,"#ffbf66",0,1));return ft(e.map(Q))}function Te(){const c=(t,e,o,s)=>F(new Ht(t,e,7).translate(0,o,0),s);return ft([B(.5,2,.5,0,.6,0,"#4b3020"),c(2,3.8,3,"#16331a"),c(1.55,3.4,5,"#1b3d1e"),c(1,3,7,"#234a25")].map(Q))}function Pe(){return ft([B(13,1.6,13,0,.4,0,"#e8e0cf"),B(10,1.4,10,0,1.8,0,"#f2ecdf"),F(new kt(4.4,20,10,0,Math.PI*2,0,Math.PI/2).translate(0,2.4,0),"#ffffff",.1),B(2.4,1.8,2.4,0,7.4,0,"#e8b32a",.4),F(new Ht(1.5,5,10).translate(0,10.8,0),"#f0be3a",.6),F(new kt(.4,8,6).translate(0,13.5,0),"#ffd76a",.6,.4)].map(Q))}function ze(c){const t=[],e=c/2,o=r=>40+9*(r/e)**2,s=r=>45+24*(r/e)**2,a=(r,l,u,f)=>t.push(F(new ee(new oe(Array.from({length:15},(w,m)=>new j(-e+m*c/14,r(-e+m*c/14),l))),40,u,5),f,.2));for(const r of[-1.3,1.3]){a(s,r,.2,"#3c3f45"),a(o,r,.16,"#3c3f45");for(const l of[-e,e])t.push(B(1.6,74,1.6,l,35,r*1.6,"#8d3a24"))}for(const r of[-e,e])t.push(B(1.6,1.6,6,r,71,0,"#8d3a24"));const n=60,i=["#2f62c9","#f4f1e6","#c9252f","#2c8a43","#efc12f"];for(let r=0;r<n;r++){const l=-e+(r+.5)*c/n;t.push(B(c/n-.25,.18,2.6,l,o(l),0,"#9a7448")),t.push(B(.09,s(l)-o(l),.09,l,(s(l)+o(l))/2,1.3,"#55585e")),t.push(B(1.25,1.5,.05,l,s(l)-.95,-1.3,i[r%5]))}return ft(t.map(Q))}function Fe(){const c=new Et;for(let t=0;t<10;t++){const e=t%2?.62:1.4,o=t/10*Math.PI*2+Math.PI/2;t?c.lineTo(Math.cos(o)*e,Math.sin(o)*e):c.moveTo(Math.cos(o)*e,Math.sin(o)*e)}return Q(F(new jt(c,{depth:.35,bevelEnabled:!0,bevelSize:.12,bevelThickness:.14,bevelSegments:1}).translate(0,0,-.17),"#e8930c",.7,.3))}const Z=`
uniform float uTime;
uniform vec3 uSun, uSunCol, uTop, uHor, uGround;
uniform float uHaze, uFlash, uStorm;
uniform sampler2D uNoise;
vec3 skyBase(vec3 r) {
  float e = max(r.y, 0.0);
  vec3 c = mix(uHor, uTop, 1.0 - exp(-e * 3.2));
  float s = max(dot(r, uSun), 0.0);
  return c + uSunCol * (pow(s, 5.0) * 0.16 + pow(s, 40.0) * 0.35) + vec3(0.5, 0.56, 0.75) * uFlash * 0.7;
}
// Air between the eye and the thing: thicker low down, and lit up towards the sun.
vec3 haze(vec3 c, vec3 wp) {
  vec3 v = wp - cameraPosition;
  float d = length(v);
  vec3 r = v / d;
  float low = exp(-max(wp.y, 0.0) * 0.006);
  float f = 1.0 - exp(-pow(d * uHaze * (0.45 + 0.75 * low), 1.35));
  // Light thrown about by the air: a wide glow round the sun, and a tight one close to it.
  float g = max(dot(r, uSun), 0.0);
  vec3 air = uHor * 0.92 + uSunCol * (pow(g, 9.0) * 0.32 + pow(g, 2.0) * 0.035) + vec3(0.4, 0.45, 0.62) * uFlash * 0.5;
  return mix(c, air, clamp(f, 0.0, 1.0));
}
`,Jt=`
uniform sampler2D uRock;
uniform vec3 uRockA, uRockB;
uniform float uWet;
vec4 stone(vec3 p, vec3 w, vec2 k) { return texture2D(uRock, p.zy * k) * w.x + texture2D(uRock, p.xy * k + 0.37) * w.z + texture2D(uRock, p.xz * k.x + 0.71) * w.y; }
vec3 rockAt(vec3 p, vec3 n, float near, out vec3 bn, out float cav) {
  vec3 w = pow(abs(n), vec3(3.0)) + 0.0001;
  w.y *= 0.7;
  w /= w.x + w.y + w.z;
  vec4 a = stone(p, w, vec2(0.0085, 0.0046));
  vec4 b = stone(p, w, vec2(0.037, 0.021));
  vec4 c = stone(p, w, vec2(0.15, 0.1));
  vec2 d = (a.rg - 0.5) * 2.4 + (b.rg - 0.5) * 2.6 + (c.rg - 0.5) * 1.8 * near;
  // Tilt along the face: sideways for the first number, up and down for the second.
  bn = normalize(n + (vec3(0.0, d.g, d.r) * w.x + vec3(d.r, d.g, 0.0) * w.z + vec3(d.r, 0.0, d.g) * w.y) * (0.75 + 0.6 * near));
  cav = clamp(0.02 + a.b * 0.6 + b.b * 0.7 + (c.b - 0.5) * 0.8 * near, 0.0, 1.35);
  float layer = sin(p.y * 0.11 + a.a * 9.0) * 0.5 + 0.5;
  vec3 col = mix(uRockA, uRockB, clamp(a.a * 0.6 + b.a * 0.35 + layer * 0.25, 0.0, 1.0));
  // Rust where iron washes out, lichen on the upper sides.
  col = mix(col, uRockB * vec3(1.12, 0.86, 0.62), smoothstep(0.62, 0.9, b.a) * 0.4);
  col = mix(col, vec3(0.2, 0.22, 0.13), smoothstep(0.35, 0.75, bn.y) * smoothstep(0.55, 0.3, a.a) * 0.3);
  col *= mix(1.0, 0.55, max(uWet, smoothstep(4.0, 0.5, p.y)));
  return col;
}
// Stone is rough, but when wet it catches the sky.
vec3 lit(vec3 col, vec3 bn, vec3 n, vec3 p, float sun, float ao, float wet) {
  float l = max(dot(bn, uSun), 0.0) * smoothstep(-0.12, 0.25, dot(n, uSun)) * sun;
  vec3 amb = mix(uGround, uTop * 0.75 + uHor * 0.3, bn.y * 0.5 + 0.5) + uHor * 0.12 + vec3(0.6, 0.66, 0.85) * uFlash * (0.4 + 0.6 * max(bn.y, 0.0));
  vec3 c = col * (uSunCol * l + amb * ao);
  vec3 v = normalize(p - cameraPosition);
  vec3 r = reflect(v, bn);
  float f = pow(1.0 - max(dot(bn, -v), 0.0), 4.0);
  return c + wet * (skyBase(vec3(r.x, abs(r.y), r.z)) * f * 0.35 * ao + uSunCol * pow(max(dot(r, uSun), 0.0), 30.0) * 0.35 * sun);
}
`,De=`
attribute vec3 info; // hollow (0 deep gully .. 1 crest), metres from the river bank, sun (0 in shadow .. 1)
varying vec3 vP, vN, vI;
void main() {
  vP = position; vN = normal; vI = info;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}`,Re=`
${Z}
${Jt}
uniform float uSnow, uGreen;
uniform vec3 uGrass, uSnowCol;
varying vec3 vP, vN, vI;
void main() {
  vec3 n = normalize(vN);
  vec4 t1 = texture2D(uNoise, vP.xz * 0.0047);
  vec4 t2 = texture2D(uNoise, vP.xz * 0.031);
  float dist = distance(vP, cameraPosition);
  float near = exp(-dist * 0.0032);
  vec3 bn;
  float cav;
  vec3 rock = rockAt(vP, n, near, bn, cav) * (0.35 + 0.75 * cav);

  vec4 t3 = texture2D(uNoise, vP.xz * 0.21);
  vec3 grass = uGrass * (0.5 + 0.5 * t2.b + 0.35 * t1.b + (t3.b - 0.5) * 0.7 * near);
  grass = mix(grass, vec3(0.3, 0.24, 0.1), smoothstep(0.35, 0.75, t1.a) * 0.5);
  // Terraced fields on the gentler slopes, as in the hills of Nepal.
  float step1 = fract(vP.y / 3.1 + t1.b * 0.25);
  float farm = smoothstep(6.0, 16.0, vI.y) * smoothstep(105.0, 60.0, vI.y) * uGreen;
  grass = mix(grass, mix(vec3(0.17, 0.25, 0.05), vec3(0.34, 0.27, 0.08), step(0.5, fract(floor(vP.y / 3.1) * 0.37 + t1.a))) * (0.7 + 0.6 * t3.b), farm * 0.6);
  grass *= 1.0 - farm * 0.55 * smoothstep(0.78, 0.95, step1);
  float meadow = smoothstep(0.6, 0.8, n.y + (t2.b - 0.5) * 0.34 + (cav - 0.7) * 0.12) * smoothstep(uSnow * 1.05, uSnow * 0.55, vP.y + (t1.b - 0.5) * 60.0) * (0.12 + 0.88 * uGreen);
  vec3 col = mix(rock, grass, meadow);
  vec3 gn = normalize(n + vec3(t3.r - 0.5, 0.0, t3.g - 0.5) * 0.7 * near + vec3(t2.r - 0.5, 0.0, t2.g - 0.5) * 0.5);
  bn = normalize(mix(bn, gn, meadow));
  // Gravel along the water.
  float shore = smoothstep(3.0, 0.7, vP.y + t2.b * 1.6) * smoothstep(0.55, 0.8, n.y);
  col = mix(col, vec3(0.27, 0.24, 0.2) * (0.45 + 0.8 * t3.b), shore);
  float snow = smoothstep(-16.0, 22.0, vP.y - uSnow + (t1.b - 0.5) * 90.0 + (cav - 0.7) * 34.0) * smoothstep(0.36, 0.62, bn.y + 0.1 * near);
  col = mix(col, uSnowCol, snow);
  bn = normalize(mix(bn, n, snow * 0.6));
  col = lit(col, bn, n, vP, vI.z, (0.3 + 0.7 * vI.x) * mix(0.45 + 0.55 * min(cav, 1.0), 1.0, max(meadow, snow)), max(uWet * 0.8, smoothstep(5.0, 0.5, vP.y) * 0.5) * (1.0 - snow));
  gl_FragColor = vec4(haze(col, vP), 1.0);
}`,Ue=`
varying vec3 vP, vN, vL;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vP = w.xyz; vN = mat3(modelMatrix) * normal; vL = position;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Ie=`
${Z}
${Jt}
uniform float uLit;
varying vec3 vP, vN, vL;
void main() {
  vec3 n = normalize(vN);
  vec3 bn;
  float cav;
  vec3 col = rockAt(vP, n, exp(-distance(vP, cameraPosition) * 0.0032), bn, cav) * (0.35 + 0.75 * cav);
  float moss = smoothstep(0.45, 0.8, bn.y) * smoothstep(8.0, 20.0, vP.y);
  col = mix(col, vec3(0.12, 0.17, 0.05), moss * 0.8);
  col = lit(col, bn, n, vP, uLit, 0.4 + 0.6 * min(cav, 1.0), 0.35 + 0.5 * uWet);
  col = mix(col, uHor * 0.8 + uSunCol * 0.12, smoothstep(1.6, 0.0, vP.y + sin(uTime * 2.0 + vP.x) * 0.25) * 0.75);
  gl_FragColor = vec4(haze(col, vP), 1.0);
}`,Ne=`
attribute vec2 bed; // height of the ground under the water (above 0: a shore), sun (0 in shadow .. 1)
varying vec3 vP;
varying vec2 vB;
void main() {
  vP = position; vB = bed;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}`,_e=`
${Z}
uniform vec3 uDeep, uShallow, uWall;
uniform vec4 uJet; // where the aircraft is (x, z), which way the river runs, how near the water
varying vec3 vP;
varying vec2 vB;
vec2 wave(vec2 p, vec2 k, vec2 drift) { return texture2D(uNoise, p * k + uTime * drift).rg - 0.5; }
void main() {
  vec3 v = vP - cameraPosition;
  float d = length(v);
  v /= d;
  vec2 p = vP.xz;
  float rough = 1.0 + 0.9 * uStorm;
  // Swell, wind waves across it, and ripples close by.
  vec2 w = wave(p, vec2(0.0075, 0.0105), vec2(0.009, 0.014)) * 1.2;
  w += wave(p.yx, vec2(0.021, 0.026), vec2(-0.02, 0.017)).yx * 1.0;
  w += wave(p, vec2(0.071, 0.052), vec2(0.03, 0.045)) * 0.85;
  w += wave(p.yx, vec2(0.19, 0.23), vec2(-0.06, 0.08)).yx * 0.6 * exp(-d * 0.007);
  // Spray and wash behind the aircraft when it flies low.
  vec2 q = p - uJet.xy;
  q.x += q.y * uJet.z;
  float behind = smoothstep(2.0, 12.0, q.y) * exp(-max(q.y, 0.0) * 0.011) * uJet.w;
  float vee = abs(abs(q.x) - q.y * 0.17 - 0.8);
  float wash = behind * (smoothstep(1.7 + q.y * 0.05, 0.0, vee) + 0.6 * smoothstep(2.6 + q.y * 0.05, 0.0, abs(q.x)));
  w += normalize(vec2(q.x, 3.0)) * wash * 0.8;
  float calm = rough / (1.0 + d * 0.0026);
  vec3 n = normalize(vec3(w.x * 0.62 * calm, 1.0, w.y * 0.62 * calm));
  float f = 0.025 + 0.975 * pow(1.0 - max(dot(n, -v), 0.0), 5.0);
  vec3 r = reflect(v, n);
  r.y = abs(r.y);
  // The walls of the valley, mirrored: below their skyline the water shows rock, above it sky.
  float sil = abs(r.x) * (0.55 + 0.6 * texture2D(uNoise, vec2(r.x * 0.7 + p.y * 0.0009, 0.37)).b) + 0.06;
  vec3 wall = uWall * (0.4 + 0.9 * texture2D(uNoise, vec2(r.x * 2.0, r.y * 1.4 + p.y * 0.002)).b);
  vec3 mir = mix(wall, skyBase(r), smoothstep(sil - 0.06, sil + 0.06, r.y));
  float deep = smoothstep(0.0, -5.0, vB.x);
  vec3 body = mix(uShallow, uDeep, deep) * (0.4 * uSunCol * max(uSun.y, 0.12) * (0.35 + 0.65 * vB.y) + 0.8 * uTop + 0.3 * uHor);
  // Light comes through the thin tops of the waves.
  body += uShallow * uSunCol * 0.05 * max(w.x + w.y, 0.0) * vB.y;
  vec3 col = mix(body, mir, clamp(f * 1.15 + 0.04, 0.0, 1.0));
  // The sun's path: thousands of small mirrors, each a flash.
  float g = max(dot(r, uSun), 0.0);
  float spark = texture2D(uNoise, p * vec2(0.33, 0.21) + uTime * 0.05).a;
  col += uSunCol * vB.y * (pow(g, 420.0) * 9.0 * smoothstep(0.35, 0.75, spark) + pow(g, 90.0) * 1.0 + pow(g, 16.0) * 0.12);
  float fo = texture2D(uNoise, p * 0.07 + uTime * 0.01).b;
  float fine = texture2D(uNoise, p * 0.31 - uTime * 0.02).b;
  float foam = smoothstep(-1.5, -0.1, vB.x + (fo - 0.5) * 2.2 + sin(uTime * 0.9 + p.y * 0.06) * 0.25) * 0.6;
  foam = max(foam, uStorm * smoothstep(0.62, 0.8, fo * 0.5 + fine * 0.35 + max(w.x, w.y) * 0.5) * 0.7);
  foam = max(foam, clamp(wash, 0.0, 1.0) * smoothstep(0.25, 0.7, fine + wash * 0.35));
  col = mix(col, uSunCol * 0.3 * (0.3 + 0.7 * vB.y) + uTop * 0.7 + uHor * 0.35, foam * (0.45 + 0.55 * fine));
  // The aircraft's own dark shape on the water.
  col *= 1.0 - 0.35 * uJet.w * smoothstep(1.0, 0.2, length(vec2(q.x * 0.2, (q.y + 1.0) * 0.16)));
  gl_FragColor = vec4(haze(col, vP), 1.0);
}`,Be=`
varying vec3 vR;
void main() {
  vR = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}`,Ge=`
${Z}
uniform vec3 uSnowCol, uRockA;
uniform float uCover;
varying vec3 vR;
void main() {
  vec3 r = normalize(vR);
  vec3 col = skyBase(r);
  float s = max(dot(r, uSun), 0.0);
  col += uSunCol * smoothstep(0.99935, 0.9997, s) * 14.0 * (1.0 - uStorm);
  // High thin cloud.
  vec2 q = r.xz / (max(r.y, 0.0) + 0.16);
  float c = texture2D(uNoise, q * 0.05 + uTime * 0.0004).b * 0.6 + texture2D(uNoise, q * vec2(0.17, 0.11) - uTime * 0.0006).b * 0.4;
  c = smoothstep(0.62 - 0.2 * uCover, 0.86, c) * smoothstep(0.02, 0.3, r.y);
  col = mix(col, uHor * 0.75 + uSunCol * (0.16 + 0.5 * pow(s, 4.0)), c * 0.6);
  // The great peaks far behind the valley.
  float az = atan(r.x, -r.z);
  float h1 = texture2D(uNoise, vec2(az * 0.16, 0.13)).b;
  float ridge = 0.05 + 0.2 * pow(h1, 1.6) + 0.045 * abs(texture2D(uNoise, vec2(az * 0.62, 0.55)).b - 0.5) + 0.012 * texture2D(uNoise, vec2(az * 2.6, 0.9)).b;
  float in1 = smoothstep(0.0, 0.0035, ridge - r.y);
  float solid = in1;
  if (in1 > 0.0) {
    vec4 t = texture2D(uNoise, vec2(az * 0.9 + r.y * 0.6, r.y * 1.7));
    vec4 t2 = texture2D(uNoise, vec2(az * 2.7 - r.y * 1.5, r.y * 4.0));
    vec3 n = normalize(vec3((t.r - 0.5) * 2.4 + (t2.r - 0.5) * 1.2, 0.55, 0.8));
    float l = max(dot(n, vec3(uSun.x, uSun.y, abs(uSun.z) * 0.6)), 0.0);
    float snow = smoothstep(0.03, 0.1, r.y + (t.b - 0.5) * 0.07);
    vec3 m = mix(uRockA, uSnowCol, snow) * (uSunCol * l * 0.95 + uTop * 0.75 + uHor * 0.2);
    float air = 0.38 + 0.5 * smoothstep(0.16, 0.0, r.y);
    col = mix(col, mix(m, skyBase(vec3(r.x, 0.02, r.z)), air), in1);
  }
  gl_FragColor = vec4(col, solid); // open sky is marked with 0, for the sun's rays
}`,qe=`
precision highp sampler3D;
${Z}
uniform sampler3D uFog;
uniform sampler2D uDepth;
uniform mat4 uInv;
uniform vec4 uPuffs[6];
uniform float uCover, uFrame;
uniform int uSteps;
uniform vec2 uClip;
varying vec2 vU;
float mid(float s) { return 70.0 * sin(s * 0.0031) + 38.0 * sin(s * 0.0071 + 1.3); }
float thick(vec3 p) {
  float s = -p.z;
  float x = p.x - mid(s);
  vec3 q = p + vec3(uTime * 1.5, 0.0, uTime * 0.6);
  float n = texture(uFog, q * vec3(0.0042, 0.0075, 0.0042)).r;
  // Banks of cloud hang on the walls; in a storm they close over the valley.
  float open = smoothstep(18.0, 120.0, abs(x)) + uStorm * smoothstep(70.0, 120.0, p.y);
  float level = smoothstep(34.0, 85.0, p.y) * smoothstep(250.0, 130.0, p.y);
  float m = (n - 0.78 + 0.34 * uCover + 0.12 * uStorm) * level * min(open, 1.0) * 2.4;
  for (int i = 0; i < 6; i++) {
    vec3 e = (p - uPuffs[i].xyz) / (uPuffs[i].w * vec3(1.35, 0.62, 1.5));
    m = max(m, 0.75 - dot(e, e) * 0.8);
  }
  if (m <= 0.0) return 0.0;
  float fine = texture(uFog, q * 0.021).r * 0.65 + texture(uFog, q * 0.055).r * 0.35;
  return clamp((m - (1.0 - fine) * 0.62) * 2.2, 0.0, 1.0);
}
float phase(float c, float g) { return (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * c, 1.5); }
void main() {
  vec4 a = uInv * vec4(vU * 2.0 - 1.0, 1.0, 1.0);
  vec3 r = normalize(a.xyz / a.w - cameraPosition);
  float z = texture2D(uDepth, vU).r;
  vec4 h = uInv * vec4(vU * 2.0 - 1.0, z * 2.0 - 1.0, 1.0);
  float far = z > 0.99999 ? 1100.0 : min(1100.0, distance(h.xyz / h.w, cameraPosition));
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uFrame * 5.588, vec2(0.06711056, 0.00583715)))) * 0.8 + 0.1;
  float cs = dot(r, uSun);
  float ph = mix(phase(cs, 0.65) * 0.3, phase(cs, -0.2) * 0.75, 0.55);
  vec3 sum = vec3(0.0);
  float left = 1.0;
  float n = float(uSteps);
  float was = 6.0;
  for (int i = 0; i < 40; i++) {
    if (i >= uSteps || left < 0.03) break;
    // Short steps close by, longer ones far away.
    float k = (float(i) + j) / n;
    float t = 6.0 + 1094.0 * k * k * (0.35 + 0.65 * k);
    if (t > far) break;
    float dt = max(t - was, 1.0);
    was = t;
    vec3 p = cameraPosition + r * t;
    float d = thick(p);
    if (d > 0.0) {
      float to = thick(p + uSun * 11.0) + thick(p + uSun * 30.0) * 1.4;
      float sun = exp(-to * 1.5) * 0.85 + exp(-to * 0.35) * 0.18;
      float powder = 1.0 - 0.55 * exp(-d * 4.0);
      vec3 c = uSunCol * sun * ph * powder * 0.62 + (uTop * 0.55 + uHor * 0.5) * (0.55 + 0.45 * smoothstep(30.0, 190.0, p.y)) + vec3(0.8, 0.86, 1.1) * uFlash * 1.1;
      float gone = exp(-d * dt * 0.045);
      sum += left * (1.0 - gone) * haze(c, p);
      left *= gone;
    }
  }
  gl_FragColor = vec4(sum, 1.0 - left);
}`,We=`
uniform sampler2D uTex;
uniform vec2 uDir;
varying vec2 vU;
void main() {
  vec4 c = texture2D(uTex, vU) * 0.28;
  c += (texture2D(uTex, vU + uDir) + texture2D(uTex, vU - uDir) + texture2D(uTex, vU + uDir * vec2(1.0, -1.0)) + texture2D(uTex, vU + uDir * vec2(-1.0, 1.0))) * 0.12;
  c += (texture2D(uTex, vU + uDir * vec2(1.7, 0.0)) + texture2D(uTex, vU - uDir * vec2(1.7, 0.0)) + texture2D(uTex, vU + uDir * vec2(0.0, 1.7)) + texture2D(uTex, vU - uDir * vec2(0.0, 1.7))) * 0.06;
  gl_FragColor = c;
}`,Le=`
uniform sampler2D uTex;
uniform vec2 uSunAt;
varying vec2 vU;
void main() {
  vec2 d = (uSunAt - vU) / 20.0;
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float sum = 0.0;
  float k = 1.0;
  for (int i = 0; i < 20; i++) {
    vec2 at = clamp(vU + d * (float(i) + j), 0.001, 0.999);
    sum += (1.0 - clamp(texture2D(uTex, at).a, 0.0, 1.0)) * k * smoothstep(0.9, 0.1, distance(at, uSunAt));
    k *= 0.95;
  }
  gl_FragColor = vec4(vec3(sum / 12.0), 1.0);
}`,Ee=`
attribute vec3 color;
attribute vec2 mat; // shine, glow
varying vec3 vP, vN, vC;
varying vec2 vM;
void main() {
  mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
    m = m * instanceMatrix;
  #endif
  vec4 w = m * vec4(position, 1.0);
  vP = w.xyz; vN = mat3(m) * normal; vC = color; vM = mat;
  #ifdef USE_INSTANCING
    // No two houses or trees quite the same colour.
    float id = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
    if (mat.y == 0.0) vC *= vec3(0.72 + 0.5 * id, 0.8 + 0.35 * fract(id * 7.0), 0.72 + 0.5 * fract(id * 13.0));
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,je=`
${Z}
uniform float uGlow, uLit;
varying vec3 vP, vN, vC;
varying vec2 vM;
void main() {
  vec3 n = normalize(vN);
  vec3 v = normalize(vP - cameraPosition);
  vec3 r = reflect(v, n);
  float l = max(dot(n, uSun), 0.0);
  vec3 col = vC * (uSunCol * l * uLit + mix(uGround, uTop * 0.8 + uHor * 0.35, n.y * 0.5 + 0.5) + vec3(0.5, 0.55, 0.7) * uFlash);
  float f = vM.x * (0.08 + 0.92 * pow(1.0 - max(dot(n, -v), 0.0), 4.0));
  vec3 env = mix(uGround + uHor * 0.25, skyBase(vec3(r.x, abs(r.y), r.z)), smoothstep(-0.15, 0.2, r.y));
  col = mix(col, env, f * 0.7) + uSunCol * vM.x * pow(max(dot(r, uSun), 0.0), 45.0) * 0.8;
  col = haze(col, vP) + vC * vM.y * uGlow;
  gl_FragColor = vec4(col, 1.0);
}`,He=`
attribute vec3 color;
attribute vec2 mat;
varying vec3 vP, vN, vC, vO, vM3;
varying vec2 vM;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vP = w.xyz; vN = mat3(modelMatrix) * normal; vC = color; vM = mat; vO = position; vM3 = normal;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Oe=`
${Z}
uniform sampler2D uRock;
uniform float uGlow, uLit, uPower;
varying vec3 vP, vN, vC, vO, vM3;
varying vec2 vM;
float line(float x, float w) { float d = abs(fract(x) - 0.5) - 0.5; return smoothstep(w, w * 0.35, abs(d)); }
void main() {
  vec3 n = normalize(vN);
  vec3 a = abs(vM3);
  vec2 q = a.y > max(a.x, a.z) ? vO.xz : vO.yz;
  float metal = step(0.3, vM.x) * step(vM.x, 0.8);
  // Panels: long lines every so often, cross lines set off from one another like bricks.
  float w = fwidth(q.y) * 0.9 + 0.012;
  float row = floor(q.x / 0.62);
  float seam = max(line(q.x / 0.62, w / 0.62), line(q.y / 1.15 + fract(row * 0.37) , w / 1.15));
  float id = fract(sin(dot(vec2(row, floor(q.y / 1.15 + fract(row * 0.37) + 0.5)), vec2(12.99, 78.23))) * 43758.5);
  vec4 g1 = texture2D(uRock, q * vec2(0.11, 0.045));
  vec4 g2 = texture2D(uRock, q * vec2(0.5, 0.13) + 0.3);
  vec3 base = vC * mix(1.0, (0.82 + 0.3 * id) * (0.72 + 0.55 * g1.a), metal);
  base = mix(base, base * 0.38, seam * metal * 0.75);
  // Soot streaks back from the seams and gathers near the engines; paint rubs off to bare metal.
  base *= 1.0 - metal * 0.4 * smoothstep(0.45, 0.85, g2.b) * smoothstep(-3.0, 4.5, vO.z);
  float bare = metal * smoothstep(0.68, 0.86, g2.a * 0.6 + g1.b * 0.45) * 0.55;
  base = mix(base, vec3(0.42, 0.42, 0.43), bare);
  n = normalize(n + (g2.r - 0.5) * 0.12 * metal);
  vec3 v = normalize(vP - cameraPosition);
  vec3 r = reflect(v, n);
  float l = max(dot(n, uSun), 0.0);
  float nv = max(dot(n, -v), 0.0);
  vec3 amb = mix(uGround + uHor * 0.18, uTop * 0.8 + uHor * 0.4, n.y * 0.5 + 0.5) + vec3(0.6, 0.65, 0.8) * uFlash;
  vec3 col = base * (uSunCol * l * uLit + amb) * (1.0 - 0.35 * vM.x);
  vec3 env = mix(uGround * 0.6 + uHor * 0.3, skyBase(vec3(r.x, abs(r.y), r.z)), smoothstep(-0.2, 0.15, r.y));
  float f = vM.x * mix(0.1 + 0.35 * bare, 1.0, pow(1.0 - nv, 4.0));
  col = mix(col, env, clamp(f, 0.0, 0.9) * (1.0 - 0.6 * seam * metal));
  float sh = max(dot(r, uSun), 0.0);
  float gloss = mix(28.0, 260.0, step(0.8, vM.x));
  col += uSunCol * uLit * vM.x * (pow(sh, gloss) * (0.55 + gloss * 0.006) + pow(sh, 7.0) * 0.1) * (0.5 + g1.b * 0.7);
  // The burning inside of the engine: white hot in the middle, with faint standing rings.
  if (vM.y > 0.4 && vO.z > 4.0) {
    float e = length(vec2(abs(vO.x) - 0.98, vO.y - 0.02)) / 0.55;
    float hot = exp(-e * e * 3.2);
    vec3 fire = mix(vec3(0.5, 0.07, 0.01), vec3(1.0, 0.42, 0.1), smoothstep(1.05, 0.45, e)) * (0.75 + 0.25 * cos(e * 21.0)) + vec3(1.3, 0.95, 0.6) * hot;
    gl_FragColor = vec4(haze(fire * (1.0 + 0.9 * uPower) * (0.94 + 0.06 * sin(uTime * 47.0)) * (1.0 - 0.45 * smoothstep(4.6, 5.45, vO.z)), vP), 1.0);
    return;
  }
  col += vC * vM.y * (0.75 + 1.1 * uPower) * (0.92 + 0.08 * sin(uTime * 47.0));
  gl_FragColor = vec4(haze(col, vP), 1.0);
}`,Ye=`
attribute vec2 age; // 0 at the wing .. 1 where it fades, which side
varying vec2 vA;
varying vec3 vP;
void main() { vA = age; vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,Xe=`
${Z}
uniform vec3 uTint[2];
uniform float uStrong;
varying vec2 vA;
varying vec3 vP;
void main() {
  vec3 c = vA.y < 0.0 ? uTint[0] : uTint[1];
  gl_FragColor = vec4(c * (uSunCol * 0.3 + uTop * 0.6 + uHor * 0.5), pow(clamp(1.0 - vA.x, 0.0, 1.0), 1.5) * smoothstep(0.0, 0.04, vA.x) * uStrong);
}`,Ve=`
attribute vec3 drop;
uniform float uTime, uStorm;
uniform vec3 uFall;
varying float vA;
void main() {
  vec3 box = vec3(34.0, 26.0, 46.0);
  vec3 o = cameraPosition + vec3(0.0, 0.0, -20.0);
  vec3 p = o + mod(drop * box + uFall * uTime * (0.85 + 0.3 * fract(drop.x * 91.0)) - o, box) - box * 0.5;
  vec3 dir = normalize(uFall + vec3(0.0, 0.0, 34.0));
  vec3 side = normalize(cross(dir, p - cameraPosition));
  p += dir * position.y * 1.5 + side * position.x * 0.022;
  float d = distance(p, cameraPosition);
  vA = smoothstep(2.0, 6.0, d) * smoothstep(34.0, 18.0, d) * step(fract(drop.y * 57.0), uStorm);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,Ze=`
uniform vec3 uHor, uTop;
uniform float uFlash;
varying float vA;
void main() { gl_FragColor = vec4((uHor + uTop) * 0.9 + uFlash * 0.6, vA * 0.34); }`,Je=`
uniform float uFlash;
void main() { gl_FragColor = vec4(vec3(3.2, 3.6, 5.5) * uFlash * 2.0, 1.0); }`,qt=`
varying vec2 vU;
void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,$e=`
uniform float uTime, uPower;
varying vec2 vU;
void main() {
  // At the thin end smoothing can carry v just past 1; a power of a negative number draws black specks.
  float v1 = clamp(1.0 - vU.y, 0.0, 1.0);
  float knots = 0.6 + 0.4 * pow(0.5 + 0.5 * cos(vU.y * 25.0), 3.0);
  float a = pow(v1, 1.8) * knots * (0.9 + 0.1 * sin(uTime * 61.0 + vU.y * 9.0));
  gl_FragColor = vec4(mix(vec3(1.0, 0.3, 0.07), vec3(0.95, 0.75, 0.62), pow(v1, 2.5)) * a * (0.35 + 1.7 * uPower), a);
}`,Ke=`
uniform vec3 uCol;
uniform float uTime, uShow, uCalm;
varying vec2 vU;
void main() {
  vec2 q = (vU - 0.5) * 2.0 * 1.35;
  float d = length(q);
  float turn = 0.75 + 0.25 * sin(atan(q.y, q.x) * 3.0 - uTime * 2.2 * uCalm);
  float rim = exp(-pow((d - 1.0) * 26.0, 2.0));
  float glow = exp(-abs(d - 1.0) * 9.0) * 0.32 * smoothstep(1.35, 1.1, d);
  gl_FragColor = vec4(uCol * (rim * 1.1 * turn + glow), clamp(rim * 0.85 * turn + glow * 0.5, 0.0, 1.0) * uShow);
}`,dt=`
varying vec2 vU;
void main() { vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Qe=`
uniform sampler2D uTex;
uniform vec2 uDir;
uniform float uCut;
varying vec2 vU;
vec3 get(vec2 o) {
  vec3 c = min(texture2D(uTex, vU + o).rgb, 12.0);
  return uCut > 0.0 ? c * smoothstep(uCut, uCut * 2.2, max(c.r, max(c.g, c.b))) : c;
}
void main() {
  vec3 c = get(vec2(0.0)) * 0.227;
  c += (get(uDir * 1.38) + get(-uDir * 1.38)) * 0.316;
  c += (get(uDir * 3.23) + get(-uDir * 3.23)) * 0.0703;
  gl_FragColor = vec4(c, 1.0);
}`,to=`
uniform sampler2D uTex, uBloom, uRays;
uniform vec2 uMid, uSunAt;
uniform float uBlur, uGlowAmt, uWhite, uWarm, uAspect, uRayAmt, uDrops, uTime, uShade;
uniform vec3 uWhiteCol, uSunCol;
varying vec2 vU;
vec3 film(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 at = vU;
  // Drops of rain on the glass bend the picture behind them.
  float wet = 0.0;
  if (uDrops > 0.01) {
    vec2 g = vU * vec2(uAspect, 1.0) * 7.0;
    vec2 c = floor(g);
    float h = hash(c);
    float life = fract(uTime * (0.25 + 0.2 * h) + h * 7.0);
    vec2 o = fract(g) - vec2(0.3 + 0.4 * hash(c + 3.1), 0.75 - 0.45 * life * life);
    float s = 0.05 + 0.09 * hash(c + 9.7);
    wet = smoothstep(s, s * 0.6, length(o * vec2(1.0, 0.8))) * step(h, 0.55) * (1.0 - life) * uDrops;
    at -= o * wet * 0.35;
  }
  vec2 d = at - uMid;
  float away = smoothstep(0.16, 0.75, length(d * vec2(uAspect, 1.0)));
  vec3 c = max(texture2D(uTex, at).rgb, 0.0);
  if (uBlur > 0.001) {
    float j = hash(gl_FragCoord.xy);
    for (int i = 1; i < 8; i++) c += min(texture2D(uTex, at - d * uBlur * away * (float(i) + j - 0.5) / 8.0).rgb, 6.0);
    c /= 8.0;
  }
  c += texture2D(uBloom, at).rgb * uGlowAmt;
  if (uRayAmt > 0.001) {
    c += uSunCol * texture2D(uRays, at).r * uRayAmt;
    // The lens: a streak and a few soft rings in line with the sun, only while the sun is seen.
    float seen = uRayAmt * (1.0 - clamp(texture2D(uTex, clamp(uSunAt, 0.0, 1.0)).a, 0.0, 1.0)) * smoothstep(0.62, 0.45, max(abs(uSunAt.x - 0.5), abs(uSunAt.y - 0.5)));
    vec2 k = vec2(uAspect, 1.0);
    vec2 u = (vU - uSunAt) * k;
    vec3 fl = uSunCol * (0.012 / (abs(u.y) * 14.0 + 0.05) * exp(-abs(u.x) * 3.2) + 0.03 * exp(-length(u) * 7.0));
    vec2 ax = (vec2(0.5) - uSunAt) * k;
    fl += vec3(1.0, 0.45, 0.2) * smoothstep(0.075, 0.06, length(u - ax * 1.35)) * 0.07;
    fl += vec3(0.4, 0.8, 0.7) * smoothstep(0.035, 0.028, length(u - ax * 1.7)) * 0.08;
    fl += vec3(0.5, 0.5, 1.0) * smoothstep(0.13, 0.11, length(u - ax * 2.2)) * 0.035;
    c += fl * seen;
  }
  c = mix(c, uWhiteCol, uWhite) + wet * 0.05;
  c = film(c * 0.92);
  // Colour grade: cool shadows, warm lights, a little more contrast.
  float g = dot(c, vec3(0.3, 0.59, 0.11));
  c = mix(vec3(g), c, 1.1 - 0.3 * uShade);
  c += (uWarm * mix(vec3(-0.02, 0.0, 0.035), vec3(0.035, 0.012, -0.03), g) + mix(vec3(-0.008, 0.002, 0.012), vec3(0.012, 0.004, -0.01), g)) * (1.0 - uShade);
  c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
  c *= 1.0 - 0.34 * smoothstep(0.45, 1.05, length((vU - 0.5) * vec2(1.05, 1.15)) * 1.25);
  c = pow(max(c, 0.0), vec3(1.0 / 2.2));
  c += (hash(gl_FragCoord.xy) - 0.5) * 0.012;
  gl_FragColor = vec4(c, 1.0);
}`,Ft=new Float32Array(65536);{let c=1234567;for(let t=0;t<Ft.length;t++)c=Math.imul(c,1664525)+1013904223>>>0,Ft[t]=c/4294967296*2-1}const xt=(c,t)=>Ft[(c&255)+(t&255)*256&65535],O=[0,0,0];function bt(c,t){const e=Math.floor(c),o=Math.floor(t),s=c-e,a=t-o,n=s*s*s*(s*(s*6-15)+10),i=a*a*a*(a*(a*6-15)+10),r=30*s*s*(s*(s-2)+1),l=30*a*a*(a*(a-2)+1),u=xt(e,o),f=xt(e+1,o),w=xt(e,o+1),m=xt(e+1,o+1),h=u-f-w+m;O[0]=u+(f-u)*n+(w-u)*i+h*n*i,O[1]=r*(f-u+h*i),O[2]=l*(w-u+h*n)}function eo(c,t,e){let o=0,s=.5,a=0,n=0;for(let i=0;i<e;i++){bt(c,t),a+=O[1],n+=O[2],o+=s*(1-Math.abs(O[0])*1.7)/(1+.55*(a*a+n*n)),s*=.5;const r=1.6*c-1.2*t;t=1.2*c+1.6*t,c=r}return o}const U=c=>70*Math.sin(c*.0031)+38*Math.sin(c*.0071+1.3),at=c=>70*.0031*Math.cos(c*.0031)+38*.0071*Math.cos(c*.0071+1.3),St=c=>46+9*Math.sin(c*.0053+2)+5*Math.sin(c*.017),ct=(c,t,e)=>{const o=Math.max(0,Math.min(1,(e-c)/(t-c)));return o*o*(3-2*o)};function ut(c,t,e){const o=e.seed*1.9+(c>0?0:2.4);return ct(-.25,.45,Math.sin(t*.0061+o)*.75+Math.sin(t*.0143+o*2.3)*.4)}function wt(c,t,e,o=7){const s=c+U(t),a=Math.abs(c)-St(t);bt(s*.03+e.seed,t*.03);const n=O[0];if(a<0)return Math.max(-9,a*.35+n*.6);const i=ut(c,t,e),r=1.2+a*.13+n*1.6*ct(4,30,a),l=ct(1+17*i,150+190*i,a)**(.5+.32*i),u=eo(s*.0052+e.seed*7.3,t*.0052+e.seed*1.7,o);let f=r+e.relief*l*(.28+1.05*u)+34*ct(12,60,a)*(.35+u*.65);if(o>5){bt(t*.052+n*.7,s*.021+e.seed);const w=1-Math.abs(O[0])*1.8;bt(t*.13+e.seed,s*.055),f+=(w*26+(1-Math.abs(O[0])*2)*9)*ct(2,34,a)*(1-.75*i)*(.35+.65*l)}return f}const gt=(c,t)=>{const e=c*Math.PI/180,o=t*Math.PI/180;return new j(Math.sin(e)*Math.cos(o),Math.sin(o),-Math.cos(e)*Math.cos(o))},M=(c,t=1)=>new ot(c).multiplyScalar(t),oo={morning:{sun:gt(-52,30),sunCol:M("#fff0d2",3),top:M("#3b7cc4",.72),hor:M("#b4d2e6",.7),ground:M("#4c5a40",.25),haze:85e-5,warm:.2,glow:0},day:{sun:gt(44,44),sunCol:M("#fff6e6",3.1),top:M("#2f6db8",.7),hor:M("#aecbe2",.68),ground:M("#4a5144",.25),haze:75e-5,warm:0,glow:0},gold:{sun:gt(-30,17),sunCol:M("#ffc27c",3),top:M("#4a74ac",.55),hor:M("#e3b489",.58),ground:M("#5c4430",.25),haze:9e-4,warm:.7,glow:.5},sunset:{sun:gt(11,10),sunCol:M("#ff8b48",2.9),top:M("#5d5f92",.4),hor:M("#dd9474",.5),ground:M("#4a3230",.22),haze:.00105,warm:1,glow:2.4}},nt={sunCol:M("#d3dae2",.8),top:M("#4d5c70",.62),hor:M("#8797a6",.52),ground:M("#30383a",.4),haze:.0016},X=110,it=13,J=132,q=30,so=480,yt=7.5,Mt=17;function ao(){const t=i=>{const r=new Float32Array(65536);let l=i;const u=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(let m=4,h=1;m<=128;m*=2,h*=.55){const g=Float32Array.from({length:m*m},u),d=m/256;for(let C=0;C<256;C++)for(let S=0;S<256;S++){const D=Math.floor(S*d),k=Math.floor(C*d),I=S*d-D,x=C*d-k,b=I*I*(3-2*I),T=x*x*(3-2*x),v=(D+1)%m,y=(k+1)%m;r[C*256+S]+=h*((g[k*m+D]*(1-b)+g[k*m+v]*b)*(1-T)+(g[y*m+D]*(1-b)+g[y*m+v]*b)*T)}}let f=1/0,w=-1/0;for(const m of r)f=Math.min(f,m),w=Math.max(w,m);return r.map(m=>(m-f)/(w-f))},e=t(77),o=t(991),s=new Uint8Array(256*256*4),a=i=>Math.max(0,Math.min(255,Math.round(i*255)));for(let i=0;i<256;i++)for(let r=0;r<256;r++){const l=i*256+r;s[l*4]=a(.5+(e[l]-e[i*256+(r+1)%256])*5),s[l*4+1]=a(.5+(e[l]-e[(i+1)%256*256+r])*5),s[l*4+2]=a(e[l]),s[l*4+3]=a(o[l])}const n=new Xt(s,256,256);return n.wrapS=n.wrapT=Dt,n.magFilter=Rt,n.minFilter=Vt,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}function no(){const t=(i,r,l,u)=>{const f=new Float32Array(262144);let w=i;const m=()=>(w=Math.imul(w,1664525)+1013904223>>>0)/4294967296;for(let d=r,C=1;d<=128;d*=2,C*=l){const S=Float32Array.from({length:d*d},m),D=d/512;for(let k=0;k<512;k++){const I=Math.floor(k*D),x=k*D-I,b=x*x*(3-2*x),T=I*d,v=(I+1)%d*d;for(let y=0;y<512;y++){const P=Math.floor(y*D),N=y*D-P,W=N*N*(3-2*N),p=(P+1)%d,A=(S[T+P]*(1-W)+S[T+p]*W)*(1-b)+(S[v+P]*(1-W)+S[v+p]*W)*b;f[k*512+y]+=C*(u?Math.min(1,Math.abs(A-.5)*3.2)**.6:A)}}}let h=1/0,g=-1/0;for(const d of f)h=Math.min(h,d),g=Math.max(g,d);return f.map(d=>(d-h)/(g-h))},e=t(4242,4,.62,!0),o=t(99,4,.6,!1),s=new Uint8Array(512*512*4),a=i=>Math.max(0,Math.min(255,Math.round(i*255)));for(let i=0;i<512;i++)for(let r=0;r<512;r++){const l=i*512+r;s[l*4]=a(.5+(e[l]-e[i*512+(r+1)%512])*3.6),s[l*4+1]=a(.5+(e[l]-e[(i+1)%512*512+r])*3.6),s[l*4+2]=a(e[l]),s[l*4+3]=a(o[l])}const n=new Xt(s,512,512);return n.wrapS=n.wrapT=Dt,n.magFilter=Rt,n.minFilter=Vt,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n}function io(){const t=new Float32Array(110592);let e=31337;const o=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;for(const[i,r]of[[4,1],[8,.55],[16,.3]]){const l=Float32Array.from({length:i**3},o),u=i/48,f=Array.from({length:48},(m,h)=>{const g=Math.floor(h*u),d=h*u-g;return[g,(g+1)%i,d*d*(3-2*d)]});let w=0;for(const[m,h,g]of f)for(const[d,C,S]of f)for(const[D,k,I]of f){const x=(b,T)=>{const v=(b*i+T)*i;return l[v+D]*(1-I)+l[v+k]*I};t[w++]+=r*((x(m,d)*(1-S)+x(m,C)*S)*(1-g)+(x(h,d)*(1-S)+x(h,C)*S)*g)}}let s=1/0,a=-1/0;for(const i of t)s=Math.min(s,i),a=Math.max(a,i);const n=new we(Uint8Array.from(t,i=>(i-s)/(a-s)*255),48,48,48);return n.format=ge,n.minFilter=n.magFilter=Rt,n.wrapS=n.wrapT=n.wrapR=Dt,n.unpackAlignment=1,n.needsUpdate=!0,n}const et=46,Wt=new ot(1,1,1),Lt=M("#ffd27a",1.9),ro=c=>285+(c.base>3e3?60:0);function lo(){const c=document.createElement("canvas");c.width=256,c.height=96;const t=c.getContext("2d");t.fillStyle="#e8e6df",t.textAlign="center",t.textBaseline="middle",t.font="800 66px 'Baloo 2', sans-serif",t.fillText("साथी ०१",128,54);const e=new Yt(c);return e.anisotropy=4,e}class ho{constructor(t,e,o){this.canvas=t,this.m=e,this.calm=o,this.scene=new Pt,this.front=new Pt,this.cam=new se(62,1,.5,2600),this.chunks=[],this.bridges=[],this.starAt=[],this.puffs=[],this.rocks=[],this.past=[],this.tint=[new ot(1,1,1),new ot(1,1,1)],this.nextBolt=5,this.boltAge=9,this.storm=0,this.light=1,this.planes=[],this.friendIn=[0,0],this.gate=new It,this.rings=[],this.gateS=0,this.gateY=0,this.flame={value:0},this.small=[],this.quad=new G(new rt(2,2)),this.quadCam=new ae(-1,1,1,-1,0,1),this.quadScene=new Pt,this.frames=0,this.job=null,this.w=1,this.h=1,this.white=0,this.aim=0,this.slow=[],this.scale=1,this.dead=!1,this.off=0,this.r=new ne({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.r.outputColorSpace=ie,this.r.autoClear=!1,this.r.setPixelRatio(1),this.tier=2;const s=oo[e.light];this.fair=s,this.valley={seed:e.seed,relief:ro(e)};const a=ao();this.U={uTime:{value:0},uSun:{value:s.sun},uSunCol:{value:s.sunCol.clone()},uTop:{value:s.top.clone()},uHor:{value:s.hor.clone()},uGround:{value:s.ground.clone()},uFlash:{value:0},uStorm:{value:0},uWet:{value:0},uLit:{value:1},uPower:this.flame,uJet:{value:new Nt},uRock:{value:no()},uFall:{value:new j(3,-30,5)},uHaze:{value:s.haze},uNoise:{value:a},uSnow:{value:e.snow},uGreen:{value:e.green},uCover:{value:e.clouds},uGlow:{value:.35+s.glow},uRockA:{value:e.green<.2?M("#6b4029"):M("#3b3a3c")},uRockB:{value:e.green<.2?M("#c99566"):M("#a69c90")},uGrass:{value:M(e.green>.7?"#3f5f2a":"#5d6536")},uSnowCol:{value:M("#f4f8ff",.95)},uDeep:{value:e.base>2800?M("#06434f"):M("#07394a")},uShallow:{value:M("#3f9a94")},uWall:{value:new ot().copy(e.green<.2?M("#8a5a3c"):M("#5f6a52")).multiply(s.sunCol.clone().multiplyScalar(.22).add(s.top.clone().multiplyScalar(.55)))}},this.wall=this.U.uWall.value.clone();const n=(x,b,T={})=>new Y({vertexShader:x,fragmentShader:b,uniforms:this.U,...T}),i=new G(new kt(10,48,32),n(Be,Ge,{side:pe,depthWrite:!1,depthFunc:ve}));i.frustumCulled=!1,i.renderOrder=1,this.scene.add(i);const r=n(De,Re),l=n(Ne,_e),u=this.gridIndex(J,q),f=this.gridIndex(16,10);for(let x=0;x<it;x++){const b=new G(this.grid(J,q,u,{normal:3,info:3}),r),T=new G(this.grid(16,10,f,{bed:2}),l);this.chunks.push({i:-99,land:b,water:T}),this.scene.add(b,T)}const w=n(Ee,je),m=(x,b,T=w)=>{const v=new de(x,T,b);return v.frustumCulled=!1,this.scene.add(v),v};this.houses=m(Ae(),it*8),this.pines=m(Te(),it*34),this.stupas=m(Pe(),it);const h=ze(190);for(let x=0;x<2;x++){const b=new G(h,w);b.frustumCulled=!1,this.bridges.push(b),this.scene.add(b)}this.stars=m(Fe(),24),this.makeRocks(n(Ue,Ie));for(let x=0;x<6;x++)this.puffs.push({s:260+x*200,x:(Math.random()-.5)*60,y:26+Math.random()*26,r:15+Math.random()*9});this.makeGate();const g=n(He,Oe,{transparent:!0}),d=Se(),C=new Ct(.42,.05,4.2,16,1,!0).rotateX(-Math.PI/2).translate(0,0,2.1),S=C.attributes.uv;for(let x=0;x<S.count;x++)S.setY(x,1-S.getY(x));const D=new Y({vertexShader:qt,fragmentShader:$e,uniforms:{uTime:this.U.uTime,uPower:this.flame},transparent:!0,depthWrite:!1,blending:re,side:st});this.markMat=new _t({map:lo(),transparent:!0,depthWrite:!1,side:st,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});const k=[Gt(!0),Gt(!1)];for(let x=0;x<3;x++){const b=new It,T=new G(d,g);T.renderOrder=10,b.add(T),k.forEach((v,y)=>{const P=new G(v,this.markMat);y&&(P.scale.x=-1),P.renderOrder=11,b.add(P)});for(const v of[-.98,H.x]){const y=new G(C,D);y.position.set(v,H.y,H.z-.2),y.renderOrder=12,b.add(y)}b.rotation.order="YXZ",this.planes.push(b),this.front.add(b)}this.makeTrail(),this.makeRain(n(Ve,Ze,{transparent:!0,depthWrite:!1}));const I=(x,b,T={})=>new Y({vertexShader:dt,fragmentShader:x,depthTest:!1,depthWrite:!1,uniforms:b,...T});this.fogMat=I(qe,{...this.U,uFog:{value:io()},uDepth:{value:null},uInv:{value:new lt},uPuffs:{value:this.puffs.map(()=>new Nt)},uFrame:{value:0},uSteps:{value:24}}),this.layMat=I(We,{uTex:{value:null},uDir:{value:new V}},{transparent:!0,premultipliedAlpha:!0}),this.rayMat=I(Le,{uTex:{value:null},uSunAt:{value:new V}}),this.blurMat=new Y({vertexShader:dt,fragmentShader:Qe,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:null},uDir:{value:new V},uCut:{value:0}}}),this.endMat=new Y({vertexShader:dt,fragmentShader:to,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:null},uBloom:{value:null},uMid:{value:new V(.5,.5)},uBlur:{value:0},uGlowAmt:{value:0},uWhite:{value:0},uWarm:{value:s.warm},uAspect:{value:1},uRays:{value:null},uSunAt:{value:new V},uRayAmt:{value:0},uDrops:{value:0},uShade:this.U.uStorm,uTime:this.U.uTime,uSunCol:this.U.uSunCol,uWhiteCol:{value:s.hor.clone().add(s.sunCol.clone().multiplyScalar(.12))}}}),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.resize();for(let x=0;x<it;x++)for(const b of this.build(this.chunks[x],x-1));this.flush()}gridIndex(t,e){const o=[];for(let s=0;s<e;s++)for(let a=0;a<t;a++){const n=s*(t+1)+a;o.push(n,n+1,n+t+1,n+1,n+t+2,n+t+1)}return new $(new Uint16Array(o),1)}grid(t,e,o,s){const a=new K,n=(t+1)*(e+1);a.setIndex(o),a.setAttribute("position",new $(new Float32Array(n*3),3).setUsage(zt));for(const[i,r]of Object.entries(s))a.setAttribute(i,new $(new Float32Array(n*r),r).setUsage(zt));return a}sunAt(t,e,o){const s=this.U.uSun.value;let a=1;for(const n of[14,34,65,110,170,250,360]){const i=o-s.z*n,r=wt(t+s.x*n-U(i),i,this.valley,4)-(e+s.y*n);if(a=Math.min(a,.5-r/(6+n*.09)),a<=0)return 0}return Math.min(1,a)}*build(t,e){t.i=e;const o=e*X,s=p=>Math.sign(p)*so*(.32*Math.abs(p)+.68*Math.abs(p)**2.1),a=J+3,n=new Float32Array(a*(q+3)),i=new Float32Array(a*(q+3));for(let p=-1;p<=q+1;p++){p%3===0&&(yield);for(let A=-1;A<=J+1;A++){const R=o+p/q*X,_=s(A/J*2-1),z=(p+1)*a+A+1;n[z]=wt(_,R,this.valley),i[z]=_+U(R)}}const r=J/3+1,l=new Float32Array(r*(q/3+1));for(let p=0;p<=q/3;p++){yield;for(let A=0;A<r;A++){const R=(p*3+1)*a+A*3+1;l[p*r+A]=this.sunAt(i[R],n[R]+2,o+p*3*X/q)}}const u=(p,A)=>{const R=Math.min(q/3-1,Math.floor(p/3)),_=Math.min(r-2,Math.floor(A/3)),z=p/3-R,E=A/3-_,L=R*r+_;return(l[L]*(1-E)+l[L+1]*E)*(1-z)+(l[L+r]*(1-E)+l[L+r+1]*E)*z};yield;const f=t.land.geometry.attributes.position,w=t.land.geometry.attributes.normal,m=t.land.geometry.attributes.info;let h=0;const g=X/q;for(let p=0;p<=q;p++){const A=o+p*g,R=St(A);for(let _=0;_<=J;_++,h++){const z=(p+1)*a+_+1,E=i[z+1]-i[z-1],L=(n[z+1]-n[z-1])/E,$t=(i[z+a]-i[z-a])/(2*g),Ut=(n[z+a]-n[z-a])/(2*g)-L*$t,Tt=1/Math.hypot(L,1,Ut);f.setXYZ(h,i[z],n[z],-A),w.setXYZ(h,-L*Tt,Tt,Ut*Tt);const Kt=(n[z+1]+n[z-1]+n[z+a]+n[z-a])/4-n[z];m.setXYZ(h,Math.max(0,Math.min(1,.62-Kt*(1.6/(1+E*.35)))),Math.abs(i[z]-U(A))-R,u(p,_))}}f.needsUpdate=w.needsUpdate=m.needsUpdate=!0,t.land.geometry.computeBoundingSphere();const d=t.water.geometry.attributes.position,C=t.water.geometry.attributes.bed;h=0;for(let p=0;p<=10;p++)for(let A=0;A<=16;A++,h++){const R=o+p/10*X,_=(A/16*2-1)*(St(R)+14);d.setXYZ(h,_+U(R),0,-R),C.setXY(h,wt(_,R,this.valley),A%2?0:this.sunAt(_+U(R),.5,R))}for(let p=1;p<h;p++)p%17%2&&C.setY(p,(C.getY(p-1)+C.getY(p+1))/2);d.needsUpdate=C.needsUpdate=!0,t.water.geometry.computeBoundingSphere();const S=this.chunks.indexOf(t);let D=e*7919+this.m.seed*104729+17>>>0;const k=()=>(D=Math.imul(D,1664525)+1013904223>>>0)/4294967296;k();const I=new lt,x=new xe,b=new j(0,1,0),T=(p,A,R,_,z,E=.5)=>{const L=R*(St(_)+Math.abs(k())*1+this.off);x.setFromAxisAngle(b,k()*6.28),I.compose(new j(L+U(_),wt(L,_,this.valley)-E,-_),x,new j(z,z,z)),p.setMatrixAt(A,I)},v=new lt().makeScale(0,0,0),y=o+20+k()*70,P=ut(1,y,this.valley)>ut(-1,y,this.valley)?1:-1,N=ut(P,y,this.valley)>.55&&k()<.85?P:0;for(let p=0;p<8;p++)this.off=10+k()*26,N?T(this.houses,S*8+p,N,y+(k()-.5)*60,.9+k()*.5):this.houses.setMatrixAt(S*8+p,v);const W=Math.round(34*Math.min(1,.1+this.m.green));for(let p=0;p<34;p++){this.off=5+k()**1.4*80;const A=o+k()*X,R=k()<.5?-1:1;p<W&&ut(R,A,this.valley)>.3?T(this.pines,S*34+p,R,A,.7+k()*.9):this.pines.setMatrixAt(S*34+p,v)}this.off=15,k()<.3&&N?T(this.stupas,S,N,o+k()*X,1.15,1):this.stupas.setMatrixAt(S,v)}flush(){this.houses.instanceMatrix.needsUpdate=this.pines.instanceMatrix.needsUpdate=this.stupas.instanceMatrix.needsUpdate=!0}makeRocks(t){for(let o=0;o<8;o++)this.rocks.push({mesh:new G(ke(9.5,62+o%4*7,o*1.7),t),kind:"stack",r:9.5,on:!1,s:0});const e=Ce(Bt,ye);for(let o=0;o<4;o++)this.rocks.push({mesh:new G(e,t),kind:"arch",r:Bt,on:!1,s:0});for(const o of this.rocks)o.mesh.visible=!1,o.mesh.frustumCulled=!1,this.scene.add(o.mesh)}setRocks(t){for(const e of t){const o=this.rocks.find(a=>a.kind===e.kind&&!a.on);if(!o)continue;o.on=!0,o.s=e.s;const s=e.kind==="stack"?e.r/o.r:1;o.mesh.scale.set(s,1,s),o.mesh.position.set(U(e.s)+e.x,0,-e.s),o.mesh.rotation.y=-Math.atan(at(e.s)),o.mesh.visible=!0}}makeTrail(){const t=new K,e=et*4;t.setAttribute("position",new $(new Float32Array(e*3),3).setUsage(zt));const o=new Float32Array(e*2),s=[];for(let a=0;a<et;a++)for(let n=0;n<4;n++)if(o.set([a/(et-1),n<2?-1:1],(a*4+n)*2),a&&n%2===0){const i=(a-1)*4+n;s.push(i,i+1,i+4,i+1,i+5,i+4)}t.setAttribute("age",new $(o,2)),t.setIndex(s),this.trail=new G(t,new Y({vertexShader:Ye,fragmentShader:Xe,uniforms:{...this.U,uTint:{value:this.tint},uStrong:{value:.3}},transparent:!0,depthWrite:!1,side:st})),this.trail.frustumCulled=!1,this.trail.renderOrder=9,this.front.add(this.trail)}makeRain(t){const o=new le,s=new rt(2,1);o.index=s.index,o.setAttribute("position",s.attributes.position),o.setAttribute("drop",new ce(Float32Array.from({length:1100*3},Math.random),3)),o.instanceCount=1100,this.rain=new G(o,t),t.side=st,this.rain.frustumCulled=!1,this.rain.renderOrder=13,this.front.add(this.rain),this.bolt=new G(new K,new Y({vertexShader:dt.replace("vec4(position.xy, 0.0, 1.0)","projectionMatrix * modelViewMatrix * vec4(position, 1.0)"),fragmentShader:Je,uniforms:this.U,side:st})),this.bolt.visible=!1,this.bolt.frustumCulled=!1,this.scene.add(this.bolt)}strike(t){const e=[],o=(s,a,n,i,r)=>{for(;a>n;){const l=s+(Math.random()-.5)*22+r,u=a-7-Math.random()*13;e.push(s-i,a,0,s+i,a,0,l-i,u,0,s+i,a,0,l+i,u,0,l-i,u,0),i>.7&&Math.random()<.3&&o(l,u,Math.max(n,u-70),i*.4,(Math.random()<.5?-1:1)*9),s=l,a=u}};o(0,330,60,1.1,0),this.bolt.geometry.dispose(),this.bolt.geometry=new K().setAttribute("position",new At(e,3)),this.bolt.position.set(U(t)+(Math.random()<.5?-1:1)*(50+Math.random()*120),0,-t)}makeGate(){for(let t=0;t<3;t++){const e=new Y({vertexShader:qt,fragmentShader:Ke,uniforms:{uCol:{value:Lt.clone()},uTime:this.U.uTime,uShow:{value:1},uCalm:{value:this.calm?0:1}},transparent:!0,depthTest:!1,depthWrite:!1}),o=new G(new rt(yt*2*1.35,yt*2*1.35),e),s=document.createElement("canvas");s.width=512,s.height=256;const a=new Yt(s);a.colorSpace=ue,a.anisotropy=4;const n=new _t({map:a,transparent:!0,depthTest:!1,depthWrite:!1});n.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>","diffuseColor *= texture2D(map, vMapUv, -1.0);")};const i=new G(new rt(Mt,Mt/2).translate(0,yt+4.4,0),n);o.renderOrder=5,i.renderOrder=6,o.position.x=i.position.x=(t-1)*Mt,this.gate.add(o,i),this.rings.push({ring:o,sign:i,mat:e,tex:a,c:s})}this.gate.visible=!1,this.front.add(this.gate)}setGate(t,e,o){this.gateS=e,this.gateY=o,this.gate.visible=!0,this.rings.forEach(({mat:s,tex:a,c:n},i)=>{const r=n.getContext("2d");r.clearRect(0,0,512,256);const l=t[i].split(" ");l.length>2&&l.splice(0,l.length-1,l.slice(0,-1).join(" "));let u=l.length>1?112:l[0].length<=3?190:150;const f=()=>r.font=`800 ${u}px 'Baloo 2', sans-serif`;f();const w=Math.max(...l.map(h=>r.measureText(h).width));u*=Math.min(1,440/w),f(),r.textAlign="center",r.textBaseline="middle",r.lineJoin="round";const m=h=>l.forEach((g,d)=>h(g,138+(d-(l.length-1)/2)*u*1.02));r.shadowColor="rgba(6,16,30,.85)",r.shadowBlur=26,r.strokeStyle="rgba(10,24,42,.95)",r.lineWidth=u*.15,m((h,g)=>r.strokeText(h,256,g)),r.shadowBlur=0,r.fillStyle="#ffffff",m((h,g)=>r.fillText(h,256,g)),a.needsUpdate=!0,s.uniforms.uCol.value.copy(Lt)})}mark(t,e){this.rings.forEach(({mat:o},s)=>o.uniforms.uCol.value.copy(s===t?M("#4dff88",2.6):s===e?M("#ff6a3c",1.4):M("#8a8f99",.5)))}setStars(t,e,o,s){this.starAt=Array.from({length:Math.min(24,e)},(a,n)=>{const i=e>1?n/(e-1):0,r=i*i*(3-2*i);return{s:t+n*20,x:o[0]+(s[0]-o[0])*r,y:o[1]+(s[1]-o[1])*r,on:!0}})}catchStars(t){let e=0;for(const o of this.starAt)o.on&&Math.abs(o.s-t.s)<3.5&&Math.hypot(o.x-t.x,o.y-t.y)<5&&(o.on=!1,e++);return e}resize(){const t=Math.min(window.devicePixelRatio||1,this.tier===2?1.6:1.35);this.w=Math.max(2,Math.round(this.canvas.clientWidth*t*this.scale)),this.h=Math.max(2,Math.round(this.canvas.clientHeight*t*this.scale)),this.r.setSize(this.w,this.h,!1),this.cam.aspect=this.w/this.h,this.rt?.dispose(),this.fogRt?.dispose(),this.rayRt?.dispose(),this.small.forEach(o=>o.dispose()),this.rt=new mt(this.w,this.h,{type:vt,samples:this.tier?4:0,depthTexture:new he(this.w,this.h,fe)});const e=[4,3,2.5][this.tier];this.fogRt=new mt(Math.max(1,Math.round(this.w/e)),Math.max(1,Math.round(this.h/e)),{type:vt,depthBuffer:!1}),this.rayRt=new mt(Math.max(1,this.w>>2),Math.max(1,this.h>>2),{type:vt,depthBuffer:!1}),this.small=[0,1].map(()=>new mt(Math.max(1,this.w>>2),Math.max(1,this.h>>2),{type:vt,depthBuffer:!1}))}watch(t){if(this.slow.push(t),this.slow.length<50)return;const e=this.slow.slice().sort((o,s)=>o-s)[25];if(this.slow=[],!(e<.027)){if(this.tier>0)this.tier--;else if(this.scale>.6)this.scale*=.8;else return;this.resize()}}frame(t,e,o){if(this.dead)return;e<.25&&this.watch(e),this.U.uTime.value=o;const s=Math.floor((t.s-60)/X),a=this.chunks.find(v=>v.i<s);!this.job&&a&&(this.job={c:a,run:this.build(a,Math.max(...this.chunks.map(v=>v.i))+1)}),this.job?.run.next().done&&(this.job=null,this.flush()),this.weather(t,e,o);const n=at(t.s),i=this.cam.aspect<1,r=U(t.s)+t.x,l=this.planes[0];l.position.set(r,t.y,-t.s),l.rotation.set(t.pitch,-Math.atan(n),-t.bank),this.flame.value=t.boost,[-1,1].forEach((v,y)=>{this.friendIn[y]+=(t.friends-this.friendIn[y])*Math.min(1,e*1.6);const P=this.friendIn[y],N=this.planes[y+1];N.visible=P>.02;const W=t.s+13-(1-P)*75;N.position.set(U(W)+t.x*.8+v*(i?10:15),t.y+2.8+Math.sin(o*1.3+y*2)*.6,-W),N.rotation.set(t.pitch*.7,-Math.atan(n),-t.bank*.8),N.scale.setScalar(.92)});const u=(i?19.5+this.aim*5:15.5)+t.boost*3,f=t.s-u,w=this.calm?0:Math.sin(o*1.7)*.12;this.cam.position.set(U(f)+t.x*.86+n*2,Math.max(4,t.y*.9+5.4+w),-f),t.shake>.01&&!this.calm&&this.cam.position.add(new j(Math.sin(o*71)*t.shake*.5,Math.sin(o*83)*t.shake*.4,0));const m=t.s+60;this.cam.up.set(this.calm?0:Math.sin(t.bank*.42),1,0).normalize();const h=this.gateS-f;this.aim+=((this.gate.visible&&h>45?1:0)-this.aim)*Math.min(1,e*1.5);const g=this.cam.position.x+(U(this.gateS)-this.cam.position.x)/Math.max(30,h)*(60+u);this.cam.fov=(i?70+this.aim*6:58)+(this.calm?0:t.boost*9);const d=this.cam.position.x,C=((U(m)+t.x*.72)*(1-this.aim*.8)+g*this.aim*.8-d)/(60+u),S=Math.tan(this.cam.fov*Math.PI/360)*this.cam.aspect*.52,D=(r-d)/u;if(this.cam.lookAt(d+Math.max(D-S,Math.min(D+S,C))*(60+u),t.y*.86+(i?3:4),-m),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.gate.visible){const v=this.gateS-f;if(v<3)this.gate.visible=!1;else{const y=v*Math.tan(this.cam.fov*Math.PI/360)*this.cam.aspect,P=Math.max(1,Math.min(y,v*.62)*.52/Mt);this.gate.position.set(U(this.gateS),Math.max(this.gateY,yt*P*.9),-this.gateS),this.gate.rotation.y=-Math.atan(at(this.gateS)),this.gate.scale.setScalar(P);const N=this.gateS-t.s;for(const{sign:W,mat:p}of this.rings)W.material.opacity=Math.max(0,Math.min(1,N/24)),p.uniforms.uShow.value=Math.max(.35,Math.min(1,N/60))}}const k=new lt,I=new me;for(let v=0;v<24;v++){const y=this.starAt[v];!y?.on||y.s<t.s-20?k.makeScale(0,0,0):k.makeRotationFromEuler(I.set(0,this.calm?0:o*2.4+v*.4,0)).setPosition(U(y.s)+y.x,y.y,-y.s),this.stars.setMatrixAt(v,k)}this.stars.instanceMatrix.needsUpdate=!0;const x=Math.floor((t.s+500)/900);this.bridges.forEach((v,y)=>{const P=(x+y)*900+400;v.visible=P>t.s-60&&P<t.s+1300,v.position.set(U(P),0,-P),v.rotation.y=-Math.atan(at(P))});for(const v of this.rocks)v.on&&v.s<f-20&&(v.on=!1,v.mesh.visible=!1);let b=0;const T=this.fogMat.uniforms.uPuffs.value;this.puffs.forEach((v,y)=>{v.s<f-40&&(v.s+=1200,v.x=(Math.random()-.5)*60);const P=U(v.s)+v.x+Math.sin(o*.05+y)*3;T[y].set(P,v.y,-v.s,v.r*(.55+.55*this.m.clouds+.25*this.storm));const N=Math.hypot((P-r)/1.35,(v.y-t.y)/.62,(v.s-t.s)/1.5)/T[y].w;N<.9&&(b=Math.max(b,1-N/.9))}),this.white+=(Math.min(.42,b*.8)-this.white)*Math.min(1,e*5),this.smoke(t,l),this.draw(t)}weather(t,e,o){this.storm+=Math.max(-e*.16,Math.min(e*.16,t.storm-this.storm));const s=this.storm*this.storm*(3-2*this.storm),a=this.U;if(a.uSunCol.value.lerpColors(this.fair.sunCol,nt.sunCol,s),a.uTop.value.lerpColors(this.fair.top,nt.top,s),a.uHor.value.lerpColors(this.fair.hor,nt.hor,s),a.uGround.value.lerpColors(this.fair.ground,nt.ground,s),a.uHaze.value=this.fair.haze+(nt.haze-this.fair.haze)*s,a.uWall.value.copy(this.wall).multiplyScalar(1-.6*s),a.uStorm.value=s,a.uWet.value+=(s-a.uWet.value)*Math.min(1,e*.4),a.uCover.value=this.m.clouds+(1.1-this.m.clouds)*s,this.endMat.uniforms.uWhiteCol.value.copy(a.uHor.value).add(a.uSunCol.value.clone().multiplyScalar(.12)),this.rain.visible=s>.15,this.boltAge+=e,this.nextBolt-=e*(s>.7?1:0),this.nextBolt<0&&!this.calm){this.nextBolt=7+Math.random()*6,this.boltAge=0;const r=420+Math.random()*420;this.strike(t.s+r),this.onBolt?.(.5+r/420)}const n=this.boltAge<1.4?Math.min(1,this.boltAge/.07)*Math.exp(-this.boltAge*3.4):0;a.uFlash.value=n*.75,this.bolt.visible=n>.12,this.frames%6===0&&(this.light=this.sunAt(U(t.s)+t.x,t.y,t.s)),a.uLit.value+=(this.light-a.uLit.value)*Math.min(1,e*5);const i=this.fair.hor.r;this.markMat.color.setScalar(Math.min(1,.25+.6*a.uHor.value.r/i*(.4+.6*a.uLit.value))),a.uJet.value.set(U(t.s)+t.x,-t.s,at(t.s),Math.max(0,Math.min(1,(19-t.y)/9)))}smoke(t,e){e.updateMatrixWorld();const o=r=>new j(r,ht.y,ht.z).applyMatrix4(e.matrixWorld),s={l:o(-5),r:o(ht.x)},a=this.past[1];!a||a.l.distanceTo(s.l)>1.7?this.past.unshift(s):this.past[0]=s,this.past.length>et&&(this.past.length=et);const n=this.trail.geometry.attributes.position;for(let r=0;r<et;r++){const l=this.past[Math.min(r,this.past.length-1)],u=.03+(t.trail?.016:.007)*r;n.setXYZ(r*4,l.l.x-u,l.l.y-u*.4,l.l.z),n.setXYZ(r*4+1,l.l.x+u,l.l.y+u*.4,l.l.z),n.setXYZ(r*4+2,l.r.x-u,l.r.y+u*.4,l.r.z),n.setXYZ(r*4+3,l.r.x+u,l.r.y-u*.4,l.r.z)}n.needsUpdate=!0,this.tint[0].lerp(t.trail>0?M("#e0203c",1.5):Wt,.05),this.tint[1].lerp(t.trail>1?M("#2f62e0",1.7):t.trail>0?M("#e0203c",1.5):Wt,.05);const i=this.trail.material.uniforms.uStrong;i.value+=((t.trail?.7:.1+Math.min(.35,Math.abs(t.bank)*.45))-i.value)*.06}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.quadScene,this.quadCam)}draw(t){this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(this.scene,this.cam),this.frames++;const e=this.fogMat.uniforms;e.uDepth.value=this.rt.depthTexture,e.uInv.value.multiplyMatrices(this.cam.matrixWorld,this.cam.projectionMatrixInverse),e.uFrame.value=this.calm?0:this.frames%8,e.uSteps.value=[14,20,30][this.tier],this.quadCam.position.copy(this.cam.position),this.pass(this.fogMat,this.fogRt),this.quadCam.position.set(0,0,0),this.layMat.uniforms.uTex.value=this.fogRt.texture,this.layMat.uniforms.uDir.value.set(1.7/this.fogRt.width,1.7/this.fogRt.height),this.pass(this.layMat,this.rt),this.r.render(this.front,this.cam);const o=this.blurMat.uniforms,s=this.endMat.uniforms;if(this.tier>0){const[l,u]=this.small;o.uTex.value=this.rt.texture,o.uCut.value=1.15,o.uDir.value.set(2/this.w,0),this.pass(this.blurMat,l),o.uCut.value=0;for(const f of[1,2.2])o.uTex.value=l.texture,o.uDir.value.set(0,f*4/this.h),this.pass(this.blurMat,u),o.uTex.value=u.texture,o.uDir.value.set(f*4/this.w,0),this.pass(this.blurMat,l);s.uBloom.value=l.texture}const a=this.U.uSun.value.clone().multiplyScalar(900).add(this.cam.position),n=a.clone().sub(this.cam.position).dot(this.cam.getWorldDirection(new j))>0;a.project(this.cam);const i=this.tier>0&&n?(1-this.U.uStorm.value)*Math.max(0,1-Math.max(0,Math.max(Math.abs(a.x),Math.abs(a.y))-1)*1.4):0;s.uRayAmt.value=i*(.1+.08*this.endMat.uniforms.uWarm.value),s.uSunAt.value.set(a.x*.5+.5,a.y*.5+.5),i>0&&(this.rayMat.uniforms.uTex.value=this.rt.texture,this.rayMat.uniforms.uSunAt.value.copy(s.uSunAt.value),this.pass(this.rayMat,this.rayRt),s.uRays.value=this.rayRt.texture),s.uDrops.value=this.tier>0&&!this.calm?this.U.uStorm.value:0,s.uGlowAmt.value=this.tier>0?.36:0,s.uTex.value=this.rt.texture;const r=this.planes[0].position.clone().project(this.cam);s.uMid.value.set(r.x*.5+.5,r.y*.5+.5),s.uBlur.value=this.tier>1&&!this.calm?(this.gate.visible?.008:.03)+t.boost*.1:0,s.uWhite.value=this.white,s.uAspect.value=this.cam.aspect,this.pass(this.endMat,null)}dispose(){this.dead=!0;for(const t of[this.scene,this.front])t.traverse(e=>{const o=e;o.geometry?.dispose();for(const s of[o.material].flat())s?.dispose()});this.rings.forEach(t=>t.tex.dispose());for(const t of[this.U.uNoise.value,this.U.uRock.value,this.fogMat.uniforms.uFog.value,this.markMat.map])t.dispose();this.rt.depthTexture?.dispose(),this.rt.dispose(),this.fogRt.dispose(),this.rayRt.dispose();for(const t of[this.fogMat,this.layMat,this.rayMat])t.dispose();this.small.forEach(t=>t.dispose()),this.blurMat.dispose(),this.endMat.dispose(),this.r.dispose(),this.r.forceContextLoss()}}export{Mt as GAP,yt as RING,ho as World};
