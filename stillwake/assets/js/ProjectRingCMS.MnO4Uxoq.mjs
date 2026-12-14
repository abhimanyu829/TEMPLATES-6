import{t as e}from"./rolldown-runtime.Bi-D_2cA.mjs";import{I as t,R as n,b as r,l as i,o as a,p as o,s,w as c,y as l}from"./react.Dxe_2v0O.mjs";import{St as ee,U as u}from"./framer.Cu0lMvUY.mjs";function te(e,t){return(e%t+t)%t}function d(e,t){return e=te(e,t),e>t/2?e-t:e}function ne(e){let t=e*h,n=t*Math.PI/180,r=Math.cos(n),i=Math.sin(n),a=Math.max(0,r);return{a:t,k:r,op:r<-.05?0:Math.min(1,(r+.05)*4),b:.3+.7*a*a,g:.25+.75*a*a,gw:1.15+.45*(1-a),ls:Math.min(1,Math.abs(i)*1.6),dir:i>=0?`90deg`:`270deg`,rf:.15+.85*a*a,bl:Math.max(0,Math.abs(e)-1.4)*1.6,z:Math.round(r*10)+10}}function f(){let e=(e,t)=>{let n=ne(t);return`.par ${e} ${y}{--a:${n.a}deg;--op:${n.op};--b:${n.b.toFixed(3)};--g:${n.g.toFixed(3)};--gw:${n.gw.toFixed(3)};--ls:${n.ls.toFixed(3)};--dir:${n.dir};--z:${n.z};--blur:${n.bl>.05?`blur(${n.bl.toFixed(2)}px)`:`none`}}`},t=``;for(let n=1;n<=3;n++)t+=e(`${v}:nth-child(${n+1})`,n);for(let n=1;n<=3;n++)t+=e(`${v}:nth-last-child(${n})`,-n);return t+=e(`${v}:nth-child(1)`,0),t}function re(e){let t=/^#?([0-9a-f]{6})$/i.exec((e||``).trim());if(t){let e=parseInt(t[1],16);return[(e>>16)/255,(e>>8&255)/255,(e&255)/255]}let n=/rgba?\(([^)]+)\)/i.exec(e||``);if(n){let e=n[1].split(`,`).map(e=>parseFloat(e));return[e[0]/255,e[1]/255,e[2]/255]}return[1,1,1]}function ie(e){return e&&(/framerusercontent\.com/.test(e)?e.split(`?`)[0]+`?scale-down-to=512`:e)}function p(e){return/*#__PURE__*/ o(function(t,o){let s=r(null);return l(()=>{let e=s.current;if(!e||ee.current()===ee.canvas)return;let t=e.querySelector(_);if(!t)return;let r=Array.from(t.querySelectorAll(v)),i=r.map(e=>e.querySelector(y)).filter(Boolean),a=r.map(e=>e.querySelector(b)),o=i.length;if(!o)return;e.classList.add(`js`),e.setAttribute(`data-ring`,`on `+o);let c=n.matchMedia(`(prefers-reduced-motion: reduce)`).matches,l=5e3,u=!c,f=e.querySelector(`.par-ticks`),p=e.querySelector(`.par-play`),m=e.querySelector(`.par-next`),h=e.querySelector(`.par-prev`);u||(p.style.display=`none`),f.innerHTML=``;let x=i.map((e,t)=>{let n=document.createElement(`button`);n.className=`par-tick`+(t===0?` on`:``);let r=a[t]?.querySelector(`h2,h3,p`)?.textContent||`project ${t+1}`;return n.setAttribute(`aria-label`,`Go to `+r),f.appendChild(n),n}),S=0,C=0,w=0,T=0,E=!1,D=-1,O=0,k=0,A=0,j=0,M=!1,N=!1,P=!0,ue=e=>parseFloat(getComputedStyle(t).getPropertyValue(e))||0,F=()=>ue(`--w`),de=()=>F()*1.5+30;function I(){for(let e=0;e<o;e++){let t=i[e],n=d(e-S,o),r=ne(n),a=t.style;a.setProperty(`--a`,r.a+`deg`),a.setProperty(`--op`,String(r.op)),a.setProperty(`--b`,r.b.toFixed(3)),a.setProperty(`--g`,r.g.toFixed(3)),a.setProperty(`--gw`,r.gw.toFixed(3)),a.setProperty(`--ls`,r.ls.toFixed(3)),a.setProperty(`--dir`,r.dir),a.setProperty(`--z`,String(r.z)),a.setProperty(`--blur`,r.bl>.05?`blur(${r.bl.toFixed(2)}px)`:`none`);let s=Math.round(n)===0;s?t.setAttribute(`data-front`,``):t.removeAttribute(`data-front`),t.tabIndex=s?0:-1,t.setAttribute(`aria-hidden`,r.op<.05?`true`:`false`)}let t=te(Math.round(S),o);t!==D&&(D!==-1&&e.classList.add(`par-moved`),D=t,a.forEach((e,n)=>{e&&(n===t?e.setAttribute(`data-on`,``):e.removeAttribute(`data-on`))}),R()),W.kick()}function L(){return u&&!M&&!N&&!E&&!document.hidden}function R(){x.forEach((e,t)=>{e.classList.remove(`auto`),e.classList.toggle(`on`,t===D),t===D&&L()&&(e.offsetWidth,e.style.setProperty(`--dur`,`5000ms`),e.classList.add(`auto`))})}function z(e){clearTimeout(j),t.setAttribute(`aria-live`,L()?`off`:`polite`),R(),L()&&(j=setTimeout(()=>{V(Math.round(C)+1,!0),z(l)},e||l))}function fe(){u&&!M&&(clearTimeout(j),x.forEach(e=>e.classList.remove(`auto`)),t.setAttribute(`aria-live`,`polite`),j=setTimeout(()=>z(l),7e3))}function B(e){if(T=0,!E&&P){for(k||=e,A+=Math.min(100,e-k),k=e;A>=1e3/60;)w=w*.75+(C-S)*.0175,S+=w,A-=1e3/60;Math.abs(C-S)<8e-4&&Math.abs(w)<8e-4?(S=C,w=0,I(),k=0,A=0):(I(),T=requestAnimationFrame(B))}}function V(e,t){C=e,t||fe(),c?(S=C,w=0,I()):T||=(k=0,A=0,requestAnimationFrame(B))}let H=()=>V(Math.round(C)+1),U=()=>V(Math.round(C)-1),W=G();function G(){let t={kick(){},drop(e,t,n){},destroy(){}},r=n=>(e.setAttribute(`data-water`,n),t);if(c)return r(`reduced motion`);let a=e.querySelector(`.par-water`),s=null;try{s=a.getContext(`webgl`,{alpha:!1,antialias:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1})}catch{s=null}if(!s)return r(`no webgl`);let l=s,ee=l.getShaderPrecisionFormat(l.FRAGMENT_SHADER,l.HIGH_FLOAT);if(!ee||ee.precision<16)return r(`no highp`);function u(e,t){let n=l.createShader(e);if(l.shaderSource(n,t),l.compileShader(n),!l.getShaderParameter(n,l.COMPILE_STATUS))throw Error(l.getShaderInfoLog(n)||`shader`);return n}function te(e,t){let n=l.createProgram();if(l.attachShader(n,u(l.VERTEX_SHADER,e)),l.attachShader(n,u(l.FRAGMENT_SHADER,t)),l.linkProgram(n),!l.getProgramParameter(n,l.LINK_STATUS))throw Error(l.getProgramInfoLog(n)||`link`);let r={};return{p:n,u:e=>e in r?r[e]:r[e]=l.getUniformLocation(n,e)}}let f,p,m;try{f=te(ae,oe),p=te(se,ce),m=te(se,le)}catch(e){return r(`shader `+String(e&&e.message).slice(0,200))}let h=l.createBuffer();l.bindBuffer(l.ARRAY_BUFFER,h),l.bufferData(l.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),l.STATIC_DRAW);let _=l.createBuffer();l.bindBuffer(l.ARRAY_BUFFER,_),l.bufferData(l.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),l.STATIC_DRAW);function v(e,t,n){let r=l.createTexture();l.bindTexture(l.TEXTURE_2D,r),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,n?l.LINEAR:l.NEAREST),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,n?l.LINEAR:l.NEAREST),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,e,t,0,l.RGBA,l.UNSIGNED_BYTE,null);let i=l.createFramebuffer();return l.bindFramebuffer(l.FRAMEBUFFER,i),l.framebufferTexture2D(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,r,0),{t:r,f:i,w:e,h:t}}function y(e){e&&(l.deleteTexture(e.t),l.deleteFramebuffer(e.f))}function b(e){l.bindFramebuffer(l.FRAMEBUFFER,e.f),l.viewport(0,0,e.w,e.h),l.clearColor(127/255,1,127/255,1),l.clear(l.COLOR_BUFFER_BIT)}function x(){l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null)}let C=re(getComputedStyle(e).backgroundColor&&getComputedStyle(e).backgroundColor!==`rgba(0, 0, 0, 0)`?getComputedStyle(e).backgroundColor:`#FFFFFF`),w=i.map(()=>null),T=0,E=!1,D=!0,O=NaN;i.forEach((e,t)=>{let n=e.querySelector(`img`),r=ie(n?n.currentSrc||n.src:``);if(!r){T++;return}let i=new Image;i.crossOrigin=`anonymous`,i.decoding=`async`,i.onload=()=>{if(P){try{let e=l.createTexture();l.bindTexture(l.TEXTURE_2D,e),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,i);let n=i.naturalWidth/i.naturalHeight;w[t]={t:e,crop:n>.8?[(1-.8/n)/2,0,.8/n,1]:[0,(1-n/.8)/2,1,n/.8]}}catch{E=!0}T++,k()}},i.onerror=()=>{E=!0,T++,k()},i.src=r});function k(){T<o||!P||(E?(e.classList.remove(`gl`),e.setAttribute(`data-water`,`image failed`)):(e.classList.add(`gl`),e.setAttribute(`data-water`,`on`),z(),D=!0,Y()))}let A=0,j=0,M=null,N=null,I=null,L=256,R=96;function z(){if(F(),A=e.getBoundingClientRect().width,j=de(),!A||!j)return;let t=Math.min(n.devicePixelRatio||1,1.5);a.width=Math.round(A*t),a.height=Math.round(j*t),y(M),y(N),y(I),M=v(a.width,a.height,!0),L=A<600?160:256,R=Math.max(32,Math.round(j/A*L*1.9)),N=v(L,R,!1),I=v(L,R,!1),b(N),b(I),D=!0}function fe(){let e=F(),t=ue(`--R`),n=ue(`--P`),r=e*1.25;l.bindFramebuffer(l.FRAMEBUFFER,M.f),l.viewport(0,0,M.w,M.h),l.clearColor(0,0,0,0),l.clear(l.COLOR_BUFFER_BIT),l.useProgram(f.p),l.bindBuffer(l.ARRAY_BUFFER,_);let a=l.getAttribLocation(f.p,`aUV`);l.enableVertexAttribArray(a),l.vertexAttribPointer(a,2,l.FLOAT,!1,0,0),l.enable(l.BLEND),l.blendFunc(l.ONE,l.ONE_MINUS_SRC_ALPHA),l.uniform1f(f.u(`uW`),e),l.uniform1f(f.u(`uH`),r),l.uniform1f(f.u(`uR`),t),l.uniform1f(f.u(`uP`),n),l.uniform1f(f.u(`uRH`),e*.45),l.uniform2f(f.u(`uO`),A/2,g+r/2),l.uniform2f(f.u(`uC`),A/2,g+r/2),l.uniform2f(f.u(`uS`),A,j),l.uniform3f(f.u(`uGround`),C[0],C[1],C[2]),l.uniform1i(f.u(`uT`),0),l.activeTexture(l.TEXTURE0);let s=i.map((e,t)=>t).sort((e,t)=>ne(d(e-S,o)).k-ne(d(t-S,o)).k);for(let e of s){let t=ne(d(e-S,o));t.op<=.01||!w[e]||(l.bindTexture(l.TEXTURE_2D,w[e].t),l.uniform4f(f.u(`uCrop`),w[e].crop[0],w[e].crop[1],w[e].crop[2],w[e].crop[3]),l.uniform1f(f.u(`uA`),t.a*Math.PI/180),l.uniform1f(f.u(`uAlpha`),t.rf*t.op),l.uniform1f(f.u(`uB`),t.b),l.drawArrays(l.TRIANGLE_STRIP,0,4))}l.disable(l.BLEND),x(),O=S,D=!1}let B=[];function V(e){l.useProgram(p.p),l.bindBuffer(l.ARRAY_BUFFER,h);let t=l.getAttribLocation(p.p,`aP`);l.enableVertexAttribArray(t),l.vertexAttribPointer(t,2,l.FLOAT,!1,0,0),l.bindFramebuffer(l.FRAMEBUFFER,I.f),l.viewport(0,0,L,R),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,N.t),l.uniform1i(p.u(`uS`),0),l.uniform2f(p.u(`uPx`),1/L,1/R),l.uniform2f(p.u(`uFlow`),e/L,0),l.uniform1f(p.u(`uDamp`),.991);let n=Math.min(8,B.length),r=/* @__PURE__ */ new Float32Array(32);for(let e=0;e<n;e++)r.set(B[e],e*4);B.splice(0,n),l.uniform4fv(p.u(`uDrops[0]`),r),l.uniform1i(p.u(`uN`),n),l.drawArrays(l.TRIANGLE_STRIP,0,4),x();let i=N;N=I,I=i}let H=0;function U(e){l.bindFramebuffer(l.FRAMEBUFFER,null),l.viewport(0,0,a.width,a.height),l.useProgram(m.p),l.bindBuffer(l.ARRAY_BUFFER,h);let t=l.getAttribLocation(m.p,`aP`);l.enableVertexAttribArray(t),l.vertexAttribPointer(t,2,l.FLOAT,!1,0,0),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,M.t),l.uniform1i(m.u(`uRefl`),0),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,N.t),l.uniform1i(m.u(`uSim`),1),l.uniform2f(m.u(`uPx`),1/L,1/R),l.uniform1f(m.u(`uK`),9),l.uniform1f(m.u(`uRefr`),.012),l.uniform1f(m.u(`uFloorV`),1-e/j),l.uniform1f(m.u(`uLean`),H/A),l.uniform3f(m.u(`uGround`),C[0],C[1],C[2]),l.drawArrays(l.TRIANGLE_STRIP,0,4),x()}let W=0,G=0,pe=S,K=0,q=0,J=0,me=!0;function he(t){if(W=0,!P||!e.classList.contains(`gl`)||document.hidden||(M||z(),!M))return;let n=G?Math.min(.1,(t-G)/1e3):1/60;G=t;let r=n*60,i=(S-pe)/n;pe=S;let a=F(),o=g+a*1.25;Math.abs(i)>.02&&(J=t);let s=Math.max(-28,Math.min(28,i*16));K+=(s-H)*.1*r,K*=.88**r,H+=K*r,q+=-i*a*.35*n/A*L;let c=0;Math.abs(q)>=1&&(c=Math.trunc(q),q-=c);let l=Math.abs(i);if(l>.05){let e=1-(o+6)/j;for(let t=0;t<2;t++){let t=.5+(Math.random()-.5)*(a*1.6/A);B.push([t,e-Math.random()*.04,2.4,Math.min(.1,l*.03)*(Math.random()<.5?-1:1)])}}(D||Math.abs(S-O)>1e-4)&&fe(),V(c),V(0),U(o),t-J>6e3&&Math.abs(H)<.05&&Math.abs(K)<.02&&!B.length?(b(N),b(I),H=0,K=0,U(o),me=!0,G=0):(me=!1,W=requestAnimationFrame(he))}function Y(){P&&!W&&e.classList.contains(`gl`)&&(G=0,pe=S,me&&(J=performance.now()),W=requestAnimationFrame(he))}function ge(t,n,r){if(!e.classList.contains(`gl`)||!j)return;let i=e.getBoundingClientRect();B.push([(t-i.left)/i.width,1-(n-i.top)/j,3.2,r]),B.length>16&&B.splice(0,B.length-16),J=performance.now(),Y()}let _e=new ResizeObserver(()=>{e.classList.contains(`gl`)&&(z(),Y())});_e.observe(e);let ve=t=>{t.preventDefault(),e.classList.remove(`gl`)};return a.addEventListener(`webglcontextlost`,ve),{kick:Y,drop:ge,destroy(){cancelAnimationFrame(W),_e.disconnect(),a.removeEventListener(`webglcontextlost`,ve),e.classList.remove(`gl`),y(M),y(N),y(I),w.forEach(e=>e&&l.deleteTexture(e.t))}}}let pe=()=>{M=!M,p.setAttribute(`aria-pressed`,String(!M)),p.setAttribute(`aria-label`,M?`Play slideshow`:`Pause slideshow`),z(1200)};m.addEventListener(`click`,H),h.addEventListener(`click`,U),p.addEventListener(`click`,pe);let K=x.map((e,t)=>{let n=()=>V(Math.round(S)+d(t-Math.round(S),o));return e.addEventListener(`click`,n),n}),q=e=>e-t.getBoundingClientRect().top<de(),J=e=>{e.pointerType===`mouse`&&(N=!0,z())},me=e=>{e.pointerType===`mouse`&&(N=!1,z(2500))};t.addEventListener(`pointerenter`,J),t.addEventListener(`pointerleave`,me);let he=0,Y=0,ge=0,_e=0,ve=0,ye=0,be=0,xe=0,Se=e=>{if(e.button||!q(e.clientY))return;E=!0,O=0,he=ge=e.clientX,Y=S,_e=e.timeStamp,ve=0,fe();let n=t.getBoundingClientRect();e.clientY-n.top>g+F()*1.25&&W.drop(e.clientX,e.clientY,.16)},Ce=e=>{if(E){let n=e.clientX-he;if(O=Math.max(O,Math.abs(n)),O>6){t.classList.add(`drag`),S=Y-n/(F()*1.117);let r=e.timeStamp-_e;r>0&&(ve=.7*ve+.3*((e.clientX-ge)/r)),ge=e.clientX,_e=e.timeStamp,I()}return}if(e.pointerType!==`mouse`)return;let n=t.getBoundingClientRect(),r=n.top+g+F()*1.25-4;if(e.clientY<r||e.clientY>n.top+de()||e.clientX<n.left||e.clientX>n.right)return;let i=performance.now(),a=Math.hypot(e.clientX-ye,e.clientY-be);if(a<6&&i-xe<40)return;let o=a/Math.max(16,i-xe)*1e3;W.drop(e.clientX,e.clientY,Math.max(.09,Math.min(.2,o*25e-5))),ye=e.clientX,be=e.clientY,xe=i},we=()=>{if(E&&(E=!1,t.classList.remove(`drag`),O>6)){let e=Math.round(S-ve*220/(F()*1.117));e=Math.max(Math.round(Y)-3,Math.min(Math.round(Y)+3,e)),w=0,V(e)}};t.addEventListener(`pointerdown`,Se);let X=()=>performance.now(),Te=()=>n.scrollY+(n.visualViewport?n.visualViewport.offsetTop:0),Ee=-1e9,De=-1e9,Oe=!1,Z=null,ke=/ringdebug/.test(location.search),Q=null,Ae=[];ke&&(Q=document.createElement(`div`),Q.style.cssText=`position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483646;background:rgba(0,0,0,.82);color:#fff;font:12px/1.4 ui-monospace,monospace;padding:8px 10px;border-radius:8px;pointer-events:none;white-space:pre-wrap`,Q.textContent=`ring debug v4: waiting for a touch`,document.body.appendChild(Q));let $=e=>{Q&&(Ae.unshift(e),Ae.length=Math.min(Ae.length,8),Q.textContent=Ae.join(`
`))},je=e=>{let n=e;return!n||!n.closest||!t.contains(n)?null:n.closest(`a`)},Me=e=>{if(e.pointerType===`mouse`){De=-1e9;return}if(De=X(),Z&&Z.id!==e.pointerId){Z.bad=`two fingers`;return}let t=X();Z={id:e.pointerId,a:je(e.target),x:e.clientX,y:e.clientY,t,sy:Te(),max:0,bad:``},t-Ee<500&&(Z.bad=`page was scrolling `+Math.round(t-Ee)+`ms before`),$(`down`+(Z.a?` on link`:``)+(Z.bad?`: `+Z.bad:``))},Ne=e=>{Z&&e.pointerId===Z.id&&(Z.max=Math.max(Z.max,Math.hypot(e.clientX-Z.x,e.clientY-Z.y)))},Pe=e=>{Z&&=(Z.bad||(Z.bad=`browser cancelled the touch (`+e.type+`)`),$(`cancel: `+Z.bad),null)},Fe=()=>{Ee=X(),Z&&!Z.bad&&Math.abs(Te()-Z.sy)>2&&(Z.bad=`page scrolled during the touch`)},Ie=e=>{e.stopPropagation();let t=new PointerEvent(`pointercancel`,{bubbles:!0,cancelable:!1,pointerId:e.pointerId,pointerType:e.pointerType,isPrimary:e.isPrimary,clientX:e.clientX,clientY:e.clientY});e.target?.dispatchEvent(t)},Le=e=>{if(e.pointerType===`mouse`||!Z||e.pointerId!==Z.id)return;De=X();let t=Z;Z=null;let n=Math.max(t.max,Math.hypot(e.clientX-t.x,e.clientY-t.y)),r=X()-t.t,a=t.bad;if(!a&&n>10&&(a=`finger moved `+Math.round(n)+`px`),!a&&O>6&&(a=`ring was dragged`),!a&&r>600&&(a=`press lasted `+Math.round(r)+`ms`),!a&&Math.abs(Te()-t.sy)>2&&(a=`page scrolled`),!a&&Ee>t.t&&(a=`page scrolled during the touch`),!t.a){$(`up (not on a link)`+(a?`: `+a:``));return}if(a){$(`NOT a tap: `+a),Ie(e);return}let s=i.indexOf(t.a);if(s>=0){let t=Math.round(d(s-S,o));if(t!==0){$(`tap on a side card: turning the ring`),Ie(e),V(Math.round(S)+t);return}}$(`tap (`+Math.round(n)+`px, `+Math.round(r)+`ms): opening`),Oe=!0;try{t.a.click()}finally{Oe=!1}},Re=e=>{je(e.target)&&!Oe&&X()-De<1500&&(e.preventDefault(),e.stopPropagation(),$(`browser click ignored (touch)`))},ze=e=>{let t=e.touches[0];Z&&t&&(Z.max=Math.max(Z.max,Math.hypot(t.clientX-Z.x,t.clientY-Z.y)))},Be=e=>{De=X(),e.touches.length>1&&Z&&(Z.bad=`two fingers`)};n.addEventListener(`pointerdown`,Me,!0),n.addEventListener(`pointermove`,Ne,!0),n.addEventListener(`pointerup`,Le,!0),n.addEventListener(`pointercancel`,Pe,!0),n.addEventListener(`touchstart`,Be,{passive:!0,capture:!0}),n.addEventListener(`touchmove`,ze,{passive:!0,capture:!0}),n.addEventListener(`touchcancel`,Pe,!0),n.addEventListener(`scroll`,Fe,{passive:!0,capture:!0}),n.addEventListener(`click`,Re,!0),n.addEventListener(`pointermove`,Ce),n.addEventListener(`pointerup`,we),n.addEventListener(`pointercancel`,we);let Ve=i.map((e,t)=>{let n=e=>{if(O>6){e.preventDefault(),e.stopPropagation();return}let n=Math.round(d(t-S,o));n!==0&&(e.preventDefault(),e.stopPropagation(),V(Math.round(S)+n))};e.addEventListener(`click`,n,!0);let r=e=>e.preventDefault();return e.addEventListener(`dragstart`,r),{fn:n,ds:r}}),He=0,Ue=0,We=e=>{if(!q(e.clientY))return;let t=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.shiftKey?e.deltaY:0;if(!t)return;e.preventDefault();let n=Date.now();n<Ue||(He+=t,Math.abs(He)>40&&(He>0?H():U(),He=0,Ue=n+320))};t.addEventListener(`wheel`,We,{passive:!1});let Ge=t=>{let r=t.target;if(r&&/INPUT|TEXTAREA|SELECT/.test(r.tagName))return;let i=e.getBoundingClientRect();i.bottom<0||i.top>n.innerHeight||(t.key===`ArrowRight`?H():t.key===`ArrowLeft`&&U())};document.addEventListener(`keydown`,Ge);let Ke=()=>{z(),W.kick()};return document.addEventListener(`visibilitychange`,Ke),I(),z(l),()=>{P=!1,cancelAnimationFrame(T),clearTimeout(j),W.destroy(),m.removeEventListener(`click`,H),h.removeEventListener(`click`,U),p.removeEventListener(`click`,pe),x.forEach((e,t)=>e.removeEventListener(`click`,K[t])),t.removeEventListener(`pointerenter`,J),t.removeEventListener(`pointerleave`,me),t.removeEventListener(`pointerdown`,Se),n.removeEventListener(`pointermove`,Ce),n.removeEventListener(`pointerup`,we),n.removeEventListener(`pointercancel`,we),n.removeEventListener(`pointerdown`,Me,!0),n.removeEventListener(`pointermove`,Ne,!0),n.removeEventListener(`pointerup`,Le,!0),n.removeEventListener(`pointercancel`,Pe,!0),n.removeEventListener(`scroll`,Fe,!0),n.removeEventListener(`click`,Re,!0),n.removeEventListener(`touchstart`,Be,!0),n.removeEventListener(`touchmove`,ze,!0),n.removeEventListener(`touchcancel`,Pe,!0),Q&&Q.remove(),i.forEach((e,t)=>{e.removeEventListener(`click`,Ve[t].fn,!0),e.removeEventListener(`dragstart`,Ve[t].ds)}),t.removeEventListener(`wheel`,We),document.removeEventListener(`keydown`,Ge),document.removeEventListener(`visibilitychange`,Ke),e.classList.remove(`js`)}},[]),/*#__PURE__*/ i(`div`,{ref:s,className:`par`,children:[/*#__PURE__*/ a(`style`,{children:w}),/*#__PURE__*/ a(`canvas`,{className:`par-water`,"aria-hidden":`true`}),/*#__PURE__*/ a(e,{...t,ref:o}),/*#__PURE__*/ i(`div`,{className:`par-controls`,children:[/*#__PURE__*/ a(`button`,{className:`par-arrow par-prev`,"aria-label":`Previous project`,children:/*#__PURE__*/ a(`svg`,{viewBox:`0 0 14 14`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.4`,children:/*#__PURE__*/ a(`path`,{d:`M9 2 4 7l5 5`})})}),/*#__PURE__*/ a(`div`,{className:`par-ticks`}),/*#__PURE__*/ a(`button`,{className:`par-arrow par-next`,"aria-label":`Next project`,children:/*#__PURE__*/ a(`svg`,{viewBox:`0 0 14 14`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.4`,children:/*#__PURE__*/ a(`path`,{d:`m5 2 5 5-5 5`})})}),/*#__PURE__*/ i(`button`,{className:`par-arrow par-play`,"aria-pressed":`true`,"aria-label":`Pause slideshow`,children:[/*#__PURE__*/ i(`svg`,{className:`pa`,viewBox:`0 0 14 14`,fill:`currentColor`,children:[/*#__PURE__*/ a(`rect`,{x:`3.5`,y:`3`,width:`2.2`,height:`8`}),/*#__PURE__*/ a(`rect`,{x:`8.3`,y:`3`,width:`2.2`,height:`8`})]}),/*#__PURE__*/ a(`svg`,{className:`pl`,viewBox:`0 0 14 14`,fill:`currentColor`,children:/*#__PURE__*/ a(`path`,{d:`M4.5 2.8v8.4l6.5-4.2z`})})]})]})]})})}function m(e){return/*#__PURE__*/ o(function(t,n){return/*#__PURE__*/ i(`div`,{className:`pag`,style:{display:`contents`},children:[/*#__PURE__*/ a(`style`,{children:E}),/*#__PURE__*/ a(e,{...t,ref:n})]})})}var h,g,_,v,y,b,x,S,C,w,ae,oe,se,T,ce,le,E;function D(){return(D=e((()=>{t(),s(),c(),u(),h=30,g=30,_=`[data-framer-name="Ring"]`,v=`[data-framer-name="Project"]`,y=`[data-framer-name="Card"]`,b=`[data-framer-name="Info"]`,x=`[data-framer-background-image-wrapper]`,S=`var(--token-a0HEVys9t, #151515)`,C=`var(--token-z6EXevvaC, #E4E4E4)`,w=`
.par{position:relative;width:100%;container-type:inline-size}
.par>*{--w:300px;--R:640px;--P:1900px;--stageH:calc(var(--w)*1.5 + 30px)}
@container (max-width:900px){.par>*{--w:230px;--R:490px}}
@container (max-width:560px){.par>*{--w:180px;--R:380px;--P:1100px}}
.par-water{position:absolute;left:0;top:0;width:100%;height:var(--stageH);z-index:0;pointer-events:none;display:none}
.par.gl .par-water{display:block}
.par ${_}{display:grid!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:var(--stageH) auto!important;position:relative!important;z-index:1;width:100%!important;height:auto!important;gap:0!important;padding:0!important;overflow:hidden!important;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:grab;background:transparent!important}
.par ${_}.drag{cursor:grabbing}
.par ${_}>*,.par ${v}{display:contents!important}
.par ${y}{position:absolute!important;left:50%!important;top:${g}px!important;right:auto!important;bottom:auto!important;width:var(--w)!important;height:calc(var(--w)*1.25)!important;margin:0 0 0 calc(var(--w)/-2)!important;
 transform:perspective(var(--P)) translateZ(calc(var(--R)*-1)) rotateY(var(--a,90deg)) translateZ(var(--R))!important;transform-origin:50% 50%!important;transform-style:preserve-3d;
 opacity:var(--op,0)!important;z-index:var(--z,0)!important;overflow:visible!important;will-change:transform;-webkit-tap-highlight-color:transparent;
 -webkit-box-reflect:below 2px linear-gradient(transparent 78%,rgba(0,0,0,.3))}
.par.gl ${y},.par.nofloor ${y}{-webkit-box-reflect:none}
.par ${y} ${x}{opacity:var(--b,1);filter:var(--blur,none)}
.par ${y}::after{content:'';position:absolute;inset:0;z-index:2;pointer-events:none;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.55);
 background:linear-gradient(var(--dir,90deg),rgba(255,255,255,calc(var(--ls,0)*.34)) 0%,rgba(255,255,255,0) 40%,rgba(0,0,0,calc(var(--ls,0)*.22)) 100%)}
.par ${y}::before{content:'';position:absolute;left:50%;top:100%;width:calc(var(--w)*var(--gw,1.2));margin-left:calc(var(--w)*var(--gw,1.2)/-2);height:var(--w);transform-origin:50% 0;transform:rotateX(90deg);pointer-events:none;opacity:calc(var(--g,0)*.5);
 background:radial-gradient(ellipse 47% 7% at 50% 0,rgba(0,0,0,.55),rgba(0,0,0,0) 100%),radial-gradient(ellipse 52% 45% at 50% 0,rgba(0,0,0,.2),rgba(0,0,0,0) 100%)}
.par ${y}[data-front],.par:not(.js) ${v}:nth-child(1) ${y}{box-shadow:0 30px 60px -34px rgba(0,0,0,.32)}
${f()}
.par ${b}{grid-row:2!important;grid-column:1!important;justify-self:center;width:min(1040px,100% - 48px)!important;visibility:hidden;opacity:0;transition:opacity .16s ease,visibility 0s linear .16s}
.par:not(.js) ${v}:nth-child(1) ${b},.par ${b}[data-on]{visibility:visible;opacity:1;transition:opacity .2s ease .08s,visibility 0s}
/* Arrival: when the ring moves to another project, its text lines rise in one after another, then the two
   photos rise and the picture settles in its frame, like something surfacing through still water. Never on
   first paint (par-moved is added only after the first change), so the page is complete without it. */
@keyframes parrise{from{opacity:0;translate:0 14px}to{opacity:1;translate:0 0}}
@keyframes parsettle{from{scale:1.08}to{scale:1}}
.par ${b} [data-framer-background-image-wrapper]{overflow:hidden}
.par.par-moved ${b}[data-on] [data-framer-name="Text"]>*{animation:parrise .6s cubic-bezier(.22,.61,.36,1) both}
.par.par-moved ${b}[data-on] [data-framer-name="Text"]>:nth-child(2){animation-delay:.06s}
.par.par-moved ${b}[data-on] [data-framer-name="Text"]>:nth-child(3){animation-delay:.12s}
.par.par-moved ${b}[data-on] [data-framer-name="Text"]>:nth-child(n+4){animation-delay:.18s}
.par.par-moved ${b}[data-on] [data-framer-name="Photos"]>*{animation:parrise .7s cubic-bezier(.22,.61,.36,1) .14s both}
.par.par-moved ${b}[data-on] [data-framer-name="Photos"]>:nth-child(2){animation-delay:.26s}
.par.par-moved ${b}[data-on] [data-framer-name="Photos"] img{animation:parsettle 1.6s cubic-bezier(.22,.61,.36,1) .14s both}
.par.par-moved ${b}[data-on] [data-framer-name="Photos"]>:nth-child(2) img{animation-delay:.26s}
@container (max-width:560px){
 .par ${b}{flex-direction:column!important;align-items:stretch!important;gap:20px!important}
 .par ${b}>*{width:100%!important;max-width:100%!important;flex:0 0 auto!important}
 .par ${b} [data-framer-name="Photos"]{width:100%!important}
 .par ${b} [data-framer-name="Photos"]>*{flex:1 1 0!important;width:auto!important;height:auto!important;aspect-ratio:4/5}
}
.par-controls{display:flex;justify-content:center;align-items:center;gap:14px;margin-top:16px;position:relative;z-index:2}
.par:not(.js) .par-controls{display:none}
.par-controls button{font:inherit;color:${S};background:none;border:0;cursor:pointer;padding:0}
.par-controls :focus-visible{outline:2px solid ${S};outline-offset:4px}
.par-arrow{width:44px;height:44px;border:1px solid ${C}!important;border-radius:50%;display:grid;place-items:center;transition:border-color .2s}
@media (hover:hover){.par-arrow:hover{border-color:${S}!important}}
.par-arrow svg{width:14px;height:14px}
.par-ticks{display:flex;gap:2px}
.par-tick{width:22px;height:44px;position:relative}
.par-tick::after{content:'';position:absolute;left:3px;right:3px;top:21px;height:2px;background:${C}}
.par-tick.on::after{background:${S}}
.par-tick.on.auto::before{content:'';position:absolute;left:3px;top:21px;height:2px;width:calc(100% - 6px);background:${C};z-index:1;transform-origin:100% 50%;animation:parfill var(--dur,5s) linear forwards}
@keyframes parfill{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.par-play .pl{display:none}.par-play[aria-pressed=false] .pl{display:block}.par-play[aria-pressed=false] .pa{display:none}
@container (max-width:560px){.par-controls{gap:8px}.par-tick{width:18px}}
@media (prefers-reduced-motion:reduce){.par *{transition:none!important;animation:none!important}.par-play{display:none}}
`,ae=`
attribute vec2 aUV;
uniform float uA, uW, uH, uR, uP, uRH;
uniform vec2 uO, uC, uS;
varying vec2 vUV;
void main(){
  float x=(aUV.x-0.5)*uW;
  float y=uH*0.5+aUV.y*uRH;
  float ca=cos(uA), sa=sin(uA);
  float X=x*ca+uR*sa;
  float Z=-x*sa+uR*ca-uR;
  float w=(uP-Z)/uP;
  float sx=(uC.x+X-uO.x)+uO.x*w;
  float sy=(uC.y+y-uO.y)+uO.y*w;
  gl_Position=vec4(2.0*sx/uS.x-w, -(2.0*sy/uS.y-w), 0.0, w);
  vUV=aUV;
}`,oe=`
precision highp float;
uniform sampler2D uT;
uniform vec4 uCrop;
uniform float uH, uRH, uAlpha, uB;
uniform vec3 uGround;
varying vec2 vUV;
void main(){
  float v=1.0-vUV.y*uRH/uH;
  vec3 c=texture2D(uT, vec2(uCrop.x+vUV.x*uCrop.z, uCrop.y+v*uCrop.w)).rgb;
  c=mix(uGround, c, uB);
  float f=vUV.y;
  float a=uAlpha*(f<0.4 ? mix(0.62,0.2,f/0.4) : mix(0.2,0.0,clamp((f-0.4)/0.36,0.0,1.0)));
  gl_FragColor=vec4(c*a, a);
}`,se=`
attribute vec2 aP;
varying vec2 vUV;
void main(){ vUV=aP*0.5+0.5; gl_Position=vec4(aP,0.0,1.0); }`,T=`
vec2 pk(float v){ v=floor(clamp(v*0.5+0.5,0.0,1.0)*65535.0+0.5); float hi=floor(v/256.0); return vec2(hi, v-hi*256.0)/255.0; }
float up(vec2 c){ return ((c.x*65280.0+c.y*255.0)/65535.0)*2.0-1.0; }`,ce=`
precision highp float;
uniform sampler2D uS;
uniform vec2 uPx, uFlow;
uniform float uDamp;
uniform vec4 uDrops[8];
uniform int uN;
varying vec2 vUV;
${T}
float H(vec2 uv){ if(uv.x<0.0||uv.y<0.0||uv.x>1.0||uv.y>1.0) return 0.0; return up(texture2D(uS,uv).rg); }
float P(vec2 uv){ if(uv.x<0.0||uv.y<0.0||uv.x>1.0||uv.y>1.0) return 0.0; return up(texture2D(uS,uv).ba); }
void main(){
  vec2 uv=vUV-uFlow;
  float h=H(uv), p=P(uv);
  float s=H(uv+vec2(uPx.x,0.0))+H(uv-vec2(uPx.x,0.0))+H(uv+vec2(0.0,uPx.y))+H(uv-vec2(0.0,uPx.y));
  float n=(2.0*h-p+0.3*(s-4.0*h))*uDamp;
  for(int i=0;i<8;i++){
    if(i>=uN) break;
    vec4 d=uDrops[i];
    vec2 dd=(vUV-d.xy)/uPx/d.z;
    n+=d.w*exp(-dot(dd,dd));
  }
  gl_FragColor=vec4(pk(clamp(n,-0.95,0.95)), pk(h));
}`,le=`
precision highp float;
uniform sampler2D uRefl, uSim;
uniform vec2 uPx;
uniform float uK, uRefr, uFloorV, uLean;
uniform vec3 uGround;
varying vec2 vUV;
${T}
float H(vec2 uv){ return up(texture2D(uSim,uv).rg); }
float Hb(vec2 uv){
  vec2 p=uv/uPx-0.5; vec2 i=floor(p); vec2 f=p-i; f=f*f*(3.0-2.0*f);
  vec2 b=(i+0.5)*uPx;
  return mix(mix(H(b),H(b+vec2(uPx.x,0.0)),f.x), mix(H(b+vec2(0.0,uPx.y)),H(b+uPx),f.x), f.y);
}
void main(){
  vec2 uv=vUV;
  float hx=Hb(uv+vec2(uPx.x,0.0))-Hb(uv-vec2(uPx.x,0.0));
  float hy=Hb(uv+vec2(0.0,uPx.y))-Hb(uv-vec2(0.0,uPx.y));
  vec2 g=vec2(hx,hy)*uK;
  g=g/max(1.0,length(g)/0.6);
  vec3 n=normalize(vec3(-g,1.0));
  float depth=clamp((uFloorV-uv.y)/0.3,0.0,1.0);
  vec2 suv=uv+n.xy*uRefr+vec2(-uLean*depth,0.0);
  vec4 r=texture2D(uRefl,suv);
  vec3 base=r.rgb+(1.0-r.a)*uGround;
  vec3 L=normalize(vec3(-0.35,0.55,0.75));
  float diff=dot(n,L)-L.z;
  vec3 R0=reflect(-L,vec3(0.0,0.0,1.0));
  float spec=pow(max(reflect(-L,n).z,0.0),40.0)-pow(max(R0.z,0.0),40.0);
  float slope=length(n.xy);
  base+=diff*0.65*r.a;
  base-=slope*0.12*r.a;
  base+=max(spec,0.0)*(0.25+0.75*r.a)*0.85;
  gl_FragColor=vec4(clamp(base,0.0,1.0),1.0);
}`,E=`
.pag [data-framer-name="Gallery"]{display:grid!important;grid-template-columns:repeat(12,minmax(0,1fr))!important;column-gap:clamp(12px,1.6vw,24px)!important;row-gap:clamp(64px,8vw,128px)!important;align-items:end!important;height:auto!important}
.pag [data-framer-name="Gallery"]>div{width:auto!important;height:auto!important;position:relative!important}
.pag [data-framer-name="Gallery"]>div:nth-of-type(5n+1){grid-column:1 / span 7;aspect-ratio:5/4}
.pag [data-framer-name="Gallery"]>div:nth-of-type(5n+2){grid-column:9 / span 4;aspect-ratio:4/5}
.pag [data-framer-name="Gallery"]>div:nth-of-type(5n+3){grid-column:2 / span 4;aspect-ratio:4/5}
.pag [data-framer-name="Gallery"]>div:nth-of-type(5n+4){grid-column:7 / span 6;aspect-ratio:3/2}
.pag [data-framer-name="Gallery"]>div:nth-of-type(5n){grid-column:1 / span 12;aspect-ratio:21/9}
@media (max-width:809.98px){.pag [data-framer-name="Gallery"]{row-gap:100px!important}.pag [data-framer-name="Gallery"]>div{grid-column:1 / -1!important}}
`})))()}export{m as n,p as r,D as t};