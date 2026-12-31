import{m as tt,c as qe,a as je,P as He,t as mt,b as vt,s as Ye,d as Ke,e as Xe,f as ie,W as Ve}from"./places-B4s7ppbM.js";import{S as $t,E as Ae,T as te,C as Z,a as Ce,b as Nt,P as ct,B as Y,F as bt,I as Ze,V as N,c as q,d as re,e as ee,R as $e,f as Qe,g as Je,h as ft,i as E,M as ut,j as ts,Q as Pe,p as wt,D as es,k as Ft,l as L,m as ze,n as rt,u as ss,t as os,o as as,q as le,r as K,W as Ct,H as Pt,L as se,O as Te,s as Dt,v as R,G as qt,w as ns,x as ce,y as is,z as Fe,A as De,J as lt,K as rs,N as ls,U as cs,X as Mt,Y as Yt,Z as he,_ as ue,$ as Kt,a0 as hs,a1 as us,a2 as fs,a3 as Qt,a4 as fe,a5 as me,a6 as ms,a7 as vs,a8 as ds,a9 as ps,aa as gs,ab as xs,ac as ws,ad as ys,ae as Re,af as oe,ag as ae,ah as bs,ai as Ms,aj as ks}from"./index-DYCLwl8O.js";import{ak as qo}from"./index-DYCLwl8O.js";const Ne={river:{wide:[46,9,5],open:[0,1],relief:285,dry:!1},forest:{wide:[54,10,4],open:[.45,.55],relief:330,dry:!0},lake:{wide:[88,14,6],open:[.55,.45],relief:210,dry:!1},canyon:{wide:[41,5,3],open:[0,.25],relief:215,dry:!0},gorge:{wide:[40,4,2],open:[0,.3],relief:430,dry:!1},ice:{wide:[52,9,5],open:[.1,.5],relief:440,dry:!0}},_e=c=>Ne[c?.land??"river"],Jt=new Float32Array(65536);{let c=1234567;for(let t=0;t<Jt.length;t++)c=Math.imul(c,1664525)+1013904223>>>0,Jt[t]=c/4294967296*2-1}const Ut=(c,t)=>Jt[(c&255)+(t&255)*256&65535],J=[0,0,0];function zt(c,t){const e=Math.floor(c),s=Math.floor(t),n=c-e,a=t-s,i=n*n*n*(n*(n*6-15)+10),o=a*a*a*(a*(a*6-15)+10),r=30*n*n*(n*(n-2)+1),l=30*a*a*(a*(a-2)+1),h=Ut(e,s),f=Ut(e+1,s),v=Ut(e,s+1),x=Ut(e+1,s+1),u=h-f-v+x;J[0]=h+(f-h)*i+(v-h)*o+u*i*o,J[1]=r*(f-h+u*o),J[2]=l*(v-h+u*i)}function Ss(c,t,e){let s=0,n=.5,a=0,i=0;for(let o=0;o<e;o++){zt(c,t),a+=J[1],i+=J[2],s+=n*(1-Math.abs(J[0])*1.7)/(1+.55*(a*a+i*i)),n*=.5;const r=1.6*c-1.2*t;t=1.2*c+1.6*t,c=r}return s}const T=c=>70*Math.sin(c*.0031)+38*Math.sin(c*.0071+1.3),ht=c=>70*.0031*Math.cos(c*.0031)+38*.0071*Math.cos(c*.0071+1.3),X=(c,t)=>{const[e,s,n]=_e(t).wide;return e+s*Math.sin(c*.0053+2)+n*Math.sin(c*.017)},Ie=(c,t)=>Math.abs(c-20*Math.sin(t*.013)-9*Math.sin(t*.031+1));function I(c,t,e){const s=Math.max(0,Math.min(1,(e-c)/(t-c)));return s*s*(3-2*s)}function st(c,t,e){const s=e.seed*1.9+(c>0?0:2.4),[n,a]=_e(e).open;return n+a*I(-.25,.45,Math.sin(t*.0061+s)*.75+Math.sin(t*.0143+s*2.3)*.4)}const _t=250,It=210;function Ue(c,t){const e=_t+c*It;return{s:e,side:st(1,e,t)>=st(-1,e,t)?1:-1}}const ve=3.4,B={first:560,gap:1470,mid:66,y:57,wide:104,top:76};function ne(c,t){const e=B.first+c*B.gap;return{s:e,side:st(1,e,t)>=st(-1,e,t)?-1:1}}function H(c,t,e,s=7){const n=c+T(t),a=Math.abs(c)-X(t,e),i=e.land??"river";zt(n*.03+e.seed,t*.03);const o=J[0];if(a<0)return i==="forest"?1.2+o*.5-3*I(9,4,Ie(c,t)):i==="canyon"?1.1+o*.4:i==="ice"?1.1+o*.5-2.6*I(.42,.7,-o)*I(0,-8,a):Math.max(-9,a*.35+o*.6);const r=st(c,t,e),l=1.2+a*.13+o*1.6*I(4,30,a),h=I(1+17*r,150+190*r,a)**(.5+.32*r),f=Ss(n*.0052+e.seed*7.3,t*.0052+e.seed*1.7,s);let v=l+e.relief*h*(.28+1.05*f)+34*I(12,60,a)*(.35+f*.65);if(s>5){zt(t*.052+o*.7,n*.021+e.seed);const g=1-Math.abs(J[0])*1.8;zt(t*.13+e.seed,n*.055),v+=(g*26+(1-Math.abs(J[0])*2)*9)*I(2,34,a)*(1-.75*r)*(.35+.65*h)}if(i==="canyon"&&v>5){const g=27+o*3,d=Math.floor(v/g);v=g*(d+.16*(v/g-d)+.84*I(.45,.8,v/g-d))}const x=Math.round((t-_t)/It),u=Math.abs(t-_t-x*It);u<52&&a<74&&Ue(x,e).side===Math.sign(c)&&(v+=(ve+a*.03+o*.4-v)*I(52,24,u+o*5)*I(74,36,a+o*6)*I(0,5,a));const m=Math.max(0,Math.round((t-B.first+60)/B.gap)),p=t-B.first-m*B.gap;if(p>-230&&p<110&&a<175&&ne(m,e).side===Math.sign(c)){const g=I(0,6,a)*I(172,128,a+o*8);zt(n*.034+m*3.7,t*.02);const d=p-16*(1-Math.min(1,a/14))**2;d<3&&(v+=(Math.min(v,ve+a*.05+o)-v)*g*I(-225,-150,p+o*8)),d>-3&&(v+=(Math.max(v,B.top+a*.28+(1-Math.abs(J[0]))*26+o*4)-v)*g*I(-3,3,d)*I(108,60,p+o*8))}return v}const de=26,Et=1.7;class As{constructor(t){this.v=t,this.stones=Array.from({length:14},()=>({on:!1,s:0,x:0,y:0,vs:0,vx:0,vy:0,r:1,age:0})),this.wait=.8}ground(t,e){return H(t,e,this.v,5)}wall(t,e,s){for(let n=8;n<=75;n+=6)if(this.ground(t.x+s*n,e)>t.y+4)return n;return 1/0}step(t,e,s,n,a=Math.random){const i=[];if(n){const o=e.s+s*Et,[r,l]=[this.wall(e,o,-1),this.wall(e,o,1)],h=Math.min(r,l);if(h<80&&(this.wait-=t*(Math.abs(e.x)<30?.18:h<28?1.5:h<50?1:.6)),this.wait<0){this.wait=.9+a()*1.3;const f=r<l?-1:1;let v=e.x+f*h;for(;Math.abs(v-e.x)<130&&this.ground(v,o)<e.y+24;)v+=f*4;const x=3+Math.floor(a()*3);for(let u=0;u<x;u++){const m=this.stones.find(w=>!w.on);if(!m)break;const p=v+f*a()*8,g=o+(a()-.5)*34,d=1.3+a()**2*3,b=this.ground(p,g)+d,M=u?(a()-.5)*34:(a()-.5)*6;Object.assign(m,{on:!0,s:g,x:p,y:b,r:d,age:0,vs:0,vx:Math.max(-46,Math.min(46,(e.x+M-p)/Et)),vy:Math.min(19,(Math.max(e.y,this.ground(e.x,g)+11)-b)/Et+.5*de*Et)}),i.push({kind:"break",s:g,x:p,y:b,r:d})}}}for(const o of this.stones){if(!o.on)continue;if(o.age+=t,o.vy-=de*t,o.s+=o.vs*t,o.x+=o.vx*t,o.y+=o.vy*t,o.s<e.s-40||o.age>8){o.on=!1;continue}const r=this.ground(o.x,o.s);if(r<.4&&o.y<0)o.on=!1,i.push({kind:"splash",s:o.s,x:o.x,y:0,r:o.r});else if(r>=.4&&o.y<r+o.r*.6&&o.age>.15){const l=(this.ground(o.x+2,o.s)-this.ground(o.x-2,o.s))/4,h=Math.hypot(l,1),f=(-o.vx*l+o.vy)/h;o.y=r+o.r*.6,f<0&&(o.vx=(o.vx+1.4*f*l/h)*.9,o.vy=(o.vy-1.4*f/h)*.9,f<-7&&i.push({kind:"bounce",s:o.s,x:o.x,y:r,r:o.r}))}}return i}hit(t,e,s,n){return this.stones.find(a=>a.on&&a.s>t-a.r-3&&a.s<e+a.r+3&&Math.hypot(a.x-s,a.y-n)<a.r+2.3)}}function F(c,t,e=0,s=0){const n=c.index?c.toNonIndexed():c;n.deleteAttribute("uv");const a=n.attributes.position.count,i=new ft(t),o=new Float32Array(a*3),r=new Float32Array(a*2);for(let l=0;l<a;l++)o.set([i.r,i.g,i.b],l*3),r.set([e,s],l*2);return n.setAttribute("color",new E(o,3)),n.setAttribute("mat",new E(r,2)),n}const V=(c,t,e,s,n,a,i,o=0,r=0)=>F(new ee(c,t,e).translate(s,n,a),i,o,r),Cs=c=>{const t=c.clone().applyMatrix4(new ut().makeScale(-1,1,1));for(const e of Object.keys(t.attributes)){const s=t.attributes[e];for(let n=0;n<s.count;n+=3)for(let a=0;a<s.itemSize;a++){const i=s.getComponent(n+1,a);s.setComponent(n+1,a,s.getComponent(n+2,a)),s.setComponent(n+2,a,i)}}return t};function Bt(c,t=28){const e=[],s=[],n=(o,r)=>{const l=o*(c.length-1),h=Math.min(c.length-2,Math.floor(l)),f=l-h,[v,x,u,m]=[c[Math.max(0,h-1)],c[h],c[h+1],c[Math.min(c.length-1,h+2)]].map(p=>p[r]);return x+.5*f*(u-v+f*(2*v-5*x+4*u-m+f*(3*(x-u)+m-v)))},a=(c.length-1)*4;for(let o=0;o<=a;o++){const[r,l,h,f,v,x]=[0,1,2,3,4,5].map(u=>n(o/a,u));for(let u=0;u<t;u++){const m=u/t*Math.PI*2,p=Math.cos(m),g=Math.sin(m);if(e.push(l+Math.sign(p)*Math.abs(p)**(2/x)*Math.max(.005,f),h+Math.sign(g)*Math.abs(g)**(2/x)*Math.max(.005,v),r),o<a){const d=o*t+u,b=o*t+(u+1)%t;s.push(d,b,d+t,b,b+t,d+t)}}}const i=new Y;return i.setAttribute("position",new bt(e,3)),i.setIndex(s),i.computeVertexNormals(),i}function at(c){const t=[[0,0],[.04,.55],[.16,.95],[.38,1],[.68,.6],[1,.03]],e=[...t.map(([r,l])=>[r,l]),...t.slice(1).reverse().map(([r,l])=>[r,-l])],s=[],n=[];c.forEach(([r,l,h,f],v)=>{for(const[x,u]of e)s.push(r,u*f*.5,l+(h-l)*x);v&&e.forEach((x,u)=>{const m=(u+1)%e.length,p=(v-1)*e.length,g=v*e.length;n.push(p+u,g+u,p+m,p+m,g+u,g+m)})});const a=(c.length-1)*e.length;for(let r=1;r<e.length-1;r++)n.push(a,a+r+1,a+r);const i=new Y;i.setAttribute("position",new bt(s,3)),i.setIndex(n);const o=i.toNonIndexed();return o.computeVertexNormals(),o}const Ps=c=>{const t=c.index?c.toNonIndexed():c;for(const s of["position","normal"]){const n=t.attributes[s];for(let a=0;a<n.count;a+=3)for(let i=0;i<3;i++){const o=n.getComponent(a+1,i);n.setComponent(a+1,i,n.getComponent(a+2,i)),n.setComponent(a+2,i,o)}}const e=t.attributes.normal;for(let s=0;s<e.count;s++)e.setXYZ(s,-e.getX(s),-e.getY(s),-e.getZ(s));return t},et={x:.98,y:.02,z:5.35},Rt={x:5,y:.05,z:2.6},Ee=c=>c.rotateZ(Math.PI/2-.33).translate(1.42,.4,0);function zs(){const c="#565d68",t="#454b55",e="#17191c",s="#d8391f",n=[];n.push(F(Bt([[-8,0,-.1,.01,.01,2],[-7.3,0,-.08,.17,.16,2],[-6.2,0,-.03,.38,.36,2],[-4.9,0,.04,.58,.55,2.1],[-3.4,0,.12,.72,.7,2.3],[-1.6,0,.12,.88,.68,2.5],[.4,0,.1,1.05,.56,2.6],[2.6,0,.06,1,.44,2.5],[4.4,0,.04,.62,.26,2.3],[5.7,0,.04,.3,.07,2]]),c,.5)),n.push(F(Bt([[-3.4,0,.62,.3,.3,2],[-2.2,0,.72,.4,.36,2],[-.4,0,.62,.42,.28,2],[2.4,0,.42,.3,.16,2],[4.2,0,.26,.1,.05,2]],16),c,.5)),n.push(F(Bt([[-5.9,0,.32,.02,.02,2],[-5.3,0,.52,.27,.26,2],[-4.4,0,.7,.38,.42,2],[-3.4,0,.74,.39,.42,2],[-2.3,0,.72,.3,.3,2]],20),"#1b150c",1));for(const l of[-4.95,-3.5])n.push(F(new te(.4,.028,5,18,Math.PI).scale(1,1.05,1.4).translate(0,l<-4?.6:.74,l),e,.4));n.push(F(new Z(.018,.03,.9,6).rotateX(Math.PI/2).translate(0,-.1,-8.35),"#8a8d92",.6));const a=[];a.push(F(Bt([[-2.5,1.06,-.12,.42,.5,5],[-1.4,1.06,-.1,.48,.55,4.5],[.4,1.04,-.06,.6,.6,3.2],[2.4,1,-.01,.68,.64,2.4],[4,.98,.02,.66,.65,2],[4.5,.98,.02,.63,.63,2]]),t,.5)),a.push(V(.78,.92,.04,1.06,-.12,-2.49,"#08090a"));const i=18;for(let l=0;l<i;l++){const h=l/i*Math.PI*2,f=(v,x,u,m,p,g)=>a.push(F(new ee(v,.045,x).rotateX(g).translate(0,u,p).rotateZ(h).translate(et.x,et.y,0),m,.55));f(.205,.55,.625,l%2?"#2f3033":"#26272a",4.7,.1),f(.185,.6,.56,l%2?"#4a4038":"#393129",5.2,.2)}a.push(F(Ps(new Z(.5,.55,1,24,1,!0).rotateX(Math.PI/2).translate(et.x,et.y,4.95)),"#a83408",0,.55)),[[.55,"#7a1d04",.8],[.5,"#b93a08",.9],[.45,"#e0560f",1],[.4,"#f27a22",1.1],[.35,"#e8691a",1.2],[.3,"#ff9c45",1.3],[.24,"#ffba70",1.5],[.17,"#ffd9a6",1.8],[.1,"#fff0d8",2.2]].forEach(([l,h,f],v)=>a.push(F(new Ce(l,24).translate(et.x,et.y,4.5+v*.012),h,0,f))),a.push(F(at([[.5,-4.4,.5,.1],[.95,-3.1,.5,.12],[1.5,-1.5,.8,.14]]),c,.5)),a.push(F(at([[1.1,-1.7,3.1,.3],[2.6,-.1,3,.2],[4.1,1.45,2.95,.12]]),c,.5)),a.push(F(at([[4.1,1.45,2.95,.125],[4.45,1.82,2.94,.11]]),s,.45),F(at([[4.45,1.82,2.94,.11],[5,2.4,2.92,.07]]),c,.5)),a.push(F(at([[1.45,3.7,5.7,.14],[3.35,5.35,6.3,.06]]),t,.5));const r=(l,h,f,v=0)=>{const x=u=>[u,1.9+u*.98,4.75+u*.36,.15-u*.035+v];a.push(F(Ee(at([x(l),x(h)])),f,.5))};r(0,1.55,t),r(1.55,1.82,s),r(1.82,1.95,"#e9e6dd"),r(1.95,2.2,"#1f3f8c"),r(2.2,2.65,t),a.push(F(new Nt(.07,8,6).translate(Rt.x,Rt.y,2.6),"#8dffc0",0,2.4));for(const l of a)n.push(l,Cs(G(l)));return tt(n.map(G))}function pe(c){const t=new ct(1.5,.56),e=t.attributes.position;for(let s=0;s<e.count;s++)e.setXYZ(s,.95+e.getY(s),.13,4.3+(c?1:-1)*e.getX(s));return Ee(t),t}function Ts(c,t,e){const s=new Z(1,1,1,40,34,!0),n=s.attributes.position,a=(i,o)=>Math.sin(i*3+e+o*.05)*.12+Math.sin(i*7+e*2.1-o*.09)*.07+(1-Math.abs(Math.sin(i*5.5+e*5+Math.sin(o*.16)*.7)))*.14+Math.sin(o*.55+i*2)*.03+Math.sin(o*.21+e)*.05;for(let i=0;i<n.count;i++){const o=n.getY(i)+.5,r=Math.round(Math.atan2(n.getZ(i),n.getX(i))/(Math.PI*2)*40)*(Math.PI*2/40),l=-6+o*(t+6),h=o>.82?Math.sqrt(Math.max(0,1-((o-.82)/.18)**2)):1,f=c*(1.18-.34*o+a(r,l))*h+.02;n.setXYZ(i,Math.cos(r)*f+Math.sin(o*3+e)*1.2,l+Math.sin(r*4+e)*2*o,Math.sin(r)*f)}return s.deleteAttribute("uv"),s.computeVertexNormals(),s}function Fs(c){const t=new Ze(1,2),e=t.attributes.position,s=new N;for(let n=0;n<e.count;n++){s.fromBufferAttribute(e,n).normalize();let a=1.12+.07*Math.sin(s.x*7+c)*Math.sin(s.y*6+c*2);for(let i=0;i<7;i++){const o=c*3.1+i*2.4,r=1-(2*i+1)/7,l=Math.sqrt(1-r*r),h=s.x*Math.cos(o)*l+s.y*r+s.z*Math.sin(o)*l;h>.3&&(a=Math.min(a,(.74+.16*Math.sin(i*5+c))/h))}e.setXYZ(n,s.x*a*1.15,s.y*a,s.z*a*.95)}return t.deleteAttribute("uv"),t.computeVertexNormals(),t}function Ds(c,t){const n=[],a=[];for(let o=0;o<=44;o++){const r=-.16+o/44*(Math.PI+.32),l=Math.sin(r*5)*.9+Math.sin(r*11+1)*.6;for(let h=0;h<20;h++){const f=h/20*Math.PI*2,v=6.2+2.4*Math.abs(Math.cos(r))+Math.sin(f*3+r*7)*.7+(1-Math.abs(Math.sin(f*2.5+r*9)))*1.1,x=v+Math.cos(f)*v+(Math.cos(f)>0?l:0);if(n.push(Math.cos(r)*(c+x),Math.sin(r)*(t+x*.9),Math.sin(f)*v*.95),o<44){const u=o*20+h,m=o*20+(h+1)%20;a.push(u,u+20,m,m,u+20,m+20)}}}const i=new Y;return i.setAttribute("position",new bt(n,3)),i.setIndex(a),i.computeVertexNormals(),i}function G(c){const t=c.index?c.toNonIndexed():c;for(const e of Object.keys(t.attributes))["position","normal","color","mat"].includes(e)||t.deleteAttribute(e);return t}function Rs(){const c=new $t([new q(-2.6,0),new q(2.6,0),new q(1.5,1.9),new q(0,2.7),new q(-1.5,1.9)]),t=new Ae(c,{depth:5.4,bevelEnabled:!1}).translate(0,0,-2.7),e=new $t([new q(-.9,0),new q(.9,0),new q(0,1.9)]);return tt([F(t,"#e8731c",.15,.12),F(new re(e).translate(0,0,2.72),"#ffcf6a",0,.8),F(new re(e).rotateY(Math.PI).translate(0,0,-2.72),"#ffcf6a",0,.8),V(.08,3.4,.08,0,1.7,2.8,"#33363c")].map(G))}function Ns(){const c=new Nt(1,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(1.15,.9,4.6).translate(0,.75,0),t=[F(c,"#c22f2a",.3),F(new $e(.82,1,20).rotateX(-Math.PI/2).scale(1.15,1,4.6).translate(0,.76,0),"#f0c030",.2),F(new Ce(.84,20).rotateX(-Math.PI/2).scale(1.15,1,4.6).translate(0,.45,0),"#6b4426")];for(const e of[-.75,.75])for(const s of[-1.4,1.4])t.push(V(.1,1.7,.1,e,1.5,s,"#e9e2d0"));return t.push(V(1.9,.12,3.4,0,2.4,0,"#2f62c9")),tt(t.map(G))}function _s(c){const t=[],e=c/2,s=r=>40+9*(r/e)**2,n=r=>45+24*(r/e)**2,a=(r,l,h,f)=>t.push(F(new Qe(new Je(Array.from({length:15},(v,x)=>new N(-e+x*c/14,r(-e+x*c/14),l))),40,h,5),f,.2));for(const r of[-1.3,1.3]){a(n,r,.2,"#3c3f45"),a(s,r,.16,"#3c3f45");for(const l of[-e,e])t.push(V(1.6,74,1.6,l,35,r*1.6,"#8d3a24"))}for(const r of[-e,e])t.push(V(1.6,1.6,6,r,71,0,"#8d3a24"));const i=60,o=["#2f62c9","#f4f1e6","#c9252f","#2c8a43","#efc12f"];for(let r=0;r<i;r++){const l=-e+(r+.5)*c/i;t.push(V(c/i-.25,.18,2.6,l,s(l),0,"#9a7448")),t.push(V(.09,n(l)-s(l),.09,l,(n(l)+s(l))/2,1.3,"#55585e")),t.push(V(1.25,1.5,.05,l,n(l)-.95,-1.3,o[r%5]))}return tt(t.map(G))}function Is(){const c=new $t;for(let t=0;t<10;t++){const e=t%2?.62:1.4,s=t/10*Math.PI*2+Math.PI/2;t?c.lineTo(Math.cos(s)*e,Math.sin(s)*e):c.moveTo(Math.cos(s)*e,Math.sin(s)*e)}return G(F(new Ae(c,{depth:.35,bevelEnabled:!0,bevelSize:.12,bevelThickness:.14,bevelSegments:1}).translate(0,0,-.17),"#e8930c",.7,.3))}const ot=(c,t,e,s,n,a=0,i=[1,1,1])=>F(new Nt(c,c>.3?9:6,c>.3?6:4).scale(...i).translate(t,e,s),n,a),O=(c,t,e,s,n=0)=>{const a=new N(...c),i=new N(...t),o=new ts(e,a.distanceTo(i),1,5).applyQuaternion(new Pe().setFromUnitVectors(new N(0,1,0),i.clone().sub(a).normalize())),r=a.add(i).multiplyScalar(.5);return F(o.translate(r.x,r.y,r.z),s,n)},Be="#a86c45",Le=c=>[F(new Z(.2,.17,.52,9).scale(1,1,.68).translate(0,1.2,0),"#ffffff",c),F(new Z(.19,.2,.13,9).scale(1,1,.72).translate(0,.95,0),"#e8dcc0",c),ot(.135,0,1.62,0,Be,c,[.92,1.1,.96])];function Us(){return tt([...Le(1),O([-.1,.86,0],[-.13,.08,.05],.075,"#5c5348"),O([.1,.86,0],[.14,.08,-.06],.075,"#5c5348"),F(new Z(.1,.135,.13,9).rotateZ(.12).translate(.01,1.77,0),"#c23a34",1),O([-.22,1.4,.02],[-.12,1.08,.36],.055,"#ffffff",1),O([.22,1.4,.02],[.05,1.02,.42],.055,"#ffffff",1),O([.05,1.3,.24],[-.05,.62,.95],.022,"#7a5532",1),F(new ee(.2,.04,.24).rotateX(.9).translate(-.05,.56,.93),"#50555c",1),F(new Z(.24,.13,.46,9,1).translate(0,1.22,-.31),"#a97a3e",1),ot(.22,0,1.46,-.31,"#5f8a35",1,[1,.6,1])].map(G))}function ge(c=!1){const t=c?[O([-.1,.86,0],[-.13,.1,0],.09,"#23272e"),O([.1,.86,0],[.13,.1,0],.09,"#23272e")]:[F(new Z(.17,.32,.86,10).translate(0,.5,0),"#ffffff")],e=c?ot(.165,0,1.68,-.02,"#ffffff",0,[1,.85,1]):ot(.15,0,1.68,-.03,"#1b1512",0,[1,.9,1]),s=c?[V(.36,.5,.2,0,1.2,-.22,"#2f62c9")]:[F(new te(.2,.06,6,12).rotateX(1.4).translate(0,1.4,0),"#c8242f")];return tt([...Le(0),...t,e,...s,O([-.22,1.4,0],[-.3,.96,.05],.058,"#ffffff"),O([.22,1.4,0],[.5,1.82,0],.055,"#ffffff",2),ot(.065,.54,1.9,0,Be,2)].map(G))}function Es(c=!1){const t=c?"#2a1c14":"#33302f",e=[ot(.5,0,1.05,0,t,0,[.82,.86,1.75]),ot(.36,0,1.25,.55,t,0,[.9,.95,1]),ot(.24,0,.98,1.1,t,3,[.8,.85,1.45]),O([0,1.15,-.8],[0,.55,-.95],.04,c?"#e8e0d2":t)];for(const s of[-.24,.24])for(const n of[-.55,.5])e.push(O([s,.75,n],[s,.08,n],.085,t));c&&e.push(F(new Z(.42,.5,.55,12,1,!0).scale(1,1,1.75).translate(0,.72,0),"#1f150f"),ot(.26,0,1.52,.1,"#c8242f",0,[1.3,.35,1.5]));for(const s of[-1,1])e.push(F(new te(.24,.035,5,9,2.3).rotateZ(s>0?-.6:1.45).translate(s*.3,1.2,.98),"#d8cfbd",3));return tt(e.map(G))}function Bs(c,t){const e=(r,l)=>{const h=new Y;return h.setAttribute("position",new bt([...r,r[0],r[1],r[2],r[6],r[7],r[8],r[3],r[4],r[5]],3)),h.computeVertexNormals(),F(h,l,0,.12)},[s,n,a,i]=[[0,1.4,0],[-1.4,0,-.2],[1.4,0,-.2],[0,-1.4,0]],o=[e([...s,...n,0,0,.1],c),e([0,0,.1,...n,...i],t),e([...s,0,0,.1,...a],t),e([0,0,.1,...i,...a],c),O([0,1.4,.03],[0,-1.4,.03],.025,"#c9a468"),O([-1.4,0,-.18],[0,.35,.13],.02,"#c9a468"),O([1.4,0,-.18],[0,.35,.13],.02,"#c9a468")];for(let r=0;r<6;r++)o.push(V(.42-r*.04,.26,.02,Math.sin(r*1.1)*.18,-1.7-r*.42,.02,r%2?c:t,0,.12));return tt(o.map(G))}function Ls(){const c=(t,e,s)=>G(F(new Z(.8,.8,e,8,1,!1,0,t).translate(0,0,-.75).rotateX(Math.PI/2),s,.5));return[c(.9,.9,"#565d68"),G(F(at([[0,0,1.2,.12],[.8,.5,1.25,.05]]),"#d8391f",.5)),c(.5,1.3,"#454b55"),G(V(.5,.05,.35,0,0,0,"#26272a",.55)),G(F(at([[0,0,.8,.1],[.55,.3,.8,.04]]),"#e9e6dd",.5))]}const $=`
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
`,Oe=`
uniform sampler2D uRock, uPhoto, uPhoto2;
uniform vec3 uRockA, uRockB;
uniform float uWet;
vec4 stone(vec3 p, vec3 w, vec2 k) { return texture2D(uRock, p.zy * k) * w.x + texture2D(uRock, p.xy * k + 0.37) * w.z + texture2D(uRock, p.xz * k.x + 0.71) * w.y; }
vec3 tri(sampler2D t, vec3 p, vec3 w) { return texture2D(t, p.zy).rgb * w.x + texture2D(t, p.xy).rgb * w.z + texture2D(t, p.xz).rgb * w.y; }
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
  // Photographs of real rock: one close up, one of a whole face, so neither is seen to repeat.
  vec3 small = tri(uPhoto, p * 0.052, w);
  vec3 large = tri(uPhoto2, p * 0.0137 + 0.2, w);
  vec3 col = mix(small * 1.25, large * 1.9, 0.42 + 0.3 * (1.0 - near)) * (0.55 + large.g * 4.2);
  float grey = dot(col, vec3(0.3, 0.55, 0.15));
  #ifdef GORGE
    // Wet cliffs grow moss, ferns and hanging grass wherever a root can hold.
    col = mix(col, vec3(0.055, 0.1, 0.03) * (0.6 + small.g * 6.0), smoothstep(0.42, 0.62, b.a * 0.55 + a.b * 0.5) * 0.85);
  #endif
  col = mix(vec3(grey), col, 0.8) * mix(uRockA, uRockB, clamp(a.a * 0.7 + b.a * 0.4, 0.0, 1.0)) * 3.1;
  #ifdef CANYON
    // Layer on layer of old sea floor: red, ochre and cream, a little bent, with pillars worn into them.
    float y = p.y + (texture2D(uNoise, p.xz * 0.0021).b - 0.5) * 26.0;
    float k = texture2D(uNoise, vec2(y * 0.021, 0.31)).b;
    float fine = texture2D(uNoise, vec2(y * 0.11, 0.77)).a;
    vec3 band = mix(vec3(0.36, 0.115, 0.05), vec3(0.62, 0.33, 0.13), smoothstep(0.32, 0.5, k));
    band = mix(band, vec3(0.74, 0.6, 0.42), smoothstep(0.55, 0.68, k) * 0.85);
    band = mix(band, vec3(0.3, 0.27, 0.27), smoothstep(0.72, 0.8, fine) * 0.4);
    col = band * (0.45 + 0.4 * a.a + min(grey * 2.6, 0.75)) * (0.85 + 0.3 * fine);
    // The sky caves of Mustang: rooms dug into the cliffs long ago.
    float u = abs(n.x) > abs(n.z) ? p.z : p.x;
    vec2 g = vec2(u / 9.0, p.y / 8.0);
    vec2 id = floor(g);
    vec2 q = (fract(g) - 0.5) * vec2(9.0, 8.0);
    float some = step(0.8, fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453)) * step(0.5, texture2D(uNoise, id * 0.031).b) * step(14.0, p.y) * smoothstep(0.62, 0.4, n.y);
    col *= 1.0 - 0.92 * some * smoothstep(1.35, 1.1, length(q * vec2(1.0, 0.8)));
    return col * mix(1.0, 0.6, uWet);
  #elif defined(ICE)
    // Dark rock high up, seen between the snow.
    return col * vec3(0.8, 0.85, 0.95);
  #else
    col *= mix(1.0, 0.55, max(uWet, smoothstep(4.0, 0.5, p.y)));
    return col;
  #endif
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
#ifdef ICE
// Old ice: white where it is crushed, deep blue where light goes far in, in bands year on year.
vec3 iceAt(vec3 p, float cav) {
  float y = p.y * 0.6 + texture2D(uNoise, p.xz * 0.02).b * 7.0;
  float band = texture2D(uNoise, vec2(y * 0.09, p.z * 0.004)).b;
  return mix(vec3(0.72, 0.86, 0.95), vec3(0.1, 0.42, 0.62), clamp(smoothstep(0.35, 0.7, band) * 0.6 + smoothstep(0.8, 0.25, cav) * 0.75, 0.0, 1.0));
}
#endif
`,Os=`
attribute vec3 info; // hollow (0 deep gully .. 1 crest), metres from the river bank, sun (0 in shadow .. 1)
varying vec3 vP, vN, vI;
void main() {
  vP = position; vN = normal; vI = info;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}`,Gs=`
${$}
${Oe}
uniform float uSnow, uGreen;
uniform vec3 uGrass, uSnowCol;
uniform sampler2D uTurf, uSoil, uCarve;
uniform vec4 uCarveAt; // the middle of the name, and how wide it is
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
  // Photographs of turf and trodden earth, each at two sizes so the tiles do not show.
  vec3 soil = mix(texture2D(uSoil, vP.xz * 0.11).rgb, texture2D(uSoil, vP.zx * 0.017).rgb, 0.35 + 0.4 * (1.0 - near)) * vec3(1.2, 1.1, 0.95);
  vec3 grass = mix(texture2D(uTurf, vP.xz * 0.1).rgb, texture2D(uTurf, vP.zx * 0.019).rgb, 0.35 + 0.45 * (1.0 - near));
  grass = grass * mix(vec3(0.5, 0.92, 0.55), vec3(0.95, 1.12, 0.62), clamp(t1.b * 1.5 - 0.25, 0.0, 1.0)) * (1.15 + 0.5 * t2.b);
  grass = mix(grass, soil, smoothstep(0.5, 0.85, t1.a * 0.75 + t3.b * 0.3) * 0.55);
  // Terraced fields on the gentler slopes, as in the hills of Nepal.
  float step1 = fract(vP.y / 3.1 + t1.b * 0.25);
  float farm = smoothstep(6.0, 16.0, vI.y) * smoothstep(105.0, 60.0, vI.y) * uGreen;
  grass = mix(grass, mix(vec3(0.13, 0.23, 0.05), vec3(0.36, 0.29, 0.08), step(0.5, fract(floor(vP.y / 3.1) * 0.37 + t1.a))) * (0.45 + 0.5 * t3.b + grass.g * 1.6), farm * 0.6);
  grass *= 1.0 - farm * 0.55 * smoothstep(0.78, 0.95, step1);
  float meadow = smoothstep(0.6, 0.8, n.y + (t2.b - 0.5) * 0.34 + (cav - 0.7) * 0.12) * smoothstep(uSnow * 1.05, uSnow * 0.55, vP.y + (t1.b - 0.5) * 60.0) * (0.12 + 0.88 * uGreen);
  vec3 col = mix(rock, grass, meadow);
  vec3 gn = normalize(n + vec3(t3.r - 0.5, 0.0, t3.g - 0.5) * 0.7 * near + vec3(t2.r - 0.5, 0.0, t2.g - 0.5) * 0.5);
  bn = normalize(mix(bn, gn, meadow));
  #if defined(FOREST)
    // The forest floor, and gravel only right beside the stream.
    float under = smoothstep(4.0, -2.0, vI.y);
    col = mix(col, mix(grass * 0.55, soil * 0.6, smoothstep(0.4, 0.7, t2.b)), under * 0.85);
    float shore = smoothstep(0.7, -0.2, vP.y) * 0.9;
    col = mix(col, mix(vec3(dot(soil, vec3(0.33))), soil, 0.5) * (0.7 + 0.9 * t3.b), shore);
  #elif defined(CANYON)
    // Pale sand and pebbles in a river bed that is dry most of the year.
    float bed = smoothstep(4.5, 1.5, vP.y) * smoothstep(0.6, 0.85, n.y);
    float line = texture2D(uNoise, vec2(vP.x * 0.018 + t1.b * 0.4, vP.z * 0.0022)).b;
    vec3 sand = mix(vec3(1.35, 1.2, 1.05), vec3(1.95, 1.95, 1.95), smoothstep(0.42, 0.62, line));
    col = mix(col, soil * sand * (0.75 + 0.35 * t2.b), bed);
    bn = normalize(mix(bn, gn, bed));
  #elif !defined(ICE)
    // Gravel along the water.
    float shore = smoothstep(3.0, 0.7, vP.y + t2.b * 1.6) * smoothstep(0.55, 0.8, n.y);
    col = mix(col, mix(vec3(dot(soil, vec3(0.33))), soil, 0.4) * (0.6 + 0.9 * t3.b), shore);
  #endif
  float snow = smoothstep(-16.0, 22.0, vP.y - uSnow + (t1.b - 0.5) * 90.0 + (cav - 0.7) * 34.0) * smoothstep(0.36, 0.62, bn.y + 0.1 * near);
  col = mix(col, uSnowCol, snow);
  bn = normalize(mix(bn, n, snow * 0.6));
  #ifdef ICE
    // The glacier: snow cut by blue cracks that run across it, dirt in long lines down its sides.
    float glacier = smoothstep(26.0, 4.0, vP.y) * smoothstep(0.45, 0.7, n.y);
    float bend = texture2D(uNoise, vP.xz * 0.006).b;
    vec2 cr = texture2D(uNoise, vec2(vP.x * 0.006 + bend * 0.3, vP.z * 0.03 + bend * 0.7)).ba;
    float crack = smoothstep(0.045, 0.008, abs(cr.x - 0.5)) * smoothstep(0.42, 0.55, cr.y);
    vec3 firn = mix(uSnowCol * (0.36 + 0.2 * t2.b + 0.12 * t3.b), vec3(0.24, 0.5, 0.64), smoothstep(0.5, 0.75, t1.a) * 0.6);
    firn = mix(firn, vec3(0.02, 0.2, 0.36), crack * 0.95);
    firn = mix(firn, vec3(0.3, 0.29, 0.28) * (0.6 + 0.8 * t3.b), smoothstep(8.0, 0.0, abs(vI.y - 3.0 + (t2.b - 0.5) * 16.0)) * 0.55);
    firn = mix(firn, vec3(0.2, 0.62, 0.76), smoothstep(0.6, -0.3, vP.y));
    col = mix(col, firn, glacier);
    bn = normalize(mix(bn, normalize(n + vec3(t3.r - 0.5, 0.0, t3.g - 0.5) * 0.35 * near), glacier));
    // Snow lies on every ledge here, and a face too steep for it shows blue ice.
    col = mix(col, iceAt(vP, cav), (1.0 - glacier) * smoothstep(0.55, 0.8, t1.b) * smoothstep(0.7, 0.4, n.y) * 0.7);
    snow = max(snow, glacier);
    meadow = 0.0;
  #endif
  if (abs(vP.z - uCarveAt.z) < 7.0 && n.z > 0.4) {
    // The name, cut into the mountainside: fresh pale stone, dark upper edges where the cut goes in.
    vec2 q = vec2((vP.x - uCarveAt.x) / uCarveAt.w, (vP.y - uCarveAt.y) * 2.0 / uCarveAt.w) + 0.5;
    if (min(q.x, q.y) > 0.0 && max(q.x, q.y) < 1.0) {
      float cut = texture2D(uCarve, q).r;
      float above = texture2D(uCarve, q + vec2(0.004, 0.012)).r;
      float below = texture2D(uCarve, q - vec2(0.004, 0.012)).r;
      vec3 pale = vec3(1.2, 1.12, 0.96) * (0.7 + 0.45 * t2.b + 0.3 * cav);
      col = mix(col, pale, cut);
      col *= 1.0 - 0.7 * cut * (1.0 - above) - 0.6 * (1.0 - cut) * above;
      col += pale * 0.15 * (1.0 - cut) * below;
      bn = normalize(mix(bn, n, cut * 0.7));
      snow *= 1.0 - cut;
    }
  }
  col = lit(col, bn, n, vP, vI.z, (0.3 + 0.7 * vI.x) * mix(0.45 + 0.55 * min(cav, 1.0), 1.0, max(meadow, snow)), 
  #if defined(CANYON) || defined(FOREST)
    uWet * 0.7
  #else
    max(uWet * 0.8, smoothstep(5.0, 0.5, vP.y) * 0.5) * (1.0 - snow)
  #endif
  );
  gl_FragColor = vec4(haze(col, vP), 1.0);
}`,Ge=`
varying vec3 vP, vN, vL;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vP = w.xyz; vN = mat3(modelMatrix) * normal; vL = position;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,We=`
${$}
${Oe}
uniform vec3 uSnowCol;
uniform float uLit;
varying vec3 vP, vN, vL;
void main() {
  vec3 n = normalize(vN);
  vec3 bn;
  float cav;
  vec3 col = rockAt(vP, n, exp(-distance(vP, cameraPosition) * 0.0032), bn, cav) * (0.35 + 0.75 * cav);
  #if defined(ICE)
    col = mix(iceAt(vP, cav), uSnowCol, smoothstep(0.35, 0.7, bn.y));
  #elif !defined(CANYON)
    float moss = smoothstep(0.45, 0.8, bn.y) * smoothstep(8.0, 20.0, vP.y);
    col = mix(col, vec3(0.12, 0.17, 0.05), moss * 0.8);
  #endif
  col = lit(col, bn, n, vP, uLit, 0.4 + 0.6 * min(cav, 1.0), 0.35 + 0.5 * uWet);
  #if !defined(CANYON) && !defined(ICE) && !defined(FOREST)
    col = mix(col, uHor * 0.8 + uSunCol * 0.12, smoothstep(1.6, 0.0, vP.y + sin(uTime * 2.0 + vP.x) * 0.25) * 0.75);
  #endif
  gl_FragColor = vec4(haze(col, vP), 1.0);
}`,Ws=Ge.replace("vL = position;","vL = position * length(modelMatrix[0].xyz) * 2.2 + modelMatrix[1].w + 60.0;"),qs=We.replace("rockAt(vP, n,","rockAt(vL, n,"),js=`
attribute vec4 look; // size in metres, how strong, 0 dust .. 1 spray .. 2 spark, a random number
uniform float uPx;
varying vec4 vK;
void main() {
  vK = look;
  vec4 p = viewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
  gl_PointSize = look.y <= 0.0 ? 0.0 : min(look.z > 1.5 && look.z < 2.5 ? 26.0 : 420.0, look.x * uPx / max(1.0, -p.z));
}`,Hs=`
uniform vec3 uHor, uTop, uSunCol, uRockB;
uniform sampler2D uNoise;
varying vec4 vK;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d = dot(q, q);
  if (d > 1.0) discard;
  float n = texture2D(uNoise, gl_PointCoord * 0.35 + vK.w).b;
  vec3 air = uHor * 0.7 + uTop * 0.3 + uSunCol * 0.18;
  if (vK.z > 2.5) gl_FragColor = vec4(air * 0.16, smoothstep(1.0, 0.1, d + (n - 0.5) * 1.1) * vK.y * 1.1);
  else if (vK.z > 1.5) gl_FragColor = vec4(vec3(5.0, 2.4, 0.7) * vK.y, (1.0 - d) * vK.y);
  else gl_FragColor = vec4(air * (vK.z > 0.5 ? vec3(1.15) : uRockB * 1.5 + 0.1), smoothstep(1.0, 0.1, d + (n - 0.5) * 1.1) * vK.y);
}`,Ys=`
varying vec3 vN, vD, vO;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vN = mat3(modelMatrix) * normal; vD = w.xyz - cameraPosition; vO = position;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Ks=`
uniform vec3 uCol;
uniform float uTime, uAmt;
varying vec3 vN, vD, vO;
void main() {
  float f = 1.0 - abs(dot(normalize(vN), normalize(vD)));
  float band = 0.75 + 0.25 * sin(vO.y * 5.0 + vO.x * 3.0 - uTime * 3.0);
  gl_FragColor = vec4(uCol * (pow(f, 3.0) * 1.1 * band + 0.02), 1.0) * uAmt;
}`,Xs=`
attribute vec2 bed; // height of the ground under the water (above 0: a shore), sun (0 in shadow .. 1)
varying vec3 vP;
varying vec2 vB;
void main() {
  vP = position; vB = bed;
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}`,Vs=`
${$}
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
}`,Zs=`
varying vec3 vR;
void main() {
  vR = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}`,$s=`
${$}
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
}`,Qs=`
precision highp sampler3D;
${$}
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
}`,Js=`
uniform sampler2D uTex;
uniform vec2 uDir;
varying vec2 vU;
void main() {
  vec4 c = texture2D(uTex, vU) * 0.28;
  c += (texture2D(uTex, vU + uDir) + texture2D(uTex, vU - uDir) + texture2D(uTex, vU + uDir * vec2(1.0, -1.0)) + texture2D(uTex, vU + uDir * vec2(-1.0, 1.0))) * 0.12;
  c += (texture2D(uTex, vU + uDir * vec2(1.7, 0.0)) + texture2D(uTex, vU - uDir * vec2(1.7, 0.0)) + texture2D(uTex, vU + uDir * vec2(0.0, 1.7)) + texture2D(uTex, vU - uDir * vec2(0.0, 1.7))) * 0.06;
  gl_FragColor = c;
}`,to=`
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
}`,jt=`
attribute vec3 color;
attribute vec2 mat; // shine, glow
uniform float uTime;
varying vec3 vP, vN, vC;
varying vec2 vM;
void main() {
  mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
    m = m * instanceMatrix;
  #endif
  vec3 q = position;
  vec3 nq = normal;
  vC = color; vM = mat;
  #ifdef PEOPLE
    float who = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
    float beat = uTime * (2.0 + who) + who * 40.0;
    vec3 pivot = mat.x < 1.5 ? vec3(0.0, 0.95, 0.0) : mat.x < 2.5 ? vec3(0.22, 1.4, 0.0) : vec3(0.0, 1.2, 0.6);
    float turn = mat.x < 0.5 ? 0.0 : mat.x < 1.5 ? 0.62 + 0.42 * sin(beat) : mat.x < 2.5 ? 0.45 * sin(beat * 2.6) : 0.3 + 0.25 * sin(beat * 0.3);
    vec2 cs = vec2(cos(turn), sin(turn));
    if (mat.x > 1.5 && mat.x < 2.5) { q.xy = pivot.xy + mat2(cs.x, cs.y, -cs.y, cs.x) * (q.xy - pivot.xy); }
    else if (mat.x > 0.5) { q.yz = pivot.yz + mat2(cs.x, cs.y, -cs.y, cs.x) * (q.yz - pivot.yz); nq.yz = mat2(cs.x, cs.y, -cs.y, cs.x) * nq.yz; }
    if (min(color.r, min(color.g, color.b)) > 0.99) vC = mix(vec3(0.5, 0.08, 0.07), vec3(0.06, 0.2, 0.42), smoothstep(0.3, 0.34, who)) * step(who, 0.62) + mix(vec3(0.62, 0.36, 0.05), vec3(0.1, 0.32, 0.16), step(0.82, who)) * step(0.62, who);
    vM.x = 0.0;
  #endif
  vec4 w = m * vec4(q, 1.0);
  vP = w.xyz; vN = mat3(m) * nq;
  #if defined(USE_INSTANCING) && !defined(PEOPLE)
    // No two houses or trees quite the same colour.
    float id = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
    if (mat.y == 0.0) vC *= vec3(0.72 + 0.5 * id, 0.8 + 0.35 * fract(id * 7.0), 0.72 + 0.5 * fract(id * 13.0));
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Ht=`
${$}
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
}`,eo=`
attribute vec3 color;
attribute vec2 mat;
varying vec3 vP, vN, vC, vO, vM3;
varying vec2 vM;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vP = w.xyz; vN = mat3(modelMatrix) * normal; vC = color; vM = mat; vO = position; vM3 = normal;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,so=`
${$}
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
}`,oo=`
attribute vec2 age; // 0 at the wing .. 1 where it fades, which side
varying vec2 vA;
varying vec3 vP;
void main() { vA = age; vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,ao=`
${$}
uniform vec3 uTint[2];
uniform float uStrong;
varying vec2 vA;
varying vec3 vP;
void main() {
  vec3 c = vA.y < 0.0 ? uTint[0] : uTint[1];
  gl_FragColor = vec4(c * (uSunCol * 0.3 + uTop * 0.6 + uHor * 0.5), pow(clamp(1.0 - vA.x, 0.0, 1.0), 1.5) * smoothstep(0.0, 0.04, vA.x) * uStrong);
}`,no=`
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
  #ifdef ICE
    // Up here it falls as snow: soft flakes that drift.
    p.xy += 0.8 * vec2(sin(uTime * 1.7 + drop.x * 40.0), cos(uTime * 1.3 + drop.z * 40.0));
    side = normalize(cross(vec3(0.0, 1.0, 0.0), p - cameraPosition));
    p += vec3(0.0, 1.0, 0.0) * position.y * (0.09 + 0.1 * k) + side * position.x * (0.045 + 0.05 * k);
  #else
    p += dir * position.y * (1.1 + 1.7 * k) + side * position.x * (0.012 + 0.016 * fract(drop.y * 37.0));
  #endif
  float d = distance(p, cameraPosition);
  vA = smoothstep(2.0, 6.0, d) * smoothstep(34.0, 18.0, d) * step(fract(drop.y * 57.0), uRain) * (0.55 + 0.45 * k);
  vY = position.y + 0.5;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,io=`
attribute vec2 run; // across -1..1, metres down from the top
varying vec2 vR;
varying vec3 vP;
void main() { vR = run; vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,ro=`
${$}
varying vec2 vR;
varying vec3 vP;
void main() {
  // Falling water speeds up, so the pattern is drawn out on the way down.
  float fall = sqrt(vR.y + 4.0) * 0.32;
  float a = texture2D(uNoise, vec2(vR.x * 0.21 + 0.3, fall * 0.5 - uTime * 0.42)).b;
  float b = texture2D(uNoise, vec2(vR.x * 0.8, fall * 1.4 - uTime * 0.95)).a;
  float w = smoothstep(1.0, 0.5, abs(vR.x) + (b - 0.5) * 0.9 + (a - 0.5) * 0.5);
  float strand = smoothstep(0.25, 0.7, a * 0.55 + b * 0.6);
  vec3 c = mix(uTop * 0.55 + uHor * 0.25, uHor * 0.75 + uTop * 0.55 + uSunCol * 0.2, strand) * 1.05;
  gl_FragColor = vec4(haze(c, vP), w * (0.45 + 0.55 * strand) * smoothstep(0.0, 5.0, vR.y));
}`,lo=`
uniform vec3 uHor, uTop;
uniform float uFlash;
uniform vec4 uLamp;
varying float vA, vY;
// Thin at both ends, brightest near the lower one, like a drop caught by a camera.
void main() { gl_FragColor = vec4((uHor + uTop) * 1.05 + uFlash * 0.7 + uLamp.w * 0.16, vA * 0.44 * smoothstep(0.0, 0.25, vY) * smoothstep(1.0, 0.35, vY)); }`,co=`
attribute vec2 edge; // across the thread -1..1, how strong this branch is
varying vec2 vE;
void main() { vE = edge; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ho=`
uniform float uFlash;
varying vec2 vE;
void main() {
  float e = abs(vE.x);
  float on = min(uFlash * 3.0, 1.8);
  gl_FragColor = vec4((vec3(9.0, 9.6, 12.0) * smoothstep(0.2, 0.07, e) + vec3(0.55, 0.7, 1.7) * pow(1.0 - e, 2.5)) * vE.y * on, 1.0);
}`,xe=`
varying vec2 vU;
void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,uo=`
uniform float uTime, uPower;
varying vec2 vU;
void main() {
  // At the thin end smoothing can carry v just past 1; a power of a negative number draws black specks.
  float v1 = clamp(1.0 - vU.y, 0.0, 1.0);
  float knots = 0.6 + 0.4 * pow(0.5 + 0.5 * cos(vU.y * 25.0), 3.0);
  float a = pow(v1, 1.8) * knots * (0.9 + 0.1 * sin(uTime * 61.0 + vU.y * 9.0));
  gl_FragColor = vec4(mix(vec3(1.0, 0.3, 0.07), vec3(0.95, 0.75, 0.62), pow(v1, 2.5)) * a * (0.35 + 1.7 * uPower), a);
}`,fo=`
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
}`,Xt=`
varying vec2 vU;
void main() { vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,mo=`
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
}`,vo=`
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
}`,yt=5,po=`
attribute vec4 seed; // which way it flies (a direction), a random number
attribute float slot; // rocket number; + 0.5 for the sparks of its climb
uniform vec4 uRocket[${yt}]; // x, z, height it bursts at, seconds since lift-off
uniform vec4 uTint[${yt}]; // colour, height it starts from
uniform float uPx, uClimb;
varying vec4 vC;
void main() {
  int i = int(slot);
  vec4 k = uRocket[i];
  vec4 c = uTint[i];
  bool tail = fract(slot) > 0.25;
  float t = k.w - uClimb;
  vec3 p = vec3(k.x, 0.0, k.y);
  float size;
  float on;
  vec3 col;
  if (k.w < 0.0) { size = 0.0; on = 0.0; col = vec3(0.0); }
  else if (tail) {
    // Gold sparks left hanging along the way up; they drift down and go out.
    float born = seed.w * uClimb;
    float age = k.w - born;
    float u = min(1.0, born / uClimb);
    p.y = c.w + (k.z - c.w) * (1.0 - pow(1.0 - u, 1.7)) - age * age * 1.6;
    p.xz += seed.xz * (0.25 + age * 1.3);
    on = step(0.0, age) * smoothstep(0.75, 0.0, age);
    float head = smoothstep(0.14, 0.0, age);
    size = 0.55 + 1.6 * head;
    col = mix(vec3(1.0, 0.42, 0.08), vec3(1.0, 0.86, 0.5), head) * 2.2;
  } else {
    float drag = (1.0 - exp(-t * 2.6)) / 2.6;
    float far = seed.w > 0.72 ? 13.0 : 26.0 + 5.0 * fract(seed.w * 37.0);
    p.y = k.z - t * t * 2.6;
    p += seed.xyz * far * drag;
    float life = 1.5 + 0.8 * fract(seed.w * 91.0);
    on = step(0.0, t) * smoothstep(life, life * 0.45, t) * (t > 0.9 ? 0.55 + 0.45 * sin(t * 40.0 + seed.w * 300.0) : 1.0);
    size = 0.95 * (1.0 - 0.45 * min(1.0, t / life));
    vec3 inner = c.rgb.yzx;
    col = mix(mix(c.rgb, inner, step(0.72, seed.w)) * 2.4, vec3(3.0, 2.7, 2.2), smoothstep(0.22, 0.0, t));
  }
  vC = vec4(col, on);
  vec4 e = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * e;
  gl_PointSize = on <= 0.0 ? 0.0 : clamp(size * uPx / max(1.0, -e.z), 1.6, 34.0);
}`,go=`
varying vec4 vC;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d = dot(q, q);
  if (d > 1.0) discard;
  // A solid coloured spark with a white heart: it must show against a bright sky too.
  float a = smoothstep(1.0, 0.25, d) * vC.a;
  gl_FragColor = vec4(mix(vC.rgb, vec3(3.0), smoothstep(0.22, 0.0, d) * 0.5), a);
}`,Q=110,nt=13,xo={river:{n:46,kinds:["oak","pine"]},forest:{n:170,kinds:["pine","oak"]},lake:{n:84,kinds:["pine"]},canyon:{n:5,kinds:["oak"]},gorge:{n:60,kinds:["oak","pine"]},ice:{n:0,kinds:["pine"]}},we={river:["board","temple","stupa"],forest:["stupa","board","wheels"],lake:["temple","board","stupa"],canyon:["stupa","board","wheels"],gorge:["board","stupa","temple"],ice:["board","stupa","board"]},wo={stupa:1.3,temple:1.35,wheels:1.6,board:1},yo={stupa:[11,24],temple:[10,25],wheels:[6,5],board:[11,19]},kt=8,Vt=5,dt=215,pt=2100,gt={half:40,low:44,high:56};class bo{constructor(t,e,s,n,a,i,o){this.scene=t,this.U=e,this.v=s,this.m=n,this.houses=[],this.houseHigh=8,this.boats=null,this.folk=[],this.crowd=[],this.marks=[],this.bin=[],this.off=0,this.tier=2,this.lastTrees=-99,this.aired=new Set;const r=this.P=je(i?1:0,`${n.name.ne}  ·  ${n.name.en}`),l=xo[n.land];this.n=l.n;const h=new es(16777215,Math.PI);h.position.copy(e.uSun.value),t.add(h),this.lights={sun:h};const f=new Ft;f.add(o.clone());const v=new He(a),x=v.fromScene(f,0,.1,100);if(v.dispose(),t.environment=x.texture,this.bin.push(x),n.land==="ice"){const m=new L({vertexShader:jt,fragmentShader:Ht,uniforms:e});this.houses.push(this.many(Rs(),m,nt*kt)),this.houseHigh=3.6}else{const m=r.houses(!1);for(const p of m)this.houses.push(this.many(p.geo,p.mats.map(g=>this.air(g)),nt*kt))}const u=new L({vertexShader:jt,fragmentShader:Ht,uniforms:e,defines:{PEOPLE:1}});this.folk=[n.land==="ice"?ge(!0):Us(),ge(n.land==="ice"),Es(n.land==="forest"||n.land==="ice"||n.land==="canyon")].map(m=>this.many(m,u,nt*Vt)),(n.land==="lake"||n.land==="river")&&(this.boats=this.many(Ns(),new L({vertexShader:jt,fragmentShader:Ht,uniforms:e}),nt)),l.n&&this.grow(a,l.kinds),we[n.land].forEach((m,p)=>{for(let g=0;g<2;g++){const d=m==="board"?r.make.board(26,5):m==="wheels"?r.make.wheels(1):r.make[m]();m!=="board"&&d.scale.setScalar(wo[m]*(n.land==="ice"?.6:1)),d.traverse(b=>this.dress(b)),t.add(d),this.marks.push({kind:m,g:d,k:p+g*3-6,s:-999,x:0,y:0})}}),this.gate=this.makeGate(),this.gate.traverse(m=>this.dress(m)),t.add(this.gate)}many(t,e,s){const n=new ze(t,e,s);return n.frustumCulled=!1,n.instanceMatrix.array.fill(0),this.scene.add(n),n}dress(t){const e=t;e.material&&([e.material].flat().forEach(s=>this.air(s)),e.castShadow=e.receiveShadow=!1)}air(t){if(this.aired.has(t))return t;this.aired.add(t);const e=t.onBeforeCompile;return t.onBeforeCompile=(s,n)=>{e.call(t,s,n),Object.assign(s.uniforms,this.U),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAir;`).replace("#include <project_vertex>",`#include <project_vertex>
        vec4 airP = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          airP = instanceMatrix * airP;
        #endif
        vAir = (modelMatrix * airP).xyz;`);const a=t instanceof rt;s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAir;
${$}`).replace("#include <opaque_fragment>",`${a?`vec3 airN = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
outgoingLight += diffuseColor.rgb * (LAMP * lamp(vAir, airN) + vec3(0.6, 0.66, 0.85) * struck(vAir, airN));`:""}
          outgoingLight = haze(outgoingLight, vAir);
          #include <opaque_fragment>`)},t.customProgramCacheKey=()=>`air${Mo(t)}${e.toString().length}`,t}grow(t,e){const s=this.air(new rt({map:wt("bark"),roughness:1})),n={pine:10466698,oak:11846798};e.forEach(a=>{const[i,o]=ss(os[a]),r=wt(a==="pine"?"leafPine":"leafOak");r.wrapS=r.wrapT=as;const l=new le().setFromBufferAttribute(o.attributes.position).union(new le().setFromBufferAttribute(i.attributes.position)),h=Math.max(-l.min.x,l.max.x,-l.min.z,l.max.z)*2,f=l.max.y,v=new N(0,f*.5,0),x=o.attributes.position,u=o.attributes.normal,m=new N;for(let D=0;D<x.count;D++)m.fromBufferAttribute(x,D).sub(v).normalize(),u.setXYZ(D,m.x,m.y*.7+.45,m.z);const p=this.air(this.through(new rt({map:r,alphaTest:.45,side:K,roughness:.85,color:n[a]}))),g=new Ct(256,320,{generateMipmaps:!0,minFilter:se,type:Pt}),d=new Ft,b=new Te(-h/2,h/2,f,0,-h,h*2);b.position.z=h;const M=new Dt({map:r,alphaTest:.4,side:K,color:n[a]}),w=new Dt({map:s.map});d.add(new R(i,w),new R(o,M)),t.setClearColor(1845778,0),t.setRenderTarget(g),t.clear(),t.render(d,b),t.setRenderTarget(null),t.setClearColor(0,1),M.dispose(),w.dispose(),this.bin.push(g);const C=D=>{const _=new ct(h,f,1,2).translate(0,f/2,0).rotateY(D),U=_.attributes.position;for(let W=0;W<U.count;W++)m.set(U.getX(W)/h*1.6,.3+U.getY(W)/f*.9,U.getZ(W)/h*1.6).normalize(),_.attributes.normal.setXYZ(W,m.x,m.y,m.z);return _},y=this.air(this.through(new rt({map:g.texture,alphaTest:.32,side:K,roughness:.9}))),S=Math.ceil(this.n/e.length)*nt,A=34,k=this.many(i,s,A),z=this.many(o,p,A);k.count=z.count=0,this.crowd.push({cards:this.many(tt([C(0),C(Math.PI/2)]),y,S),bark:k,leaf:z,all:new Float32Array(S*16),near:[]})})}through(t){return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal = normalize(vNormal);
nonPerturbedNormal = normal;`).replace("#include <aomap_fragment>",`reflectedLight.directSpecular = vec3(0.0);
reflectedLight.indirectSpecular = vec3(0.0);`).replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * uSunCol * vec3(1.1, 1.0, 0.5) * (0.04 + 0.35 * pow(clamp(dot(normalize(vAir - cameraPosition), uSun), 0.0, 1.0), 3.0));
#include <opaque_fragment>`)},t}bridgeBoard(){const e=this.P.make.board(15,0).children[0];return e.position.set(0,42.2,1.75),this.dress(e),e}makeGate(){const t=new qt,e=(p,g)=>t.add(new R(tt(p),g)),{half:s,low:n,high:a}=gt,i="#a5583c",o="#5a3018",r=[],l=[],h=[],f=[];for(const p of[-1,1]){const g=p*s;r.push(mt(vt(9,40,9,g,-14,0),"#c4b8a4",5),mt(vt(6.4,56,6.4,g,28,0),i,3));for(const[d,b,M,w]of[[14,5.6,3.3,2.6],[32,5.6,3.3,2.6],[56,6.4,.4,5]])h.push(mt(Ye(b,M,w,d,1).translate(g,0,0),"#9c4a30",3));for(const d of[12,30,54])l.push(mt(vt(7.6,1.2,7.6,g,d,0),o));f.push(Ke(.12,.9,5,63,12).translate(g,0,0))}l.push(mt(vt(s*2,1.1,1.4,0,a-.3,0),o),mt(vt(s*2,.9,1.2,0,n,0),o)),e(r.map(Lt),this.P.stone),e(l.map(Lt),this.P.wood);const v=this.P.paint.clone();v.side=K,e(h.map(Lt),v),e(f.map(Lt),this.P.gold);const x=Xe(2048,320,(p,g,d)=>{const b=p.createLinearGradient(0,0,0,d);b.addColorStop(0,"#c8242f"),b.addColorStop(1,"#93141f"),p.fillStyle=b,p.fillRect(0,0,g,d),p.strokeStyle="#ffd34d",p.lineWidth=10,p.strokeRect(12,12,g-24,d-24);for(const M of[44,g-288])p.drawImage(ns.logo,M,38,244,244);p.textAlign="center",p.textBaseline="middle",p.fillStyle="#fff",ie(p,`${ce.appNameNe}  ·  ${ce.appName}`,g/2,122,1380,156,800),p.fillStyle="#ffe08a",ie(p,`${this.m.name.ne}  ·  ${this.m.name.en}`,g/2,254,1380,84,700)});this.bin.push(x);const u=new rt({map:x,roughness:.7}),m=new rt({color:3808528});return t.add(new R(vt(s*2-6.6,a-n,.8,0,(n+a)/2,0),[m,m,m,m,u,u])),t}*plant(t,e,s){const n=e*Q,{v:a}=this,i=this.m.land,o=new ut,r=new Pe,l=new N(0,1,0),h=new ut().makeScale(0,0,0),f=(d,b,M,w,C=s()*6.28)=>{const y=d*(X(b,a)+this.off);return o.compose(new N(y+T(b),H(y,b,a)-w,-b),r.setFromAxisAngle(l,C),new N(M,M,M))},v=n+20+s()*70,x=st(1,v,a)>st(-1,v,a)?1:-1,u=st(x,v,a)>.5&&s()<.85?x:0,m=[];for(let d=0;d<kt;d++){const b=this.houses.length>1?(d+e+30)%this.houses.length:0;if(this.houses.forEach(w=>w.setMatrixAt(t*kt+d,h)),!u)continue;let M=0;for(let w=0;w<6&&(this.off=9+s()*34,M=v+(s()-.5)*78,!m.every(([C,y])=>Math.hypot(C-M,y-this.off)>11));w++)M=0;!M||this.taken(u*(X(M,a)+this.off),M,9)||(m.push([M,this.off]),this.houses[b].setMatrixAt(t*kt+d,f(u,M,i==="ice"?1+s()*.4:1+s()*.25,-.1,i==="ice"?s()*6:-u*Math.PI/2+(s()-.5)*.5)))}yield;for(const[d,b]of this.folk.entries())for(let M=0;M<Vt;M++){const w=v+(s()-.5)*90;this.off=d===1?5+s()*28:4+s()*16;const C=u&&m.every(([y,S])=>Math.hypot(y-w,S-this.off)>6.5)&&(d<2||M<2);b.setMatrixAt(t*Vt+M,C?f(u,w,d===2?1.35:1.45,.05,d===1?(s()-.5)*1.6:s()*6.28):h)}const p=i==="forest",g=this.crowd.length;for(let d=0;d<this.n;d++){d%40===39&&(yield);const b=n+s()*Q;let M=s()<.5?-1:1;const w=X(b,a);this.off=p&&d%5<3?-w*s():5+s()**1.4*(p?120:95),i==="canyon"&&(M=u,this.off=3+s()*20);const C=M*(w+this.off),y=M&&(p?Ie(C,b)>11:st(M,b,a)>.3)&&m.every(([k,z])=>M!==u||Math.hypot(k-b,z-this.off)>7)&&!this.taken(C,b,4),S=this.crowd[d%g],A=t*Math.ceil(this.n/g)+Math.floor(d/g);(y?f(M,b,.8+s()*.7,.3):h).toArray(S.all,A*16),S.cards.setMatrixAt(A,y?o:h)}if(this.boats){const d=n+s()*Q,b=(s()<.5?-1:1)*(12+s()*(X(d,a)-26));this.boats.setMatrixAt(t,s()<.6?o.compose(new N(b+T(d),-.15,-d),r.setFromAxisAngle(l,s()*6.28),new N(1.25,1.25,1.25)):h)}}flush(){for(const t of[...this.houses,...this.folk,...this.crowd.map(e=>e.cards),this.boats])t&&(t.instanceMatrix.needsUpdate=!0);for(const t of this.crowd)t.near=[];this.lastTrees=-99}spot(t){const{s:e,side:s}=Ue(t,this.v),n=we[this.m.land][(t%3+3)%3],a=s*(X(e,this.v)+(n==="board"?7:n==="wheels"?8:17)),i=3,o=Math.max(...[-i,0,i].flatMap(r=>[-i,0,i].map(l=>H(a+r,e+l,this.v,5))))-(n==="board"?1:.6);return{s:e,d:a,y:o,side:s}}taken(t,e,s){const n=Math.round((e-_t)/It),a=_t+n*It;if(Math.abs(e-a)<15+s){const r=this.spot(n);if(Math.abs(t-r.d)<15+s)return!0}const i=ne(Math.max(0,Math.round((e-B.first)/B.gap)),this.v);if(Math.sign(t)===i.side&&e>i.s-24-s&&e<i.s+10)return!0;const o=dt+Math.round((e-dt)/pt)*pt;return Math.abs(e-o)<6+s&&Math.abs(Math.abs(t)-gt.half)<7+s}touching(t,e){const s=dt+Math.round((t.s-dt)/pt)*pt;if(e<s&&t.s>=s&&(Math.abs(t.x)<gt.half&&t.y>gt.low-1.2&&t.y<gt.high+1.2||Math.abs(Math.abs(t.x)-gt.half)<5.5&&t.y<62))return"house";for(const i of this.marks){const[o,r]=yo[i.kind],l=Math.abs(t.x-i.x);if(i.s>e-(i.kind==="board"?1:o)&&i.s<t.s+(i.kind==="board"?1:o)&&l<o+2&&t.y<i.y+(i.kind==="board"?r:r*(1.15-l/(o+2))))return"house"}const n=T(t.s)+t.x,a=(i,o,r)=>{for(let l=0;l<i.length;l+=16){const h=-i[l+14];if(!(h<e-o||h>t.s+o||Math.abs(i[l+12]-n)>o+2||!i[l+15])&&i[l+5]&&t.y<i[l+13]+r*i[l+5])return!0}return!1};return this.boats&&a(this.boats.instanceMatrix.array,2.6,2.6)||this.houses.some(i=>a(i.instanceMatrix.array,4,this.houseHigh))?"house":this.crowd.some(i=>a(i.all,1.7,9))?"tree":null}frame(t,e,s,n){for(const r of this.marks){for(;r.s<t-45;){r.k+=6;const l=this.spot(r.k);r.s=l.s,!(r.s<t-45)&&(r.x=l.d,r.y=l.y,r.g.position.set(T(l.s)+l.d,l.y,-l.s),r.g.rotation.y=-Math.atan(ht(l.s))+(r.kind==="board"?-l.side*.22:r.kind==="wheels"?l.side>0?0:Math.PI:-l.side*Math.PI/2+l.side*.5))}r.g.visible=r.s<t+1250}const a=dt+Math.max(0,Math.ceil((t-30-dt)/pt))*pt;this.gate.position.set(T(a),0,-a),this.gate.rotation.y=-Math.atan(ht(a)),this.gate.visible=a<t+1300;const{sun:i}=this.lights;i.color.copy(this.U.uSunCol.value),i.intensity=Math.PI*.95,this.scene.environmentIntensity=n;const o=new N;for(const r of this.P.waves)r(e,l=>l.parent.visible&&o.setFromMatrixPosition(l.matrixWorld).distanceToSquared(s)<160**2);if(Math.abs(t-this.lastTrees)>6){this.lastTrees=t;const r=[0,14,34][this.tier];for(const l of this.crowd){const h=[];for(let u=0;u<l.all.length/16;u++){if(!l.all[u*16+15]||!l.all[u*16+5])continue;const m=s.z-l.all[u*16+14];if(m<-8||m>85)continue;const p=Math.hypot(m,l.all[u*16+12]-s.x,l.all[u*16+13]-s.y);p<85&&h.push([p,u])}h.sort((u,m)=>u[0]-m[0]);const f=h.slice(0,r).map(u=>u[1]);if(f.length===l.near.length&&f.every(u=>l.near.includes(u)))continue;const v=new ut,x=new ut().makeScale(0,0,0);for(const u of l.near)f.includes(u)||l.cards.setMatrixAt(u,v.fromArray(l.all,u*16));f.forEach((u,m)=>{l.cards.setMatrixAt(u,x),v.fromArray(l.all,u*16),l.bark.setMatrixAt(m,v),l.leaf.setMatrixAt(m,v)}),l.bark.count=l.leaf.count=f.length,l.near=f;for(const u of[l.cards,l.bark,l.leaf])u.instanceMatrix.needsUpdate=!0}}}dispose(){this.bin.forEach(t=>t.dispose());for(const t of this.aired)for(const e of Object.values(t))e instanceof is&&e.dispose()}}const Mo=c=>c instanceof rt?1:0,Lt=c=>{const t=c.index?c.toNonIndexed():c;for(const e of Object.keys(t.attributes))!["position","normal","uv"].includes(e)&&e!=="color"&&t.deleteAttribute(e);return t},ko=()=>({uPhoto:{value:wt("rock")},uPhoto2:{value:wt("rock2")},uTurf:{value:wt("grass")},uSoil:{value:wt("earth")},uCarve:{value:qe()}}),Zt=0,ye=1,be=2,Me=3,St=4600,So={water:[90,1300,3600,110],dust:[460,120,160,0],snow:[200,300,900,0]},Ao=`
attribute vec4 origin; // where it was thrown, and when
attribute vec4 toss; // how fast, and its size
attribute vec4 kind; // what it is, a random number, how long it lasts, how strong
uniform float uNow, uSpeed;
varying vec2 vQ;
varying vec4 vK;
varying float vA;
varying vec3 vP;
void main() {
  float t = uNow - origin.w;
  float k = kind.x;
  vK = kind;
  vQ = position.xy;
  float life = clamp(t / kind.z, 0.0, 1.0);
  vA = life;
  if (t < 0.0 || life >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float drag = k < 0.5 ? 2.4 : k < 1.5 ? 1.1 : 0.35;
  float pull = k < 0.5 ? 6.0 : k < 1.5 ? 19.0 : 25.0;
  float gone = exp(-drag * t);
  vec3 p = origin.xyz + toss.xyz * (1.0 - gone) / drag;
  p.y = max(0.05, p.y - 0.5 * pull * t * t);
  float size = toss.w * (k < 0.5 ? 1.0 + 3.6 * t : k < 1.5 ? 1.0 + 1.1 * t : k < 2.5 ? 1.0 : 1.0 + 1.8 * t);
  vP = p;
  if (k > 2.5) {
    // Foam lies flat on the water, drawn out along the way flown.
    vP += vec3(position.x * size, 0.0, position.y * size * 2.6);
    gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
    return;
  }
  // A camera leaves its shutter open a moment, so quick drops become short threads.
  vec3 v = toss.xyz * gone - vec3(0.0, pull * t, -uSpeed);
  vec4 a = viewMatrix * vec4(p, 1.0);
  vec4 b = viewMatrix * vec4(p - v * (k > 1.5 ? 0.012 : 0.026), 1.0);
  if (a.z > -1.2 || b.z > -0.6) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 d = a.xy - b.xy * (a.z / b.z);
  float far = length(d);
  vec2 along = far > 0.001 ? d / far : vec2(0.0, 1.0);
  float half_ = size + min(far, 5.0) * (k < 0.5 ? 0.15 : 0.5);
  size *= mix(0.3, 1.0, smoothstep(4.0, 13.0, -a.z));
  a.xy += along * position.y * half_ + vec2(-along.y, along.x) * position.x * size;
  // Nothing may slap the whole screen.
  vA = max(vA, 1.0 - smoothstep(3.5, 12.0, -a.z));
  gl_Position = projectionMatrix * a;
}`,Co=`
${$}
uniform vec3 uDust;
varying vec2 vQ;
varying vec4 vK;
varying float vA;
varying vec3 vP;
void main() {
  float r = dot(vQ, vQ);
  if (r > 1.0) discard;
  float left = 1.0 - vA;
  vec3 sky = uHor * 0.68 + uTop * 0.5;
  vec3 c;
  float a;
  if (vK.x > 1.5 && vK.x < 2.5) {
    // A drop: clear, dark at the rim, with the sky and the sun shining in it.
    c = sky * (0.75 + 0.75 * (1.0 - r)) + uSunCol * (0.12 + 0.5 * smoothstep(0.5, 0.0, length(vQ - vec2(0.2, 0.25))));
    a = (1.0 - r * r) * 0.85 * smoothstep(0.0, 0.3, left);
  } else {
    vec2 u = vQ * (vK.x > 0.5 && vK.x < 1.5 ? vec2(0.2, 0.36) : vec2(0.17)) + vec2(vK.y, vK.y * 7.3);
    float n = texture2D(uNoise, u).b * 0.6 + texture2D(uNoise, u * 2.7 + 0.4).a * 0.5;
    float toSun = texture2D(uNoise, u + vec2(0.02, 0.035)).b * 0.6 + texture2D(uNoise, u * 2.7 + 0.46).a * 0.5;
    float lit = clamp(0.55 + (n - toSun) * 2.6 + vQ.y * 0.22, 0.0, 1.2);
    c = sky * mix(0.62, 1.18, lit) + uSunCol * (0.05 + 0.3 * lit);
    if (vK.x < 0.5) a = smoothstep(0.1, 1.0, (1.0 - r) + (n - 0.55) * 1.2) * 0.26 * left * left;
    else if (vK.x < 1.5) a = smoothstep(0.1, 0.75, (1.0 - r) * 0.8 + (n - 0.55) * 2.6 - vA * 0.55) * 0.46 * smoothstep(0.0, 0.75, left);
    else a = smoothstep(0.1, 0.45, (1.0 - r) * 0.6 + (n - 0.55) * 2.6 - vA * 0.6) * 0.6 * left;
    // Torn all the way out: the round edge of the picture must never show.
    a *= smoothstep(1.0, 0.45, r);
  }
  c = c * uDust + uFlash * 0.4 + LAMP * lamp(vP, vec3(0.0, 0.0, 1.0)) * 0.3;
  gl_FragColor = vec4(haze(c, vP), a * vK.w);
}`;class Po{constructor(t,e){this.origin=new Float32Array(St*4).fill(-99),this.toss=new Float32Array(St*4),this.kind=new Float32Array(St*4).fill(.01),this.next=0,this.now=0,this.last=-9,this.owed=[0,0,0,0],this.was={x:0,z:0},this.share=1;const s=new Fe;s.setAttribute("position",new E(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]);for(const n of["origin","toss","kind"])s.setAttribute(n,new De(this[n],4).setUsage(lt));s.instanceCount=St,this.mesh=new R(s,new L({vertexShader:Ao,fragmentShader:Co,uniforms:{...t,uDust:{value:e},uNow:{value:0},uSpeed:{value:0}},transparent:!0,depthWrite:!1,side:K})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,this.mesh.visible=!1}throw(t,e,s,n,a,i,o,r,l,h){const f=this.next*4;this.next=(this.next+1)%St,this.origin.set([e,s,n,this.now],f),this.toss.set([a,i,o,r],f),this.kind.set([t,Math.random(),l,h],f)}step(t,e,s,n,a,i){this.now+=t;const o=Math.min(8,Math.abs(n-this.was.z)),r=t>0?Math.min(110,o/t):0,l=this.mesh.material.uniforms;if(l.uNow.value=this.now,l.uSpeed.value=r,a>.04&&t>0){this.last=this.now;const h=.55+.45*a,f=Math.random;So[i].forEach((x,u)=>{for(this.owed[u]+=x*t*a*this.share;this.owed[u]>=1;){const m=f()<.5?-1:1,p=f(),g=e+(this.was.x-e)*p+m*(1.6+f()*2.6),d=n+o*p+(f()-.6)*7;if(u===Me){this.owed[u]--,this.throw(Me,g+(f()-.5)*3,s,d,m*2.5,0,0,.9+f()*1.1,1.3,1);continue}const b=f(),M=(13+16*f())*h,w=.6+.65*b,C=r*(.4+.3*f());for(let y=u===be?5:1;y>0&&this.owed[u]>=1;y--){this.owed[u]--;const S=M*(.75+.5*f())*(u===be?1.18:u===Zt?.95:1),A=()=>(f()-.5)*2.4,k=u===Zt?1.1+f()*1.3:u===ye?.16+f()*.3:.016+f()*f()*.05,z=u===Zt?.8+f()*.7:u===ye?.35+f()*.35:.7+f()*.6;this.throw(u,g,s,d+A()*.3,m*S*Math.cos(w)+A(),S*Math.sin(w)+A()*.5,-C+A(),k,z,Math.min(1,a*1.6))}}});const v=this.mesh.geometry.attributes;v.origin.needsUpdate=v.toss.needsUpdate=v.kind.needsUpdate=!0}this.was={x:e,z:n},this.mesh.visible=this.now-this.last<1.6}}const Tt=(c,t)=>{const e=c*Math.PI/180,s=t*Math.PI/180;return new N(Math.sin(e)*Math.cos(s),Math.sin(s),-Math.cos(e)*Math.cos(s))},P=(c,t=1)=>new ft(c).multiplyScalar(t),zo={morning:{sun:Tt(-52,30),sunCol:P("#fff0d2",3),top:P("#3b7cc4",.72),hor:P("#b4d2e6",.7),ground:P("#4c5a40",.25),haze:85e-5,warm:.2,glow:0},day:{sun:Tt(44,44),sunCol:P("#fff6e6",3.1),top:P("#2f6db8",.7),hor:P("#aecbe2",.68),ground:P("#4a5144",.25),haze:75e-5,warm:0,glow:0},gold:{sun:Tt(-30,21),sunCol:P("#ffd6a6",3),top:P("#4a7ab8",.6),hor:P("#dcc3a8",.6),ground:P("#5c4a3a",.25),haze:8e-4,warm:.4,glow:.5},sunset:{sun:Tt(11,11),sunCol:P("#ffb07c",2.7),top:P("#5f74a8",.46),hor:P("#dfb09a",.5),ground:P("#4a3d38",.24),haze:95e-5,warm:.45,glow:2}},To={sun:Tt(9,21),sunCol:P("#a9c4f2",.5),top:P("#1c2f5c",.55),hor:P("#3d5480",.42),ground:P("#141c28",.4),haze:9e-4,warm:0,glow:3},Fo={sunCol:P("#8fa2c0",.2),top:P("#1d2738",.5),hor:P("#364356",.42),ground:P("#10151c",.4),haze:.0013},Do={sunCol:P("#d3dae2",.8),top:P("#4d5c70",.62),hor:P("#8797a6",.52),ground:P("#30383a",.4),haze:.0016},it=132,j=30,Ro=480,Ot=7.5,Gt=17;function No(){const t=o=>{const r=new Float32Array(65536);let l=o;const h=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(let x=4,u=1;x<=128;x*=2,u*=.55){const m=Float32Array.from({length:x*x},h),p=x/256;for(let g=0;g<256;g++)for(let d=0;d<256;d++){const b=Math.floor(d*p),M=Math.floor(g*p),w=d*p-b,C=g*p-M,y=w*w*(3-2*w),S=C*C*(3-2*C),A=(b+1)%x,k=(M+1)%x;r[g*256+d]+=u*((m[M*x+b]*(1-y)+m[M*x+A]*y)*(1-S)+(m[k*x+b]*(1-y)+m[k*x+A]*y)*S)}}let f=1/0,v=-1/0;for(const x of r)f=Math.min(f,x),v=Math.max(v,x);return r.map(x=>(x-f)/(v-f))},e=t(77),s=t(991),n=new Uint8Array(256*256*4),a=o=>Math.max(0,Math.min(255,Math.round(o*255)));for(let o=0;o<256;o++)for(let r=0;r<256;r++){const l=o*256+r;n[l*4]=a(.5+(e[l]-e[o*256+(r+1)%256])*5),n[l*4+1]=a(.5+(e[l]-e[(o+1)%256*256+r])*5),n[l*4+2]=a(e[l]),n[l*4+3]=a(s[l])}const i=new Re(n,256,256);return i.wrapS=i.wrapT=oe,i.magFilter=ae,i.minFilter=se,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}function _o(){const t=(o,r,l,h)=>{const f=new Float32Array(262144);let v=o;const x=()=>(v=Math.imul(v,1664525)+1013904223>>>0)/4294967296;for(let p=r,g=1;p<=128;p*=2,g*=l){const d=Float32Array.from({length:p*p},x),b=p/512;for(let M=0;M<512;M++){const w=Math.floor(M*b),C=M*b-w,y=C*C*(3-2*C),S=w*p,A=(w+1)%p*p;for(let k=0;k<512;k++){const z=Math.floor(k*b),D=k*b-z,_=D*D*(3-2*D),U=(z+1)%p,W=(d[S+z]*(1-_)+d[S+U]*_)*(1-y)+(d[A+z]*(1-_)+d[A+U]*_)*y;f[M*512+k]+=g*(h?Math.min(1,Math.abs(W-.5)*3.2)**.6:W)}}}let u=1/0,m=-1/0;for(const p of f)u=Math.min(u,p),m=Math.max(m,p);return f.map(p=>(p-u)/(m-u))},e=t(4242,4,.62,!0),s=t(99,4,.6,!1),n=new Uint8Array(512*512*4),a=o=>Math.max(0,Math.min(255,Math.round(o*255)));for(let o=0;o<512;o++)for(let r=0;r<512;r++){const l=o*512+r;n[l*4]=a(.5+(e[l]-e[o*512+(r+1)%512])*3.6),n[l*4+1]=a(.5+(e[l]-e[(o+1)%512*512+r])*3.6),n[l*4+2]=a(e[l]),n[l*4+3]=a(s[l])}const i=new Re(n,512,512);return i.wrapS=i.wrapT=oe,i.magFilter=ae,i.minFilter=se,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i}function Io(){const t=new Float32Array(110592);let e=31337;const s=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;for(const[o,r]of[[4,1],[8,.55],[16,.3]]){const l=Float32Array.from({length:o**3},s),h=o/48,f=Array.from({length:48},(x,u)=>{const m=Math.floor(u*h),p=u*h-m;return[m,(m+1)%o,p*p*(3-2*p)]});let v=0;for(const[x,u,m]of f)for(const[p,g,d]of f)for(const[b,M,w]of f){const C=(y,S)=>{const A=(y*o+S)*o;return l[A+b]*(1-w)+l[A+M]*w};t[v++]+=r*((C(x,p)*(1-d)+C(x,g)*d)*(1-m)+(C(u,p)*(1-d)+C(u,g)*d)*m)}}let n=1/0,a=-1/0;for(const o of t)n=Math.min(n,o),a=Math.max(a,o);const i=new bs(Uint8Array.from(t,o=>(o-n)/(a-n)*255),48,48,48);return i.format=Ms,i.minFilter=i.magFilter=ae,i.wrapS=i.wrapT=i.wrapR=oe,i.unpackAlignment=1,i.needsUpdate=!0,i}const xt=46,Wt=150,At=(c,t,e)=>c-Math.max(-e,Math.min(e,c*t)),Uo=["#ff2a3c","#ffb020","#2fe06a","#3d8bff","#ff4fb0"].map(c=>new ft(c)),ke=new ft(1,1,1),Se=P("#ffd27a",1.9);function Eo(){const c=document.createElement("canvas");c.width=256,c.height=96;const t=c.getContext("2d");t.fillStyle="#e8e6df",t.textAlign="center",t.textBaseline="middle",t.font="800 66px 'Baloo 2', sans-serif",t.fillText("साथी ०१",128,54);const e=new Qt(c);return e.anisotropy=4,e}class Oo{constructor(t,e,s,n=!1){this.canvas=t,this.m=e,this.calm=s,this.night=n,this.scene=new Ft,this.front=new Ft,this.cam=new rs(62,1,.5,2600),this.chunks=[],this.bridges=[],this.starAt=[],this.puffs=[],this.rocks=[],this.past=[],this.tint=[new ft(1,1,1),new ft(1,1,1)],this.nextBolt=1.5+Math.random()*4,this.bright=1,this.again=0,this.wetness=0,this.boltAge=9,this.storm=0,this.light=1,this.planes=[],this.friendIn=[0,0],this.gate=new qt,this.rings=[],this.gateS=0,this.gateY=0,this.flame={value:0},this.small=[],this.quad=new R(new ct(2,2)),this.quadCam=new Te(-1,1,1,-1,0,1),this.quadScene=new Ft,this.water=[],this.kites=[],this.bits=[],this.smoking=0,this.stoneMesh=[],this.puff=Array.from({length:Wt},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,size:1,age:9,life:1,kind:0})),this.nextPuff=0,this.gifts=[],this.frames=0,this.job=null,this.w=1,this.h=1,this.white=0,this.aim=0,this.lift=0,this.lens=0,this.slow=[],this.scale=1,this.dead=!1,this.r=new Ve({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.r.outputColorSpace=ls,this.r.autoClear=!1,this.r.setPixelRatio(1),this.tier=2;const a=n?To:zo[e.light];this.fair=a,this.valley={seed:e.seed,relief:Ne[e.land].relief,land:e.land},this.falls=new As(this.valley),this.fest=new cs((y,S)=>this.ground(y,S),y=>X(y,this.valley));const i=No();this.U={uTime:{value:0},uSun:{value:a.sun},uSunCol:{value:a.sunCol.clone()},uTop:{value:a.top.clone()},uHor:{value:a.hor.clone()},uGround:{value:a.ground.clone()},uFlash:{value:0},uRain:{value:0},uNight:{value:n?1:0},uBolt:{value:new N(0,200,-900)},uLamp:{value:new Mt(0,0,0,n?1:0)},uStorm:{value:0},uWet:{value:0},uLit:{value:1},uPower:this.flame,uJet:{value:new Mt},uRock:{value:_o()},uFall:{value:e.land==="ice"?new N(4,-7,4):new N(3,-30,5)},uHaze:{value:a.haze},uNoise:{value:i},uSnow:{value:e.snow},uGreen:{value:e.green},uCover:{value:e.clouds},uGlow:{value:.35+a.glow},uRockA:{value:e.land==="canyon"?P("#6b4029"):P("#3b3a3c")},uRockB:{value:e.land==="canyon"?P("#c99566"):e.land==="ice"?P("#c9d6e0"):P("#a69c90")},uGrass:{value:P(e.green>.7?"#3f5f2a":"#5d6536")},uSnowCol:{value:P("#eef4ff",.8)},uDeep:{value:e.land==="lake"?P("#063a78"):e.land==="ice"?P("#0a6f8c"):e.base>2800?P("#06434f"):P("#07394a")},uShallow:{value:e.land==="lake"?P("#2f9fb4"):e.land==="ice"?P("#5fd0dc"):P("#3f9a94")},uWall:{value:new ft().copy(e.land==="canyon"?P("#8a5a3c"):e.land==="ice"?P("#a9bccb"):P("#5f6a52")).multiply(a.sunCol.clone().multiplyScalar(.22).add(a.top.clone().multiplyScalar(.55)))}},Object.assign(this.U,ko(),{uCarveAt:{value:new Mt(0,B.y,0,B.wide)}}),this.wall=this.U.uWall.value.clone();const o=(y,S,A={})=>new L({vertexShader:y,fragmentShader:S,uniforms:this.U,defines:{[e.land.toUpperCase()]:1},...A}),r=new R(new Nt(10,48,32),o(Zs,$s,{side:ys,depthWrite:!1,depthFunc:ws}));r.frustumCulled=!1,r.renderOrder=1,this.scene.add(r);const l=o(Os,Gs),h=o(Xs,Vs),f=this.gridIndex(it,j),v=this.gridIndex(16,10);for(let y=0;y<nt;y++){const S=new R(this.grid(it,j,f,{normal:3,info:3}),l),A=new R(this.grid(16,10,v,{bed:2}),h);this.chunks.push({i:-99,land:S,water:A}),this.scene.add(S,A)}const x=o(jt,Ht),u=(y,S,A=x)=>{const k=new ze(y,A,S);return k.frustumCulled=!1,this.scene.add(k),k};this.sights=new bo(this.scene,this.U,this.valley,e,this.r,n,r);const m=_s(190);for(let y=0;y<2;y++){const S=new R(m,x);S.frustumCulled=!1,S.add(this.sights.bridgeBoard()),this.bridges.push(S),this.scene.add(S)}this.stars=u(Is(),24),this.makeRocks(o(Ge,We));for(let y=0;y<6;y++)this.puffs.push({s:260+y*200,x:(Math.random()-.5)*60,y:26+Math.random()*26,r:15+Math.random()*9});this.makeGate();const p=o(eo,so,{transparent:!0}),g=zs(),d=new Z(.42,.05,4.2,16,1,!0).rotateX(-Math.PI/2).translate(0,0,2.1),b=d.attributes.uv;for(let y=0;y<b.count;y++)b.setY(y,1-b.getY(y));const M=new L({vertexShader:xe,fragmentShader:uo,uniforms:{uTime:this.U.uTime,uPower:this.flame},transparent:!0,depthWrite:!1,blending:Yt,side:K});this.markMat=new Dt({map:Eo(),transparent:!0,depthWrite:!1,side:K,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});const w=[pe(!0),pe(!1)];for(let y=0;y<3;y++){const S=new qt,A=new R(g,p);A.renderOrder=10,S.add(A),w.forEach((k,z)=>{const D=new R(k,this.markMat);z&&(D.scale.x=-1),D.renderOrder=11,S.add(D)});for(const k of[-.98,et.x]){const z=new R(d,M);z.position.set(k,et.y,et.z-.2),z.renderOrder=12,S.add(z)}S.rotation.order="YXZ",this.planes.push(S),this.front.add(S)}this.makeTrail(),this.spray=new Po(this.U,e.land==="canyon"?P("#f0cfa4",1):P("#ffffff",1.1)),this.front.add(this.spray.mesh),e.land==="gorge"&&this.makeWater(o(io,ro,{transparent:!0,depthWrite:!1,side:K})),this.makeStones(o(Ws,qs)),this.makeGifts(),this.makeFestival(x);for(let y=0;y<2;y++)for(const S of Ls()){const A=new R(S,p);A.visible=A.frustumCulled=!1,A.renderOrder=10,this.front.add(A),this.bits.push({m:A,v:new N,turn:new N,age:9})}this.makeRain(o(no,lo,{transparent:!0,depthWrite:!1}));const C=(y,S,A={})=>new L({vertexShader:Xt,fragmentShader:y,depthTest:!1,depthWrite:!1,uniforms:S,...A});this.fogMat=C(Qs,{...this.U,uFog:{value:Io()},uDepth:{value:null},uInv:{value:new ut},uPuffs:{value:this.puffs.map(()=>new Mt)},uFrame:{value:0},uSteps:{value:24}}),this.layMat=C(Js,{uTex:{value:null},uDir:{value:new q}},{transparent:!0,premultipliedAlpha:!0}),this.rayMat=C(to,{uTex:{value:null},uSunAt:{value:new q}}),this.blurMat=new L({vertexShader:Xt,fragmentShader:mo,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:null},uDir:{value:new q},uCut:{value:0}}}),this.endMat=new L({vertexShader:Xt,fragmentShader:vo,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:null},uBloom:{value:null},uMid:{value:new q(.5,.5)},uBlur:{value:0},uGlowAmt:{value:0},uWhite:{value:0},uWarm:{value:a.warm},uAspect:{value:1},uRays:{value:null},uSunAt:{value:new q},uRayAmt:{value:0},uDrops:{value:0},uRain:this.U.uRain,uNoise:this.U.uNoise,uShade:this.U.uStorm,uTime:this.U.uTime,uSunCol:this.U.uSunCol,uWhiteCol:{value:a.hor.clone().add(a.sunCol.clone().multiplyScalar(.12))}}}),this.quad.frustumCulled=!1,this.quadScene.add(this.quad),this.resize();for(let y=0;y<nt;y++)for(const S of this.build(this.chunks[y],y-1));this.flush()}gridIndex(t,e){const s=[];for(let n=0;n<e;n++)for(let a=0;a<t;a++){const i=n*(t+1)+a;s.push(i,i+1,i+t+1,i+1,i+t+2,i+t+1)}return new E(new Uint16Array(s),1)}grid(t,e,s,n){const a=new Y,i=(t+1)*(e+1);a.setIndex(s),a.setAttribute("position",new E(new Float32Array(i*3),3).setUsage(lt));for(const[o,r]of Object.entries(n))a.setAttribute(o,new E(new Float32Array(i*r),r).setUsage(lt));return a}sunAt(t,e,s){const n=this.U.uSun.value;let a=1;for(const i of[14,34,65,110,170,250,360]){const o=s-n.z*i,r=H(t+n.x*i-T(o),o,this.valley,4)-(e+n.y*i);if(a=Math.min(a,.5-r/(6+i*.09)),a<=0)return 0}return Math.min(1,a)}*build(t,e){t.i=e;const s=e*Q,n=w=>Math.sign(w)*Ro*(.32*Math.abs(w)+.68*Math.abs(w)**2.1),a=it+3,i=new Float32Array(a*(j+3)),o=new Float32Array(a*(j+3));for(let w=-1;w<=j+1;w++){w%3===0&&(yield);for(let C=-1;C<=it+1;C++){const y=s+w/j*Q,S=n(C/it*2-1),A=(w+1)*a+C+1;i[A]=H(S,y,this.valley),o[A]=S+T(y)}}t.water.visible=this.m.land!=="canyon";const r=it/3+1,l=new Float32Array(r*(j/3+1));for(let w=0;w<=j/3;w++){yield;for(let C=0;C<r;C++){const y=(w*3+1)*a+C*3+1;l[w*r+C]=this.sunAt(o[y],i[y]+2,s+w*3*Q/j)}}const h=(w,C)=>{const y=Math.min(j/3-1,Math.floor(w/3)),S=Math.min(r-2,Math.floor(C/3)),A=w/3-y,k=C/3-S,z=y*r+S;return(l[z]*(1-k)+l[z+1]*k)*(1-A)+(l[z+r]*(1-k)+l[z+r+1]*k)*A};yield;const f=t.land.geometry.attributes.position,v=t.land.geometry.attributes.normal,x=t.land.geometry.attributes.info;let u=0;const m=Q/j;for(let w=0;w<=j;w++){const C=s+w*m,y=X(C,this.valley);for(let S=0;S<=it;S++,u++){const A=(w+1)*a+S+1,k=o[A+1]-o[A-1],z=(i[A+1]-i[A-1])/k,D=(o[A+a]-o[A-a])/(2*m),_=(i[A+a]-i[A-a])/(2*m)-z*D,U=1/Math.hypot(z,1,_);f.setXYZ(u,o[A],i[A],-C),v.setXYZ(u,-z*U,U,_*U);const W=(i[A+1]+i[A-1]+i[A+a]+i[A-a])/4-i[A];x.setXYZ(u,Math.max(0,Math.min(1,.62-W*(1.6/(1+k*.35)))),Math.abs(o[A]-T(C))-y,h(w,S))}}f.needsUpdate=v.needsUpdate=x.needsUpdate=!0,t.land.geometry.computeBoundingSphere();const p=t.water.geometry.attributes.position,g=t.water.geometry.attributes.bed;u=0;for(let w=0;w<=10;w++)for(let C=0;C<=16;C++,u++){const y=s+w/10*Q,S=(C/16*2-1)*(X(y,this.valley)+14);p.setXYZ(u,S+T(y),0,-y),g.setXY(u,H(S,y,this.valley),C%2?0:this.sunAt(S+T(y),.5,y))}for(let w=1;w<u;w++)w%17%2&&g.setY(w,(g.getY(w-1)+g.getY(w+1))/2);p.needsUpdate=g.needsUpdate=!0,t.water.geometry.computeBoundingSphere();const d=this.chunks.indexOf(t);let b=e*7919+this.m.seed*104729+17>>>0;const M=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296;M(),yield*this.sights.plant(d,e,M),this.pourWater(d,s+M()*Q,M()<.5?-1:1,5+M()*5)}flush(){this.sights.flush()}carve(t){const e=ne(Math.max(0,Math.ceil((t-40-B.first)/B.gap)),this.valley);this.U.uCarveAt.value.set(T(e.s)+e.side*(X(e.s,this.valley)+B.mid),B.y,-e.s,B.wide)}makeRocks(t){for(let s=0;s<8;s++)this.rocks.push({mesh:new R(Ts(9.5,62+s%4*7,s*1.7),t),kind:"stack",r:9.5,on:!1,s:0});const e=Ds(he,ks);for(let s=0;s<4;s++)this.rocks.push({mesh:new R(e,t),kind:"arch",r:he,on:!1,s:0});for(const s of this.rocks)s.mesh.visible=!1,s.mesh.frustumCulled=!1,this.scene.add(s.mesh)}setRocks(t){for(const e of t){const s=this.rocks.find(a=>a.kind===e.kind&&!a.on);if(!s)continue;s.on=!0,s.s=e.s;const n=e.kind==="stack"?e.r/s.r:1;s.mesh.scale.set(n,1,n),s.mesh.position.set(T(e.s)+e.x,0,-e.s),s.mesh.rotation.y=-Math.atan(ht(e.s)),s.mesh.visible=!0}}smash(t){const e=this.rocks.find(n=>n.on&&n.kind==="stack"&&Math.abs(n.s-t.s)<.1);if(!e)return;e.on=!1,e.mesh.visible=!1;const s=T(t.s)+t.x;for(let n=4;n<t.top;n+=7)this.burst(0,s,n,-t.s,5,13,9);this.falls.stones.filter(n=>!n.on).slice(0,7).forEach((n,a)=>Object.assign(n,{on:!0,s:t.s+(Math.random()-.5)*8,x:t.x+(Math.random()-.5)*12,y:8+a*7,r:1.4+Math.random()*2,age:0,vs:25+Math.random()*40,vx:(Math.random()-.5)*50,vy:4+Math.random()*14}))}burst(t,e,s,n,a,i,o,r=0){this.tier===0&&(a=Math.ceil(a/2));for(let l=0;l<a;l++){const h=this.puff[this.nextPuff=(this.nextPuff+1)%Wt],f=()=>(Math.random()-.5)*2*o;Object.assign(h,{x:e+f()*.12,y:s+f()*.12,z:n+f()*.12,vx:f(),vy:f()+o*(t===1?1.2:.4),vz:f()-r,size:i*(.6+Math.random()*.8),age:0,life:t===2?.35+Math.random()*.4:.9+Math.random()*1.1,kind:t})}}struck(t,e,s){const n=T(t.s)+t.x+s*3;this.burst(2,n,t.y,-t.s,16,.32,16,e),this.burst(0,n,t.y,-t.s-2,6,4.5,6,e*.75)}across(t){return T(t)}ground(t,e){return H(t,e,this.valley)}get bridged(){return this.m.land!=="lake"&&this.m.land!=="ice"}touching(t,e){const n=Math.round((t.s-400)/900)*900+400;if(this.bridged&&e<n&&t.s>=n&&Math.abs(t.x)<97){const a=(t.x/95)**2;if(t.y>38.5+9*a&&t.y<46+24*a||Math.abs(t.x)>92&&t.y<72)return"bridge"}return this.sights.touching(t,e)}dropStones(t,e,s,n){const a=this.falls.step(t,e,s,n&&!this.dead);for(const i of a)this.burst(i.kind==="splash"?1:0,T(i.s)+i.x,i.y,-i.s,i.kind==="splash"?9:i.kind==="break"?5:3,i.r*(i.kind==="break"?4:2.4),5+i.r*2);return a}makeWater(t){const s=[];for(let n=0;n<25;n++)s.push(n*2,n*2+1,n*2+2,n*2+1,n*2+3,n*2+2);for(let n=0;n<nt;n++){const a=new Y;a.setAttribute("position",new E(new Float32Array(156),3)),a.setAttribute("run",new E(new Float32Array(104),2)),a.setIndex(s);const i=new R(a,t);i.frustumCulled=!1,i.renderOrder=2,this.water.push(i),this.scene.add(i)}}pourWater(t,e,s,n){const a=this.water[t];if(!a)return;const i=X(e,this.valley);let o=0;for(;o<100&&H(s*(i+o),e,this.valley)<120;)o+=3;a.visible=H(s*(i+o),e,this.valley)>60;const r=a.geometry.attributes.position,l=a.geometry.attributes.run;let h=0,f=0;for(let v=0;v<26;v++){const x=s*(i-2+(o+2)*(1-v/25)),u=Math.max(.3,H(x,e,this.valley),H(x,e-n,this.valley),H(x,e+n,this.valley))+.9;v&&(h+=Math.hypot(u-f,o/25)),f=u;for(const m of[0,1]){const p=(m*2-1)*n*(.7+.5*(v/25));r.setXYZ(v*2+m,T(e)+x-s*.8,u,-e+p),l.setXY(v*2+m,m*2-1,h)}}r.needsUpdate=l.needsUpdate=!0}surface(t,e){return this.ground(t,e)<0?"water":Math.abs(t)>X(e,this.valley)+6?null:this.m.land==="canyon"?"dust":this.m.land==="ice"?"snow":null}skim(t,e){this.spray.share=[.45,.75][this.tier]??1,this.spray.step(e,T(t.s)+t.x,Math.max(0,this.ground(t.x,t.s))+.1,-t.s-1,t.spray,this.surface(t.x,t.s)??"water")}makeFestival(t){const s=new Float32Array(yt*230*4),n=new Float32Array(yt*230),a=new N;for(let h=0;h<yt*230;h++)a.randomDirection(),s.set([a.x,a.y,a.z,Math.random()],h*4),n[h]=Math.floor(h/230)+(h%230<70?.5:0);const i=new Y;i.setAttribute("position",new E(new Float32Array(yt*230*3),3)),i.setAttribute("seed",new E(s,4)),i.setAttribute("slot",new E(n,1));const o=()=>({value:this.fest.rockets.map(()=>new Mt(0,0,0,-1))});this.rockets=new ue(i,new L({vertexShader:po,fragmentShader:go,uniforms:{uRocket:o(),uTint:o(),uPx:{value:1},uClimb:{value:Kt}},transparent:!0,depthWrite:!1})),this.rockets.frustumCulled=!1,this.rockets.renderOrder=6,this.front.add(this.rockets);const r=t.clone();r.uniforms=this.U,r.side=K;const l=[["#e0263a","#f7f3e6"],["#f4b81f","#1f5fc4"],["#1f9a57","#f4d23a"],["#d63f8c","#f7f3e6"]].map(([h,f])=>Bs(h,f));this.fest.kites.forEach((h,f)=>{const v=new R(l[f%4],r);v.scale.setScalar(3.2),v.visible=v.frustumCulled=!1,this.kites.push(v),this.scene.add(v)}),this.strings=new hs(new Y().setAttribute("position",new E(new Float32Array(this.kites.length*10*6),3).setUsage(lt)),new us({color:15919832,transparent:!0,opacity:.55})),this.strings.frustumCulled=!1,this.scene.add(this.strings)}feast(t,e){const s=this.rockets.material.uniforms;s.uPx.value=this.h/Math.tan(this.cam.fov*Math.PI/360),this.fest.rockets.forEach((i,o)=>{s.uRocket.value[o].set(T(i.s)+i.x,-i.s,i.top,i.on?i.age:-1);const r=Uo[i.colour];s.uTint.value[o].set(r.r,r.g,r.b,i.from)}),this.rockets.visible=this.fest.rockets.some(i=>i.on);const n=this.strings.geometry.attributes.position;let a=0;this.strings.visible=!1,this.fest.kites.forEach((i,o)=>{const r=this.kites[o];if(r.visible=i.on&&i.s<t.s+700,!r.visible)return;const l=T(i.s)+i.x;r.position.set(l,i.y,-i.s);const h=i.torn?i.torn*7:0;if(r.rotation.set(-.35+.12*Math.sin(i.age*2.1)+h,.2*Math.sin(i.age*1.1),.22*Math.sin(i.age*1.7)+h*.7),i.torn)return;this.strings.visible=!0;const f=i.s+26,v=T(f)+i.home,x=this.ground(i.home,f)+1.4,u=m=>[l+(v-l)*m,i.y+(x-i.y)*m-9*m*(1-m),-i.s-26*m];for(let m=0;m<10;m++)n.setXYZ(a++,...u(m/10)),n.setXYZ(a++,...u((m+1)/10))}),this.strings.geometry.setDrawRange(0,a),n.needsUpdate=!0}pop(t,e,s){const n=T(t.s)+t.x;fs(t)?t.torn=.01:(t.age<Kt&&(t.top=this.fest.at(t),t.age=Kt),t.show=!0,this.burst(2,n,e.y,-e.s-4,20,.34,18,s*.8),this.burst(0,n,e.y,-e.s-4,5,5,6,s*.8))}shed(t,e,s,n=5){const a=this.bits.filter(i=>i.age>3).slice(0,this.tier?n:Math.ceil(n/2));for(const i of a)i.age=0,i.m.visible=!0,i.m.scale.setScalar(.8+Math.random()*.9),i.m.position.set(T(t.s)+t.x+s*(1+Math.random()*3),t.y+Math.random()*.8,-t.s+Math.random()*4),i.v.set((s||Math.random()-.5)*(4+Math.random()*10),5+Math.random()*11,-e*(.62+Math.random()*.3)),i.turn.randomDirection().multiplyScalar(6+Math.random()*12);this.smoking=1.1}scatter(t,e){e=Math.min(e,.06);for(const s of this.bits){if(s.age>3)continue;s.age+=e,s.v.y-=20*e,s.v.multiplyScalar(Math.exp(-e*.35)),s.m.position.addScaledVector(s.v,e),s.m.rotation.x+=s.turn.x*e,s.m.rotation.y+=s.turn.y*e,s.m.rotation.z+=s.turn.z*e;const n=-s.m.position.z,a=Math.max(0,this.ground(s.m.position.x-T(n),n));s.m.position.y<a&&(this.burst(a>0?0:1,s.m.position.x,a,s.m.position.z,3,1.6,4),s.age=9),s.age>3&&(s.m.visible=!1)}this.smoking>0&&(this.smoking-=e,this.frames%3===0&&this.burst(3,T(t.s)+t.x+(Math.random()-.5)*2,t.y+.4,-t.s+4,1,2.2,1.5,40))}makeStones(t){const e=[1,2.3,4.1].map(Fs);this.falls.stones.forEach((n,a)=>{const i=new R(e[a%3],t);i.visible=i.frustumCulled=!1,this.stoneMesh.push(i),this.scene.add(i)});const s=new Y;s.setAttribute("position",new E(new Float32Array(Wt*3),3).setUsage(lt)),s.setAttribute("look",new E(new Float32Array(Wt*4),4).setUsage(lt)),this.dust=new ue(s,new L({vertexShader:js,fragmentShader:Hs,uniforms:{...this.U,uPx:{value:1}},transparent:!0,depthWrite:!1})),this.dust.frustumCulled=!1,this.dust.renderOrder=14,this.front.add(this.dust)}makeGifts(){const t=new Nt(1,32,20),e=(s,n)=>new L({vertexShader:Ys,fragmentShader:Ks,uniforms:{uCol:{value:P(s,1.5)},uTime:this.U.uTime,uAmt:{value:n}},transparent:!0,depthWrite:!1,blending:Yt});for(let s=0;s<2;s++){const n=document.createElement("canvas");n.width=n.height=256;const a=new Qt(n);a.colorSpace=fe,a.anisotropy=4;const i=new Dt({map:a,transparent:!0,depthWrite:!1}),o=new R(new ct(6.8,6.8),i),r=e("#ffffff",1),l=new R(t,r);l.scale.setScalar(5.2),o.renderOrder=7,l.renderOrder=8;const h=new qt;h.add(o,l),h.visible=!1,this.front.add(h),this.gifts.push({g:h,face:i,tex:a,c:n,bubble:r,id:"shield",on:!1,s:0,x:0,y:0})}this.shieldMat=e("#3aa0d0",0),this.shieldMesh=new R(t,this.shieldMat),this.shieldMesh.renderOrder=15,this.front.add(this.shieldMesh)}setGift(t,e,s,n){const a=this.gifts.find(o=>!o.on)??this.gifts.reduce((o,r)=>o.s<r.s?o:r);Object.assign(a,{id:t,on:!0,s:e,x:s,y:Math.max(n,this.ground(s,e)+11)});const i=a.c.getContext("2d");i.clearRect(0,0,256,256),i.fillStyle=me[t].colour,i.beginPath(),i.arc(128,128,122,0,7),i.fill(),i.lineWidth=10,i.strokeStyle="#ffffff",i.stroke(),i.save(),i.translate(32,32),i.scale(8,8),i.fillStyle="#10263a",i.fill(new Path2D(ms[t]),"evenodd"),i.restore(),a.tex.needsUpdate=!0,a.bubble.uniforms.uCol.value.copy(P(me[t].colour,1.5))}takeGift(t,e){for(const s of this.gifts)if(s.on&&s.s>e-5&&s.s<t.s+5&&Math.hypot(s.x-t.x,(s.y-t.y)*.6)<10)return s.on=!1,this.burst(2,T(s.s)+s.x,s.y,-s.s,18,.35,18,55),s.id;return null}loose(t,e,s){e=Math.min(e,.06),this.falls.stones.forEach((o,r)=>{const l=this.stoneMesh[r];l.visible=o.on,o.on&&(l.scale.setScalar(o.r),l.position.set(T(o.s)+o.x,o.y,-o.s),l.rotation.set(r+o.age*(2+r%3),r*2+o.age*1.3,o.age*(o.vx>0?-3:3)))});const n=this.dust.geometry.attributes.position,a=this.dust.geometry.attributes.look;this.puff.forEach((o,r)=>{o.age+=e;const l=o.age/o.life;if(l>=1)return void a.setXYZW(r,0,0,0,0);const h=Math.exp(-e*(o.kind===2?.8:2.2));o.vx*=h,o.vz*=h,o.vy=o.vy*h-e*(o.kind===0?1:o.kind===3?-3:26),o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,n.setXYZ(r,o.x,o.y,o.z),a.setXYZW(r,o.kind===2?o.size*(1-l*.6):o.size*(.5+1.3*Math.sqrt(l)),(1-l)*(o.kind===2?1:.55),o.kind,r*.137)}),n.needsUpdate=a.needsUpdate=!0,this.dust.material.uniforms.uPx.value=this.h/Math.tan(this.cam.fov*Math.PI/360);for(const o of this.gifts)o.on&&o.s<t.s-14&&(o.on=!1),o.g.visible=o.on&&o.s<t.s+520,o.g.visible&&(o.g.position.set(T(o.s)+o.x,o.y+(this.calm?0:Math.sin(s*2.2)*.8),-o.s),o.g.quaternion.copy(this.cam.quaternion),o.g.scale.setScalar(1+(this.calm?0:.06*Math.sin(s*5))),o.face.opacity=Math.max(.15,Math.min(1,(o.s-t.s)/12)));const i=this.shieldMat.uniforms.uAmt;i.value+=(t.shield-i.value)*Math.min(1,e*7),this.shieldMesh.visible=i.value>.02,this.shieldMesh.position.copy(this.planes[0].position),this.shieldMesh.rotation.copy(this.planes[0].rotation),this.shieldMesh.scale.set(6,3,8)}makeTrail(){const t=new Y,e=xt*4;t.setAttribute("position",new E(new Float32Array(e*3),3).setUsage(lt));const s=new Float32Array(e*2),n=[];for(let a=0;a<xt;a++)for(let i=0;i<4;i++)if(s.set([a/(xt-1),i<2?-1:1],(a*4+i)*2),a&&i%2===0){const o=(a-1)*4+i;n.push(o,o+1,o+4,o+1,o+5,o+4)}t.setAttribute("age",new E(s,2)),t.setIndex(n),this.trail=new R(t,new L({vertexShader:oo,fragmentShader:ao,uniforms:{...this.U,uTint:{value:this.tint},uStrong:{value:.3}},transparent:!0,depthWrite:!1,side:K})),this.trail.frustumCulled=!1,this.trail.renderOrder=9,this.front.add(this.trail)}makeRain(t){const s=new Fe,n=new ct(2,1);s.index=n.index,s.setAttribute("position",n.attributes.position),s.setAttribute("drop",new De(Float32Array.from({length:2600*3},Math.random),3)),s.instanceCount=2600,this.rain=new R(s,t),t.side=K,this.rain.frustumCulled=!1,this.rain.renderOrder=13,this.front.add(this.rain),this.bolt=new R(new Y,new L({vertexShader:co,fragmentShader:ho,uniforms:this.U,side:K,transparent:!0,depthWrite:!1,blending:Yt})),this.bolt.visible=!1,this.bolt.frustumCulled=!1,this.scene.add(this.bolt)}strike(t,e){const s=[],n=[],a=(o,r,l,h,f,v,x)=>{let u=[[o,r],[l,h]];for(let g=Math.hypot(l-o,h-r)*.17;g>.9;g*=.54)u=u.flatMap((d,b)=>b?[[(u[b-1][0]+d[0])/2+(Math.random()-.5)*2*g,(u[b-1][1]+d[1])/2+(Math.random()-.5)*g*.7],d]:[d]);const m=u.length-1,p=g=>{const[d,b]=[u[Math.max(0,g-1)],u[Math.min(m,g+1)]],M=Math.hypot(b[0]-d[0],b[1]-d[1])||1,w=f*5*(x?1-.75*g/m:1);return[(d[1]-b[1])/M*w,(b[0]-d[0])/M*w,v*(x?1-.8*g/m:1)]};for(let g=0;g<m;g++){const[d,b,M,w]=[u[g],u[g+1],p(g),p(g+1)];if(s.push(d[0]-M[0],d[1]-M[1],0,d[0]+M[0],d[1]+M[1],0,b[0]-w[0],b[1]-w[1],0,d[0]+M[0],d[1]+M[1],0,b[0]+w[0],b[1]+w[1],0,b[0]-w[0],b[1]-w[1],0),n.push(-1,M[2],1,M[2],-1,w[2],1,M[2],1,w[2],-1,w[2]),x<3&&g>m*.12&&g<m*.85&&Math.random()<5/m){const C=(30+Math.random()*75)/(x+1),y=(Math.random()<.5?-1:1)*(.5+Math.random()*.7);a(d[0],d[1],d[0]+y*C,d[1]-C*(.5+Math.random()*.6),f*.5,v*.5,x+1)}}},i=(Math.random()<.5?-1:1)*(e?35+Math.random()*45:30+Math.random()*130);a((Math.random()-.5)*60,e?210:330,0,-4,e?.95:1.7,1,0),this.bolt.geometry.dispose(),this.bolt.geometry=new Y().setAttribute("position",new bt(s,3)).setAttribute("edge",new bt(n,2)),this.bolt.position.set(T(t)+i,0,-t),this.U.uBolt.value.set(T(t)+i,110,-t)}makeGate(){for(let t=0;t<3;t++){const e=new L({vertexShader:xe,fragmentShader:fo,uniforms:{uCol:{value:Se.clone()},uTime:this.U.uTime,uShow:{value:1},uCalm:{value:this.calm?0:1}},transparent:!0,depthTest:!1,depthWrite:!1}),s=new R(new ct(Ot*2*1.35,Ot*2*1.35),e),n=document.createElement("canvas");n.width=512,n.height=256;const a=new Qt(n);a.colorSpace=fe,a.anisotropy=4;const i=new Dt({map:a,transparent:!0,depthTest:!1,depthWrite:!1});i.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>","diffuseColor *= texture2D(map, vMapUv, -1.0);")};const o=new R(new ct(Gt,Gt/2).translate(0,Ot+4.4,0),i);s.renderOrder=5,o.renderOrder=6,s.position.x=o.position.x=(t-1)*Gt,this.gate.add(s,o),this.rings.push({ring:s,sign:o,mat:e,tex:a,c:n})}this.gate.visible=!1,this.front.add(this.gate)}setGate(t,e,s){this.gateS=e,this.gateY=s,this.gate.visible=!0,this.rings.forEach(({mat:n,tex:a,c:i},o)=>{const r=i.getContext("2d");r.clearRect(0,0,512,256);const l=t[o].split(" ");l.length>2&&l.splice(0,l.length-1,l.slice(0,-1).join(" "));let h=l.length>1?112:l[0].length<=3?190:150;const f=()=>r.font=`800 ${h}px 'Baloo 2', sans-serif`;f();const v=Math.max(...l.map(u=>r.measureText(u).width));h*=Math.min(1,440/v),f(),r.textAlign="center",r.textBaseline="middle",r.lineJoin="round";const x=u=>l.forEach((m,p)=>u(m,138+(p-(l.length-1)/2)*h*1.02));r.shadowColor="rgba(6,16,30,.85)",r.shadowBlur=26,r.strokeStyle="rgba(10,24,42,.95)",r.lineWidth=h*.15,x((u,m)=>r.strokeText(u,256,m)),r.shadowBlur=0,r.fillStyle="#ffffff",x((u,m)=>r.fillText(u,256,m)),a.needsUpdate=!0,n.uniforms.uCol.value.copy(Se)})}mark(t,e){this.rings.forEach(({mat:s},n)=>s.uniforms.uCol.value.copy(n===t?P("#4dff88",2.6):n===e?P("#ff6a3c",1.4):P("#8a8f99",.5)))}setStars(t,e,s,n){this.starAt=Array.from({length:Math.min(24,e)},(a,i)=>{const o=e>1?i/(e-1):0,r=o*o*(3-2*o),l={s:t+i*20,x:s[0]+(n[0]-s[0])*r,y:s[1]+(n[1]-s[1])*r,on:!0};return l.y=Math.max(l.y,this.ground(l.x,l.s)+9),l})}catchStars(t,e=0){let s=0;if(e)for(const n of this.starAt)n.on&&n.s>t.s-4&&n.s<t.s+75&&(n.x+=(t.x-n.x)*Math.min(1,e*5),n.y+=(t.y-n.y)*Math.min(1,e*5));for(const n of this.starAt)n.on&&Math.abs(n.s-t.s)<3.5&&Math.hypot(n.x-t.x,n.y-t.y)<(Math.abs(t.x)>30?7:5)&&(n.on=!1,s++);return s}resize(){const t=Math.min(window.devicePixelRatio||1,this.tier===2?1.6:1.35);this.w=Math.max(2,Math.round(this.canvas.clientWidth*t*this.scale)),this.h=Math.max(2,Math.round(this.canvas.clientHeight*t*this.scale)),this.r.setSize(this.w,this.h,!1),this.cam.aspect=this.w/this.h,this.rt?.dispose(),this.fogRt?.dispose(),this.rayRt?.dispose(),this.small.forEach(s=>s.dispose()),this.rt=new Ct(this.w,this.h,{type:Pt,samples:this.tier?4:0,depthTexture:new vs(this.w,this.h,ds)});const e=[4,3,2.5][this.tier];this.fogRt=new Ct(Math.max(1,Math.round(this.w/e)),Math.max(1,Math.round(this.h/e)),{type:Pt,depthBuffer:!1}),this.rayRt=new Ct(Math.max(1,this.w>>2),Math.max(1,this.h>>2),{type:Pt,depthBuffer:!1}),this.small=[0,1].map(()=>new Ct(Math.max(1,this.w>>2),Math.max(1,this.h>>2),{type:Pt,depthBuffer:!1}))}watch(t){if(this.slow.push(t),this.slow.length<50)return;const e=this.slow.slice().sort((s,n)=>s-n)[25];if(this.slow=[],!(e<.027)){if(this.tier>0)this.tier--;else if(this.scale>.6)this.scale*=.8;else return;this.resize()}}frame(t,e,s){if(this.dead)return;e<.25&&this.watch(e),this.U.uTime.value=s;const n=Math.floor((t.s-60)/Q),a=this.chunks.find(k=>k.i<n);!this.job&&a&&(this.job={c:a,run:this.build(a,Math.max(...this.chunks.map(k=>k.i))+1)}),this.job?.run.next().done&&(this.job=null,this.flush()),this.weather(t,e,s),this.carve(t.s);const i=ht(t.s),o=this.cam.aspect<1,r=T(t.s)+t.x,l=this.planes[0];l.position.set(r,t.y,-t.s),l.rotation.set(t.pitch,-Math.atan(i),-t.bank),this.flame.value=t.boost,[-1,1].forEach((k,z)=>{this.friendIn[z]+=(t.friends-this.friendIn[z])*Math.min(1,e*1.6);const D=this.friendIn[z],_=this.planes[z+1];_.visible=D>.02;const U=t.s+13-(1-D)*75;_.position.set(T(U)+t.x*.8+k*(o?10:15),t.y+2.8+Math.sin(s*1.3+z*2)*.6,-U),_.rotation.set(t.pitch*.7,-Math.atan(i),-t.bank*.8),_.scale.setScalar(.92)});const h=(o?19.5+this.aim*5:15.5)+t.boost*3,f=t.s-h,v=this.calm?0:Math.sin(s*1.7)*.12;this.cam.position.set(T(f)+At(t.x,.14,o?1.8:4.2)+i*2,0,-f);const x=Math.max(this.ground(this.cam.position.x-T(f),f),this.ground(this.cam.position.x-T(f+6),f+6));this.lift+=(Math.max(0,x+4.5-(At(t.y,.1,4.6)+5.4))-this.lift)*Math.min(1,e*9),this.cam.position.y=Math.max(3.4,x+1.5,At(t.y,.1,4.6)+5.4+v+this.lift),t.shake>.01&&!this.calm&&this.cam.position.add(new N(Math.sin(s*71)*t.shake*.5,Math.sin(s*83)*t.shake*.4,0));const u=t.s+60;this.cam.up.set(this.calm?0:Math.sin(t.bank*.42),1,0).normalize();const m=this.gateS-f;this.aim+=((this.gate.visible&&m>45?1:0)-this.aim)*Math.min(1,e*1.5);const p=this.cam.position.x+(T(this.gateS)-this.cam.position.x)/Math.max(30,m)*(60+h);this.cam.fov=(o?70+this.aim*6:58)+(this.calm?0:t.boost*9);const g=this.cam.position.x,d=((T(u)+At(t.x,.28,o?4.5:8))*(1-this.aim*.8)+p*this.aim*.8-g)/(60+h),b=Math.tan(this.cam.fov*Math.PI/360)*this.cam.aspect*(o&&Math.abs(t.x)>27?.2:.52),M=(r-g)/h;if(this.cam.lookAt(g+Math.max(M-b,Math.min(M+b,d))*(60+h),At(t.y,.14,6.5)+(o?3:4),-u),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld(),this.gate.visible){const k=this.gateS-f;if(k<3)this.gate.visible=!1;else{const z=k*Math.tan(this.cam.fov*Math.PI/360)*this.cam.aspect,D=Math.max(1,Math.min(z,k*.62)*.52/Gt);this.gate.position.set(T(this.gateS),Math.max(this.gateY,Ot*D*.9),-this.gateS),this.gate.rotation.y=-Math.atan(ht(this.gateS)),this.gate.scale.setScalar(D);const _=this.gateS-t.s;for(const{sign:U,mat:W}of this.rings)U.material.opacity=Math.max(0,Math.min(1,_/24)),W.uniforms.uShow.value=Math.max(.35,Math.min(1,_/60))}}const w=new ut,C=new ps;for(let k=0;k<24;k++){const z=this.starAt[k];!z?.on||z.s<t.s-20?w.makeScale(0,0,0):w.makeRotationFromEuler(C.set(0,this.calm?0:s*2.4+k*.4,0)).setPosition(T(z.s)+z.x,z.y,-z.s),this.stars.setMatrixAt(k,w)}this.stars.instanceMatrix.needsUpdate=!0;const y=Math.floor((t.s+500)/900);this.bridges.forEach((k,z)=>{const D=(y+z)*900+400;k.visible=this.bridged&&D>t.s-60&&D<t.s+1300,k.position.set(T(D),0,-D),k.rotation.y=-Math.atan(ht(D))});for(const k of this.rocks)k.on&&k.s<f-20&&(k.on=!1,k.mesh.visible=!1);let S=0;const A=this.fogMat.uniforms.uPuffs.value;this.puffs.forEach((k,z)=>{k.s<f-40&&(k.s+=1200,k.x=(Math.random()-.5)*60);const D=T(k.s)+k.x+Math.sin(s*.05+z)*3;A[z].set(D,k.y,-k.s,k.r*(.55+.55*this.m.clouds+.25*this.storm));const _=Math.hypot((D-r)/1.35,(k.y-t.y)/.62,(k.s-t.s)/1.5)/A[z].w;_<.9&&(S=Math.max(S,1-_/.9))}),this.white+=(Math.min(.42,S*.8)-this.white)*Math.min(1,e*5),this.sights.tier=this.tier,this.sights.frame(t.s,s,this.cam.position,this.U.uHor.value.r/Math.max(.05,this.fair.hor.r)),this.loose(t,e,s),this.feast(t,s),this.scatter(t,e),this.smoke(t,l),this.skim(t,Math.min(e,.06)),this.surface(t.x,t.s)==="water"&&(this.lens=Math.max(this.lens,t.spray)),this.lens=Math.max(0,this.lens-e*.5),this.draw(t)}weather(t,e,s){this.frames||([this.storm,this.wetness]=[t.sky.storm,t.sky.rain]),this.storm+=Math.max(-e*.16,Math.min(e*.16,t.sky.storm-this.storm)),this.wetness+=Math.max(-e*.25,Math.min(e*.25,t.sky.rain-this.wetness));const n=this.storm*this.storm*(3-2*this.storm),a=this.U,i=this.night?Fo:Do;if(a.uSunCol.value.lerpColors(this.fair.sunCol,i.sunCol,n),a.uTop.value.lerpColors(this.fair.top,i.top,n),a.uHor.value.lerpColors(this.fair.hor,i.hor,n),a.uGround.value.lerpColors(this.fair.ground,i.ground,n),a.uHaze.value=this.fair.haze+(i.haze-this.fair.haze)*n,a.uWall.value.copy(this.wall).multiplyScalar(1-.6*n),a.uStorm.value=n,a.uRain.value=this.wetness,a.uWet.value+=(this.wetness-a.uWet.value)*Math.min(1,e*.4),a.uCover.value=this.m.clouds+(1.1-this.m.clouds)*n,this.endMat.uniforms.uWhiteCol.value.copy(a.uHor.value).add(a.uSunCol.value.clone().multiplyScalar(.12)),this.rain.visible=this.wetness>.05,this.rain.geometry.instanceCount=[900,1700,2600][this.tier],this.boltAge+=e,t.sky.bolts&&n>.7&&!this.calm&&!t.hush&&(this.nextBolt-=e),this.nextBolt<0){this.nextBolt=gs(),this.boltAge=0,this.again=Math.random()<.6?.12+Math.random()*.14:0;const l=Math.random()<.38,h=l?170+Math.random()*110:380+Math.random()*460;this.bright=l?1.15:.7,this.strike(t.s+h,l),this.onBolt?.(l?.1+h/900:.4+h/420,l)}const o=this.boltAge<1.6?xs(this.boltAge,this.again):0;a.uFlash.value=o*this.bright,this.bolt.visible=o>.06,this.frames%6===0&&(this.light=this.sunAt(T(t.s)+t.x,t.y,t.s)),a.uLit.value+=(this.light-a.uLit.value)*Math.min(1,e*5);const r=this.fair.hor.r;this.markMat.color.setScalar((this.night?.55:1)*Math.min(1,.25+.6*a.uHor.value.r/r*(.4+.6*a.uLit.value))),a.uJet.value.set(T(t.s)+t.x,-t.s,ht(t.s),Math.max(0,Math.min(1,(19-t.y)/9))),this.night&&a.uLamp.value.set(T(t.s)+t.x,t.y+.5,-t.s-7,1)}smoke(t,e){e.updateMatrixWorld();const s=r=>new N(r,Rt.y,Rt.z).applyMatrix4(e.matrixWorld),n={l:s(-5),r:s(Rt.x)},a=this.past[1];!a||a.l.distanceTo(n.l)>1.7?this.past.unshift(n):this.past[0]=n,this.past.length>xt&&(this.past.length=xt);const i=this.trail.geometry.attributes.position;for(let r=0;r<xt;r++){const l=this.past[Math.min(r,this.past.length-1)],h=.03+(t.trail?.016:.007)*r;i.setXYZ(r*4,l.l.x-h,l.l.y-h*.4,l.l.z),i.setXYZ(r*4+1,l.l.x+h,l.l.y+h*.4,l.l.z),i.setXYZ(r*4+2,l.r.x-h,l.r.y+h*.4,l.r.z),i.setXYZ(r*4+3,l.r.x+h,l.r.y-h*.4,l.r.z)}i.needsUpdate=!0,this.tint[0].lerp(t.trail>0?P("#e0203c",1.5):ke,.05),this.tint[1].lerp(t.trail>1?P("#2f62e0",1.7):t.trail>0?P("#e0203c",1.5):ke,.05);const o=this.trail.material.uniforms.uStrong;o.value+=((t.trail?.7:.1+Math.min(.35,Math.abs(t.bank)*.45))-o.value)*.06}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.quadScene,this.quadCam)}draw(t){this.r.setRenderTarget(this.rt),this.r.clear(),this.r.render(this.scene,this.cam),this.frames++;const e=this.fogMat.uniforms;e.uDepth.value=this.rt.depthTexture,e.uInv.value.multiplyMatrices(this.cam.matrixWorld,this.cam.projectionMatrixInverse),e.uFrame.value=this.calm?0:this.frames%8,e.uSteps.value=[14,20,30][this.tier],this.quadCam.position.copy(this.cam.position),this.pass(this.fogMat,this.fogRt),this.quadCam.position.set(0,0,0),this.layMat.uniforms.uTex.value=this.fogRt.texture,this.layMat.uniforms.uDir.value.set(1.7/this.fogRt.width,1.7/this.fogRt.height),this.pass(this.layMat,this.rt),this.r.render(this.front,this.cam);const s=this.blurMat.uniforms,n=this.endMat.uniforms;if(this.tier>0){const[l,h]=this.small;s.uTex.value=this.rt.texture,s.uCut.value=1.15,s.uDir.value.set(2/this.w,0),this.pass(this.blurMat,l),s.uCut.value=0;for(const f of[1,2.2])s.uTex.value=l.texture,s.uDir.value.set(0,f*4/this.h),this.pass(this.blurMat,h),s.uTex.value=h.texture,s.uDir.value.set(f*4/this.w,0),this.pass(this.blurMat,l);n.uBloom.value=l.texture}const a=this.U.uSun.value.clone().multiplyScalar(900).add(this.cam.position),i=a.clone().sub(this.cam.position).dot(this.cam.getWorldDirection(new N))>0;a.project(this.cam);const o=this.tier>0&&i?(this.night?.4:1)*(1-this.U.uStorm.value)*Math.max(0,1-Math.max(0,Math.max(Math.abs(a.x),Math.abs(a.y))-1)*1.4):0;n.uRayAmt.value=o*(.1+.08*this.endMat.uniforms.uWarm.value),n.uSunAt.value.set(a.x*.5+.5,a.y*.5+.5),o>0&&(this.rayMat.uniforms.uTex.value=this.rt.texture,this.rayMat.uniforms.uSunAt.value.copy(n.uSunAt.value),this.pass(this.rayMat,this.rayRt),n.uRays.value=this.rayRt.texture),n.uDrops.value=this.tier>0&&!this.calm?Math.max(this.m.land==="ice"?0:this.wetness,this.lens*.9):0,n.uGlowAmt.value=this.tier>0?.36:0,n.uTex.value=this.rt.texture;const r=this.planes[0].position.clone().project(this.cam);n.uMid.value.set(r.x*.5+.5,r.y*.5+.5),n.uBlur.value=this.tier>1&&!this.calm?(this.gate.visible?.008:.03)+t.boost*.1:0,n.uWhite.value=this.white,n.uAspect.value=this.cam.aspect,this.pass(this.endMat,null)}dispose(){this.dead=!0,this.sights.dispose();for(const t of[this.scene,this.front])t.traverse(e=>{const s=e;s.geometry?.dispose();for(const n of[s.material].flat())n?.dispose()});this.rings.forEach(t=>t.tex.dispose()),this.gifts.forEach(t=>t.tex.dispose());for(const t of[...["uNoise","uRock","uPhoto","uPhoto2","uTurf","uSoil","uCarve"].map(e=>this.U[e].value),this.fogMat.uniforms.uFog.value,this.markMat.map])t.dispose();this.rt.depthTexture?.dispose(),this.rt.dispose(),this.fogRt.dispose(),this.rayRt.dispose();for(const t of[this.fogMat,this.layMat,this.rayMat])t.dispose();this.small.forEach(t=>t.dispose()),this.blurMat.dispose(),this.endMat.dispose(),this.r.dispose(),this.r.forceContextLoss()}}export{Gt as GAP,Ot as RING,Oo as World,qo as loadFiles};
