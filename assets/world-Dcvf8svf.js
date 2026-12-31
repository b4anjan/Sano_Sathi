import{S as Zt,V as Z,E as Kt,m as xt,a as pt,C as Jt,T as re,b as Pt,c as le,P as st,B as K,F as dt,I as he,d as O,e as $t,f as at,g as q,h as ue,i as ce,M as ut,j as Ft,k as fe,G as Dt,l as B,O as me,W as ve,L as pe,n as Rt,o as j,D as nt,A as Ut,p as Nt,q as it,r as de,s as _t,t as Et,u as xe,v as ge,w as gt,x as we,H as wt,U as ye,y as Me,z as be,J as Se,K as ke,Q as Ae,N as Qt,R as Lt,X as Wt,Y as te,Z as Ce,_ as Te}from"./BufferGeometryUtils-DnME6o7U.js";import{A as Ot,P as jt,a as Pe,b as ze,f as Fe,c as De}from"./index-Ch3fPO_7.js";const Bt=new Float32Array(65536);{let h=1234567;for(let t=0;t<Bt.length;t++)h=Math.imul(h,1664525)+1013904223>>>0,Bt[t]=h/4294967296*2-1}const yt=(h,t)=>Bt[(h&255)+(t&255)*256&65535],X=[0,0,0];function Ct(h,t){const s=Math.floor(h),o=Math.floor(t),n=h-s,a=t-o,i=n*n*n*(n*(n*6-15)+10),e=a*a*a*(a*(a*6-15)+10),r=30*n*n*(n*(n-2)+1),l=30*a*a*(a*(a-2)+1),u=yt(s,o),c=yt(s+1,o),w=yt(s,o+1),m=yt(s+1,o+1),f=u-c-w+m;X[0]=u+(c-u)*i+(w-u)*e+f*i*e,X[1]=r*(c-u+f*e),X[2]=l*(w-u+f*i)}function Re(h,t,s){let o=0,n=.5,a=0,i=0;for(let e=0;e<s;e++){Ct(h,t),a+=X[1],i+=X[2],o+=n*(1-Math.abs(X[0])*1.7)/(1+.55*(a*a+i*i)),n*=.5;const r=1.6*h-1.2*t;t=1.2*h+1.6*t,h=r}return o}const P=h=>70*Math.sin(h*.0031)+38*Math.sin(h*.0071+1.3),rt=h=>70*.0031*Math.cos(h*.0031)+38*.0071*Math.cos(h*.0071+1.3),Tt=h=>46+9*Math.sin(h*.0053+2)+5*Math.sin(h*.017),ct=(h,t,s)=>{const o=Math.max(0,Math.min(1,(s-h)/(t-h)));return o*o*(3-2*o)};function ft(h,t,s){const o=s.seed*1.9+(h>0?0:2.4);return ct(-.25,.45,Math.sin(t*.0061+o)*.75+Math.sin(t*.0143+o*2.3)*.4)}function ot(h,t,s,o=7){const n=h+P(t),a=Math.abs(h)-Tt(t);Ct(n*.03+s.seed,t*.03);const i=X[0];if(a<0)return Math.max(-9,a*.35+i*.6);const e=ft(h,t,s),r=1.2+a*.13+i*1.6*ct(4,30,a),l=ct(1+17*e,150+190*e,a)**(.5+.32*e),u=Re(n*.0052+s.seed*7.3,t*.0052+s.seed*1.7,o);let c=r+s.relief*l*(.28+1.05*u)+34*ct(12,60,a)*(.35+u*.65);if(o>5){Ct(t*.052+i*.7,n*.021+s.seed);const w=1-Math.abs(X[0])*1.8;Ct(t*.13+s.seed,n*.055),c+=(w*26+(1-Math.abs(X[0])*2)*9)*ct(2,34,a)*(1-.75*e)*(.35+.65*l)}return c}const Ht=26,Mt=1.7;class Ue{constructor(t){this.v=t,this.stones=Array.from({length:14},()=>({on:!1,s:0,x:0,y:0,vs:0,vx:0,vy:0,r:1,age:0})),this.wait=.8}ground(t,s){return ot(t,s,this.v,5)}wall(t,s,o){for(let n=8;n<=75;n+=6)if(this.ground(t.x+o*n,s)>t.y+4)return n;return 1/0}step(t,s,o,n,a=Math.random){const i=[];if(n){const e=s.s+o*Mt,[r,l]=[this.wall(s,e,-1),this.wall(s,e,1)],u=Math.min(r,l);if(u<80&&(this.wait-=t*(Math.abs(s.x)<30?.18:u<28?1.5:u<50?1:.6)),this.wait<0){this.wait=.9+a()*1.3;const c=r<l?-1:1;let w=s.x+c*u;for(;Math.abs(w-s.x)<130&&this.ground(w,e)<s.y+24;)w+=c*4;const m=3+Math.floor(a()*3);for(let f=0;f<m;f++){const v=this.stones.find(C=>!C.on);if(!v)break;const y=w+c*a()*8,d=e+(a()-.5)*34,x=1.3+a()**2*3,S=this.ground(y,d)+x,b=f?(a()-.5)*34:(a()-.5)*6;Object.assign(v,{on:!0,s:d,x:y,y:S,r:x,age:0,vs:0,vx:Math.max(-46,Math.min(46,(s.x+b-y)/Mt)),vy:Math.min(19,(Math.max(s.y,this.ground(s.x,d)+11)-S)/Mt+.5*Ht*Mt)}),i.push({kind:"break",s:d,x:y,y:S,r:x})}}}for(const e of this.stones){if(!e.on)continue;if(e.age+=t,e.vy-=Ht*t,e.s+=e.vs*t,e.x+=e.vx*t,e.y+=e.vy*t,e.s<s.s-40||e.age>8){e.on=!1;continue}const r=this.ground(e.x,e.s);if(r<.4&&e.y<0)e.on=!1,i.push({kind:"splash",s:e.s,x:e.x,y:0,r:e.r});else if(r>=.4&&e.y<r+e.r*.6&&e.age>.15){const l=(this.ground(e.x+2,e.s)-this.ground(e.x-2,e.s))/4,u=Math.hypot(l,1),c=(-e.vx*l+e.vy)/u;e.y=r+e.r*.6,c<0&&(e.vx=(e.vx+1.4*c*l/u)*.9,e.vy=(e.vy-1.4*c/u)*.9,c<-7&&i.push({kind:"bounce",s:e.s,x:e.x,y:r,r:e.r}))}}return i}hit(t,s,o,n){return this.stones.find(a=>a.on&&a.s>t-a.r-3&&a.s<s+a.r+3&&Math.hypot(a.x-o,a.y-n)<a.r+2.3)}}function N(h,t,s=0,o=0){const n=h.index?h.toNonIndexed():h;n.deleteAttribute("uv");const a=n.attributes.position.count,i=new at(t),e=new Float32Array(a*3),r=new Float32Array(a*2);for(let l=0;l<a;l++)e.set([i.r,i.g,i.b],l*3),r.set([s,o],l*2);return n.setAttribute("color",new q(e,3)),n.setAttribute("mat",new q(r,2)),n}const L=(h,t,s,o,n,a,i,e=0,r=0)=>N(new $t(h,t,s).translate(o,n,a),i,e,r),Ne=h=>{const t=h.clone().applyMatrix4(new ut().makeScale(-1,1,1));for(const s of Object.keys(t.attributes)){const o=t.attributes[s];for(let n=0;n<o.count;n+=3)for(let a=0;a<o.itemSize;a++){const i=o.getComponent(n+1,a);o.setComponent(n+1,a,o.getComponent(n+2,a)),o.setComponent(n+2,a,i)}}return t};function bt(h,t=28){const s=[],o=[],n=(e,r)=>{const l=e*(h.length-1),u=Math.min(h.length-2,Math.floor(l)),c=l-u,[w,m,f,v]=[h[Math.max(0,u-1)],h[u],h[u+1],h[Math.min(h.length-1,u+2)]].map(y=>y[r]);return m+.5*c*(f-w+c*(2*w-5*m+4*f-v+c*(3*(m-f)+v-w)))},a=(h.length-1)*4;for(let e=0;e<=a;e++){const[r,l,u,c,w,m]=[0,1,2,3,4,5].map(f=>n(e/a,f));for(let f=0;f<t;f++){const v=f/t*Math.PI*2,y=Math.cos(v),d=Math.sin(v);if(s.push(l+Math.sign(y)*Math.abs(y)**(2/m)*Math.max(.005,c),u+Math.sign(d)*Math.abs(d)**(2/m)*Math.max(.005,w),r),e<a){const x=e*t+f,S=e*t+(f+1)%t;o.push(x,S,x+t,S,S+t,x+t)}}}const i=new K;return i.setAttribute("position",new dt(s,3)),i.setIndex(o),i.computeVertexNormals(),i}function tt(h){const t=[[0,0],[.04,.55],[.16,.95],[.38,1],[.68,.6],[1,.03]],s=[...t.map(([r,l])=>[r,l]),...t.slice(1).reverse().map(([r,l])=>[r,-l])],o=[],n=[];h.forEach(([r,l,u,c],w)=>{for(const[m,f]of s)o.push(r,f*c*.5,l+(u-l)*m);w&&s.forEach((m,f)=>{const v=(f+1)%s.length,y=(w-1)*s.length,d=w*s.length;n.push(y+f,d+f,y+v,y+v,d+f,d+v)})});const a=(h.length-1)*s.length;for(let r=1;r<s.length-1;r++)n.push(a,a+r+1,a+r);const i=new K;i.setAttribute("position",new dt(o,3)),i.setIndex(n);const e=i.toNonIndexed();return e.computeVertexNormals(),e}const Ie=h=>{const t=h.index?h.toNonIndexed():h;for(const o of["position","normal"]){const n=t.attributes[o];for(let a=0;a<n.count;a+=3)for(let i=0;i<3;i++){const e=n.getComponent(a+1,i);n.setComponent(a+1,i,n.getComponent(a+2,i)),n.setComponent(a+2,i,e)}}const s=t.attributes.normal;for(let o=0;o<s.count;o++)s.setXYZ(o,-s.getX(o),-s.getY(o),-s.getZ(o));return t},Y={x:.98,y:.02,z:5.35},vt={x:5,y:.05,z:2.6},ee=h=>h.rotateZ(Math.PI/2-.33).translate(1.42,.4,0);function _e(){const h="#565d68",t="#454b55",s="#17191c",o="#d8391f",n=[];n.push(N(bt([[-8,0,-.1,.01,.01,2],[-7.3,0,-.08,.17,.16,2],[-6.2,0,-.03,.38,.36,2],[-4.9,0,.04,.58,.55,2.1],[-3.4,0,.12,.72,.7,2.3],[-1.6,0,.12,.88,.68,2.5],[.4,0,.1,1.05,.56,2.6],[2.6,0,.06,1,.44,2.5],[4.4,0,.04,.62,.26,2.3],[5.7,0,.04,.3,.07,2]]),h,.5)),n.push(N(bt([[-3.4,0,.62,.3,.3,2],[-2.2,0,.72,.4,.36,2],[-.4,0,.62,.42,.28,2],[2.4,0,.42,.3,.16,2],[4.2,0,.26,.1,.05,2]],16),h,.5)),n.push(N(bt([[-5.9,0,.32,.02,.02,2],[-5.3,0,.52,.27,.26,2],[-4.4,0,.7,.38,.42,2],[-3.4,0,.74,.39,.42,2],[-2.3,0,.72,.3,.3,2]],20),"#1b150c",1));for(const l of[-4.95,-3.5])n.push(N(new re(.4,.028,5,18,Math.PI).scale(1,1.05,1.4).translate(0,l<-4?.6:.74,l),s,.4));n.push(N(new Pt(.018,.03,.9,6).rotateX(Math.PI/2).translate(0,-.1,-8.35),"#8a8d92",.6));const a=[];a.push(N(bt([[-2.5,1.06,-.12,.42,.5,5],[-1.4,1.06,-.1,.48,.55,4.5],[.4,1.04,-.06,.6,.6,3.2],[2.4,1,-.01,.68,.64,2.4],[4,.98,.02,.66,.65,2],[4.5,.98,.02,.63,.63,2]]),t,.5)),a.push(L(.78,.92,.04,1.06,-.12,-2.49,"#08090a"));const i=18;for(let l=0;l<i;l++){const u=l/i*Math.PI*2,c=(w,m,f,v,y,d)=>a.push(N(new $t(w,.045,m).rotateX(d).translate(0,f,y).rotateZ(u).translate(Y.x,Y.y,0),v,.55));c(.205,.55,.625,l%2?"#2f3033":"#26272a",4.7,.1),c(.185,.6,.56,l%2?"#4a4038":"#393129",5.2,.2)}a.push(N(Ie(new Pt(.5,.55,1,24,1,!0).rotateX(Math.PI/2).translate(Y.x,Y.y,4.95)),"#a83408",0,.55)),[[.55,"#7a1d04",.8],[.5,"#b93a08",.9],[.45,"#e0560f",1],[.4,"#f27a22",1.1],[.35,"#e8691a",1.2],[.3,"#ff9c45",1.3],[.24,"#ffba70",1.5],[.17,"#ffd9a6",1.8],[.1,"#fff0d8",2.2]].forEach(([l,u,c],w)=>a.push(N(new le(l,24).translate(Y.x,Y.y,4.5+w*.012),u,0,c))),a.push(N(tt([[.5,-4.4,.5,.1],[.95,-3.1,.5,.12],[1.5,-1.5,.8,.14]]),h,.5)),a.push(N(tt([[1.1,-1.7,3.1,.3],[2.6,-.1,3,.2],[4.1,1.45,2.95,.12]]),h,.5)),a.push(N(tt([[4.1,1.45,2.95,.125],[4.45,1.82,2.94,.11]]),o,.45),N(tt([[4.45,1.82,2.94,.11],[5,2.4,2.92,.07]]),h,.5)),a.push(N(tt([[1.45,3.7,5.7,.14],[3.35,5.35,6.3,.06]]),t,.5));const r=(l,u,c,w=0)=>{const m=f=>[f,1.9+f*.98,4.75+f*.36,.15-f*.035+w];a.push(N(ee(tt([m(l),m(u)])),c,.5))};r(0,1.55,t),r(1.55,1.82,o),r(1.82,1.95,"#e9e6dd"),r(1.95,2.2,"#1f3f8c"),r(2.2,2.65,t),a.push(N(new pt(.07,8,6).translate(vt.x,vt.y,2.6),"#8dffc0",0,2.4));for(const l of a)n.push(l,Ne(Q(l)));return xt(n.map(Q))}function qt(h){const t=new st(1.5,.56),s=t.attributes.position;for(let o=0;o<s.count;o++)s.setXYZ(o,.95+s.getY(o),.13,4.3+(h?1:-1)*s.getX(o));return ee(t),t}function Be(h,t,s){const o=new Pt(1,1,1,40,34,!0),n=o.attributes.position,a=(i,e)=>Math.sin(i*3+s+e*.05)*.12+Math.sin(i*7+s*2.1-e*.09)*.07+(1-Math.abs(Math.sin(i*5.5+s*5+Math.sin(e*.16)*.7)))*.14+Math.sin(e*.55+i*2)*.03+Math.sin(e*.21+s)*.05;for(let i=0;i<n.count;i++){const e=n.getY(i)+.5,r=Math.round(Math.atan2(n.getZ(i),n.getX(i))/(Math.PI*2)*40)*(Math.PI*2/40),l=-6+e*(t+6),u=e>.82?Math.sqrt(Math.max(0,1-((e-.82)/.18)**2)):1,c=h*(1.18-.34*e+a(r,l))*u+.02;n.setXYZ(i,Math.cos(r)*c+Math.sin(e*3+s)*1.2,l+Math.sin(r*4+s)*2*e,Math.sin(r)*c)}return o.deleteAttribute("uv"),o.computeVertexNormals(),o}function Le(h){const t=new he(1,2),s=t.attributes.position,o=new O;for(let n=0;n<s.count;n++){o.fromBufferAttribute(s,n).normalize();let a=1.12+.07*Math.sin(o.x*7+h)*Math.sin(o.y*6+h*2);for(let i=0;i<7;i++){const e=h*3.1+i*2.4,r=1-(2*i+1)/7,l=Math.sqrt(1-r*r),u=o.x*Math.cos(e)*l+o.y*r+o.z*Math.sin(e)*l;u>.3&&(a=Math.min(a,(.74+.16*Math.sin(i*5+h))/u))}s.setXYZ(n,o.x*a*1.15,o.y*a,o.z*a*.95)}return t.deleteAttribute("uv"),t.computeVertexNormals(),t}function We(h,t){const n=[],a=[];for(let e=0;e<=44;e++){const r=-.16+e/44*(Math.PI+.32),l=Math.sin(r*5)*.9+Math.sin(r*11+1)*.6;for(let u=0;u<20;u++){const c=u/20*Math.PI*2,w=6.2+2.4*Math.abs(Math.cos(r))+Math.sin(c*3+r*7)*.7+(1-Math.abs(Math.sin(c*2.5+r*9)))*1.1,m=w+Math.cos(c)*w+(Math.cos(c)>0?l:0);if(n.push(Math.cos(r)*(h+m),Math.sin(r)*(t+m*.9),Math.sin(c)*w*.95),e<44){const f=e*20+u,v=e*20+(u+1)%20;a.push(f,f+20,v,v,f+20,v+20)}}}const i=new K;return i.setAttribute("position",new dt(n,3)),i.setIndex(a),i.computeVertexNormals(),i}function Q(h){const t=h.index?h.toNonIndexed():h;for(const s of Object.keys(t.attributes))["position","normal","color","mat"].includes(s)||t.deleteAttribute(s);return t}function Ge(){const h=new Zt([new Z(-3,0),new Z(3,0),new Z(0,2.1)]),t=new Kt(h,{depth:7,bevelEnabled:!1}).translate(0,0,-3.5).rotateY(Math.PI/2).translate(0,4,0),s=[L(5.6,1.8,4,0,.6,0,"#9a4a2a"),L(5.6,2.6,4,0,2.8,0,"#d9cbb0"),N(t,"#3a3b42"),L(1,1.7,.1,0,.8,2.03,"#3a2212"),L(6,.14,1.1,0,1.6,2.5,"#5a3a22"),L(6,.1,.08,0,2.3,3,"#5a3a22")];for(const o of[-2.9,-1,1,2.9])s.push(L(.12,3.9,.12,o,1.9,3,"#5a3a22"));for(const o of[-1.7,0,1.7])for(const n of[2.03,-2.03])s.push(L(.8,1,.1,o,2.9,n,"#ffbf66",0,1));for(const o of[-1,1])for(const n of[2.83,-2.83])s.push(L(.1,1,.8,n,2.9,o,"#ffbf66",0,1));return xt(s.map(Q))}function Ee(){const h=(t,s,o,n)=>N(new Jt(t,s,7).translate(0,o,0),n);return xt([L(.5,2,.5,0,.6,0,"#4b3020"),h(2,3.8,3,"#16331a"),h(1.55,3.4,5,"#1b3d1e"),h(1,3,7,"#234a25")].map(Q))}function Oe(){return xt([L(13,1.6,13,0,.4,0,"#e8e0cf"),L(10,1.4,10,0,1.8,0,"#f2ecdf"),N(new pt(4.4,20,10,0,Math.PI*2,0,Math.PI/2).translate(0,2.4,0),"#ffffff",.1),L(2.4,1.8,2.4,0,7.4,0,"#e8b32a",.4),N(new Jt(1.5,5,10).translate(0,10.8,0),"#f0be3a",.6),N(new pt(.4,8,6).translate(0,13.5,0),"#ffd76a",.6,.4)].map(Q))}function je(h){const t=[],s=h/2,o=r=>40+9*(r/s)**2,n=r=>45+24*(r/s)**2,a=(r,l,u,c)=>t.push(N(new ue(new ce(Array.from({length:15},(w,m)=>new O(-s+m*h/14,r(-s+m*h/14),l))),40,u,5),c,.2));for(const r of[-1.3,1.3]){a(n,r,.2,"#3c3f45"),a(o,r,.16,"#3c3f45");for(const l of[-s,s])t.push(L(1.6,74,1.6,l,35,r*1.6,"#8d3a24"))}for(const r of[-s,s])t.push(L(1.6,1.6,6,r,71,0,"#8d3a24"));const i=60,e=["#2f62c9","#f4f1e6","#c9252f","#2c8a43","#efc12f"];for(let r=0;r<i;r++){const l=-s+(r+.5)*h/i;t.push(L(h/i-.25,.18,2.6,l,o(l),0,"#9a7448")),t.push(L(.09,n(l)-o(l),.09,l,(n(l)+o(l))/2,1.3,"#55585e")),t.push(L(1.25,1.5,.05,l,n(l)-.95,-1.3,e[r%5]))}return xt(t.map(Q))}function He(){const h=new Zt;for(let t=0;t<10;t++){const s=t%2?.62:1.4,o=t/10*Math.PI*2+Math.PI/2;t?h.lineTo(Math.cos(o)*s,Math.sin(o)*s):h.moveTo(Math.cos(o)*s,Math.sin(o)*s)}return Q(N(new Kt(h,{depth:.35,bevelEnabled:!0,bevelSize:.12,bevelThickness:.14,bevelSegments:1}).translate(0,0,-.17),"#e8930c",.7,.3))}const J=`
uniform float uTime;
uniform vec3 uSun, uSunCol, uTop, uHor, uGround;
uniform float uHaze, uFlash, uStorm, uRain, uNight;
uniform vec3 uBolt; // where lightning strikes
uniform vec4 uLamp; // the aircraft's landing light: where it is, how strong
uniform sampler2D uNoise;
const vec3 LAMP = vec3(2.3, 2.1, 1.75);
float lamp(vec3 p, vec3 n) {
  if (uLamp.w <= 0.0) return 0.0;
  vec3 t = p - uLamp.xyz;
  float d = length(t);
  t /= d;
  return uLamp.w * smoothstep(0.88, 0.985, -t.z) * max(dot(n, -t), 0.12) * exp(-d * 0.008);
}
// Lightning lights the side of things that faces it.
float struck(vec3 p, vec3 n) { return uFlash * (0.35 + 1.5 * max(dot(n, normalize(uBolt - p)), 0.0)); }
vec3 skyBase(vec3 r) {
  float e = max(r.y, 0.0);
  vec3 c = mix(uHor, uTop, 1.0 - exp(-e * 3.2));
  float s = max(dot(r, uSun), 0.0);
  return c + uSunCol * (pow(s, 5.0) * 0.16 + pow(s, 40.0) * 0.35) + vec3(0.5, 0.56, 0.75) * uFlash * (0.1 + 1.3 * pow(max(dot(r, normalize(uBolt - cameraPosition)), 0.0), 7.0));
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
  vec3 air = uHor * 0.92 + uSunCol * (pow(g, 9.0) * 0.32 + pow(g, 2.0) * 0.035) + vec3(0.4, 0.45, 0.62) * uFlash * (0.08 + 0.55 * pow(max(dot(r, normalize(uBolt - cameraPosition)), 0.0), 5.0));
  return mix(c, air, clamp(f, 0.0, 1.0));
}
`,se=`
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
  vec3 amb = mix(uGround, uTop * 0.75 + uHor * 0.3, bn.y * 0.5 + 0.5) + uHor * 0.12 + vec3(0.7, 0.78, 1.0) * struck(p, bn);
  vec3 c = col * (uSunCol * l + amb * ao + LAMP * lamp(p, bn));
  vec3 v = normalize(p - cameraPosition);
  vec3 r = reflect(v, bn);
  float f = pow(1.0 - max(dot(bn, -v), 0.0), 4.0);
  return c + wet * (skyBase(vec3(r.x, abs(r.y), r.z)) * f * 0.35 * ao + uSunCol * pow(max(dot(r, uSun), 0.0), 30.0) * 0.35 * sun);
}
`,qe=`
attribute vec3 info; // hollow (0 deep gully .. 1 crest), metres from the river bank, sun (0 in shadow .. 1)
varying vec3 vP, vN, vI;
void main() {
  vP = position; vN = normal; vI = info;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}`,Ye=`
${J}
${se}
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
}`,oe=`
varying vec3 vP, vN, vL;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vP = w.xyz; vN = mat3(modelMatrix) * normal; vL = position;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,ae=`
${J}
${se}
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
}`,Xe=oe.replace("vL = position;","vL = position * length(modelMatrix[0].xyz) * 2.2 + modelMatrix[1].w + 60.0;"),Ve=ae.replace("rockAt(vP, n,","rockAt(vL, n,"),Ze=`
attribute vec4 look; // size in metres, how strong, 0 dust .. 1 spray .. 2 spark, a random number
uniform float uPx;
varying vec4 vK;
void main() {
  vK = look;
  vec4 p = viewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
  gl_PointSize = look.y <= 0.0 ? 0.0 : min(look.z > 1.5 ? 26.0 : 420.0, look.x * uPx / max(1.0, -p.z));
}`,Ke=`
uniform vec3 uHor, uTop, uSunCol, uRockB;
uniform sampler2D uNoise;
varying vec4 vK;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d = dot(q, q);
  if (d > 1.0) discard;
  float n = texture2D(uNoise, gl_PointCoord * 0.35 + vK.w).b;
  vec3 air = uHor * 0.7 + uTop * 0.3 + uSunCol * 0.18;
  if (vK.z > 1.5) gl_FragColor = vec4(vec3(5.0, 2.4, 0.7) * vK.y, (1.0 - d) * vK.y);
  else gl_FragColor = vec4(air * (vK.z > 0.5 ? vec3(1.15) : uRockB * 1.5 + 0.1), smoothstep(1.0, 0.1, d + (n - 0.5) * 1.1) * vK.y);
}`,Je=`
varying vec3 vN, vD, vO;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vN = mat3(modelMatrix) * normal; vD = w.xyz - cameraPosition; vO = position;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,$e=`
uniform vec3 uCol;
uniform float uTime, uAmt;
varying vec3 vN, vD, vO;
void main() {
  float f = 1.0 - abs(dot(normalize(vN), normalize(vD)));
  float band = 0.75 + 0.25 * sin(vO.y * 5.0 + vO.x * 3.0 - uTime * 3.0);
  gl_FragColor = vec4(uCol * (pow(f, 3.0) * 1.1 * band + 0.02), 1.0) * uAmt;
}`,Qe=`
attribute vec2 bed; // height of the ground under the water (above 0: a shore), sun (0 in shadow .. 1)
varying vec3 vP;
varying vec2 vB;
void main() {
  vP = position; vB = bed;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}`,ts=`
${J}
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
  col += (uShallow * 0.5 + foam * 0.4) * LAMP * lamp(vP, n);
  if (uRain > 0.01 && d < 110.0) {
    // Every drop that lands sends out a ring.
    float hit = 0.0;
    for (int i = 0; i < 2; i++) {
      vec2 g = p * (i == 0 ? 0.5 : 0.83) + float(i) * 7.3;
      vec2 id = floor(g);
      float h = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453);
      float life = fract(uTime * (1.2 + h) + h * 9.0);
      float e = length(fract(g) - 0.3 - 0.4 * vec2(fract(h * 71.0), fract(h * 137.0)));
      hit += smoothstep(0.07, 0.0, abs(e - life * 0.32)) * (1.0 - life) + smoothstep(0.09, 0.0, e) * smoothstep(0.25, 0.0, life) * 1.5;
    }
    col += (uHor * 1.1 + uTop * 0.5 + LAMP * lamp(vP, n) * 0.4) * hit * uRain * 0.55 * exp(-d * 0.028);
  }
  // The aircraft's own dark shape on the water.
  col *= 1.0 - 0.35 * uJet.w * smoothstep(1.0, 0.2, length(vec2(q.x * 0.2, (q.y + 1.0) * 0.16)));
  gl_FragColor = vec4(haze(col, vP), 1.0);
}`,es=`
varying vec3 vR;
void main() {
  vR = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}`,ss=`
${J}
uniform vec3 uSnowCol, uRockA;
uniform float uCover;
varying vec3 vR;
void main() {
  vec3 r = normalize(vR);
  vec3 col = skyBase(r);
  float s = max(dot(r, uSun), 0.0);
  col += uSunCol * smoothstep(0.99935, 0.9997, s) * 14.0 * (1.0 - uStorm) * (1.0 - uNight);
  if (uNight > 0.0) {
    // The moon with its grey seas, and stars that twinkle a little.
    float open = (1.0 - uStorm) * uNight;
    col = mix(col, vec3(1.5, 1.52, 1.45) * (0.55 + 0.6 * texture2D(uNoise, (r.xy - uSun.xy) * 9.0).b), smoothstep(0.99905, 0.9992, s) * open);
    vec2 g = vec2(atan(r.x, -r.z) * 60.0, r.y * 75.0);
    vec2 id = floor(g);
    float h = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453);
    vec2 o = fract(g) - 0.25 - 0.5 * vec2(fract(h * 71.0), fract(h * 137.0));
    col += vec3(0.85, 0.92, 1.1) * smoothstep(0.16, 0.0, length(o)) * step(0.8, h) * fract(h * 311.0) * (0.8 + 0.2 * sin(uTime * 2.0 + h * 90.0)) * smoothstep(0.05, 0.35, r.y) * open * 1.6;
  }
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
}`,os=`
precision highp sampler3D;
${J}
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
      vec3 c = uSunCol * sun * ph * powder * 0.62 + (uTop * 0.55 + uHor * 0.5) * (0.55 + 0.45 * smoothstep(30.0, 190.0, p.y)) + vec3(0.8, 0.86, 1.1) * uFlash * (0.2 + 2.4 * exp(-distance(p, uBolt) * 0.0075)) + LAMP * lamp(p, vec3(0.0, 0.0, 1.0)) * 0.07;
      float gone = exp(-d * dt * 0.045);
      sum += left * (1.0 - gone) * haze(c, p);
      left *= gone;
    }
  }
  gl_FragColor = vec4(sum, 1.0 - left);
}`,as=`
uniform sampler2D uTex;
uniform vec2 uDir;
varying vec2 vU;
void main() {
  vec4 c = texture2D(uTex, vU) * 0.28;
  c += (texture2D(uTex, vU + uDir) + texture2D(uTex, vU - uDir) + texture2D(uTex, vU + uDir * vec2(1.0, -1.0)) + texture2D(uTex, vU + uDir * vec2(-1.0, 1.0))) * 0.12;
  c += (texture2D(uTex, vU + uDir * vec2(1.7, 0.0)) + texture2D(uTex, vU - uDir * vec2(1.7, 0.0)) + texture2D(uTex, vU + uDir * vec2(0.0, 1.7)) + texture2D(uTex, vU - uDir * vec2(0.0, 1.7))) * 0.06;
  gl_FragColor = c;
}`,ns=`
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
}`,is=`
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
}`,rs=`
${J}
uniform float uGlow, uLit;
varying vec3 vP, vN, vC;
varying vec2 vM;
void main() {
  vec3 n = normalize(vN);
  vec3 v = normalize(vP - cameraPosition);
  vec3 r = reflect(v, n);
  float l = max(dot(n, uSun), 0.0);
  vec3 col = vC * (uSunCol * l * uLit + mix(uGround, uTop * 0.8 + uHor * 0.35, n.y * 0.5 + 0.5) + vec3(0.6, 0.66, 0.85) * struck(vP, n) + LAMP * lamp(vP, n));
  float f = vM.x * (0.08 + 0.92 * pow(1.0 - max(dot(n, -v), 0.0), 4.0));
  vec3 env = mix(uGround + uHor * 0.25, skyBase(vec3(r.x, abs(r.y), r.z)), smoothstep(-0.15, 0.2, r.y));
  col = mix(col, env, f * 0.7) + uSunCol * vM.x * pow(max(dot(r, uSun), 0.0), 45.0) * 0.8;
  col = haze(col, vP) + vC * vM.y * uGlow;
  gl_FragColor = vec4(col, 1.0);
}`,ls=`
attribute vec3 color;
attribute vec2 mat;
varying vec3 vP, vN, vC, vO, vM3;
varying vec2 vM;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vP = w.xyz; vN = mat3(modelMatrix) * normal; vC = color; vM = mat; vO = position; vM3 = normal;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,hs=`
${J}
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
  vec3 amb = mix(uGround + uHor * 0.18, uTop * 0.8 + uHor * 0.4, n.y * 0.5 + 0.5) + vec3(0.7, 0.76, 0.95) * struck(vP, n);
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
}`,us=`
attribute vec2 age; // 0 at the wing .. 1 where it fades, which side
varying vec2 vA;
varying vec3 vP;
void main() { vA = age; vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,cs=`
${J}
uniform vec3 uTint[2];
uniform float uStrong;
varying vec2 vA;
varying vec3 vP;
void main() {
  vec3 c = vA.y < 0.0 ? uTint[0] : uTint[1];
  gl_FragColor = vec4(c * (uSunCol * 0.3 + uTop * 0.6 + uHor * 0.5), pow(clamp(1.0 - vA.x, 0.0, 1.0), 1.5) * smoothstep(0.0, 0.04, vA.x) * uStrong);
}`,fs=`
attribute vec3 drop;
uniform float uTime, uRain;
uniform vec3 uFall;
varying float vA, vY;
void main() {
  vec3 box = vec3(34.0, 26.0, 46.0);
  vec3 o = cameraPosition + vec3(0.0, 0.0, -20.0);
  float k = fract(drop.x * 91.0);
  vec3 p = o + mod(drop * box + uFall * uTime * (0.85 + 0.3 * k) - o, box) - box * 0.5;
  vec3 dir = normalize(uFall + vec3(0.0, 0.0, 34.0));
  vec3 side = normalize(cross(dir, p - cameraPosition));
  p += dir * position.y * (1.1 + 1.7 * k) + side * position.x * (0.012 + 0.016 * fract(drop.y * 37.0));
  float d = distance(p, cameraPosition);
  vA = smoothstep(2.0, 6.0, d) * smoothstep(34.0, 18.0, d) * step(fract(drop.y * 57.0), uRain) * (0.55 + 0.45 * k);
  vY = position.y + 0.5;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,ms=`
uniform vec3 uHor, uTop;
uniform float uFlash;
uniform vec4 uLamp;
varying float vA, vY;
// Thin at both ends, brightest near the lower one, like a drop caught by a camera.
void main() { gl_FragColor = vec4((uHor + uTop) * 1.05 + uFlash * 0.7 + uLamp.w * 0.16, vA * 0.44 * smoothstep(0.0, 0.25, vY) * smoothstep(1.0, 0.35, vY)); }`,vs=`
attribute vec2 edge; // across the thread -1..1, how strong this branch is
varying vec2 vE;
void main() { vE = edge; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ps=`
uniform float uFlash;
varying vec2 vE;
void main() {
  float e = abs(vE.x);
  float on = min(uFlash * 3.0, 1.8);
  gl_FragColor = vec4((vec3(9.0, 9.6, 12.0) * smoothstep(0.2, 0.07, e) + vec3(0.55, 0.7, 1.7) * pow(1.0 - e, 2.5)) * vE.y * on, 1.0);
}`,Yt=`
varying vec2 vU;
void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ds=`
uniform float uTime, uPower;
varying vec2 vU;
void main() {
  // At the thin end smoothing can carry v just past 1; a power of a negative number draws black specks.
  float v1 = clamp(1.0 - vU.y, 0.0, 1.0);
  float knots = 0.6 + 0.4 * pow(0.5 + 0.5 * cos(vU.y * 25.0), 3.0);
  float a = pow(v1, 1.8) * knots * (0.9 + 0.1 * sin(uTime * 61.0 + vU.y * 9.0));
  gl_FragColor = vec4(mix(vec3(1.0, 0.3, 0.07), vec3(0.95, 0.75, 0.62), pow(v1, 2.5)) * a * (0.35 + 1.7 * uPower), a);
}`,xs=`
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
}`,It=`
varying vec2 vU;
void main() { vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,gs=`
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
}`,ws=`
uniform sampler2D uTex, uBloom, uRays;
uniform vec2 uMid, uSunAt;
uniform float uBlur, uGlowAmt, uWhite, uWarm, uAspect, uRayAmt, uDrops, uTime, uShade, uRain;
uniform vec3 uWhiteCol, uSunCol;
uniform sampler2D uNoise;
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
  if (uRain > 0.01) {
    // Farther rain runs together into falling veils.
    vec2 u = (vU - 0.5) * vec2(uAspect, 1.0);
    u.x += u.y * 0.14;
    float veil = smoothstep(0.55, 0.85, texture2D(uNoise, vec2(u.x * 1.9, u.y * 0.09 + uTime * 0.9)).a) + 0.7 * smoothstep(0.55, 0.85, texture2D(uNoise, vec2(u.x * 3.1 + 0.4, u.y * 0.14 + uTime * 1.4)).a);
    c += uWhiteCol * veil * 0.16 * uRain;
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
}`,mt=(h,t)=>{const s=h*Math.PI/180,o=t*Math.PI/180;return new O(Math.sin(s)*Math.cos(o),Math.sin(o),-Math.cos(s)*Math.cos(o))},M=(h,t=1)=>new at(h).multiplyScalar(t),ys={morning:{sun:mt(-52,30),sunCol:M("#fff0d2",3),top:M("#3b7cc4",.72),hor:M("#b4d2e6",.7),ground:M("#4c5a40",.25),haze:85e-5,warm:.2,glow:0},day:{sun:mt(44,44),sunCol:M("#fff6e6",3.1),top:M("#2f6db8",.7),hor:M("#aecbe2",.68),ground:M("#4a5144",.25),haze:75e-5,warm:0,glow:0},gold:{sun:mt(-30,17),sunCol:M("#ffc27c",3),top:M("#4a74ac",.55),hor:M("#e3b489",.58),ground:M("#5c4430",.25),haze:9e-4,warm:.7,glow:.5},sunset:{sun:mt(11,10),sunCol:M("#ff8b48",2.9),top:M("#5d5f92",.4),hor:M("#dd9474",.5),ground:M("#4a3230",.22),haze:.00105,warm:1,glow:2.4}},Ms={sun:mt(9,21),sunCol:M("#a9c4f2",.5),top:M("#1c2f5c",.55),hor:M("#3d5480",.42),ground:M("#141c28",.4),haze:9e-4,warm:0,glow:3},bs={sunCol:M("#8fa2c0",.2),top:M("#1d2738",.5),hor:M("#364356",.42),ground:M("#10151c",.4),haze:.0013},Ss={sunCol:M("#d3dae2",.8),top:M("#4d5c70",.62),hor:M("#8797a6",.52),ground:M("#30383a",.4),haze:.0016},V=110,lt=13,$=132,G=30,ks=480,St=7.5,kt=17;function As(){const t=e=>{const r=new Float32Array(65536);let l=e;const u=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(let m=4,f=1;m<=128;m*=2,f*=.55){const v=Float32Array.from({length:m*m},u),y=m/256;for(let d=0;d<256;d++)for(let x=0;x<256;x++){const S=Math.floor(x*y),b=Math.floor(d*y),C=x*y-S,U=d*y-b,k=C*C*(3-2*C),A=U*U*(3-2*U),F=(S+1)%m,p=(b+1)%m;r[d*256+x]+=f*((v[b*m+S]*(1-k)+v[b*m+F]*k)*(1-A)+(v[p*m+S]*(1-k)+v[p*m+F]*k)*A)}}let c=1/0,w=-1/0;for(const m of r)c=Math.min(c,m),w=Math.max(w,m);return r.map(m=>(m-c)/(w-c))},s=t(77),o=t(991),n=new Uint8Array(256*256*4),a=e=>Math.max(0,Math.min(255,Math.round(e*255)));for(let e=0;e<256;e++)for(let r=0;r<256;r++){const l=e*256+r;n[l*4]=a(.5+(s[l]-s[e*256+(r+1)%256])*5),n[l*4+1]=a(.5+(s[l]-s[(e+1)%256*256+r])*5),n[l*4+2]=a(s[l]),n[l*4+3]=a(o[l])}const i=new Qt(n,256,256);return i.wrapS=i.wrapT=Lt,i.magFilter=Wt,i.minFilter=te,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}function Cs(){const t=(e,r,l,u)=>{const c=new Float32Array(262144);let w=e;const m=()=>(w=Math.imul(w,1664525)+1013904223>>>0)/4294967296;for(let y=r,d=1;y<=128;y*=2,d*=l){const x=Float32Array.from({length:y*y},m),S=y/512;for(let b=0;b<512;b++){const C=Math.floor(b*S),U=b*S-C,k=U*U*(3-2*U),A=C*y,F=(C+1)%y*y;for(let p=0;p<512;p++){const T=Math.floor(p*S),D=p*S-T,W=D*D*(3-2*D),g=(T+1)%y,z=(x[A+T]*(1-W)+x[A+g]*W)*(1-k)+(x[F+T]*(1-W)+x[F+g]*W)*k;c[b*512+p]+=d*(u?Math.min(1,Math.abs(z-.5)*3.2)**.6:z)}}}let f=1/0,v=-1/0;for(const y of c)f=Math.min(f,y),v=Math.max(v,y);return c.map(y=>(y-f)/(v-f))},s=t(4242,4,.62,!0),o=t(99,4,.6,!1),n=new Uint8Array(512*512*4),a=e=>Math.max(0,Math.min(255,Math.round(e*255)));for(let e=0;e<512;e++)for(let r=0;r<512;r++){const l=e*512+r;n[l*4]=a(.5+(s[l]-s[e*512+(r+1)%512])*3.6),n[l*4+1]=a(.5+(s[l]-s[(e+1)%512*512+r])*3.6),n[l*4+2]=a(s[l]),n[l*4+3]=a(o[l])}const i=new Qt(n,512,512);return i.wrapS=i.wrapT=Lt,i.magFilter=Wt,i.minFilter=te,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}function Ts(){const t=new Float32Array(110592);let s=31337;const o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(const[e,r]of[[4,1],[8,.55],[16,.3]]){const l=Float32Array.from({length:e**3},o),u=e/48,c=Array.from({length:48},(m,f)=>{const v=Math.floor(f*u),y=f*u-v;return[v,(v+1)%e,y*y*(3-2*y)]});let w=0;for(const[m,f,v]of c)for(const[y,d,x]of c)for(const[S,b,C]of c){const U=(k,A)=>{const F=(k*e+A)*e;return l[F+S]*(1-C)+l[F+b]*C};t[w++]+=r*((U(m,y)*(1-x)+U(m,d)*x)*(1-v)+(U(f,y)*(1-x)+U(f,d)*x)*v)}}let n=1/0,a=-1/0;for(const e of t)n=Math.min(n,e),a=Math.max(a,e);const i=new Ce(Uint8Array.from(t,e=>(e-n)/(a-n)*255),48,48,48);return i.format=Te,i.minFilter=i.magFilter=Wt,i.wrapS=i.wrapT=i.wrapR=Lt,i.unpackAlignment=1,i.needsUpdate=!0,i}const et=46,At=150,ht=(h,t,s)=>h-Math.max(-s,Math.min(s,h*t)),Xt=new at(1,1,1),Vt=M("#ffd27a",1.9),Ps=h=>285+(h.base>3e3?60:0);function zs(){const h=document.createElement("canvas");h.width=256,h.height=96;const t=h.getContext("2d");t.fillStyle="#e8e6df",t.textAlign="center",t.textBaseline="middle",t.font="800 66px 'Baloo 2', sans-serif",t.fillText("साथी ०१",128,54);const s=new _t(h);return s.anisotropy=4,s}class Rs{constructor(t,s,o,n=!1){this.canvas=t,this.m=s,this.calm=o,this.night=n,this.scene=new Ft,this.front=new Ft,this.cam=new fe(62,1,.5,2600),this.chunks=[],this.bridges=[],this.starAt=[],this.puffs=[],this.rocks=[],this.past=[],this.tint=[new at(1,1,1),new at(1,1,1)],this.nextBolt=1.5+Math.random()*4,this.bright=1,this.again=0,this.wetness=0,this.boltAge=9,this.storm=0,this.light=1,this.planes=[],this.friendIn=[0,0],this.gate=new Dt,this.rings=[],this.gateS=0,this.gateY=0,this.flame={value:0},this.small=[],this.quad=new B(new st(2,2)),this.quadCam=new me(-1,1,1,-1,0,1),this.quadScene=new Ft,this.stoneMesh=[],this.puff=Array.from({length:At},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,size:1,age:9,life:1,kind:0})),this.nextPuff=0,this.gifts=[],this.frames=0,this.job=null,this.w=1,this.h=1,this.white=0,this.aim=0,this.lift=0,this.slow=[],this.scale=1,this.dead=!1,this.off=0,this.r=new ve({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.r.outputColorSpace=pe,this.r.autoClear=!1,this.r.setPixelRatio(1),this.tier=2;const a=n?Ms:ys[s.light];this.fair=a,this.valley={seed:s.seed,relief:Ps(s)},this.falls=new Ue(this.valley);const i=As();this.U={uTime:{value:0},uSun:{value:a.sun},uSunCol:{value:a.sunCol.clone()},uTop:{value:a.top.clone()},uHor:{value:a.hor.clone()},uGround:{value:a.ground.clone()},uFlash:{value:0},uRain:{value:0},uNight:{value:n?1:0},uBolt:{value:new O(0,200,-900)},uLamp:{value:new Rt(0,0,0,n?1:0)},uStorm:{value:0},uWet:{value:0},uLit:{value:1},uPower:this.flame,uJet:{value:new Rt},uRock:{value:Cs()},uFall:{value:new O(3,-30,5)},uHaze:{value:a.haze},uNoise:{value:i},uSnow:{value:s.snow},uGreen:{value:s.green},uCover:{value:s.clouds},uGlow:{value:.35+a.glow},uRockA:{value:s.green<.2?M("#6b4029"):M("#3b3a3c")},uRockB:{value:s.green<.2?M("#c99566"):M("#a69c90")},uGrass:{value:M(s.green>.7?"#3f5f2a":"#5d6536")},uSnowCol:{value:M("#f4f8ff",.95)},uDeep:{value:s.base>2800?M("#06434f"):M("#07394a")},uShallow:{value:M("#3f9a94")},uWall:{value:new at().copy(s.green<.2?M("#8a5a3c"):M("#5f6a52")).multiply(a.sunCol.clone().multiplyScalar(.22).add(a.top.clone().multiplyScalar(.55)))}},this.wall=this.U.uWall.value.clone();const e=(k,A,F={})=>new j({vertexShader:k,fragmentShader:A,uniforms:this.U,...F}),r=new B(new pt(10,48,32),e(es,ss,{side:Se,depthWrite:!1,depthFunc:be}));r.frustumCulled=!1,r.renderOrder=1,this.scene.add(r);const l=e(qe,Ye),u=e(Qe,ts),c=this.gridIndex($,G),w=this.gridIndex(16,10);for(let k=0;k<lt;k++){const A=new B(this.grid($,G,c,{normal:3,info:3}),l),F=new B(this.grid(16,10,w,{bed:2}),u);this.chunks.push({i:-99,land:A,water:F}),this.scene.add(A,F)}const m=e(is,rs),f=(k,A,F=m)=>{const p=new ke(k,F,A);return p.frustumCulled=!1,this.scene.add(p),p};this.houses=f(Ge(),lt*8),this.pines=f(Ee(),lt*34),this.stupas=f(Oe(),lt);const v=je(190);for(let k=0;k<2;k++){const A=new B(v,m);A.frustumCulled=!1,this.bridges.push(A),this.scene.add(A)}this.stars=f(He(),24),this.makeRocks(e(oe,ae));for(let k=0;k<6;k++)this.puffs.push({s:260+k*200,x:(Math.random()-.5)*60,y:26+Math.random()*26,r:15+Math.random()*9});this.makeGate();const y=e(ls,hs,{transparent:!0}),d=_e(),x=new Pt(.42,.05,4.2,16,1,!0).rotateX(-Math.PI/2).translate(0,0,2.1),S=x.attributes.uv;for(let k=0;k<S.count;k++)S.setY(k,1-S.getY(k));const b=new j({vertexShader:Yt,fragmentShader:ds,uniforms:{uTime:this.U.uTime,uPower:this.flame},transparent:!0,depthWrite:!1,blending:Ut,side:nt});this.markMat=new Nt({map:zs(),transparent:!0,depthWrite:!1,side:nt,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});const C=[qt(!0),qt(!1)];for(let k=0;k<3;k++){const A=new Dt,F=new B(d,y);F.renderOrder=10,A.add(F),C.forEach((p,T)=>{const D=new B(p,this.markMat);T&&(D.scale.x=-1),D.renderOrder=11,A.add(D)});for(const p of[-.98,Y.x]){const T=new B(x,b);T.position.set(p,Y.y,Y.z-.2),T.renderOrder=12,A.add(T)}A.rotation.order="YXZ",this.planes.push(A),this.front.add(A)}this.makeTrail(),this.makeStones(e(Xe,Ve)),this.makeGifts(),this.makeRain(e(fs,ms,{transparent:!0,depthWrite:!1}));const U=(k,A,F={})=>new j({vertexShader:It,fragmentShader:k,depthTest:!1,depthWrite:!1,uniforms:A,...F});this.fogMat=U(os,{...this.U,uFog:{value:Ts()},uDepth:{value:null},uInv:{value:new ut},uPuffs:{value:this.puffs.map(()=>new Rt)},uFrame:{value:0},uSteps:{value:24}}),this.layMat=U(as,{uTex:{value:null},uDir:{value:new Z}},{transparent:!0,premultipliedAlpha:!0}),this.rayMat=U(ns,{uTex:{value:null},uSunAt:{value:new Z}}),this.blurMat=new j({vertexShader:It,fragmentShader:gs,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:null},uDir:{value:new Z},uCut:{value:0}}}),this.endMat=new j({vertexShader:It,fragmentShader:ws,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:null},uBloom:{value:null},uMid:{value:new Z(.5,.5)},uBlur:{value:0},uGlowAmt:{value:0},uWhite:{value:0},uWarm:{value:a.warm},uAspect:{value:1},uRays:{value:null},uSunAt:{value:new Z},uRayAmt:{value:0},uDrops:{value:0},uRain:this.U.uRain,uNoise:this.U.uNoise,uShade:this.U.uStorm,uTime:this.U.uTime,uSunCol:this.U.uSunCol,uWhiteCol:{value:a.hor.clone().add(a.sunCol.clone().multiplyScalar(.12))}}}),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.resize();for(let k=0;k<lt;k++)for(const A of this.build(this.chunks[k],k-1));this.flush()}gridIndex(t,s){const o=[];for(let n=0;n<s;n++)for(let a=0;a<t;a++){const i=n*(t+1)+a;o.push(i,i+1,i+t+1,i+1,i+t+2,i+t+1)}return new q(new Uint16Array(o),1)}grid(t,s,o,n){const a=new K,i=(t+1)*(s+1);a.setIndex(o),a.setAttribute("position",new q(new Float32Array(i*3),3).setUsage(it));for(const[e,r]of Object.entries(n))a.setAttribute(e,new q(new Float32Array(i*r),r).setUsage(it));return a}sunAt(t,s,o){const n=this.U.uSun.value;let a=1;for(const i of[14,34,65,110,170,250,360]){const e=o-n.z*i,r=ot(t+n.x*i-P(e),e,this.valley,4)-(s+n.y*i);if(a=Math.min(a,.5-r/(6+i*.09)),a<=0)return 0}return Math.min(1,a)}*build(t,s){t.i=s;const o=s*V,n=g=>Math.sign(g)*ks*(.32*Math.abs(g)+.68*Math.abs(g)**2.1),a=$+3,i=new Float32Array(a*(G+3)),e=new Float32Array(a*(G+3));for(let g=-1;g<=G+1;g++){g%3===0&&(yield);for(let z=-1;z<=$+1;z++){const I=o+g/G*V,_=n(z/$*2-1),R=(g+1)*a+z+1;i[R]=ot(_,I,this.valley),e[R]=_+P(I)}}const r=$/3+1,l=new Float32Array(r*(G/3+1));for(let g=0;g<=G/3;g++){yield;for(let z=0;z<r;z++){const I=(g*3+1)*a+z*3+1;l[g*r+z]=this.sunAt(e[I],i[I]+2,o+g*3*V/G)}}const u=(g,z)=>{const I=Math.min(G/3-1,Math.floor(g/3)),_=Math.min(r-2,Math.floor(z/3)),R=g/3-I,H=z/3-_,E=I*r+_;return(l[E]*(1-H)+l[E+1]*H)*(1-R)+(l[E+r]*(1-H)+l[E+r+1]*H)*R};yield;const c=t.land.geometry.attributes.position,w=t.land.geometry.attributes.normal,m=t.land.geometry.attributes.info;let f=0;const v=V/G;for(let g=0;g<=G;g++){const z=o+g*v,I=Tt(z);for(let _=0;_<=$;_++,f++){const R=(g+1)*a+_+1,H=e[R+1]-e[R-1],E=(i[R+1]-i[R-1])/H,ne=(e[R+a]-e[R-a])/(2*v),Gt=(i[R+a]-i[R-a])/(2*v)-E*ne,zt=1/Math.hypot(E,1,Gt);c.setXYZ(f,e[R],i[R],-z),w.setXYZ(f,-E*zt,zt,Gt*zt);const ie=(i[R+1]+i[R-1]+i[R+a]+i[R-a])/4-i[R];m.setXYZ(f,Math.max(0,Math.min(1,.62-ie*(1.6/(1+H*.35)))),Math.abs(e[R]-P(z))-I,u(g,_))}}c.needsUpdate=w.needsUpdate=m.needsUpdate=!0,t.land.geometry.computeBoundingSphere();const y=t.water.geometry.attributes.position,d=t.water.geometry.attributes.bed;f=0;for(let g=0;g<=10;g++)for(let z=0;z<=16;z++,f++){const I=o+g/10*V,_=(z/16*2-1)*(Tt(I)+14);y.setXYZ(f,_+P(I),0,-I),d.setXY(f,ot(_,I,this.valley),z%2?0:this.sunAt(_+P(I),.5,I))}for(let g=1;g<f;g++)g%17%2&&d.setY(g,(d.getY(g-1)+d.getY(g+1))/2);y.needsUpdate=d.needsUpdate=!0,t.water.geometry.computeBoundingSphere();const x=this.chunks.indexOf(t);let S=s*7919+this.m.seed*104729+17>>>0;const b=()=>(S=Math.imul(S,1664525)+1013904223>>>0)/4294967296;b();const C=new ut,U=new Ae,k=new O(0,1,0),A=(g,z,I,_,R,H=.5)=>{const E=I*(Tt(_)+Math.abs(b())*1+this.off);U.setFromAxisAngle(k,b()*6.28),C.compose(new O(E+P(_),ot(E,_,this.valley)-H,-_),U,new O(R,R,R)),g.setMatrixAt(z,C)},F=new ut().makeScale(0,0,0),p=o+20+b()*70,T=ft(1,p,this.valley)>ft(-1,p,this.valley)?1:-1,D=ft(T,p,this.valley)>.55&&b()<.85?T:0;for(let g=0;g<8;g++)this.off=10+b()*26,D?A(this.houses,x*8+g,D,p+(b()-.5)*60,.9+b()*.5):this.houses.setMatrixAt(x*8+g,F);const W=Math.round(34*Math.min(1,.1+this.m.green));for(let g=0;g<34;g++){this.off=5+b()**1.4*80;const z=o+b()*V,I=b()<.5?-1:1;g<W&&ft(I,z,this.valley)>.3?A(this.pines,x*34+g,I,z,.7+b()*.9):this.pines.setMatrixAt(x*34+g,F)}this.off=15,b()<.3&&D?A(this.stupas,x,D,o+b()*V,1.15,1):this.stupas.setMatrixAt(x,F)}flush(){this.houses.instanceMatrix.needsUpdate=this.pines.instanceMatrix.needsUpdate=this.stupas.instanceMatrix.needsUpdate=!0}makeRocks(t){for(let o=0;o<8;o++)this.rocks.push({mesh:new B(Be(9.5,62+o%4*7,o*1.7),t),kind:"stack",r:9.5,on:!1,s:0});const s=We(Ot,De);for(let o=0;o<4;o++)this.rocks.push({mesh:new B(s,t),kind:"arch",r:Ot,on:!1,s:0});for(const o of this.rocks)o.mesh.visible=!1,o.mesh.frustumCulled=!1,this.scene.add(o.mesh)}setRocks(t){for(const s of t){const o=this.rocks.find(a=>a.kind===s.kind&&!a.on);if(!o)continue;o.on=!0,o.s=s.s;const n=s.kind==="stack"?s.r/o.r:1;o.mesh.scale.set(n,1,n),o.mesh.position.set(P(s.s)+s.x,0,-s.s),o.mesh.rotation.y=-Math.atan(rt(s.s)),o.mesh.visible=!0}}smash(t){const s=this.rocks.find(n=>n.on&&n.kind==="stack"&&Math.abs(n.s-t.s)<.1);if(!s)return;s.on=!1,s.mesh.visible=!1;const o=P(t.s)+t.x;for(let n=4;n<t.top;n+=7)this.burst(0,o,n,-t.s,5,13,9);this.falls.stones.filter(n=>!n.on).slice(0,7).forEach((n,a)=>Object.assign(n,{on:!0,s:t.s+(Math.random()-.5)*8,x:t.x+(Math.random()-.5)*12,y:8+a*7,r:1.4+Math.random()*2,age:0,vs:25+Math.random()*40,vx:(Math.random()-.5)*50,vy:4+Math.random()*14}))}burst(t,s,o,n,a,i,e,r=0){this.tier===0&&(a=Math.ceil(a/2));for(let l=0;l<a;l++){const u=this.puff[this.nextPuff=(this.nextPuff+1)%At],c=()=>(Math.random()-.5)*2*e;Object.assign(u,{x:s+c()*.12,y:o+c()*.12,z:n+c()*.12,vx:c(),vy:c()+e*(t===1?1.2:.4),vz:c()-r,size:i*(.6+Math.random()*.8),age:0,life:t===2?.35+Math.random()*.4:.9+Math.random()*1.1,kind:t})}}struck(t,s,o){const n=P(t.s)+t.x+o*3;this.burst(2,n,t.y,-t.s,16,.32,16,s),this.burst(0,n,t.y,-t.s-2,6,4.5,6,s*.75)}across(t){return P(t)}ground(t,s){return ot(t,s,this.valley)}touching(t,s){const n=Math.round((t.s-400)/900)*900+400;if(s<n&&t.s>=n&&Math.abs(t.x)<97){const e=(t.x/95)**2;if(t.y>38.5+9*e&&t.y<46+24*e||Math.abs(t.x)>92&&t.y<72)return"bridge"}if(t.y>this.ground(t.x,t.s)+17)return null;const a=P(t.s)+t.x,i=(e,r,l)=>{const u=e.instanceMatrix.array;for(let c=0;c<u.length;c+=16){const w=-u[c+14];if(!(w<s-r||w>t.s+r||Math.abs(u[c+12]-a)>r+2||!u[c+15])&&u[c+5]&&t.y<u[c+13]+l*u[c+5])return!0}return!1};return i(this.houses,3.6,6.2)||i(this.stupas,5,9)?"house":i(this.pines,1.6,8.6)?"tree":null}dropStones(t,s,o,n){const a=this.falls.step(t,s,o,n&&!this.dead);for(const i of a)this.burst(i.kind==="splash"?1:0,P(i.s)+i.x,i.y,-i.s,i.kind==="splash"?9:i.kind==="break"?5:3,i.r*(i.kind==="break"?4:2.4),5+i.r*2);return a}makeStones(t){const s=[1,2.3,4.1].map(Le);this.falls.stones.forEach((n,a)=>{const i=new B(s[a%3],t);i.visible=i.frustumCulled=!1,this.stoneMesh.push(i),this.scene.add(i)});const o=new K;o.setAttribute("position",new q(new Float32Array(At*3),3).setUsage(it)),o.setAttribute("look",new q(new Float32Array(At*4),4).setUsage(it)),this.dust=new de(o,new j({vertexShader:Ze,fragmentShader:Ke,uniforms:{...this.U,uPx:{value:1}},transparent:!0,depthWrite:!1})),this.dust.frustumCulled=!1,this.dust.renderOrder=14,this.front.add(this.dust)}makeGifts(){const t=new pt(1,32,20),s=(o,n)=>new j({vertexShader:Je,fragmentShader:$e,uniforms:{uCol:{value:M(o,1.5)},uTime:this.U.uTime,uAmt:{value:n}},transparent:!0,depthWrite:!1,blending:Ut});for(let o=0;o<2;o++){const n=document.createElement("canvas");n.width=n.height=256;const a=new _t(n);a.colorSpace=Et,a.anisotropy=4;const i=new Nt({map:a,transparent:!0,depthWrite:!1}),e=new B(new st(6.8,6.8),i),r=s("#ffffff",1),l=new B(t,r);l.scale.setScalar(5.2),e.renderOrder=7,l.renderOrder=8;const u=new Dt;u.add(e,l),u.visible=!1,this.front.add(u),this.gifts.push({g:u,face:i,tex:a,c:n,bubble:r,id:"shield",on:!1,s:0,x:0,y:0})}this.shieldMat=s("#3aa0d0",0),this.shieldMesh=new B(t,this.shieldMat),this.shieldMesh.renderOrder=15,this.front.add(this.shieldMesh)}setGift(t,s,o,n){const a=this.gifts.find(e=>!e.on)??this.gifts.reduce((e,r)=>e.s<r.s?e:r);Object.assign(a,{id:t,on:!0,s,x:o,y:Math.max(n,this.ground(o,s)+11)});const i=a.c.getContext("2d");i.clearRect(0,0,256,256),i.fillStyle=jt[t].colour,i.beginPath(),i.arc(128,128,122,0,7),i.fill(),i.lineWidth=10,i.strokeStyle="#ffffff",i.stroke(),i.save(),i.translate(32,32),i.scale(8,8),i.fillStyle="#10263a",i.fill(new Path2D(Pe[t]),"evenodd"),i.restore(),a.tex.needsUpdate=!0,a.bubble.uniforms.uCol.value.copy(M(jt[t].colour,1.5))}takeGift(t,s){for(const o of this.gifts)if(o.on&&o.s>s-5&&o.s<t.s+5&&Math.hypot(o.x-t.x,(o.y-t.y)*.6)<10)return o.on=!1,this.burst(2,P(o.s)+o.x,o.y,-o.s,18,.35,18,55),o.id;return null}loose(t,s,o){s=Math.min(s,.06),this.falls.stones.forEach((e,r)=>{const l=this.stoneMesh[r];l.visible=e.on,e.on&&(l.scale.setScalar(e.r),l.position.set(P(e.s)+e.x,e.y,-e.s),l.rotation.set(r+e.age*(2+r%3),r*2+e.age*1.3,e.age*(e.vx>0?-3:3)))});const n=this.dust.geometry.attributes.position,a=this.dust.geometry.attributes.look;this.puff.forEach((e,r)=>{e.age+=s;const l=e.age/e.life;if(l>=1)return void a.setXYZW(r,0,0,0,0);const u=Math.exp(-s*(e.kind===2?.8:2.2));e.vx*=u,e.vz*=u,e.vy=e.vy*u-s*(e.kind===0?1:26),e.x+=e.vx*s,e.y+=e.vy*s,e.z+=e.vz*s,n.setXYZ(r,e.x,e.y,e.z),a.setXYZW(r,e.kind===2?e.size*(1-l*.6):e.size*(.5+1.3*Math.sqrt(l)),(1-l)*(e.kind===2?1:.55),e.kind,r*.137)}),n.needsUpdate=a.needsUpdate=!0,this.dust.material.uniforms.uPx.value=this.h/Math.tan(this.cam.fov*Math.PI/360);for(const e of this.gifts)e.on&&e.s<t.s-14&&(e.on=!1),e.g.visible=e.on&&e.s<t.s+520,e.g.visible&&(e.g.position.set(P(e.s)+e.x,e.y+(this.calm?0:Math.sin(o*2.2)*.8),-e.s),e.g.quaternion.copy(this.cam.quaternion),e.g.scale.setScalar(1+(this.calm?0:.06*Math.sin(o*5))),e.face.opacity=Math.max(.15,Math.min(1,(e.s-t.s)/12)));const i=this.shieldMat.uniforms.uAmt;i.value+=(t.shield-i.value)*Math.min(1,s*7),this.shieldMesh.visible=i.value>.02,this.shieldMesh.position.copy(this.planes[0].position),this.shieldMesh.rotation.copy(this.planes[0].rotation),this.shieldMesh.scale.set(6,3,8)}makeTrail(){const t=new K,s=et*4;t.setAttribute("position",new q(new Float32Array(s*3),3).setUsage(it));const o=new Float32Array(s*2),n=[];for(let a=0;a<et;a++)for(let i=0;i<4;i++)if(o.set([a/(et-1),i<2?-1:1],(a*4+i)*2),a&&i%2===0){const e=(a-1)*4+i;n.push(e,e+1,e+4,e+1,e+5,e+4)}t.setAttribute("age",new q(o,2)),t.setIndex(n),this.trail=new B(t,new j({vertexShader:us,fragmentShader:cs,uniforms:{...this.U,uTint:{value:this.tint},uStrong:{value:.3}},transparent:!0,depthWrite:!1,side:nt})),this.trail.frustumCulled=!1,this.trail.renderOrder=9,this.front.add(this.trail)}makeRain(t){const o=new xe,n=new st(2,1);o.index=n.index,o.setAttribute("position",n.attributes.position),o.setAttribute("drop",new ge(Float32Array.from({length:2600*3},Math.random),3)),o.instanceCount=2600,this.rain=new B(o,t),t.side=nt,this.rain.frustumCulled=!1,this.rain.renderOrder=13,this.front.add(this.rain),this.bolt=new B(new K,new j({vertexShader:vs,fragmentShader:ps,uniforms:this.U,side:nt,transparent:!0,depthWrite:!1,blending:Ut})),this.bolt.visible=!1,this.bolt.frustumCulled=!1,this.scene.add(this.bolt)}strike(t,s){const o=[],n=[],a=(e,r,l,u,c,w,m)=>{let f=[[e,r],[l,u]];for(let d=Math.hypot(l-e,u-r)*.17;d>.9;d*=.54)f=f.flatMap((x,S)=>S?[[(f[S-1][0]+x[0])/2+(Math.random()-.5)*2*d,(f[S-1][1]+x[1])/2+(Math.random()-.5)*d*.7],x]:[x]);const v=f.length-1,y=d=>{const[x,S]=[f[Math.max(0,d-1)],f[Math.min(v,d+1)]],b=Math.hypot(S[0]-x[0],S[1]-x[1])||1,C=c*5*(m?1-.75*d/v:1);return[(x[1]-S[1])/b*C,(S[0]-x[0])/b*C,w*(m?1-.8*d/v:1)]};for(let d=0;d<v;d++){const[x,S,b,C]=[f[d],f[d+1],y(d),y(d+1)];if(o.push(x[0]-b[0],x[1]-b[1],0,x[0]+b[0],x[1]+b[1],0,S[0]-C[0],S[1]-C[1],0,x[0]+b[0],x[1]+b[1],0,S[0]+C[0],S[1]+C[1],0,S[0]-C[0],S[1]-C[1],0),n.push(-1,b[2],1,b[2],-1,C[2],1,b[2],1,C[2],-1,C[2]),m<3&&d>v*.12&&d<v*.85&&Math.random()<5/v){const U=(30+Math.random()*75)/(m+1),k=(Math.random()<.5?-1:1)*(.5+Math.random()*.7);a(x[0],x[1],x[0]+k*U,x[1]-U*(.5+Math.random()*.6),c*.5,w*.5,m+1)}}},i=(Math.random()<.5?-1:1)*(s?35+Math.random()*45:30+Math.random()*130);a((Math.random()-.5)*60,s?210:330,0,-4,s?.95:1.7,1,0),this.bolt.geometry.dispose(),this.bolt.geometry=new K().setAttribute("position",new dt(o,3)).setAttribute("edge",new dt(n,2)),this.bolt.position.set(P(t)+i,0,-t),this.U.uBolt.value.set(P(t)+i,110,-t)}makeGate(){for(let t=0;t<3;t++){const s=new j({vertexShader:Yt,fragmentShader:xs,uniforms:{uCol:{value:Vt.clone()},uTime:this.U.uTime,uShow:{value:1},uCalm:{value:this.calm?0:1}},transparent:!0,depthTest:!1,depthWrite:!1}),o=new B(new st(St*2*1.35,St*2*1.35),s),n=document.createElement("canvas");n.width=512,n.height=256;const a=new _t(n);a.colorSpace=Et,a.anisotropy=4;const i=new Nt({map:a,transparent:!0,depthTest:!1,depthWrite:!1});i.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>","diffuseColor *= texture2D(map, vMapUv, -1.0);")};const e=new B(new st(kt,kt/2).translate(0,St+4.4,0),i);o.renderOrder=5,e.renderOrder=6,o.position.x=e.position.x=(t-1)*kt,this.gate.add(o,e),this.rings.push({ring:o,sign:e,mat:s,tex:a,c:n})}this.gate.visible=!1,this.front.add(this.gate)}setGate(t,s,o){this.gateS=s,this.gateY=o,this.gate.visible=!0,this.rings.forEach(({mat:n,tex:a,c:i},e)=>{const r=i.getContext("2d");r.clearRect(0,0,512,256);const l=t[e].split(" ");l.length>2&&l.splice(0,l.length-1,l.slice(0,-1).join(" "));let u=l.length>1?112:l[0].length<=3?190:150;const c=()=>r.font=`800 ${u}px 'Baloo 2', sans-serif`;c();const w=Math.max(...l.map(f=>r.measureText(f).width));u*=Math.min(1,440/w),c(),r.textAlign="center",r.textBaseline="middle",r.lineJoin="round";const m=f=>l.forEach((v,y)=>f(v,138+(y-(l.length-1)/2)*u*1.02));r.shadowColor="rgba(6,16,30,.85)",r.shadowBlur=26,r.strokeStyle="rgba(10,24,42,.95)",r.lineWidth=u*.15,m((f,v)=>r.strokeText(f,256,v)),r.shadowBlur=0,r.fillStyle="#ffffff",m((f,v)=>r.fillText(f,256,v)),a.needsUpdate=!0,n.uniforms.uCol.value.copy(Vt)})}mark(t,s){this.rings.forEach(({mat:o},n)=>o.uniforms.uCol.value.copy(n===t?M("#4dff88",2.6):n===s?M("#ff6a3c",1.4):M("#8a8f99",.5)))}setStars(t,s,o,n){this.starAt=Array.from({length:Math.min(24,s)},(a,i)=>{const e=s>1?i/(s-1):0,r=e*e*(3-2*e),l={s:t+i*20,x:o[0]+(n[0]-o[0])*r,y:o[1]+(n[1]-o[1])*r,on:!0};return l.y=Math.max(l.y,this.ground(l.x,l.s)+9),l})}catchStars(t,s=0){let o=0;if(s)for(const n of this.starAt)n.on&&n.s>t.s-4&&n.s<t.s+75&&(n.x+=(t.x-n.x)*Math.min(1,s*5),n.y+=(t.y-n.y)*Math.min(1,s*5));for(const n of this.starAt)n.on&&Math.abs(n.s-t.s)<3.5&&Math.hypot(n.x-t.x,n.y-t.y)<(Math.abs(t.x)>30?7:5)&&(n.on=!1,o++);return o}resize(){const t=Math.min(window.devicePixelRatio||1,this.tier===2?1.6:1.35);this.w=Math.max(2,Math.round(this.canvas.clientWidth*t*this.scale)),this.h=Math.max(2,Math.round(this.canvas.clientHeight*t*this.scale)),this.r.setSize(this.w,this.h,!1),this.cam.aspect=this.w/this.h,this.rt?.dispose(),this.fogRt?.dispose(),this.rayRt?.dispose(),this.small.forEach(o=>o.dispose()),this.rt=new gt(this.w,this.h,{type:wt,samples:this.tier?4:0,depthTexture:new we(this.w,this.h,ye)});const s=[4,3,2.5][this.tier];this.fogRt=new gt(Math.max(1,Math.round(this.w/s)),Math.max(1,Math.round(this.h/s)),{type:wt,depthBuffer:!1}),this.rayRt=new gt(Math.max(1,this.w>>2),Math.max(1,this.h>>2),{type:wt,depthBuffer:!1}),this.small=[0,1].map(()=>new gt(Math.max(1,this.w>>2),Math.max(1,this.h>>2),{type:wt,depthBuffer:!1}))}watch(t){if(this.slow.push(t),this.slow.length<50)return;const s=this.slow.slice().sort((o,n)=>o-n)[25];if(this.slow=[],!(s<.027)){if(this.tier>0)this.tier--;else if(this.scale>.6)this.scale*=.8;else return;this.resize()}}frame(t,s,o){if(this.dead)return;s<.25&&this.watch(s),this.U.uTime.value=o;const n=Math.floor((t.s-60)/V),a=this.chunks.find(p=>p.i<n);!this.job&&a&&(this.job={c:a,run:this.build(a,Math.max(...this.chunks.map(p=>p.i))+1)}),this.job?.run.next().done&&(this.job=null,this.flush()),this.weather(t,s,o);const i=rt(t.s),e=this.cam.aspect<1,r=P(t.s)+t.x,l=this.planes[0];l.position.set(r,t.y,-t.s),l.rotation.set(t.pitch,-Math.atan(i),-t.bank),this.flame.value=t.boost,[-1,1].forEach((p,T)=>{this.friendIn[T]+=(t.friends-this.friendIn[T])*Math.min(1,s*1.6);const D=this.friendIn[T],W=this.planes[T+1];W.visible=D>.02;const g=t.s+13-(1-D)*75;W.position.set(P(g)+t.x*.8+p*(e?10:15),t.y+2.8+Math.sin(o*1.3+T*2)*.6,-g),W.rotation.set(t.pitch*.7,-Math.atan(i),-t.bank*.8),W.scale.setScalar(.92)});const u=(e?19.5+this.aim*5:15.5)+t.boost*3,c=t.s-u,w=this.calm?0:Math.sin(o*1.7)*.12;this.cam.position.set(P(c)+ht(t.x,.14,e?1.8:4.2)+i*2,0,-c);const m=Math.max(this.ground(this.cam.position.x-P(c),c),this.ground(this.cam.position.x-P(c+6),c+6));this.lift+=(Math.max(0,m+4.5-(ht(t.y,.1,4.6)+5.4))-this.lift)*Math.min(1,s*9),this.cam.position.y=Math.max(4,m+1.5,ht(t.y,.1,4.6)+5.4+w+this.lift),t.shake>.01&&!this.calm&&this.cam.position.add(new O(Math.sin(o*71)*t.shake*.5,Math.sin(o*83)*t.shake*.4,0));const f=t.s+60;this.cam.up.set(this.calm?0:Math.sin(t.bank*.42),1,0).normalize();const v=this.gateS-c;this.aim+=((this.gate.visible&&v>45?1:0)-this.aim)*Math.min(1,s*1.5);const y=this.cam.position.x+(P(this.gateS)-this.cam.position.x)/Math.max(30,v)*(60+u);this.cam.fov=(e?70+this.aim*6:58)+(this.calm?0:t.boost*9);const d=this.cam.position.x,x=((P(f)+ht(t.x,.28,e?4.5:8))*(1-this.aim*.8)+y*this.aim*.8-d)/(60+u),S=Math.tan(this.cam.fov*Math.PI/360)*this.cam.aspect*(e&&Math.abs(t.x)>27?.2:.52),b=(r-d)/u;if(this.cam.lookAt(d+Math.max(b-S,Math.min(b+S,x))*(60+u),ht(t.y,.14,6.5)+(e?3:4),-f),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.gate.visible){const p=this.gateS-c;if(p<3)this.gate.visible=!1;else{const T=p*Math.tan(this.cam.fov*Math.PI/360)*this.cam.aspect,D=Math.max(1,Math.min(T,p*.62)*.52/kt);this.gate.position.set(P(this.gateS),Math.max(this.gateY,St*D*.9),-this.gateS),this.gate.rotation.y=-Math.atan(rt(this.gateS)),this.gate.scale.setScalar(D);const W=this.gateS-t.s;for(const{sign:g,mat:z}of this.rings)g.material.opacity=Math.max(0,Math.min(1,W/24)),z.uniforms.uShow.value=Math.max(.35,Math.min(1,W/60))}}const C=new ut,U=new Me;for(let p=0;p<24;p++){const T=this.starAt[p];!T?.on||T.s<t.s-20?C.makeScale(0,0,0):C.makeRotationFromEuler(U.set(0,this.calm?0:o*2.4+p*.4,0)).setPosition(P(T.s)+T.x,T.y,-T.s),this.stars.setMatrixAt(p,C)}this.stars.instanceMatrix.needsUpdate=!0;const k=Math.floor((t.s+500)/900);this.bridges.forEach((p,T)=>{const D=(k+T)*900+400;p.visible=D>t.s-60&&D<t.s+1300,p.position.set(P(D),0,-D),p.rotation.y=-Math.atan(rt(D))});for(const p of this.rocks)p.on&&p.s<c-20&&(p.on=!1,p.mesh.visible=!1);let A=0;const F=this.fogMat.uniforms.uPuffs.value;this.puffs.forEach((p,T)=>{p.s<c-40&&(p.s+=1200,p.x=(Math.random()-.5)*60);const D=P(p.s)+p.x+Math.sin(o*.05+T)*3;F[T].set(D,p.y,-p.s,p.r*(.55+.55*this.m.clouds+.25*this.storm));const W=Math.hypot((D-r)/1.35,(p.y-t.y)/.62,(p.s-t.s)/1.5)/F[T].w;W<.9&&(A=Math.max(A,1-W/.9))}),this.white+=(Math.min(.42,A*.8)-this.white)*Math.min(1,s*5),this.loose(t,s,o),this.smoke(t,l),this.draw(t)}weather(t,s,o){this.frames||([this.storm,this.wetness]=[t.sky.storm,t.sky.rain]),this.storm+=Math.max(-s*.16,Math.min(s*.16,t.sky.storm-this.storm)),this.wetness+=Math.max(-s*.25,Math.min(s*.25,t.sky.rain-this.wetness));const n=this.storm*this.storm*(3-2*this.storm),a=this.U,i=this.night?bs:Ss;if(a.uSunCol.value.lerpColors(this.fair.sunCol,i.sunCol,n),a.uTop.value.lerpColors(this.fair.top,i.top,n),a.uHor.value.lerpColors(this.fair.hor,i.hor,n),a.uGround.value.lerpColors(this.fair.ground,i.ground,n),a.uHaze.value=this.fair.haze+(i.haze-this.fair.haze)*n,a.uWall.value.copy(this.wall).multiplyScalar(1-.6*n),a.uStorm.value=n,a.uRain.value=this.wetness,a.uWet.value+=(this.wetness-a.uWet.value)*Math.min(1,s*.4),a.uCover.value=this.m.clouds+(1.1-this.m.clouds)*n,this.endMat.uniforms.uWhiteCol.value.copy(a.uHor.value).add(a.uSunCol.value.clone().multiplyScalar(.12)),this.rain.visible=this.wetness>.05,this.rain.geometry.instanceCount=[900,1700,2600][this.tier],this.boltAge+=s,t.sky.bolts&&n>.7&&!this.calm&&!t.hush&&(this.nextBolt-=s),this.nextBolt<0){this.nextBolt=ze(),this.boltAge=0,this.again=Math.random()<.6?.12+Math.random()*.14:0;const l=Math.random()<.38,u=l?170+Math.random()*110:380+Math.random()*460;this.bright=l?1.15:.7,this.strike(t.s+u,l),this.onBolt?.(l?.1+u/900:.4+u/420,l)}const e=this.boltAge<1.6?Fe(this.boltAge,this.again):0;a.uFlash.value=e*this.bright,this.bolt.visible=e>.06,this.frames%6===0&&(this.light=this.sunAt(P(t.s)+t.x,t.y,t.s)),a.uLit.value+=(this.light-a.uLit.value)*Math.min(1,s*5);const r=this.fair.hor.r;this.markMat.color.setScalar((this.night?.55:1)*Math.min(1,.25+.6*a.uHor.value.r/r*(.4+.6*a.uLit.value))),a.uJet.value.set(P(t.s)+t.x,-t.s,rt(t.s),Math.max(0,Math.min(1,(19-t.y)/9))),this.night&&a.uLamp.value.set(P(t.s)+t.x,t.y+.5,-t.s-7,1)}smoke(t,s){s.updateMatrixWorld();const o=r=>new O(r,vt.y,vt.z).applyMatrix4(s.matrixWorld),n={l:o(-5),r:o(vt.x)},a=this.past[1];!a||a.l.distanceTo(n.l)>1.7?this.past.unshift(n):this.past[0]=n,this.past.length>et&&(this.past.length=et);const i=this.trail.geometry.attributes.position;for(let r=0;r<et;r++){const l=this.past[Math.min(r,this.past.length-1)],u=.03+(t.trail?.016:.007)*r;i.setXYZ(r*4,l.l.x-u,l.l.y-u*.4,l.l.z),i.setXYZ(r*4+1,l.l.x+u,l.l.y+u*.4,l.l.z),i.setXYZ(r*4+2,l.r.x-u,l.r.y+u*.4,l.r.z),i.setXYZ(r*4+3,l.r.x+u,l.r.y-u*.4,l.r.z)}i.needsUpdate=!0,this.tint[0].lerp(t.trail>0?M("#e0203c",1.5):Xt,.05),this.tint[1].lerp(t.trail>1?M("#2f62e0",1.7):t.trail>0?M("#e0203c",1.5):Xt,.05);const e=this.trail.material.uniforms.uStrong;e.value+=((t.trail?.7:.1+Math.min(.35,Math.abs(t.bank)*.45))-e.value)*.06}pass(t,s){this.quad.material=t,this.r.setRenderTarget(s),this.r.render(this.quadScene,this.quadCam)}draw(t){this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(this.scene,this.cam),this.frames++;const s=this.fogMat.uniforms;s.uDepth.value=this.rt.depthTexture,s.uInv.value.multiplyMatrices(this.cam.matrixWorld,this.cam.projectionMatrixInverse),s.uFrame.value=this.calm?0:this.frames%8,s.uSteps.value=[14,20,30][this.tier],this.quadCam.position.copy(this.cam.position),this.pass(this.fogMat,this.fogRt),this.quadCam.position.set(0,0,0),this.layMat.uniforms.uTex.value=this.fogRt.texture,this.layMat.uniforms.uDir.value.set(1.7/this.fogRt.width,1.7/this.fogRt.height),this.pass(this.layMat,this.rt),this.r.render(this.front,this.cam);const o=this.blurMat.uniforms,n=this.endMat.uniforms;if(this.tier>0){const[l,u]=this.small;o.uTex.value=this.rt.texture,o.uCut.value=1.15,o.uDir.value.set(2/this.w,0),this.pass(this.blurMat,l),o.uCut.value=0;for(const c of[1,2.2])o.uTex.value=l.texture,o.uDir.value.set(0,c*4/this.h),this.pass(this.blurMat,u),o.uTex.value=u.texture,o.uDir.value.set(c*4/this.w,0),this.pass(this.blurMat,l);n.uBloom.value=l.texture}const a=this.U.uSun.value.clone().multiplyScalar(900).add(this.cam.position),i=a.clone().sub(this.cam.position).dot(this.cam.getWorldDirection(new O))>0;a.project(this.cam);const e=this.tier>0&&i?(this.night?.4:1)*(1-this.U.uStorm.value)*Math.max(0,1-Math.max(0,Math.max(Math.abs(a.x),Math.abs(a.y))-1)*1.4):0;n.uRayAmt.value=e*(.1+.08*this.endMat.uniforms.uWarm.value),n.uSunAt.value.set(a.x*.5+.5,a.y*.5+.5),e>0&&(this.rayMat.uniforms.uTex.value=this.rt.texture,this.rayMat.uniforms.uSunAt.value.copy(n.uSunAt.value),this.pass(this.rayMat,this.rayRt),n.uRays.value=this.rayRt.texture),n.uDrops.value=this.tier>0&&!this.calm?this.wetness:0,n.uGlowAmt.value=this.tier>0?.36:0,n.uTex.value=this.rt.texture;const r=this.planes[0].position.clone().project(this.cam);n.uMid.value.set(r.x*.5+.5,r.y*.5+.5),n.uBlur.value=this.tier>1&&!this.calm?(this.gate.visible?.008:.03)+t.boost*.1:0,n.uWhite.value=this.white,n.uAspect.value=this.cam.aspect,this.pass(this.endMat,null)}dispose(){this.dead=!0;for(const t of[this.scene,this.front])t.traverse(s=>{const o=s;o.geometry?.dispose();for(const n of[o.material].flat())n?.dispose()});this.rings.forEach(t=>t.tex.dispose()),this.gifts.forEach(t=>t.tex.dispose());for(const t of[this.U.uNoise.value,this.U.uRock.value,this.fogMat.uniforms.uFog.value,this.markMat.map])t.dispose();this.rt.depthTexture?.dispose(),this.rt.dispose(),this.fogRt.dispose(),this.rayRt.dispose();for(const t of[this.fogMat,this.layMat,this.rayMat])t.dispose();this.small.forEach(t=>t.dispose()),this.blurMat.dispose(),this.endMat.dispose(),this.r.dispose(),this.r.forceContextLoss()}}export{kt as GAP,St as RING,Rs as World};
