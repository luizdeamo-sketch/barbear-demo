import{i as e,n as t,r as n,t as r}from"./empresa-D-2O0zl9.js";import{t as i}from"./repositorio-DYQcpboY.js";import{a,i as o,n as s,o as c,r as l,s as u,t as d}from"./formato-ClyQNTNB.js";import{a as f,i as p,n as m,r as h,t as g}from"./tempo-Ct2cOiQp.js";function _(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i))return e;let n=document.implementation.createHTMLDocument(),r=n.createElement(`base`),i=n.createElement(`a`);return n.head.appendChild(r),n.body.appendChild(i),t&&(r.href=t),i.href=e,i.href}var v=(()=>{let e=0,t=()=>`0000${(Math.random()*36**4|0).toString(36)}`.slice(-4);return()=>(e+=1,`u${t()}${e}`)})();function y(e){let t=[];for(let n=0,r=e.length;n<r;n++)t.push(e[n]);return t}var b=null;function x(e={}){return b||(e.includeStyleProperties?(b=e.includeStyleProperties,b):(b=y(window.getComputedStyle(document.documentElement)),b))}function S(e,t){let n=(e.ownerDocument.defaultView||window).getComputedStyle(e).getPropertyValue(t);return n?parseFloat(n.replace(`px`,``)):0}function ee(e){let t=S(e,`border-left-width`),n=S(e,`border-right-width`);return e.clientWidth+t+n}function te(e){let t=S(e,`border-top-width`),n=S(e,`border-bottom-width`);return e.clientHeight+t+n}function C(e,t={}){return{width:t.width||ee(e),height:t.height||te(e)}}function w(){let e,t;try{t=process}catch{}let n=t&&t.env?t.env.devicePixelRatio:null;return n&&(e=parseInt(n,10),Number.isNaN(e)&&(e=1)),e||window.devicePixelRatio||1}var T=16384;function E(e){(e.width>T||e.height>T)&&(e.width>T&&e.height>T?e.width>e.height?(e.height*=T/e.width,e.width=T):(e.width*=T/e.height,e.height=T):e.width>T?(e.height*=T/e.width,e.width=T):(e.width*=T/e.height,e.height=T))}function D(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>{r.decode().then(()=>{requestAnimationFrame(()=>t(r))})},r.onerror=n,r.crossOrigin=`anonymous`,r.decoding=`async`,r.src=e})}async function O(e){return Promise.resolve().then(()=>new XMLSerializer().serializeToString(e)).then(encodeURIComponent).then(e=>`data:image/svg+xml;charset=utf-8,${e}`)}async function k(e,t,n){let r=`http://www.w3.org/2000/svg`,i=document.createElementNS(r,`svg`),a=document.createElementNS(r,`foreignObject`);return i.setAttribute(`width`,`${t}`),i.setAttribute(`height`,`${n}`),i.setAttribute(`viewBox`,`0 0 ${t} ${n}`),a.setAttribute(`width`,`100%`),a.setAttribute(`height`,`100%`),a.setAttribute(`x`,`0`),a.setAttribute(`y`,`0`),a.setAttribute(`externalResourcesRequired`,`true`),i.appendChild(a),a.appendChild(e),O(i)}var A=(e,t)=>{if(e instanceof t)return!0;let n=Object.getPrototypeOf(e);return n===null?!1:n.constructor.name===t.name||A(n,t)};function ne(e){let t=e.getPropertyValue(`content`);return`${e.cssText} content: '${t.replace(/'|"/g,``)}';`}function re(e,t){return x(t).map(t=>`${t}: ${e.getPropertyValue(t)}${e.getPropertyPriority(t)?` !important`:``};`).join(` `)}function ie(e,t,n,r){let i=`.${e}:${t}`,a=n.cssText?ne(n):re(n,r);return document.createTextNode(`${i}{${a}}`)}function ae(e,t,n,r){let i=window.getComputedStyle(e,n),a=i.getPropertyValue(`content`);if(a===``||a===`none`)return;let o=v();try{t.className=`${t.className} ${o}`}catch{return}let s=document.createElement(`style`);s.appendChild(ie(o,n,i,r)),t.appendChild(s)}function oe(e,t,n){ae(e,t,`:before`,n),ae(e,t,`:after`,n)}var j=`application/font-woff`,M=`image/jpeg`,se={woff:j,woff2:j,ttf:`application/font-truetype`,eot:`application/vnd.ms-fontobject`,png:`image/png`,jpg:M,jpeg:M,gif:`image/gif`,tiff:`image/tiff`,svg:`image/svg+xml`,webp:`image/webp`};function ce(e){let t=/\.([^./]*?)$/g.exec(e);return t?t[1]:``}function le(e){return se[ce(e).toLowerCase()]||``}function ue(e){return e.split(/,/)[1]}function de(e){return e.search(/^(data:)/)!==-1}function N(e,t){return`data:${t};base64,${e}`}async function P(e,t,n){let r=await fetch(e,t);if(r.status===404)throw Error(`Resource "${r.url}" not found`);let i=await r.blob();return new Promise((e,t)=>{let a=new FileReader;a.onerror=t,a.onloadend=()=>{try{e(n({res:r,result:a.result}))}catch(e){t(e)}},a.readAsDataURL(i)})}var fe={};function pe(e,t,n){let r=e.replace(/\?.*/,``);return n&&(r=e),/ttf|otf|eot|woff2?/i.test(r)&&(r=r.replace(/.*\//,``)),t?`[${t}]${r}`:r}async function me(e,t,n){let r=pe(e,t,n.includeQueryParams);if(fe[r]!=null)return fe[r];n.cacheBust&&(e+=(/\?/.test(e)?`&`:`?`)+new Date().getTime());let i;try{i=N(await P(e,n.fetchRequestInit,({res:e,result:n})=>(t||=e.headers.get(`Content-Type`)||``,ue(n))),t)}catch(t){i=n.imagePlaceholder||``;let r=`Failed to fetch resource: ${e}`;t&&(r=typeof t==`string`?t:t.message),r&&console.warn(r)}return fe[r]=i,i}async function he(e){let t=e.toDataURL();return t===`data:,`?e.cloneNode(!1):D(t)}async function ge(e,t){if(e.currentSrc){let t=document.createElement(`canvas`),n=t.getContext(`2d`);return t.width=e.clientWidth,t.height=e.clientHeight,n?.drawImage(e,0,0,t.width,t.height),D(t.toDataURL())}let n=e.poster;return D(await me(n,le(n),t))}async function _e(e,t){try{if(e?.contentDocument?.body)return await De(e.contentDocument.body,t,!0)}catch{}return e.cloneNode(!1)}async function ve(e,t){return A(e,HTMLCanvasElement)?he(e):A(e,HTMLVideoElement)?ge(e,t):A(e,HTMLIFrameElement)?_e(e,t):e.cloneNode(be(e))}var ye=e=>e.tagName!=null&&e.tagName.toUpperCase()===`SLOT`,be=e=>e.tagName!=null&&e.tagName.toUpperCase()===`SVG`;async function xe(e,t,n){if(be(t))return t;let r=[];return r=ye(e)&&e.assignedNodes?y(e.assignedNodes()):A(e,HTMLIFrameElement)&&e.contentDocument?.body?y(e.contentDocument.body.childNodes):y((e.shadowRoot??e).childNodes),r.length===0||A(e,HTMLVideoElement)||await r.reduce((e,r)=>e.then(()=>De(r,n)).then(e=>{e&&t.appendChild(e)}),Promise.resolve()),t}function Se(e,t,n){let r=t.style;if(!r)return;let i=window.getComputedStyle(e);i.cssText?(r.cssText=i.cssText,r.transformOrigin=i.transformOrigin):x(n).forEach(n=>{let a=i.getPropertyValue(n);n===`font-size`&&a.endsWith(`px`)&&(a=`${Math.floor(parseFloat(a.substring(0,a.length-2)))-.1}px`),A(e,HTMLIFrameElement)&&n===`display`&&a===`inline`&&(a=`block`),n===`d`&&t.getAttribute(`d`)&&(a=`path(${t.getAttribute(`d`)})`),r.setProperty(n,a,i.getPropertyPriority(n))})}function Ce(e,t){A(e,HTMLTextAreaElement)&&(t.innerHTML=e.value),A(e,HTMLInputElement)&&t.setAttribute(`value`,e.value)}function we(e,t){if(A(e,HTMLSelectElement)){let n=t,r=Array.from(n.children).find(t=>e.value===t.getAttribute(`value`));r&&r.setAttribute(`selected`,``)}}function Te(e,t,n){return A(t,Element)&&(Se(e,t,n),oe(e,t,n),Ce(e,t),we(e,t)),t}async function Ee(e,t){let n=e.querySelectorAll?e.querySelectorAll(`use`):[];if(n.length===0)return e;let r={};for(let i=0;i<n.length;i++){let a=n[i].getAttribute(`xlink:href`);if(a){let n=e.querySelector(a),i=document.querySelector(a);!n&&i&&!r[a]&&(r[a]=await De(i,t,!0))}}let i=Object.values(r);if(i.length){let t=`http://www.w3.org/1999/xhtml`,n=document.createElementNS(t,`svg`);n.setAttribute(`xmlns`,t),n.style.position=`absolute`,n.style.width=`0`,n.style.height=`0`,n.style.overflow=`hidden`,n.style.display=`none`;let r=document.createElementNS(t,`defs`);n.appendChild(r);for(let e=0;e<i.length;e++)r.appendChild(i[e]);e.appendChild(n)}return e}async function De(e,t,n){return!n&&t.filter&&!t.filter(e)?null:Promise.resolve(e).then(e=>ve(e,t)).then(n=>xe(e,n,t)).then(n=>Te(e,n,t)).then(e=>Ee(e,t))}var Oe=/url\((['"]?)([^'"]+?)\1\)/g,ke=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,Ae=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function je(e){let t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,`\\$1`);return RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,`g`)}function Me(e){let t=[];return e.replace(Oe,(e,n,r)=>(t.push(r),e)),t.filter(e=>!de(e))}async function Ne(e,t,n,r,i){try{let a=n?_(t,n):t,o=le(t),s;return s=i?N(await i(a),o):await me(a,o,r),e.replace(je(t),`$1${s}$3`)}catch{}return e}function Pe(e,{preferredFontFormat:t}){return t?e.replace(Ae,e=>{for(;;){let[n,,r]=ke.exec(e)||[];if(!r)return``;if(r===t)return`src: ${n};`}}):e}function Fe(e){return e.search(Oe)!==-1}async function Ie(e,t,n){if(!Fe(e))return e;let r=Pe(e,n);return Me(r).reduce((e,r)=>e.then(e=>Ne(e,r,t,n)),Promise.resolve(r))}async function F(e,t,n){let r=t.style?.getPropertyValue(e);if(r){let i=await Ie(r,null,n);return t.style.setProperty(e,i,t.style.getPropertyPriority(e)),!0}return!1}async function Le(e,t){await F(`background`,e,t)||await F(`background-image`,e,t),await F(`mask`,e,t)||await F(`-webkit-mask`,e,t)||await F(`mask-image`,e,t)||await F(`-webkit-mask-image`,e,t)}async function Re(e,t){let n=A(e,HTMLImageElement);if((!n||de(e.src))&&(!A(e,SVGImageElement)||de(e.href.baseVal)))return;let r=n?e.src:e.href.baseVal,i=await me(r,le(r),t);await new Promise((r,a)=>{e.onload=r,e.onerror=t.onImageErrorHandler?(...e)=>{try{r(t.onImageErrorHandler(...e))}catch(e){a(e)}}:a;let o=e;o.decode&&=r,o.loading===`lazy`&&(o.loading=`eager`),n?(e.srcset=``,e.src=i):e.href.baseVal=i})}async function ze(e,t){let n=y(e.childNodes).map(e=>Be(e,t));await Promise.all(n).then(()=>e)}async function Be(e,t){A(e,Element)&&(await Le(e,t),await Re(e,t),await ze(e,t))}function Ve(e,t){let{style:n}=e;t.backgroundColor&&(n.backgroundColor=t.backgroundColor),t.width&&(n.width=`${t.width}px`),t.height&&(n.height=`${t.height}px`);let r=t.style;return r!=null&&Object.keys(r).forEach(e=>{n[e]=r[e]}),e}var He={};async function Ue(e){let t=He[e];return t??(t={url:e,cssText:await(await fetch(e)).text()},He[e]=t),t}async function We(e,t){let n=e.cssText,r=/url\(["']?([^"')]+)["']?\)/g,i=(n.match(/url\([^)]+\)/g)||[]).map(async i=>{let a=i.replace(r,`$1`);return a.startsWith(`https://`)||(a=new URL(a,e.url).href),P(a,t.fetchRequestInit,({result:e})=>(n=n.replace(i,`url(${e})`),[i,e]))});return Promise.all(i).then(()=>n)}function Ge(e){if(e==null)return[];let t=[],n=e.replace(/(\/\*[\s\S]*?\*\/)/gi,``),r=RegExp(`((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})`,`gi`);for(;;){let e=r.exec(n);if(e===null)break;t.push(e[0])}n=n.replace(r,``);let i=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,a=RegExp(`((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})`,`gi`);for(;;){let e=i.exec(n);if(e===null){if(e=a.exec(n),e===null)break;i.lastIndex=a.lastIndex}else a.lastIndex=i.lastIndex;t.push(e[0])}return t}async function Ke(e,t){let n=[],r=[];return e.forEach(n=>{if(`cssRules`in n)try{y(n.cssRules||[]).forEach((e,i)=>{if(e.type===CSSRule.IMPORT_RULE){let a=i+1,o=e.href,s=Ue(o).then(e=>We(e,t)).then(e=>Ge(e).forEach(e=>{try{n.insertRule(e,e.startsWith(`@import`)?a+=1:n.cssRules.length)}catch(t){console.error(`Error inserting rule from remote css`,{rule:e,error:t})}})).catch(e=>{console.error(`Error loading remote css`,e.toString())});r.push(s)}})}catch(i){let a=e.find(e=>e.href==null)||document.styleSheets[0];n.href!=null&&r.push(Ue(n.href).then(e=>We(e,t)).then(e=>Ge(e).forEach(e=>{a.insertRule(e,a.cssRules.length)})).catch(e=>{console.error(`Error loading remote stylesheet`,e)})),console.error(`Error inlining remote css file`,i)}}),Promise.all(r).then(()=>(e.forEach(e=>{if(`cssRules`in e)try{y(e.cssRules||[]).forEach(e=>{n.push(e)})}catch(t){console.error(`Error while reading CSS rules from ${e.href}`,t)}}),n))}function qe(e){return e.filter(e=>e.type===CSSRule.FONT_FACE_RULE).filter(e=>Fe(e.style.getPropertyValue(`src`)))}async function Je(e,t){if(e.ownerDocument==null)throw Error(`Provided element is not within a Document`);return qe(await Ke(y(e.ownerDocument.styleSheets),t))}function Ye(e){return e.trim().replace(/["']/g,``)}function Xe(e){let t=new Set;function n(e){(e.style.fontFamily||getComputedStyle(e).fontFamily).split(`,`).forEach(e=>{t.add(Ye(e))}),Array.from(e.children).forEach(e=>{e instanceof HTMLElement&&n(e)})}return n(e),t}async function Ze(e,t){let n=await Je(e,t),r=Xe(e);return(await Promise.all(n.filter(e=>r.has(Ye(e.style.fontFamily))).map(e=>{let n=e.parentStyleSheet?e.parentStyleSheet.href:null;return Ie(e.cssText,n,t)}))).join(`
`)}async function Qe(e,t){let n=t.fontEmbedCSS==null?t.skipFonts?null:await Ze(e,t):t.fontEmbedCSS;if(n){let t=document.createElement(`style`),r=document.createTextNode(n);t.appendChild(r),e.firstChild?e.insertBefore(t,e.firstChild):e.appendChild(t)}}async function $e(e,t={}){let{width:n,height:r}=C(e,t),i=await De(e,t,!0);return await Qe(i,t),await Be(i,t),Ve(i,t),await k(i,n,r)}async function et(e,t={}){let{width:n,height:r}=C(e,t),i=await D(await $e(e,t)),a=document.createElement(`canvas`),o=a.getContext(`2d`),s=t.pixelRatio||w(),c=t.canvasWidth||n,l=t.canvasHeight||r;return a.width=c*s,a.height=l*s,t.skipAutoScale||E(a),a.style.width=`${c}`,a.style.height=`${l}`,t.backgroundColor&&(o.fillStyle=t.backgroundColor,o.fillRect(0,0,a.width,a.height)),o.drawImage(i,0,0,a.width,a.height),a}async function tt(){let e=document.body;return nt(await et(e,{width:innerWidth,height:innerHeight,pixelRatio:1,skipFonts:!0,backgroundColor:getComputedStyle(e).backgroundColor,style:{transform:`translate(${-scrollX}px, ${-scrollY}px)`,transformOrigin:`top left`},filter:e=>!(e instanceof HTMLElement&&e.dataset.naoPrintar!==void 0)}))}function nt(e){return new Promise(t=>{let n=document.createElement(`div`);n.className=`print-tela`,n.dataset.naoPrintar=``,n.innerHTML=`
      <div class="barra"><span data-dica>1 de 2 · Arraste para escolher a área do print (ou use a tela inteira).</span>
        <button class="bt bt-p" type="button" data-cancelar>Cancelar</button>
        <button class="bt bt-p" type="button" data-inteira>Tela inteira</button>
        <button class="bt bt-p bt-cheio" type="button" data-seguir disabled>Usar esta área</button></div>
      <div class="area"><canvas></canvas></div>`,document.body.append(n);let r=n.querySelector(`canvas`),i=r.getContext(`2d`),a=n.querySelector(`[data-dica]`),o=n.querySelector(`[data-seguir]`),s=e,c=`area`,l=null,u=null,d=[],f=()=>{if(r.width=s.width,r.height=s.height,i.drawImage(s,0,0),c===`area`&&l&&(i.fillStyle=`rgba(0,0,0,.55)`,i.fillRect(0,0,r.width,r.height),i.drawImage(s,l.x,l.y,l.w,l.h,l.x,l.y,l.w,l.h),i.strokeStyle=`#F27B35`,i.lineWidth=3,i.strokeRect(l.x,l.y,l.w,l.h)),c===`marcar`){i.strokeStyle=`#F0625A`,i.lineWidth=5,i.lineCap=`round`,i.lineJoin=`round`;for(let e of d)i.beginPath(),e.forEach((e,t)=>t?i.lineTo(e.x,e.y):i.moveTo(e.x,e.y)),i.stroke()}},p=e=>{let t=r.getBoundingClientRect();return{x:(e.clientX-t.left)/t.width*r.width,y:(e.clientY-t.top)/t.height*r.height}};r.addEventListener(`pointerdown`,e=>{r.setPointerCapture(e.pointerId),u=p(e),c===`marcar`&&d.push([u])}),r.addEventListener(`pointermove`,e=>{if(!u)return;let t=p(e);c===`area`?(l={x:Math.min(u.x,t.x),y:Math.min(u.y,t.y),w:Math.abs(t.x-u.x),h:Math.abs(t.y-u.y)},o.disabled=l.w<20||l.h<20):d.at(-1).push(t),f()}),r.addEventListener(`pointerup`,()=>{u=null});let m=e=>{n.remove(),t(e)},h=e=>{if(e){let t=document.createElement(`canvas`);t.width=Math.round(e.w),t.height=Math.round(e.h),t.getContext(`2d`).drawImage(s,e.x,e.y,e.w,e.h,0,0,e.w,e.h),s=t}c=`marcar`,a.textContent=`2 de 2 · Risque em cima o que quer mostrar (opcional) e toque em Pronto.`,n.querySelector(`[data-inteira]`).textContent=`Limpar marcas`,o.textContent=`Pronto`,o.disabled=!1,f()};n.querySelector(`[data-cancelar]`).addEventListener(`click`,()=>m(null)),n.querySelector(`[data-inteira]`).addEventListener(`click`,()=>{c===`area`?h(null):(d.length=0,f())}),o.addEventListener(`click`,()=>{c===`area`?h(l):r.toBlob(e=>m(e),`image/png`)}),f()})}var I=e=>e.papel===`dono`||e.papel===`recepcao`,L=e=>e.papel===`dono`,rt={dono:`Dono`,recepcao:`Recepção`,barbeiro:`Barbeiro`};function R(e){return e instanceof i?e.message:(console.error(e),`Não deu certo agora. Tente de novo em instantes.`)}function z(e,t={}){let r=document.querySelector(`.avisos`);r||(r=document.createElement(`div`),r.className=`avisos`,r.setAttribute(`role`,`status`),r.setAttribute(`aria-live`,`polite`),document.body.append(r));let i=document.createElement(`div`);i.className=`aviso ${t.tipo??``}`,i.innerHTML=`<span>${n(e)}</span>${t.acao?`<button class="bt bt-p" type="button" data-uso="aviso: ${n(t.acao.rotulo)}">${n(t.acao.rotulo)}</button>`:``}`;let a=()=>i.remove();i.querySelector(`button`)?.addEventListener(`click`,()=>{a(),t.acao.fazer()}),r.append(i),setTimeout(a,t.ms??(t.acao?8e3:4e3))}function B(e,t){let n=document.createElement(`dialog`);return n.className=`janela`,n.setAttribute(`aria-label`,t),n.innerHTML=e,document.body.append(n),n.addEventListener(`close`,()=>n.remove()),n.addEventListener(`click`,e=>{e.target===n&&n.close()}),n.querySelectorAll(`[data-fechar]`).forEach(e=>e.addEventListener(`click`,()=>n.close())),n.showModal(),n}function it(e,t,r){return new Promise(i=>{let a=!1,o=B(`<div class="corpo"><h2>${n(e)}</h2><p class="suave" style="margin:0">${n(t)}</p>
      <div class="rodape-janela"><button class="bt" type="button" data-fechar>Voltar</button>
      <button class="bt bt-cheio" type="button" data-sim>${n(r)}</button></div></div>`,e);o.querySelector(`[data-sim]`).addEventListener(`click`,()=>{a=!0,o.close()}),o.addEventListener(`close`,()=>i(a))})}function at(e,t){return e.profissionais.map(e=>`<option value="${n(e.id)}" ${e.id===t?`selected`:``}>${n(e.apelido)}</option>`).join(``)}var ot=`Toda segunda-feira sai uma versão nova da Torre, com o que vocês pedirem aqui. O que é urgente (algo que impede usar o sistema) é resolvido em até 48 horas.`,st=[[`ideia`,`Ideia de melhoria`],[`problema`,`Algo não funciona`],[`duvida`,`Dúvida`],[`urgente`,`Urgente: impede o uso`]];function ct(e,t,r){let i=Math.random().toString(36).slice(2,8);t.innerHTML=`
    <form class="conta-form" novalidate style="display:flex;flex-direction:column;gap:12px">
      <div class="opcoes-chip" role="radiogroup" aria-label="Tipo">
        ${st.map(([e,t],n)=>`<label class="chip"><input type="radio" name="tipo" value="${e}" ${n===0?`checked`:``}><span>${t}</span></label>`).join(``)}
      </div>
      <label class="campo"><span>Conta o que aconteceu ou o que você gostaria</span>
        <textarea name="texto" maxlength="2000" id="texto-${i}"></textarea></label>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <button class="bt bt-p" type="button" data-falar data-uso="falar">🎤 Falar</button>
        <button class="bt bt-p" type="button" data-print data-uso="print">📸 Print da tela</button>
        <label class="bt bt-p" data-uso="anexar">📎 Anexar imagem<input type="file" accept="image/*" multiple hidden></label>
        <span class="gravando oculto" data-gravando>● Gravando… toque de novo para parar</span>
      </div>
      <div class="zona-anexo" data-zona>Pode colar (Ctrl+V) ou arrastar imagens aqui.<div class="miniaturas" data-miniaturas></div></div>
      <p class="regra-segunda" style="margin:0">${n(ot)}</p>
      <p class="erro-form" role="alert"></p>
      <div class="rodape-janela">
        ${r.cancelar?`<button class="bt" type="button" data-cancelar>Agora não</button>`:``}
        <button class="bt bt-cheio" type="submit" data-uso="enviar sugestão">Enviar</button>
      </div>
    </form>`;let a=t.querySelector(`form`),o=a.querySelector(`textarea`),s=a.querySelector(`.erro-form`),c=a.querySelector(`[data-miniaturas]`),l=[],u=null,d=!1,f=()=>{c.innerHTML=l.map((e,t)=>`<figure><img src="${URL.createObjectURL(e)}" alt="Anexo ${t+1}">
      <button type="button" data-tirar="${t}" aria-label="Tirar anexo ${t+1}">×</button></figure>`).join(``)+(u?`<figure><audio controls src="${URL.createObjectURL(u)}"></audio></figure>`:``),c.querySelectorAll(`[data-tirar]`).forEach(e=>e.addEventListener(`click`,()=>{l.splice(Number(e.dataset.tirar),1),f()}))},p=e=>{for(let t of e)t.type.startsWith(`image/`)&&l.length<5&&l.push(t);f()};a.querySelector(`input[type=file]`).addEventListener(`change`,e=>{p(e.target.files??[])}),a.addEventListener(`paste`,e=>p(e.clipboardData?.files??[]));let m=a.querySelector(`[data-zona]`);m.addEventListener(`dragover`,e=>{e.preventDefault(),m.classList.add(`sobre`)}),m.addEventListener(`dragleave`,()=>m.classList.remove(`sobre`)),m.addEventListener(`drop`,e=>{e.preventDefault(),m.classList.remove(`sobre`),p(e.dataTransfer?.files??[])}),a.querySelector(`[data-print]`).addEventListener(`click`,async()=>{r.antesDoPrint?.();try{let e=await tt();e&&(l.push(e),f())}catch(e){console.error(e),s.textContent=`Não deu para tirar o print. Anexe uma imagem, se quiser.`}finally{r.depoisDoPrint?.()}});let h=null,g=a.querySelector(`[data-falar]`),_=a.querySelector(`[data-gravando]`);g.addEventListener(`click`,async()=>{if(h)h();else try{let e=await navigator.mediaDevices.getUserMedia({audio:!0}),t=new MediaRecorder(e),n=[];t.ondataavailable=e=>n.push(e.data),t.onstop=()=>{e.getTracks().forEach(e=>e.stop()),u=new Blob(n,{type:t.mimeType||`audio/webm`}),f()};let r=window.SpeechRecognition??window.webkitSpeechRecognition,i=null,a=o.value?`${o.value.trim()} `:``;r?(i=new r,i.lang=`pt-BR`,i.continuous=!0,i.interimResults=!0,i.onresult=e=>{let t=``;for(let n=0;n<e.results.length;n++)t+=e.results[n][0].transcript;o.value=a+t},i.start()):s.textContent=`Neste navegador o texto não sai sozinho; o áudio vai junto do mesmo jeito.`,t.start(),d=!0,_.classList.remove(`oculto`),g.textContent=`⏹ Parar`,h=()=>{t.stop(),i?.stop(),_.classList.add(`oculto`),g.textContent=`🎤 Falar de novo`,h=null}}catch{s.textContent=`Não consegui usar o microfone. Confira a permissão do navegador ou escreva.`}}),a.querySelector(`[data-cancelar]`)?.addEventListener(`click`,()=>{h?.(),r.cancelar()}),a.addEventListener(`submit`,async n=>{n.preventDefault(),h?.();let i=new FormData(a),c=String(i.get(`texto`)??``).trim()||(u?`(mensagem por áudio)`:``);if(c.length<3){s.textContent=`Escreva (ou fale) pelo menos uma frase curta.`,o.focus();return}let f=a.querySelector(`[type=submit]`);f.disabled=!0,s.textContent=``;try{await e.repo.criarSugestao(e.empresa.id,{tipo:i.get(`tipo`),texto:c,tela:e.rota,origem:d?`voz`:`texto`,anexos:l,audio:u,contexto:{...r.contexto(),rota:e.rota,largura:innerWidth}}),t.innerHTML=`<div style="text-align:center;padding:16px 0"><p style="font:800 22px var(--font-titulo);margin:0 0 6px">Anotado! 🙌</p>
        <p class="suave" style="margin:0">A resposta aparece aqui na Torre, na tela em que você estava.</p></div>`,r.enviado()}catch(e){s.textContent=R(e),f.disabled=!1}})}var lt=[`luizdeamo@gmail.com`,`luiz.amo@capacitycase.com.br`],ut=15e3,dt=9e5,ft={travou:`Parece que algo não respondeu. Quer contar o que estava tentando fazer?`,recusa:`O sistema recusou o que você pediu. Ficou claro o porquê?`,desfez:`Você desfez agora há pouco. Saiu diferente do que queria?`,voltou:`Você voltou para esta tela. Não achou o que procurava?`,erro:`Deu um erro aqui. Conta pra gente o que estava fazendo?`};function pt(e){return e.replace(/[^\s@]+@[^\s@]+/g,`[e-mail]`).replace(/\d[\d\s().-]{2,}\d/g,`#`).replace(/\d{3,}/g,`#`)}var mt=class{ctx;fila=[];ultimos=[];cliques=[];telas=[];oferta=null;sessao=Math.random().toString(36).slice(2,10);chaveOferta;constructor(e){this.ctx=e;let t=e();this.chaveOferta=`torre:${t.empresa.slug}:${t.sessao.userId}:balao-ofertado`,this.montarBotao(),document.addEventListener(`click`,e=>this.clique(e),!0),addEventListener(`error`,e=>this.erro(e.message||`erro`)),addEventListener(`unhandledrejection`,e=>this.erro(String(e.reason?.message??e.reason))),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&(this.registrar(`saida`),this.enviar())}),addEventListener(`pagehide`,()=>void this.enviar()),window.setInterval(()=>void this.enviar(),ut)}registrar(e,t,n){let r={tipo:e,rota:this.ctx().rota,alvo:t?pt(t).slice(0,200):void 0,detalhe:n,em:new Date().toISOString(),sessao:this.sessao};this.fila.push(r),this.ultimos=[...this.ultimos,r].slice(-20)}async enviar(){if(!this.fila.length)return;let e=this.fila.splice(0);try{await this.ctx().repo.registrarUso(this.ctx().empresa.id,e)}catch{this.fila.unshift(...e)}}tela(e){this.registrar(`tela`,e);let t=Date.now();this.telas=[...this.telas,{rota:e,em:t}].slice(-3);let[n,r,i]=this.telas;n&&r&&i&&n.rota===i.rota&&n.rota!==r.rota&&i.em-n.em<3e4&&this.oferecer(`voltou`)}aviso(e){this.registrar(`aviso`,e),this.oferecer(`recusa`)}desfez(){this.registrar(`clique`,`desfazer`,{desfez:!0}),this.oferecer(`desfez`)}erro(e){this.registrar(`erro`,e),this.oferecer(`erro`)}clique(e){let t=e.target?.closest(`button, a, label, select, summary, [role=button], .coluna`);if(!t||t.closest(`[data-nao-printar]`))return;let n=t.dataset.uso||t.getAttribute(`aria-label`)||(t.textContent??``).trim().slice(0,40)||t.tagName.toLowerCase();this.registrar(`clique`,n);let r=Date.now();this.cliques=[...this.cliques.filter(e=>r-e.em<1e3),{alvo:n,em:r}],this.cliques.filter(e=>e.alvo===n).length>=3&&(this.cliques=[],this.registrar(`raiva`,n),this.oferecer(`travou`))}podeOferecer(){if(lt.includes(this.ctx().sessao.email.toLowerCase())||document.querySelector(`dialog[open], .print-tela`)||this.oferta)return!1;let e=Number(localStorage.getItem(this.chaveOferta)||0);return Date.now()-e>dt}oferecer(e){if(!this.podeOferecer())return;localStorage.setItem(this.chaveOferta,String(Date.now()));let t=ft[e];this.registrar(`balao`,`ofereceu`,{motivo:e});let n=document.createElement(`div`);n.className=`balao-oferta`,n.dataset.naoPrintar=``,n.setAttribute(`role`,`dialog`),n.setAttribute(`aria-label`,`Conta pra gente`),n.innerHTML=`<p>💬 ${t}</p><div class="acoes">
      <button class="bt bt-p" type="button" data-nao>Agora não</button>
      <button class="bt bt-p bt-cheio" type="button" data-sim>Contar</button></div>`;let r=t=>{n.remove(),this.oferta=null,this.registrar(`balao`,t,{motivo:e})};n.querySelector(`[data-nao]`).addEventListener(`click`,()=>r(`recusou`)),n.querySelector(`[data-sim]`).addEventListener(`click`,()=>{r(`aceitou`),this.abrir({via:`automatico`,motivo:e,pergunta:t})}),setTimeout(()=>{n.isConnected&&r(`ignorou`)},2e4),document.body.append(n),this.oferta=n}abrir(e={via:`botao`}){if(document.querySelector(`dialog.balao-janela`))return;this.registrar(`balao`,`abriu`,{via:e.via});let t=document.createElement(`dialog`);t.className=`janela balao-janela`,t.setAttribute(`aria-label`,`Conta pra gente`),t.innerHTML=`<div class="corpo"><h2>Conta pra gente 💬</h2><div data-form></div></div>`,document.body.append(t);let n=!1,r=()=>{t.close()};t.addEventListener(`close`,()=>{t.dataset.printando||(this.registrar(`balao`,n?`enviou`:`fechou`),t.remove())}),ct(this.ctx(),t.querySelector(`[data-form]`),{contexto:()=>({...e,ultimos:this.ultimos}),antesDoPrint:()=>{t.dataset.printando=`1`,t.close()},depoisDoPrint:()=>{t.showModal(),delete t.dataset.printando},enviado:()=>{n=!0,this.ctx().atualizarMenu(),setTimeout(r,2200)},cancelar:r}),t.showModal()}montarBotao(){let e=document.createElement(`button`);e.className=`balao-botao`,e.type=`button`,e.dataset.naoPrintar=``,e.setAttribute(`aria-label`,`Conta pra gente: mandar sugestão, dúvida ou problema`),e.title=`Conta pra gente`,e.textContent=`💬`,e.addEventListener(`click`,()=>this.abrir({via:`botao`})),document.body.append(e)}},ht=[{data:`2026-12-07`,titulo:`No site: vitrine de "Tipos de corte"`,itens:[`A capa do site agora mostra os tipos de corte com foto: Degradê, Social clássico, Navalhado e Barba na navalha.`,`O cliente que não sabe como pedir escolhe pelo visual e já cai no agendar com o serviço certo.`,`As fotos de agora são só de exemplo.`,`Tem foto boa de um corte seu? Manda pelo balão 💬 ou pela aba Sugestões que a gente coloca no lugar.`]},{data:`2026-12-07`,titulo:`Arrastar para remarcar e horário segurado por 5 min`,itens:[`Na Agenda geral, arraste um horário para outro momento ou outro barbeiro para remarcar (no toque também).`,`O cliente só perde o horário por cima de outro cliente ou de um bloqueio; o barbeiro remarca só na própria agenda.`,`No site, ao chegar em "confere e confirma", o horário fica guardado para a pessoa por 5 minutos.`,`Assim dois clientes não disputam o mesmo horário enquanto um preenche o cadastro.`]},{data:`2026-12-07`,titulo:`Capa da barbearia completa`,itens:[`Logo em vetor (nítido em qualquer tela).`,`Página com serviços, equipe, sobre e "como chegar".`,`Endereço, horário e mapa do Google na seção "como chegar".`,`Tudo vem da configuração da barbearia: nada fixo no sistema.`]},{data:`2026-12-07`,titulo:`Área do cliente completa e lembrete de 24 h`,itens:[`O cliente remarca o horário pelo link do e-mail (mesmo barbeiro, novo horário livre).`,`Meus dados: a pessoa baixa uma cópia dos próprios dados quando quiser (LGPD).`,`Excluir meus dados: apaga nome e contato e cancela os horários futuros; o histórico fica sem nome.`,`Lembrete automático 24 h antes do horário, uma vez só (chega junto da confirmação).`]},{data:`2026-12-07`,titulo:`A Torre está no ar para teste`,itens:[`Meu dia: o barbeiro marca Atendido ou Faltou em um toque, com Desfazer.`,`Agenda geral: todos os barbeiros numa grade, com os números do dia.`,`Encaixe de balcão, folgas e bloqueios.`,`Serviços, preços, horários da equipe e regras, pelo dono.`,`Balão 💬 e Sugestões, com a resposta aparecendo na tela de onde a sugestão saiu.`]}],gt=`torre:novidades-vistas`;function _t(e){let t=!1,n=async()=>{if(!t)try{let n=await fetch(`/Program%20Files/Git/barbear-demo/versao.json?t=${Date.now()}`,{cache:`no-store`});if(!n.ok)return;let{versao:r}=await n.json();r&&r!==`2026-12-18 00:44`&&(t=!0,vt(e))}catch{}};window.setInterval(n,3e5),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&n()}),n()}function vt(e){let t=document.createElement(`div`);t.className=`faixa`,t.setAttribute(`role`,`status`),t.innerHTML=`<span>Saiu uma versão nova, com melhorias. Salve o que estiver fazendo e clique em Atualizar.</span>
    <button class="bt bt-p bt-cheio" type="button" data-uso="atualizar versão">Atualizar</button>`,t.querySelector(`button`).addEventListener(`click`,()=>location.reload()),e.prepend(t)}function yt(){let e=ht[0];if(!e)return;let t=localStorage.getItem(gt);localStorage.setItem(gt,e.data),!t||t>=e.data||B(`<div class="corpo"><h2>Novidades</h2>
    ${ht.filter(e=>e.data>t).map(e=>`<div><strong>${n(e.titulo)}</strong><ul style="margin:6px 0 0;padding-left:18px">
      ${e.itens.map(e=>`<li>${n(e)}</li>`).join(``)}</ul></div>`).join(``)}
    <div class="rodape-janela"><button class="bt bt-cheio" type="button" data-fechar>Entendi</button></div></div>`,`Novidades`)}var bt={pronto:`Pronto para teste`,construindo:`Em construção`,depois:`Depois`};function xt(e,t,r){let i=n(e.empresa.nome),a=e.empresa.capa.sistema_anterior?n(e.empresa.capa.sistema_anterior):null,o=[[`Site com agendamento online (serviço, barbeiro e horário em 4 passos)`,`pronto`],[`Meu dia do barbeiro, com Atendido e Faltou em um toque`,`pronto`],[`Agenda geral de todos os barbeiros, com os números do dia`,`pronto`],[`Encaixe de balcão, folgas e bloqueios`,`pronto`],[`Serviços, preços, horários da equipe e regras, pelo dono`,`pronto`],[`Sugestões e balão 💬, com resposta na própria tela`,`pronto`],[`Confirmação do horário por e-mail para o cliente`,`construindo`],[a?`Virada dos clientes e horários do ${a}`:`Virada dos clientes e horários do sistema anterior`,`pronto`],[`Clientes: a carteira com quem chamar, quem está sumindo e o quanto cada um já gastou`,`pronto`],[`Painel do CEO: faturamento do mês e dos 12 meses, por barbeiro, por serviço e horários cheios`,`pronto`],[`Entrada da equipe por convite (e-mail e senha)`,`construindo`]];t.innerHTML=`
    <section class="tela apres" aria-labelledby="titulo-tela">
      <div class="heroi">
        <p class="olho">Torre de Controle - ${i}</p>
        <h1 id="titulo-tela">A agenda da barbearia inteira numa tela só.</h1>
        <p>A torre lê os horários que os clientes marcam pelo site, junta a agenda de todos os barbeiros, as folgas e os encaixes
          num lugar só, e cria o que faltava: o dia de cada barbeiro no celular e os números do dia para o dono.</p>
      </div>

      <div><h2>Como a torre foi montada aqui</h2>
        <div class="tres">
          <div class="cartao"><h3>Lê</h3><ul>
            <li>Os horários que os clientes marcam sozinhos pelo site, a qualquer hora.</li>
            ${a?`<li>Os clientes e horários que estavam no ${a} (a virada já foi feita: todo o histórico está aqui).</li>`:``}</ul></div>
          <div class="cartao"><h3>Junta</h3><ul>
            <li>A agenda de todos os barbeiros numa grade só.</li>
            <li>Folgas, almoços e encaixes de balcão no mesmo lugar, sem horário duplicado.</li></ul></div>
          <div class="cartao"><h3>Cria</h3><ul>
            <li>O "Meu dia" no celular de cada barbeiro.</li>
            <li>Os números do dia: agendados, atendidos, faltas e horários livres.</li></ul></div>
        </div></div>

      <div><h2>O que a torre entrega</h2>
        <div class="tres">
          <div class="cartao"><h3>Agenda sem choque</h3><ul>
            <li>O cliente marca pelo site, 24 horas por dia.</li>
            <li>O sistema não deixa marcar dois clientes no mesmo horário do mesmo barbeiro.</li>
            <li>O cliente cancela pelo link, dentro do prazo que o dono define.</li></ul></div>
          <div class="cartao"><h3>Dia a dia da equipe</h3><ul>
            <li>Cada barbeiro vê só a própria agenda.</li>
            <li>Atendido, Faltou e Desfazer em um toque.</li>
            <li>Encaixe de balcão e folga sem sair da tela.</li></ul></div>
          <div class="cartao"><h3>Números do dia</h3><ul>
            <li>Agendados, atendidos e faltas.</li>
            <li>Horários livres que ainda dá para vender.</li>
            <li>Faturamento previsto (só o dono vê).</li></ul></div>
        </div></div>

      <div><h2>Como funciona</h2>
        <div class="fluxo-apres">
          <div class="cartao"><strong>Origem</strong><p class="suave" style="margin:4px 0 0">O cliente marca pelo site ou a equipe encaixa no balcão.</p></div>
          <div class="cartao"><strong>Organiza</strong><p class="suave" style="margin:4px 0 0">O banco confere na hora: barbeiro, expediente, folga e choque de horário.</p></div>
          <div class="cartao"><strong>Mostra</strong><p class="suave" style="margin:4px 0 0">O horário aparece no Meu dia do barbeiro e na Agenda geral, na hora.</p></div>
          <div class="cartao"><strong>Age</strong><p class="suave" style="margin:4px 0 0">A equipe marca atendido ou falta; o dono ajusta preços, horários e regras.</p></div>
        </div></div>

      <div><h2>O que estamos construindo</h2>
        <div class="lista">${o.map(([e,t])=>`<div class="linha-lista"><span class="cresce">${n(e)}</span>
          <span class="situacao ${t}">${bt[t]}</span></div>`).join(``)}</div></div>

      <div><h2>Como a gente usa</h2>
        <div class="tres">
          <div class="cartao"><h3>Todo dia</h3><p>O barbeiro abre o Meu dia e marca quem foi atendido. A recepção usa a Agenda geral para encaixes e folgas.</p></div>
          <div class="cartao"><h3>Toda semana</h3><p>O dono olha faltas e horários livres e ajusta preços, horários e regras.</p></div>
          <div class="cartao"><h3>No caminho</h3><p>A Capacity Case acompanha o uso, lê o que chega pelo balão 💬 e responde aqui mesmo. ${n(ot)}</p></div>
        </div></div>

      <div><h2>Princípios</h2>
        <div class="tres">
          <div class="cartao"><h3>Não é bala de prata</h3><p>A ${i} já sabe atender bem. A torre só faz o dia girar mais rápido e sem esquecimento.</p></div>
          <div class="cartao"><h3>Um dado, uma fonte</h3><p>Cada horário é lançado uma vez, aqui${a?`, e o que estava no ${a} vem de lá na virada`:``}.</p></div>
          <div class="cartao"><h3>Poucos números que importam</h3><p>Atendidos, faltas e horários livres. Só o que ajuda a decidir.</p></div>
          <div class="cartao"><h3>Cada um vê o que precisa</h3><p>O barbeiro vê a própria agenda; a recepção, a de todos; o dono, tudo.</p></div>
          <div class="cartao"><h3>Os dados ficam na barbearia</h3><p>Os dados são da ${i}. Ninguém fica refém de ninguém.</p></div>
        </div></div>

      <div><h2>Quem acessa</h2>
        <div class="tres">
          <div class="cartao"><h3>Dono</h3><p>Tudo: agenda de todos, preços, horários da equipe, regras, faturamento previsto e as sugestões de todos.</p></div>
          <div class="cartao"><h3>Recepção</h3><p>Agenda de todos, encaixes e folgas. Não vê faturamento nem muda preços.</p></div>
          <div class="cartao"><h3>Barbeiro</h3><p>Só a própria agenda e as próprias folgas.</p></div>
        </div>
        <p class="suave" style="margin:12px 0 0">Cada pessoa entra com o próprio e-mail, por convite do dono.</p></div>

      <div class="cartao metodo"><h2>Sobre o método</h2>
        <p style="margin:0">A Torre de Controle é o método da Capacity Case, de Luiz Amo: juntar, ler e criar os sistemas da empresa numa torre só,
          para o dono decidir com número, não com sensação. <a href="https://capacitycase.com.br" target="_blank" rel="noopener">capacitycase.com.br</a></p></div>

      <div><button class="bt bt-cheio bt-g" type="button" data-sugestao data-uso="sugestão pela apresentação">💬 Dar uma sugestão</button></div>

      <footer class="rodape-torre">
        <span>Uso interno da ${i}. Dados de clientes tratados conforme a LGPD: cada pessoa vê só o que o perfil dela permite.</span>
        <span>Método Torre de Controle · Capacity Case</span>
      </footer>
    </section>`,t.querySelector(`[data-sugestao]`).addEventListener(`click`,r)}var St=[`Almoço`,`Folga`,`Médico`,`Curso`,`Outro`];function V(e,t){let{sessao:r,vitrine:i,empresa:o}=e,s=I(r)?null:r.profissionalId,c=s??t.profissionalId??i.profissionais[0]?.id??``,l=e=>s?`<input type="hidden" name="${e}" value="${n(s)}">`:`<label class="campo"><span>Barbeiro</span><select name="${e}" required>${at(i,c)}</select></label>`,u=B(`
    <div class="corpo" style="padding-bottom:0">
      <h2>Encaixe ou bloqueio</h2>
      <div class="abas" role="group" aria-label="O que fazer">
        <button class="bt" type="button" data-aba="encaixe">Encaixar cliente</button>
        <button class="bt" type="button" data-aba="bloqueio">Bloquear horário</button>
      </div>
    </div>
    <form data-form="encaixe" novalidate>
      ${l(`prof`)}
      <label class="campo"><span>Serviço</span><select name="servico" required></select></label>
      <div class="linha-campos">
        <label class="campo"><span>Dia</span><input type="date" name="dia" value="${n(t.dia)}" required></label>
        <label class="campo"><span>Hora</span><input type="time" name="hora" value="${n(t.hora??``)}" step="300" required></label>
      </div>
      <label class="campo"><span>Nome do cliente</span><input name="nome" autocomplete="off" required></label>
      <label class="campo"><span>Celular (opcional)</span><input name="celular" inputmode="tel" autocomplete="off"></label>
      <p class="erro-form" role="alert"></p>
      <div class="rodape-janela"><button class="bt" type="button" data-fechar>Voltar</button>
        <button class="bt bt-cheio" type="submit" data-uso="salvar encaixe">Encaixar</button></div>
    </form>
    <form data-form="bloqueio" novalidate>
      ${l(`prof`)}
      <div class="campo"><span>Motivo</span><div class="opcoes-chip">
        ${St.map((e,t)=>`<label class="chip"><input type="radio" name="motivo" value="${e}" ${t===0?`checked`:``}><span>${e}</span></label>`).join(``)}
      </div></div>
      <label class="campo"><span>Dia</span><input type="date" name="dia" value="${n(t.dia)}" required></label>
      <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="diaTodo"> O dia inteiro</label>
      <div class="linha-campos" data-periodo>
        <label class="campo"><span>De</span><input type="time" name="de" value="${n(t.hora??`12:00`)}" step="300"></label>
        <label class="campo"><span>Até</span><input type="time" name="ate" value="${n(Ct(t.hora??`12:00`,60))}" step="300"></label>
      </div>
      <p class="erro-form" role="alert"></p>
      <div class="rodape-janela"><button class="bt" type="button" data-fechar>Voltar</button>
        <button class="bt bt-cheio" type="submit" data-uso="salvar bloqueio">Bloquear</button></div>
    </form>`,`Encaixe ou bloqueio`),d=u.querySelector(`[data-form="encaixe"]`),f=u.querySelector(`[data-form="bloqueio"]`),m=e=>{d.classList.toggle(`oculto`,e!==`encaixe`),f.classList.toggle(`oculto`,e!==`bloqueio`),u.querySelectorAll(`[data-aba]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.aba===e))),(e===`encaixe`?d:f).querySelector(`select, input:not([type=hidden])`)?.focus()};u.querySelectorAll(`[data-aba]`).forEach(e=>e.addEventListener(`click`,()=>m(e.dataset.aba))),m(t.aba??`encaixe`);let g=d.querySelector(`[name=servico]`),_=()=>{let e=d.elements.namedItem(`prof`).value,t=new Set(i.profissionais.find(t=>t.id===e)?.servicos??[]);g.innerHTML=i.servicos.filter(e=>t.has(e.id)).map(e=>`<option value="${n(e.id)}">${n(e.nome)} · ${e.duracaoMin} min</option>`).join(``)};d.querySelector(`[name=prof]`)?.addEventListener(`change`,_),_();let v=d.querySelector(`[name=celular]`);v.addEventListener(`input`,()=>{v.value=a(v.value)});let y=f.querySelector(`[name=diaTodo]`);y.addEventListener(`change`,()=>f.querySelector(`[data-periodo]`).classList.toggle(`oculto`,y.checked));let b=(t,n)=>{t.querySelector(`.erro-form`).textContent=n,e.avisar(`aviso`,n)};d.addEventListener(`submit`,async t=>{t.preventDefault();let n=Object.fromEntries(new FormData(d));if(!n.servico||!n.dia||!n.hora||(n.nome??``).trim().length<2){b(d,`Preencha serviço, dia, hora e o nome do cliente.`);return}let r=d.querySelector(`[type=submit]`);r.disabled=!0;try{await e.repo.criarEncaixe({empresaId:o.id,profissionalId:n.prof,servicoId:n.servico,nome:n.nome.trim(),celular:n.celular??``,inicio:h(n.dia,p(n.hora),o.fuso).toISOString()}),u.close(),z(`Encaixe marcado: ${n.nome.trim()} às ${n.hora}.`,{tipo:`ok`}),e.redesenhar()}catch(e){b(d,R(e))}finally{r.disabled=!1}}),f.addEventListener(`submit`,async t=>{t.preventDefault();let n=Object.fromEntries(new FormData(f));if(!n.dia||!y.checked&&(!n.de||!n.ate)){b(f,`Diga o dia e o horário.`);return}let r=y.checked?0:p(n.de),i=y.checked?1440:p(n.ate),a=f.querySelector(`[type=submit]`);a.disabled=!0;try{await e.repo.criarBloqueio(o.id,n.prof,h(n.dia,r,o.fuso).toISOString(),h(n.dia,i,o.fuso).toISOString(),n.motivo??`bloqueio`),u.close(),z(`Horário bloqueado. Ninguém agenda nesse período.`,{tipo:`ok`}),e.redesenhar()}catch(e){b(f,R(e))}finally{a.disabled=!1}})}function Ct(e,t){let n=Math.min(p(e)+t,1435);return`${String(Math.floor(n/60)).padStart(2,`0`)}:${String(n%60).padStart(2,`0`)}`}var H=null,wt={concluido:[`✓ Atendido`,`ok`],falta:[`✕ Faltou`,`falta`],cancelado_cliente:[`Cancelado pelo cliente`,``],cancelado_casa:[`Cancelado pela casa`,``]};async function Tt(e,t){let{empresa:r,sessao:i,repo:o}=e,s=m(new Date,r.fuso);H??=s;let u=H,p=i.profissionalId,h=(await o.agendaDoDia(r.id,u)).filter(e=>!p||e.profissionalId===p),g=h.filter(e=>e.tipo===`agendamento`&&!e.status?.startsWith(`cancelado`)),_=g.filter(e=>e.status===`concluido`).length,v=Date.now(),y=u===s?h.find(e=>e.tipo===`agendamento`&&e.status===`agendado`&&new Date(e.fim).getTime()>v):void 0,b=g.length?`${g.length} cliente${g.length>1?`s`:``} · ${_} atendido${_===1?``:`s`}${y?` · próximo às ${l(y.inicio,r.fuso)}`:``}`:`Nenhum cliente marcado`,x=``;if(p)try{let e=new Date,t=new Date(e.getTime()-2592e6),i=(await o.numerosEquipe(r.id,t.toISOString(),e.toISOString())).find(e=>e.profissionalId===p);i&&(x=`<div class="placar"><div class="placar-tit">Seus números · últimos 30 dias</div>
          <div class="placar-nums">${[[`Atendimentos`,String(i.atendimentos)],[`Faturamento`,c(i.faturamentoCentavos)],[`Clientes`,String(i.clientes)],[`Faltas`,String(i.faltas)]].map(([e,t])=>`<div><span class="pv">${n(t)}</span><span class="pr">${n(e)}</span></div>`).join(``)}</div></div>`)}catch{}t.innerHTML=`
    <section class="tela" aria-labelledby="titulo-tela">
      ${x}
      <div class="dia-nav">
        <button class="bt bt-quad" type="button" data-dia="-1" aria-label="Dia anterior" data-uso="dia anterior">‹</button>
        <div class="meio"><strong id="titulo-tela">${n(d(u,s))}</strong><span>${n(b)}</span></div>
        <button class="bt bt-quad" type="button" data-dia="1" aria-label="Próximo dia" data-uso="próximo dia">›</button>
      </div>
      ${u===s?``:`<div style="text-align:center"><button class="bt bt-p" type="button" data-hoje data-uso="voltar para hoje">Voltar para hoje</button></div>`}
      ${h.length?`<div class="lista-dia">${h.map(e=>S(e,e===y)).join(``)}</div>`:`<div class="vazio">Nada marcado neste dia. Toque em <strong>＋ Encaixe</strong> para marcar um cliente de balcão.</div>`}
    </section>
    <button class="fab" type="button" data-encaixe data-uso="abrir encaixe">＋ Encaixe</button>`;function S(e,t){let i=l(e.inicio,r.fuso);if(e.tipo===`bloqueio`)return`<article class="item bloqueio"><div class="topo-item"><span class="h">${i}</span><div class="quem-item">
        <span class="selo">Bloqueio</span><div class="cli">${n(e.motivo)}</div>
        <div class="serv">até ${l(e.fim,r.fuso)}</div></div></div></article>`;let o=Math.round((new Date(e.fim).getTime()-new Date(e.inicio).getTime())/6e4),s=wt[e.status];if(t){let t=Math.round((new Date(e.inicio).getTime()-v)/6e4);s=[t<=0?`Agora · até ${l(e.fim,r.fuso)}`:t<120?`Próximo · faltam ${t} min`:`Próximo`,`prox`]}let c=e.status!==`agendado`,u=e.clienteCelular&&e.clienteCelular.length>=10?e.clienteCelular:null;return`<article class="item ${t?`proximo`:``} ${c?`encerrado`:``}">
      <div class="topo-item"><span class="h">${i}</span><div class="quem-item">
        ${s?`<span class="selo ${s[1]}">${n(s[0])}</span>`:``}
        <div class="cli">${n(e.clienteNome)}</div>
        <div class="serv">${n(e.servico)} · ${o} min${e.origem===`balcao`?` · encaixe`:``}</div>
        ${e.observacao?`<div class="ref-visual">✂ ${n(e.observacao)}</div>`:``}
        ${u?`<div class="tel"><a href="tel:+55${n(u)}">${n(a(u))}</a> · <a href="https://wa.me/55${n(u)}" target="_blank" rel="noopener">WhatsApp</a></div>`:``}
      </div></div>
      ${e.status===`agendado`?`<div class="botoes">
        <button class="bt bt-cheio" type="button" data-status="concluido" data-id="${n(e.id)}" data-uso="atendido">✓ Atendido</button>
        <button class="bt" type="button" data-status="falta" data-id="${n(e.id)}" data-uso="faltou">Faltou</button></div>`:``}
      ${e.status&&[`concluido`,`falta`,`cancelado_casa`].includes(e.status)?`<div><button class="bt-link" type="button" data-status="agendado" data-id="${n(e.id)}" data-uso="desfazer">Desfazer</button></div>`:``}
    </article>`}t.querySelectorAll(`[data-dia]`).forEach(t=>t.addEventListener(`click`,()=>{H=f(u,Number(t.dataset.dia)),e.redesenhar()})),t.querySelector(`[data-hoje]`)?.addEventListener(`click`,()=>{H=s,e.redesenhar()}),t.querySelector(`[data-encaixe]`).addEventListener(`click`,()=>V(e,{dia:u,profissionalId:p})),t.querySelectorAll(`[data-status]`).forEach(t=>t.addEventListener(`click`,async()=>{let n=t.dataset.id,r=t.dataset.status;t.disabled=!0;try{await o.mudarStatus(n,r),r===`agendado`?(e.avisar(`desfez`,`status`),z(`Pronto, voltou para agendado.`)):z(r===`concluido`?`Marcado como atendido.`:`Marcado como falta.`,{tipo:`ok`,acao:{rotulo:`Desfazer`,fazer:()=>void ee(n)}}),e.redesenhar()}catch(n){t.disabled=!1;let r=R(n);z(r,{tipo:`erro`}),e.avisar(`aviso`,r)}}));async function ee(t){try{await o.mudarStatus(t,`agendado`),e.avisar(`desfez`,`status`),e.redesenhar()}catch(e){z(R(e),{tipo:`erro`})}}let te=window.setInterval(()=>{document.querySelector(`dialog[open]`)||e.redesenhar()},6e4);return()=>clearInterval(te)}var Et={diasNovo:45,visitas90Fiel:4,visitas90Frequente:3,diasSumindo:30,diasPerdido:60,diasHoraDoCorte:25},Dt=864e5,Ot={novo:`Novo`,fiel:`Fiel`,frequente:`Frequente`,ocasional:`Ocasional`,sumindo:`Sumindo`,perdido:`Sumiu`};function kt(e,t){return e?Math.floor((t.getTime()-new Date(e).getTime())/Dt):null}function At(e,t=new Date,n=Et){let r=e.proximo!=null,i=kt(e.ultimaVisita,t),a=kt(e.desde,t)??0,o=e.visitas90>=n.visitas90Frequente&&e.visitas90<n.visitas90Fiel,s;s=e.visitas===0||a<=n.diasNovo&&e.visitas<=1?`novo`:i!=null&&i>=n.diasPerdido?`perdido`:i!=null&&i>=n.diasSumindo?`sumindo`:e.visitas90>=n.visitas90Fiel?`fiel`:e.visitas90>=n.visitas90Frequente?`frequente`:`ocasional`;let c=!1,l=0,u;return r?(c=!1,u=`Próximo corte já marcado.`):e.visitas===0?u=`Marcou mas ainda não veio. Confirme a primeira visita.`:s===`novo`?(c=!0,l=50,u=`Veio pela primeira vez. Chame para a segunda e comece a fidelizar.`):o&&(i==null||i<n.diasSumindo)?(c=!0,l=100+e.visitas90,u=`Já vem bastante. Mais uma visita e ele vira cliente fiel — vale um convite.`):s===`sumindo`?(c=!0,l=80+Math.min(i??0,60),u=`Sumiu faz ${i} dias. Um "sentimos sua falta" costuma trazer de volta.`):s===`perdido`?(c=!0,l=e.visitas>=2?40:20,u=e.visitas>=2?`Não aparece faz ${i} dias. Vale um último chamado com um agrado.`:`Veio uma vez faz ${i} dias e não voltou. Um convite pode trazer de volta.`):i!=null&&i>=n.diasHoraDoCorte?(c=!0,l=30,u=`Já faz ${i} dias do último corte. Na média dele, está na hora.`):u=s===`fiel`?`Cliente fiel. Vem sempre — cuide para não perder.`:`Em dia. Nada a fazer por agora.`,{segmento:s,rotulo:Ot[s],quaseFiel:o,motivo:u,chamar:c,prioridade:l}}var jt=[{id:`todos`,nome:`Todos`,aplica:()=>!0},{id:`chamar`,nome:`Chamar hoje`,aplica:e=>e.chamar},{id:`frequentes`,nome:`Quase fiéis`,aplica:e=>e.quaseFiel},{id:`sumindo`,nome:`Sumindo`,aplica:e=>e.segmento===`sumindo`||e.segmento===`perdido`},{id:`novos`,nome:`Novos`,aplica:e=>e.segmento===`novo`}],U=null,W=``,G=`todos`,Mt={agendado:[`Agendado`,`prox`],concluido:[`Atendido`,`ok`],falta:[`Faltou`,`falta`],cancelado_cliente:[`Cancelou`,``],cancelado_casa:[`Cancelado pela casa`,``]},Nt={novo:`prox`,fiel:`ok`,frequente:`prox`,ocasional:``,sumindo:`falta`,perdido:`falta`};function Pt(e){return new Date(e).toLocaleDateString(`pt-BR`,{month:`long`,year:`numeric`})}function Ft(e,t){let n=e.visitas===1?`1 visita`:`${e.visitas} visitas`,r=e.ultimaVisita?` · última ${u(e.ultimaVisita,t).split(` às `)[0]}`:` · ainda sem atendimento`,i=e.proximo?` · próximo ${u(e.proximo,t).split(` às `)[0]}`:``;return n+r+i}async function It(e,t){let{empresa:r,repo:i}=e,a=r.fuso;if(U){await Rt(e,t,U);return}let s=await i.carteira(r.id),l=new Date,u=new Map(s.map(e=>[e.id,At(e,l)]));t.innerHTML=`
    <section class="tela" aria-labelledby="titulo-tela">
      <div class="cabeca">
        <div>
          <h1 id="titulo-tela">Clientes</h1>
          <p class="suave">Quem chamar hoje, quem está sumindo e quem está quase virando fiel — tudo tirado da agenda.</p>
        </div>
        ${I(e.sessao)?`<button class="bt bt-cheio" type="button" data-novo data-uso="novo cliente" style="margin-left:auto">+ Novo cliente</button>`:``}
      </div>
      <div class="sub-abas" role="tablist" aria-label="Filtrar clientes" data-chips></div>
      <label class="campo">
        <span class="sr-only">Buscar cliente</span>
        <input type="search" data-busca placeholder="Buscar por nome, celular ou e-mail" value="${n(W)}" autocomplete="off">
      </label>
      <div data-lista></div>
    </section>`;let d=t.querySelector(`[data-chips]`),f=t.querySelector(`[data-lista]`),p=t.querySelector(`[data-busca]`);function m(){d.innerHTML=jt.map(e=>{let t=s.filter(t=>e.aplica(u.get(t.id))).length;return`<button class="sub-aba" type="button" role="tab" aria-selected="${e.id===G}" data-filtro="${e.id}"
        data-uso="filtro ${e.id}">${n(e.nome)} <span class="conta-chip">${t}</span></button>`}).join(``),d.querySelectorAll(`[data-filtro]`).forEach(e=>e.addEventListener(`click`,()=>{G=e.dataset.filtro,m(),g()}))}function h(){let e=jt.find(e=>e.id===G),t=W.trim().toLowerCase(),n=s.filter(t=>e.aplica(u.get(t.id)));return t&&(n=n.filter(e=>e.nome.toLowerCase().includes(t)||e.celular.toLowerCase().includes(t)||(e.email??``).toLowerCase().includes(t))),(G===`chamar`||G===`sumindo`)&&(n=[...n].sort((e,t)=>u.get(t.id).prioridade-u.get(e.id).prioridade||e.nome.localeCompare(t.nome))),n}function g(){if(!s.length){f.innerHTML=`<div class="vazio">Ainda não há clientes. Eles aparecem aqui conforme a agenda é usada.</div>`;return}let t=h();if(t.length)f.innerHTML=`<p class="suave total-lista">${t.length} ${t.length===1?`cliente`:`clientes`}</p>
      <div class="lista-dia">${t.map(_).join(``)}</div>`,f.querySelectorAll(`[data-cliente]`).forEach(t=>t.addEventListener(`click`,()=>{U=t.dataset.cliente,e.redesenhar()}));else{let e=W.trim();f.innerHTML=`<div class="vazio">${e?`Ninguém encontrado para "<strong>${n(e)}</strong>".`:`Ninguém neste filtro agora. Que bom — nada pendente aqui.`}</div>`}}function _(e){let t=u.get(e.id),r=e.totalCentavos?c(e.totalCentavos):``,i=`<span class="selo ${Nt[t.segmento]}">${n(t.rotulo)}</span>`+(t.quaseFiel?`<span class="selo prox">Quase fiel</span>`:``);return`<button type="button" class="item cliente ${t.chamar?`chamar`:``}" data-cliente="${n(e.id)}" data-uso="abrir ficha do cliente">
      <div class="topo-item">
        <span class="avatar" aria-hidden="true">${n(o(e.nome))}</span>
        <div class="quem-item">
          <div class="selos">${i}</div>
          <div class="cli">${n(e.nome)}</div>
          <div class="serv">${n(Ft(e,a))}</div>
          <div class="motivo">${n(t.motivo)}</div>
        </div>
        ${r?`<span class="gasto">${n(r)}</span>`:``}
      </div>
    </button>`}p.addEventListener(`input`,()=>{W=p.value,g()}),t.querySelector(`[data-novo]`)?.addEventListener(`click`,()=>Lt(e,t=>{U=t,e.redesenhar()})),m(),g()}function Lt(e,t){let n=B(`<div class="corpo">
    <h2>Novo cliente</h2>
    <p class="suave" style="margin:0">Cadastre alguém sem marcar horário. Se já existir (mesmo celular ou e-mail), a gente abre a ficha dele.</p>
    <form style="display:flex;flex-direction:column;gap:12px;margin-top:4px" novalidate>
      <label class="campo"><span>Nome</span><input name="nome" required autocomplete="off" autofocus></label>
      <label class="campo"><span>Celular (com DDD)</span><input name="celular" inputmode="tel" placeholder="(11) 90000-0000"></label>
      <label class="campo"><span>E-mail (opcional)</span><input name="email" type="email" autocomplete="off"></label>
      <div class="rodape-janela">
        <button class="bt" type="button" data-fechar>Cancelar</button>
        <button class="bt bt-cheio" type="submit" data-uso="salvar cliente">Salvar</button>
      </div>
    </form></div>`,`Novo cliente`),r=n.querySelector(`form`);r.addEventListener(`submit`,async i=>{i.preventDefault();let a=new FormData(r),o=r.querySelector(`[type="submit"]`);o.disabled=!0;try{let r=await e.repo.cadastrarCliente(e.empresa.id,{nome:String(a.get(`nome`)??``),celular:String(a.get(`celular`)??``),email:String(a.get(`email`)??``).trim()||null});n.close(),z(r.jaExistia?`Esse cliente já estava cadastrado — abrindo a ficha.`:`Cliente cadastrado! 🙌`,{tipo:`ok`}),t(r.id)}catch(t){o.disabled=!1;let n=R(t);z(n,{tipo:`erro`}),e.avisar(`erro`,n)}})}async function Rt(e,t,r){let{empresa:i,repo:s}=e,l=i.fuso,d;try{d=await s.clienteFicha(i.id,r)}catch(r){t.innerHTML=`<section class="tela">
      <button class="bt-link" type="button" data-voltar>‹ Voltar para a lista</button>
      <div class="vazio">${n(R(r))}</div></section>`,t.querySelector(`[data-voltar]`).addEventListener(`click`,()=>{U=null,e.redesenhar()});return}let{cliente:f,timeline:p}=d,m=At(f,new Date),h=f.celular&&f.celular.length>=10?f.celular:null,g=(e,t)=>`<div class="kpi"><div class="rot">${n(e)}</div><div class="val">${n(t)}</div></div>`;t.innerHTML=`
    <section class="tela" aria-labelledby="titulo-tela">
      <button class="bt-link" type="button" data-voltar data-uso="voltar para a lista">‹ Voltar para a lista</button>
      <div class="cabeca">
        <span class="avatar grande" aria-hidden="true">${n(o(f.nome))}</span>
        <div class="cresce-ficha">
          <h1 id="titulo-tela">${n(f.nome)}</h1>
          <p class="suave">
            ${h?`<a href="tel:+55${n(h)}">${n(a(h))}</a> · <a href="https://wa.me/55${n(h)}" target="_blank" rel="noopener">WhatsApp</a> · `:``}
            cliente desde ${n(Pt(f.desde))}
          </p>
        </div>
      </div>

      <div class="dica ${m.chamar?`dica-chamar`:``}">
        <span class="selo ${Nt[m.segmento]}">${n(m.rotulo)}</span>${m.quaseFiel?` <span class="selo prox">Quase fiel</span>`:``}
        <span>${n(m.motivo)}</span>
      </div>

      <div class="kpis">
        ${g(`Visitas`,String(f.visitas))}
        ${g(`Nos últimos 90 dias`,String(f.visitas90))}
        ${g(`Faltas`,String(f.faltas))}
        ${g(`Total gasto`,c(f.totalCentavos))}
        ${g(`Barbeiro preferido`,f.barbeiroPref??`—`)}
        ${f.proximo?g(`Próximo`,u(f.proximo,l).split(` às `)[0]):``}
      </div>

      <h2 class="titulo-secao">Histórico</h2>
      ${p.length?`<div class="lista-dia timeline">${p.map(_).join(``)}</div>`:`<div class="vazio">Ainda sem atendimentos registrados.</div>`}
    </section>`;function _(e){let[t,r]=Mt[e.status];return`<article class="item ${e.status===`agendado`?``:`encerrado`}">
      <div class="topo-item">
        <div class="quem-item">
          <span class="selo ${r}">${n(t)}</span>
          <div class="cli">${n(e.servico||`Atendimento`)}</div>
          <div class="serv">${n(u(e.em,l))}${e.barbeiro?` · com ${n(e.barbeiro)}`:``}${e.precoCentavos?` · ${n(c(e.precoCentavos))}`:``}</div>
        </div>
      </div>
    </article>`}t.querySelector(`[data-voltar]`).addEventListener(`click`,()=>{U=null,e.redesenhar()})}var zt=[{id:`30d`,nome:`30 dias`,de:()=>Vt(30)},{id:`90d`,nome:`90 dias`,de:()=>Vt(90)},{id:`12m`,nome:`12 meses`,de:()=>Ht(12)},{id:`ano`,nome:`Este ano`,de:()=>new Date(new Date().getFullYear(),0,1)},{id:`tudo`,nome:`Tudo`,de:()=>new Date(2015,0,1)}],Bt=`12m`;function Vt(e){let t=new Date;return t.setDate(t.getDate()-e),t}function Ht(e){let t=new Date;return t.setMonth(t.getMonth()-e),t}var Ut=[`Dom`,`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`],Wt=[`jan`,`fev`,`mar`,`abr`,`mai`,`jun`,`jul`,`ago`,`set`,`out`,`nov`,`dez`],K=(e,t=!1)=>(e/100).toLocaleString(`pt-BR`,{style:`currency`,currency:`BRL`,minimumFractionDigits:t?2:0,maximumFractionDigits:t?2:0}),q=e=>e.toLocaleString(`pt-BR`),Gt=e=>{let t=e/100;return t>=1e3?`R$ ${Math.round(t/1e3)}k`:`R$ ${Math.round(t)}`},Kt=e=>e>=1e3?`${(e/1e3).toFixed(1).replace(`.`,`,`)}k`:`${e}`,qt=e=>{let t=e.split(`-`);return`${Wt[Number(t[1])-1]??``}/${(t[0]??``).slice(2)}`};function Jt(e){let t=Math.max(1,...e.map(e=>e.valor));return`<div class="g-colunas-rolar"><div class="g-colunas">${e.map(e=>`
    <div class="g-col${e.forte?` forte`:``}" title="${n(e.rotulo)}: ${n(e.dica)}">
      <div class="g-col-topo">${n(e.topo)}</div>
      <div class="g-col-trilha"><span class="g-col-barra${e.forte?` forte`:``}" style="height:${Math.max(2,Math.round(e.valor/t*100))}%"></span></div>
      <div class="g-col-rot">${n(e.rotulo)}</div>
    </div>`).join(``)}</div></div>`}function Yt(e){let t=Math.max(1,...e.map(e=>e.valor));return`<div class="g-barras">${e.map(e=>`
    <div class="g-bar${e.inativo?` inativo`:``}">
      <div class="g-bar-topo"><span class="g-bar-rot">${n(e.rotulo)}${e.inativo?` <span class="selo-inativo">fora da equipe</span>`:``}</span><span class="g-bar-val">${n(e.texto)}</span></div>
      <div class="g-bar-trilha"><span class="g-bar-barra" style="width:${Math.max(2,Math.round(e.valor/t*100))}%"></span></div>
      <div class="g-bar-sub suave">${n(e.sub)}</div>
    </div>`).join(``)}</div>`}async function Xt(e,t){let r=(zt.find(e=>e.id===Bt)??zt[2]).de(),i=new Date(Date.now()+864e5),a;try{a=await e.repo.painelCeo(e.empresa.id,r.toISOString(),i.toISOString())}catch(e){t.innerHTML=`<section class="tela"><p class="erro-form" role="alert">${n(R(e))}</p></section>`;return}let o=[[`Faturamento`,K(a.resumo.faturamentoCentavos),`ok`],[`Atendimentos`,q(a.resumo.atendimentos),``],[`Clientes atendidos`,q(a.resumo.clientes),``],[`Ticket médio`,K(a.resumo.ticketMedioCentavos),``],[`Faltas`,q(a.faltas),a.faltas?`erro`:``]],s=a.porMes.map((e,t)=>({rotulo:qt(e.mes),valor:e.faturamentoCentavos,topo:Gt(e.faturamentoCentavos),dica:`${K(e.faturamentoCentavos)} · ${q(e.atendimentos)} atend.`,forte:t===a.porMes.length-1})),c=Math.max(1,...a.picoHora.map(e=>e.n)),l=a.picoHora.map(e=>({rotulo:`${e.hora}h`,valor:e.n,topo:Kt(e.n),dica:`${q(e.n)} atendimentos`,forte:e.n===c})),u=new Map(a.picoDia.map(e=>[e.dia,e.n])),d=Math.max(1,...a.picoDia.map(e=>e.n)),f=Ut.map((e,t)=>({rotulo:e,valor:u.get(t)??0,topo:Kt(u.get(t)??0),dica:`${q(u.get(t)??0)} atendimentos`,forte:(u.get(t)??0)===d})),p=a.porBarbeiro.map(e=>({rotulo:e.barbeiro,valor:e.faturamentoCentavos,texto:K(e.faturamentoCentavos),sub:`${q(e.atendimentos)} atend. · ${q(e.clientes)} clientes · ticket ${K(e.ticketMedioCentavos)}`,inativo:!e.ativo})),m=a.porServico.map(e=>({rotulo:e.servico,valor:e.faturamentoCentavos,texto:K(e.faturamentoCentavos),sub:`${q(e.atendimentos)} atendimentos`})),h=a.resumo.atendimentos>0;t.innerHTML=`
    <section class="tela" aria-labelledby="titulo-tela">
      <div class="cabeca"><div><p class="olho">Painel do CEO</p><h1 id="titulo-tela">Os números do seu negócio</h1></div></div>
      <div class="sub-abas" role="tablist" aria-label="Período">
        ${zt.map(e=>`<button class="sub-aba" type="button" role="tab" aria-selected="${e.id===Bt}" data-per="${e.id}" data-uso="período ${e.nome}">${n(e.nome)}</button>`).join(``)}
      </div>
      <p class="suave" style="margin:0">É o faturamento dos <b>serviços atendidos</b> (o preço do corte na marcação). Não inclui venda de produtos, gorjetas nem descontos dados no caixa — use como termômetro do movimento, não como fechamento de caixa. Conta só o que foi marcado como <b>concluído</b>; o gráfico mês a mês é sempre dos últimos 12 meses.</p>
      <div class="kpis">${o.map(([e,t,r])=>`<div class="cartao kpi"><div class="rot">${n(e)}</div><div class="val ${r}">${n(t)}</div></div>`).join(``)}</div>

      ${h?`
      <div class="cartao bloco-grafico">
        <h2>Faturamento — últimos 12 meses</h2>
        ${Jt(s)}
      </div>

      <div class="grade-2">
        <div class="cartao bloco-grafico">
          <h2>Quanto cada barbeiro produziu</h2>
          ${Yt(p)}
        </div>
        <div class="cartao bloco-grafico">
          <h2>Por serviço</h2>
          ${Yt(m)}
        </div>
      </div>

      <div class="grade-2">
        <div class="cartao bloco-grafico">
          <h2>Horários mais cheios</h2>
          ${Jt(l)}
        </div>
        <div class="cartao bloco-grafico">
          <h2>Dias mais cheios</h2>
          ${Jt(f)}
        </div>
      </div>
      `:`<p class="suave">Ainda não há atendimentos concluídos neste período. Escolha um período maior, como “Tudo”.</p>`}
    </section>`,t.querySelectorAll(`[data-per]`).forEach(n=>n.addEventListener(`click`,()=>{Bt=n.dataset.per,Xt(e,t)}))}var J=64,Y=null;async function Zt(e,t){let{empresa:r,repo:i,vitrine:a,sessao:u}=e,d=r.fuso,_=m(new Date,d);Y??=_;let v=Y,y=g(v),b=a.profissionais,x=[...a.servicos].sort((e,t)=>e.duracaoMin-t.duracaoMin)[0],[S,ee,te]=await Promise.all([i.agendaDoDia(r.id,v),i.jornadas(r.id),x?Promise.all(b.map(e=>i.horariosLivres(r.id,x.id,v,e.id))):Promise.resolve([])]),C=e=>ee[e]?.find(e=>e.diaSemana===y),w=e=>p(l(e,d))+(m(new Date(e),d)>v?1440:m(new Date(e),d)<v?-1440:0),T=1440,E=0;for(let e of b){let t=C(e.id);t&&(T=Math.min(T,p(t.inicio)),E=Math.max(E,p(t.fim)))}for(let e of S)e.tipo===`agendamento`&&(T=Math.min(T,w(e.inicio)),E=Math.max(E,w(e.fim)));T>=E&&(T=540,E=1140),T=Math.max(0,Math.floor(T/60)*60),E=Math.min(1440,Math.ceil(E/60)*60);let D=(E-T)/60*J,O=e=>(Math.max(T,Math.min(E,e))-T)/60*J,k=S.filter(e=>e.tipo===`agendamento`&&!e.status?.startsWith(`cancelado`)),A=k.length,ne=k.filter(e=>e.status===`concluido`).length,re=k.filter(e=>e.status===`falta`).length,ie=k.filter(e=>e.status!==`falta`).reduce((e,t)=>e+(t.precoCentavos??0),0),ae=te.reduce((e,t)=>e+t.length,0),oe=Date.now(),j=new Map;if(v===_)for(let e of k)e.status===`agendado`&&new Date(e.fim).getTime()>oe&&!j.has(e.profissionalId)&&j.set(e.profissionalId,e.id);let M=[[`Agendados`,String(A),``],[`Atendidos`,String(ne),`cor-ok`],[`Faltas`,String(re),`cor-erro`],[v===_?`Horários livres (de agora em diante)`:`Horários livres`,String(ae),``]];L(u)&&M.push([`Previsto no dia`,c(ie),`cor-laranja`]);let se=(e,t)=>{let r=C(e),i=k.filter(t=>t.profissionalId===e),a=`folga hoje`,s=r&&S.some(t=>t.tipo===`bloqueio`&&t.profissionalId===e&&w(t.inicio)<=p(r.inicio)&&w(t.fim)>=p(r.fim));if(r&&!s){let e=r.intervaloInicio&&r.intervaloFim?p(r.intervaloFim)-p(r.intervaloInicio):0,t=p(r.fim)-p(r.inicio)-e,n=i.reduce((e,t)=>e+(w(t.fim)-w(t.inicio)),0);a=t>0?`${Math.min(100,Math.round(n/t*100))}% ocupado`:``}return`<div class="cab"><span class="avatar">${n(o(t))}</span><span><b>${n(t)}</b><small>${n(a)}</small></span></div>`},ce=e=>{let t=C(e);if(!t)return`<div class="fora" style="top:0;height:${D}px"></div>`;let n=[[T,p(t.inicio)],[p(t.fim),E]];return t.intervaloInicio&&t.intervaloFim&&n.push([p(t.intervaloInicio),p(t.intervaloFim)]),n.filter(([e,t])=>t>e).map(([e,t])=>`<div class="fora" style="top:${O(e)}px;height:${O(t)-O(e)}px"></div>`).join(``)},le=e=>{let t=O(w(e.inicio)),r=Math.max(22,O(w(e.fim))-t-3);if(e.tipo===`bloqueio`)return`<button class="bloco bloq" type="button" style="top:${t}px;height:${r}px" data-item="${n(e.id)}" data-uso="abrir bloqueio"
        aria-label="${n(`${e.motivo}, ${l(e.inicio,d)} a ${l(e.fim,d)}`)}">
        <b>${n(e.motivo)}</b><small>${w(e.inicio)<=0&&w(e.fim)>=1440?`o dia todo`:`${l(e.inicio,d)}–${l(e.fim,d)}`}</small></button>`;let i=e.status===`concluido`?`ok`:e.status===`falta`?`falta`:e.status?.startsWith(`cancelado`)?`cancelado`:j.get(e.profissionalId)===e.id?`prox`:``,a=e.status===`concluido`?` · ✓`:e.status===`falta`?` · faltou`:e.origem===`balcao`?` · encaixe`:``,o=e.status===`agendado`?` data-arrastavel="1"`:``;return`<button class="bloco ${i}" type="button" style="top:${t}px;height:${r}px" data-item="${n(e.id)}" data-uso="abrir horário"${o}
      aria-label="${n(`${l(e.inicio,d)}, ${e.clienteNome}, ${e.servico}${a}`)}">
      <b>${n(e.clienteNome)}</b><small>${l(e.inicio,d)} · ${n(e.servico)}${a}</small></button>`},ue=(()=>{if(v!==_)return``;let e=p(l(new Date().toISOString(),d));return e>T&&e<E?`<div class="agora" style="top:${O(e)}px"></div>`:``})(),de=`64px repeat(${b.length}, minmax(170px, 1fr))`;t.innerHTML=`
    <section class="tela" aria-labelledby="titulo-tela">
      <div class="cabeca">
        <div><p class="olho">Agenda geral</p><h1 id="titulo-tela">${n(s(v))}</h1></div>
        <div class="acoes">
          <button class="bt bt-quad" type="button" data-dia="-1" aria-label="Dia anterior" data-uso="dia anterior">‹</button>
          <button class="bt" type="button" data-hoje data-uso="hoje">Hoje</button>
          <button class="bt bt-quad" type="button" data-dia="1" aria-label="Próximo dia" data-uso="próximo dia">›</button>
          <button class="bt" type="button" data-bloquear data-uso="bloquear horário">Bloquear horário</button>
          <button class="bt bt-cheio" type="button" data-encaixe data-uso="abrir encaixe">＋ Encaixe</button>
        </div>
      </div>
      <div class="kpis">${M.map(([e,t,r])=>`<div class="cartao kpi"><div class="rot">${n(e)}</div><div class="val ${r}">${n(t)}</div></div>`).join(``)}</div>
      ${b.length?`<div class="grade-caixa"><div class="grade" style="grid-template-columns:${de};--h-hora:${J}px">
        <div class="cab"></div>${b.map(e=>se(e.id,e.apelido)).join(``)}
        <div class="escala" style="height:${D}px">${Array.from({length:(E-T)/60+1},(e,t)=>`<span style="top:${Math.max(8,Math.min(D-8,t*J))}px">${String(T/60+t).padStart(2,`0`)}:00</span>`).join(``)}</div>
        ${b.map(e=>`<div class="coluna" style="height:${D}px" data-prof="${n(e.id)}" aria-label="Agenda de ${n(e.apelido)}">
          ${ce(e.id)}${S.filter(t=>t.profissionalId===e.id).map(le).join(``)}${ue}</div>`).join(``)}
      </div></div>`:`<div class="vazio">Nenhum barbeiro ativo.</div>`}
      <p class="suave" style="margin:0;font-size:14px">Toque num espaço vazio para encaixar um cliente naquele horário. Toque num horário para marcar atendido, falta ou desfazer. Arraste um horário para outro momento ou outro barbeiro para remarcar.</p>
    </section>`,t.querySelectorAll(`[data-dia]`).forEach(t=>t.addEventListener(`click`,()=>{Y=f(v,Number(t.dataset.dia)),e.redesenhar()})),t.querySelector(`[data-hoje]`).addEventListener(`click`,()=>{Y=_,e.redesenhar()}),t.querySelector(`[data-encaixe]`).addEventListener(`click`,()=>V(e,{dia:v})),t.querySelector(`[data-bloquear]`).addEventListener(`click`,()=>V(e,{dia:v,aba:`bloqueio`})),t.querySelectorAll(`.coluna`).forEach(t=>t.addEventListener(`click`,n=>{if(n.target.closest(`.bloco`))return;let i=t.getBoundingClientRect(),a=r.intervaloGradeMin||20,o=T+Math.floor((n.clientY-i.top)/J*60/a)*a,s=`${String(Math.floor(o/60)).padStart(2,`0`)}:${String(o%60).padStart(2,`0`)}`;V(e,{dia:v,hora:s,profissionalId:t.dataset.prof})}));let N=r.intervaloGradeMin||20,P=!1,fe=(e,t)=>{let n=e.getBoundingClientRect(),r=T+Math.round((t-n.top)/J*60/N)*N;return Math.max(T,Math.min(E-N,r))};t.querySelectorAll(`.bloco`).forEach(t=>{let n=S.find(e=>e.id===t.dataset.item);n&&(t.addEventListener(`click`,()=>{P||Qt(e,n)}),t.dataset.arrastavel&&t.addEventListener(`pointerdown`,r=>{if(r.button>0)return;let a=r.clientX,o=r.clientY,s=t.getBoundingClientRect().width,c=!1,l=null,u=null,p=e=>{if(!c){if(Math.hypot(e.clientX-a,e.clientY-o)<8)return;c=!0,P=!0;try{t.setPointerCapture(e.pointerId)}catch{}t.classList.add(`arrastando`),l=t.cloneNode(!0),l.className=`bloco fantasma`,l.style.width=`${s}px`,document.body.appendChild(l)}l&&(l.style.left=`${e.clientX-s/2}px`,l.style.top=`${e.clientY-16}px`);let n=document.elementFromPoint(e.clientX,e.clientY)?.closest(`.coluna`);n!==u&&(u?.classList.remove(`alvo-drop`),u=n,u?.classList.add(`alvo-drop`))},m=async r=>{t.removeEventListener(`pointermove`,p),t.removeEventListener(`pointerup`,m),t.removeEventListener(`pointercancel`,m),l?.remove(),t.classList.remove(`arrastando`);let a=u;if(u?.classList.remove(`alvo-drop`),setTimeout(()=>{P=!1},0),!c||!a)return;let o=a.dataset.prof,s=fe(a,r.clientY),g=v;s>=1440?(s-=1440,g=f(v,1)):s<0&&(s+=1440,g=f(v,-1));let _=h(g,s,d).toISOString();if(o!==n.profissionalId||_!==n.inicio)try{await i.remarcarEquipe(n.id,_,o),z(`Horário remarcado.`,{tipo:`ok`}),e.redesenhar()}catch(t){let n=R(t);z(n,{tipo:`erro`}),e.avisar(`aviso`,n)}};t.addEventListener(`pointermove`,p),t.addEventListener(`pointerup`,m),t.addEventListener(`pointercancel`,m)}))});let pe=window.setInterval(()=>{document.querySelector(`dialog[open]`)||e.redesenhar()},6e4);return()=>clearInterval(pe)}function Qt(e,t){let r=e.empresa.fuso,i=e.vitrine.profissionais.find(e=>e.id===t.profissionalId)?.apelido??``;if(t.tipo===`bloqueio`){let a=B(`<div class="corpo"><h2>${n(t.motivo)}</h2>
      <p class="suave" style="margin:0">${n(i)} · ${l(t.inicio,r)} até ${l(t.fim,r)}</p>
      <div class="rodape-janela"><button class="bt" type="button" data-fechar>Voltar</button>
      <button class="bt bt-perigo" type="button" data-remover data-uso="remover bloqueio">Liberar o horário</button></div></div>`,`Bloqueio`);a.querySelector(`[data-remover]`).addEventListener(`click`,async()=>{try{await e.repo.removerBloqueio(t.id),a.close(),z(`Horário liberado.`,{tipo:`ok`}),e.redesenhar()}catch(e){z(R(e),{tipo:`erro`})}});return}let o=t.clienteCelular&&t.clienteCelular.length>=10?t.clienteCelular:null,s=t.status===`agendado`?[[`concluido`,`✓ Atendido`,`bt-cheio`],[`falta`,`Faltou`,``],[`cancelado_casa`,`Cancelar`,`bt-perigo`]]:[`concluido`,`falta`,`cancelado_casa`].includes(t.status)?[[`agendado`,`Desfazer (voltar para agendado)`,``]]:[],u=B(`<div class="corpo"><h2>${n(t.clienteNome)}</h2>
    <p class="suave" style="margin:0">${n(t.servico)} com ${n(i)} · ${l(t.inicio,r)}–${l(t.fim,r)}${t.precoCentavos&&L(e.sessao)?` · ${c(t.precoCentavos)}`:``}</p>
    ${t.observacao?`<p style="margin:0;color:var(--laranja-texto)">✂ ${n(t.observacao)}</p>`:``}
    ${o?`<p style="margin:0"><a href="tel:+55${n(o)}">${n(a(o))}</a> · <a href="https://wa.me/55${n(o)}" target="_blank" rel="noopener">WhatsApp</a></p>`:``}
    <div class="rodape-janela" style="justify-content:stretch">${s.map(([e,t,r])=>`<button class="bt ${r}" style="flex:1" type="button" data-status="${e}" data-uso="${n(t)}">${n(t)}</button>`).join(``)}
      <button class="bt" type="button" data-fechar>Voltar</button></div></div>`,`Horário`);u.querySelectorAll(`[data-status]`).forEach(n=>n.addEventListener(`click`,async()=>{let i=n.dataset.status;if(i!==`cancelado_casa`||await it(`Cancelar o horário?`,`${t.clienteNome} às ${l(t.inicio,r)}. Avise o cliente.`,`Cancelar horário`))try{await e.repo.mudarStatus(t.id,i),u.close(),i===`agendado`&&e.avisar(`desfez`,`status`),z(i===`agendado`?`Voltou para agendado.`:`Pronto.`,{tipo:`ok`}),e.redesenhar()}catch(t){let n=R(t);z(n,{tipo:`erro`}),e.avisar(`aviso`,n)}}))}async function $t(e,t){let{empresa:r,repo:i,vitrine:a,sessao:o}=e,c=r.fuso,u=await i.bloqueiosFuturos(r.id),d=e=>a.profissionais.find(t=>t.id===e)?.apelido??``,f=I(o),p=(e,t)=>{let n=m(new Date(e),c),r=m(new Date(new Date(t).getTime()-1),c),i=l(e,c),a=l(t,c);return i===`00:00`&&a===`00:00`?n===r?`${s(n)} · o dia inteiro`:`${s(n)} até ${s(r)}`:n===r?`${s(n)} · ${i} às ${a}`:`${s(n)} ${i} até ${s(r)} ${a}`};t.innerHTML=`
    <section class="tela" aria-labelledby="titulo-tela">
      <div class="cabeca">
        <div><p class="olho">${f?`Folgas e bloqueios`:`Minhas folgas`}</p>
          <h1 id="titulo-tela">${f?`Quando a equipe não atende`:`Quando eu não atendo`}</h1></div>
        <div class="acoes"><button class="bt bt-cheio" type="button" data-novo data-uso="nova folga">＋ Marcar folga ou bloqueio</button></div>
      </div>
      <p class="suave" style="margin:0">Nesses períodos ninguém consegue agendar pelo site. Se já tiver cliente marcado, o sistema avisa antes.</p>
      ${u.length?`<div class="lista">${u.map(e=>`
        <div class="linha-lista"><div class="cresce"><strong>${n(e.motivo)}</strong>${f?` · ${n(d(e.profissionalId))}`:``}
          <div class="suave">${n(p(e.inicio,e.fim))}</div></div>
          <button class="bt bt-p bt-perigo" type="button" data-remover="${n(e.id)}" data-uso="remover folga">Remover</button></div>`).join(``)}</div>`:`<div class="vazio">Nenhuma folga ou bloqueio daqui para a frente.</div>`}
    </section>`,t.querySelector(`[data-novo]`).addEventListener(`click`,()=>V(e,{dia:m(new Date,c),aba:`bloqueio`,profissionalId:o.profissionalId})),t.querySelectorAll(`[data-remover]`).forEach(t=>t.addEventListener(`click`,async()=>{if(await it(`Remover este bloqueio?`,`O horário volta a ficar livre para agendar.`,`Remover`))try{await i.removerBloqueio(t.dataset.remover),z(`Removido. O horário está livre de novo.`,{tipo:`ok`}),e.redesenhar()}catch(e){z(R(e),{tipo:`erro`})}}))}var X=[`Domingo`,`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`];function en(e,t,n){let r=R(n);t.textContent=r,e.avisar(`aviso`,r)}async function tn(e,t){let r=await e.repo.servicosConfig(e.empresa.id),i=(e,t)=>`
    <form class="cartao" data-servico="${n(e.id??``)}" novalidate style="display:flex;flex-direction:column;gap:12px">
      <div class="linha-campos">
        <label class="campo" style="grid-column:span 2"><span>Nome</span><input name="nome" value="${n(e.nome)}" required></label>
        <label class="campo"><span>Duração (min)</span><input name="duracao" type="number" min="5" max="600" step="5" value="${e.duracaoMin}"></label>
        <label class="campo"><span>Preço (R$)</span><input name="preco" inputmode="decimal" value="${n((e.precoCentavos/100).toFixed(2).replace(`.`,`,`))}"></label>
      </div>
      <label class="campo"><span>Descrição (aparece no site)</span><input name="descricao" value="${n(e.descricao)}"></label>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px">
        <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="ativo" ${e.ativo?`checked`:``}> Aparece no site para agendar</label>
        <span class="suave" style="font-size:14px">${e.id?`Hoje: ${n(c(e.precoCentavos))} · ${e.duracaoMin} min`:`Serviço novo`}</span>
        <span style="flex:1"></span>
        <input type="hidden" name="ordem" value="${e.ordem||t+1}">
        <button class="bt bt-cheio" type="submit" data-uso="salvar serviço">Salvar</button>
      </div>
      <p class="erro-form" role="alert"></p>
    </form>`;t.innerHTML=`
    <section class="tela" aria-labelledby="titulo-tela">
      <div class="cabeca"><div><p class="olho">Serviços e preços</p><h1 id="titulo-tela">O que a barbearia oferece</h1></div>
        <div class="acoes"><button class="bt" type="button" data-novo data-uso="novo serviço">＋ Novo serviço</button></div></div>
      <p class="suave" style="margin:0">O preço e a duração valem para os próximos agendamentos. Quem já marcou fica com o preço da hora em que marcou.</p>
      <div class="grade-cartoes" data-lista>${r.map(i).join(``)}</div>
    </section>`;let a=t=>t.addEventListener(`submit`,async n=>{n.preventDefault();let r=t.querySelector(`button[type="submit"]`);if(r.disabled)return;r.disabled=!0;let i=new FormData(t),a=Math.round(Number(String(i.get(`preco`)??``).replace(/\./g,``).replace(`,`,`.`))*100),o={id:t.dataset.servico||null,nome:String(i.get(`nome`)??``),descricao:String(i.get(`descricao`)??``),duracaoMin:Number(i.get(`duracao`)),precoCentavos:a,ativo:i.get(`ativo`)===`on`,ordem:Number(i.get(`ordem`))||99};try{await e.repo.salvarServico(e.empresa.id,o),z(`Serviço salvo.`,{tipo:`ok`}),e.redesenhar()}catch(n){en(e,t.querySelector(`.erro-form`),n),r.disabled=!1}});t.querySelectorAll(`form`).forEach(a),t.querySelector(`[data-novo]`).addEventListener(`click`,()=>{let e=t.querySelector(`[data-lista]`);e.insertAdjacentHTML(`afterbegin`,i({id:null,nome:``,descricao:``,duracaoMin:40,precoCentavos:0,ativo:!0,ordem:r.length+1},r.length));let n=e.querySelector(`form`);a(n),n.querySelector(`[name=nome]`).focus()})}async function nn(e,t){let r=await e.repo.profissionaisConfig(e.empresa.id),i=e=>`
    <form class="cartao" data-prof="${n(e.id??``)}" novalidate style="display:flex;flex-direction:column;gap:12px">
      <div class="linha-campos">
        <label class="campo" style="grid-column:span 2"><span>Nome</span><input name="nome" value="${n(e.nome)}" required></label>
        <label class="campo"><span>Apelido (aparece no site)</span><input name="apelido" value="${n(e.apelido)}" placeholder="${n(e.nome.split(` `)[0]||``)}"></label>
        <label class="campo"><span>Ordem na lista</span><input name="ordem" type="number" min="0" max="999" value="${e.ordem}"></label>
      </div>
      <label class="campo"><span>Foto (link, opcional)</span><input name="foto" value="${n(e.fotoUrl)}" placeholder="https://..."></label>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px">
        <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="ativo" ${e.ativo?`checked`:``}> Na equipe (atende e aparece no site)</label>
        <span class="suave" style="font-size:13px">${e.id?`Desmarcar tira do site e da agenda; o histórico fica.`:`Barbeiro novo`}</span>
        <span style="flex:1"></span>
        <button class="bt bt-cheio" type="submit" data-uso="salvar barbeiro">Salvar</button>
      </div>
      <p class="erro-form" role="alert"></p>
    </form>`;t.innerHTML=`
    <section class="tela" aria-labelledby="titulo-tela">
      <div class="cabeca"><div><p class="olho">Equipe</p><h1 id="titulo-tela">Os barbeiros da casa</h1></div>
        <div class="acoes"><button class="bt" type="button" data-novo data-uso="novo barbeiro">＋ Novo barbeiro</button></div></div>
      <p class="suave" style="margin:0">Inclua, renomeie ou tire um barbeiro da equipe. Os horários de cada um você marca na aba <b>Horários</b>.</p>
      <div class="grade-cartoes" data-lista>${r.map(i).join(``)}</div>
    </section>`;let a=n=>n.addEventListener(`submit`,async r=>{r.preventDefault();let i=n.querySelector(`button[type="submit"]`);if(i.disabled)return;i.disabled=!0;let a=new FormData(n),o={id:n.dataset.prof||null,nome:String(a.get(`nome`)??``),apelido:String(a.get(`apelido`)??``),fotoUrl:String(a.get(`foto`)??``),ativo:a.get(`ativo`)===`on`,ordem:Number(a.get(`ordem`))||0};try{await e.repo.salvarProfissional(e.empresa.id,o),z(`Barbeiro salvo.`,{tipo:`ok`}),await nn(e,t)}catch(t){en(e,n.querySelector(`.erro-form`),t),i.disabled=!1}});t.querySelectorAll(`form`).forEach(a),t.querySelector(`[data-novo]`).addEventListener(`click`,()=>{let e=t.querySelector(`[data-lista]`);e.insertAdjacentHTML(`afterbegin`,i({id:null,nome:``,apelido:``,fotoUrl:``,ativo:!0,ordem:r.length+1}));let n=e.querySelector(`form`);a(n),n.querySelector(`[name=nome]`).focus()})}async function rn(e,t){let r=await e.repo.jornadas(e.empresa.id),i=(await e.repo.profissionaisConfig(e.empresa.id)).filter(e=>e.ativo),a=(e,t)=>{let i=r[e]?.find(e=>e.diaSemana===t);return`<div class="dia" data-dia="${t}">
      <label><input type="checkbox" name="trabalha" ${i?`checked`:``}> ${X[t].slice(0,3)}</label>
      <input type="time" name="inicio" value="${n(i?.inicio??`09:00`)}" aria-label="${X[t]} começa">
      <input type="time" name="fim" value="${n(i?.fim??`19:00`)}" aria-label="${X[t]} termina">
      <input class="almoco" type="time" name="ii" value="${n(i?.intervaloInicio??``)}" aria-label="${X[t]} almoço começa">
      <input class="almoco" type="time" name="if" value="${n(i?.intervaloFim??``)}" aria-label="${X[t]} almoço termina">
    </div>`};t.innerHTML=`
    <section class="tela" aria-labelledby="titulo-tela">
      <div class="cabeca"><div><p class="olho">Horários</p><h1 id="titulo-tela">Quando cada barbeiro atende</h1></div></div>
      <p class="suave" style="margin:0">Marque os dias de trabalho, o horário e o almoço (opcional). O site só oferece horários dentro do expediente.
        Quem está na equipe se muda na aba <b>Equipe</b>; folga de um dia, em <a href="#/folgas">Folgas e bloqueios</a>.</p>
      <div class="grade-cartoes grade-equipe">${i.map(e=>`
        <form class="cartao" data-prof="${n(e.id)}" novalidate style="display:flex;flex-direction:column;gap:10px">
          <h2 style="margin:0;font:800 18px var(--font-titulo)">${n(e.apelido)}</h2>
          <p class="so-celular suave" style="margin:0;font-size:13px">Em cada dia: começo e fim; na linha de baixo, o almoço (opcional).</p>
          <div class="semana">
            <div class="dia rotulos"><span>Dia</span><span>Começa</span><span>Termina</span><span class="almoco">Almoço de</span><span class="almoco">até</span></div>
            ${[1,2,3,4,5,6,0].map(t=>a(e.id,t)).join(``)}
          </div>
          <p class="erro-form" role="alert"></p>
          <div style="display:flex;justify-content:flex-end"><button class="bt bt-cheio" type="submit" data-uso="salvar horários">Salvar horários</button></div>
        </form>`).join(``)}</div>
    </section>`,t.querySelectorAll(`form[data-prof]`).forEach(t=>t.addEventListener(`submit`,async n=>{n.preventDefault();let r=[];t.querySelectorAll(`.dia[data-dia]`).forEach(e=>{let t=t=>e.querySelector(`[name="${t}"]`);t(`trabalha`).checked&&r.push({diaSemana:Number(e.dataset.dia),inicio:t(`inicio`).value,fim:t(`fim`).value,intervaloInicio:t(`ii`).value||null,intervaloFim:t(`if`).value||null})});try{await e.repo.salvarJornadas(e.empresa.id,t.dataset.prof,r),t.querySelector(`.erro-form`).textContent=``,z(`Horários salvos.`,{tipo:`ok`})}catch(n){en(e,t.querySelector(`.erro-form`),n)}}))}async function an(e,t){let n=e.empresa;t.innerHTML=`
    <section class="tela" aria-labelledby="titulo-tela">
      <div class="cabeca"><div><p class="olho">Regras</p><h1 id="titulo-tela">Como o cliente agenda pelo site</h1></div></div>
      <form class="cartao" novalidate style="display:flex;flex-direction:column;gap:16px">
        <div class="linha-campos" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">
          <label class="campo"><span>Cancelar pelo site até quantas horas antes</span><input name="cancelar" type="number" min="0" max="168" value="${n.cancelarAteHoras}"></label>
          <label class="campo"><span>Quantos horários futuros cada cliente pode ter</span><input name="max" type="number" min="1" max="20" value="${n.maxAgendamentosFuturos}"></label>
          <label class="campo"><span>Agenda aberta para quantos dias à frente</span><input name="antecedencia" type="number" min="1" max="365" value="${n.antecedenciaMaxDias}"></label>
          <label class="campo"><span>De quanto em quanto tempo começam os horários</span><select name="grade">
            ${[5,10,15,20,30,60].map(e=>`<option value="${e}" ${e===n.intervaloGradeMin?`selected`:``}>a cada ${e} min</option>`).join(``)}</select></label>
        </div>
        <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="primeiro" ${n.primeiroLivre?`checked`:``}>
          Oferecer "Primeiro livre" (o cliente não precisa escolher o barbeiro)</label>
        <p class="erro-form" role="alert"></p>
        <div style="display:flex;justify-content:flex-end"><button class="bt bt-cheio" type="submit" data-uso="salvar regras">Salvar regras</button></div>
      </form>
    </section>`;let r=t.querySelector(`form`);r.addEventListener(`submit`,async t=>{t.preventDefault();let i=new FormData(r),a={cancelarAteHoras:Number(i.get(`cancelar`)),maxAgendamentosFuturos:Number(i.get(`max`)),antecedenciaMaxDias:Number(i.get(`antecedencia`)),intervaloGradeMin:Number(i.get(`grade`)),primeiroLivre:i.get(`primeiro`)===`on`};try{await e.repo.salvarRegras(n.id,a),Object.assign(n,a),r.querySelector(`.erro-form`).textContent=``,z(`Regras salvas. Valem a partir de agora.`,{tipo:`ok`})}catch(t){en(e,r.querySelector(`.erro-form`),t)}})}async function on(e,t){let r=[{id:`servicos`,nome:`Serviços e preços`,fn:tn},{id:`barbeiros`,nome:`Equipe`,fn:nn},{id:`equipe`,nome:`Horários`,fn:rn},{id:`regras`,nome:`Regras`,fn:an}];t.innerHTML=`
    <div class="sub-abas" role="tablist" aria-label="Ajustes da barbearia">
      ${r.map((e,t)=>`<button class="sub-aba" type="button" role="tab" data-aba="${e.id}"
        aria-selected="${t===0}" data-uso="ajustes: ${e.id}">${n(e.nome)}</button>`).join(``)}
    </div>
    <div data-sub></div>`;let i=t.querySelector(`[data-sub]`),a=Array.from(t.querySelectorAll(`[data-aba]`)),o=async t=>{a.forEach(e=>e.setAttribute(`aria-selected`,String(e.dataset.aba===t))),i.innerHTML=``,await r.find(e=>e.id===t).fn(e,i)};a.forEach(e=>e.addEventListener(`click`,()=>void o(e.dataset.aba))),await o(`servicos`)}var sn={nova:`Nova`,em_analise:`Em análise`,aprovada:`Aprovada`,em_execucao:`Em execução`,concluida:`Concluída`,rejeitada:`Não vamos fazer`,depois:`Fica para depois`},cn={ideia:`Ideia`,problema:`Algo não funciona`,duvida:`Dúvida`,urgente:`Urgente`};async function ln(e,t){let{repo:r,empresa:i,sessao:a}=e,o=L(a),s=await r.sugestoes(i.id),c=i.fuso;t.innerHTML=`
    <section class="tela" aria-labelledby="titulo-tela">
      <div class="cabeca"><div><p class="olho">Sugestões</p><h1 id="titulo-tela">${o?`O que a equipe pediu`:`O que você pediu`}</h1></div></div>
      <div class="grade-cartoes" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));align-items:start">
        <div class="cartao"><h2 style="margin:0 0 12px;font:800 18px var(--font-titulo)">Nova sugestão</h2><div data-form></div></div>
        <div class="lista" data-lista>
          ${s.length?s.map(e=>l(e)).join(``):`<div class="vazio">Nenhuma sugestão ainda.</div>`}
          <p class="suave" style="font-size:13px;margin:0">${o?`Você vê as sugestões de todos.`:`Só você e o dono veem as suas sugestões.`}</p>
        </div>
      </div>
    </section>`;function l(e){let t=e.souAutor&&e.resposta&&!e.retorno;return`<article class="cartao sug" data-id="${n(e.id)}">
      <div class="meta"><span class="status ${n(e.status)}">${n(sn[e.status])}</span>
        <span>${n(cn[e.tipo])}</span><span>${n(u(e.criadoEm,c))}</span>
        ${o?`<span>· ${n(e.autorNome)}</span>`:``}${e.tela?`<span>· tela ${n(e.tela)}</span>`:``}${e.origem===`voz`?`<span>· 🎤</span>`:``}</div>
      <div class="texto">${n(e.texto)}</div>
      ${e.anexos.length||e.audioPath?`<div class="anexos" data-anexos></div>`:``}
      ${e.resposta?`<div class="resposta"><strong>Resposta:</strong> ${n(e.resposta)}
        ${e.retorno?`<div class="suave" style="font-size:13px;margin-top:4px">${e.retorno===`ficou_bom`?`👍 Ficou bom`:`↩ Ainda não ficou`}</div>`:``}</div>`:``}
      ${t?`<div class="acoes"><button class="bt bt-p bt-cheio" type="button" data-retorno="ficou_bom" data-uso="retorno ficou bom">Ficou bom</button>
        <button class="bt bt-p" type="button" data-retorno="ainda_nao" data-uso="retorno ainda não">Ainda não ficou</button></div>`:``}
      ${o?`<div><button class="bt bt-p" type="button" data-responder data-uso="responder sugestão">Responder / mudar situação</button></div>`:``}
    </article>`}ct(e,t.querySelector(`[data-form]`),{contexto:()=>({via:`tela-sugestoes`}),enviado:()=>{setTimeout(()=>e.redesenhar(),1500),e.atualizarMenu()}});for(let e of s){let i=t.querySelector(`[data-id="${e.id}"] [data-anexos]`);if(i){for(let t of e.anexos){let e=await r.urlArquivo(t);e&&i.insertAdjacentHTML(`beforeend`,`<a href="${n(e)}" target="_blank" rel="noopener"><img src="${n(e)}" alt="Print anexado"></a>`)}if(e.audioPath){let t=await r.urlArquivo(e.audioPath);t&&i.insertAdjacentHTML(`beforeend`,`<audio controls src="${n(t)}"></audio>`)}}}t.querySelectorAll(`[data-retorno]`).forEach(t=>t.addEventListener(`click`,async()=>{let n=t.closest(`[data-id]`).dataset.id;try{await r.retornoSugestao(n,t.dataset.retorno),z(`Obrigado pelo retorno!`,{tipo:`ok`}),await e.atualizarMenu(),e.redesenhar()}catch(e){z(R(e),{tipo:`erro`})}})),t.querySelectorAll(`[data-responder]`).forEach(t=>t.addEventListener(`click`,()=>{let i=s.find(e=>e.id===t.closest(`[data-id]`).dataset.id),a=B(`<form novalidate><h2>Responder</h2>
      <p class="suave" style="margin:0;white-space:pre-wrap">${n(i.texto)}</p>
      <label class="campo"><span>Situação</span><select name="status">${Object.keys(sn).map(e=>`<option value="${e}" ${e===i.status?`selected`:``}>${sn[e]}</option>`).join(``)}</select></label>
      <label class="campo"><span>Resposta para ${n(i.autorNome)} (aparece na tela de onde saiu a sugestão)</span>
        <textarea name="resposta">${n(i.resposta??``)}</textarea></label>
      <p class="erro-form" role="alert"></p>
      <div class="rodape-janela"><button class="bt" type="button" data-fechar>Voltar</button><button class="bt bt-cheio" type="submit">Salvar</button></div></form>`,`Responder sugestão`),o=a.querySelector(`form`);o.addEventListener(`submit`,async t=>{t.preventDefault();let n=new FormData(o),s=String(n.get(`resposta`)??``);try{await r.responderSugestao(i.id,n.get(`status`),s.trim()===(i.resposta??``)?``:s),a.close(),z(`Resposta salva.`,{tipo:`ok`}),await e.atualizarMenu(),e.redesenhar()}catch(e){o.querySelector(`.erro-form`).textContent=R(e)}})})),s.some(e=>e.souAutor&&e.resposta&&!e.respostaVista)&&(await r.marcarRespostasVistas(i.id),e.atualizarMenu())}var Z=()=>!0,un=[{id:`apresentacao`,nome:()=>`Apresentação`,pode:Z,desenhar:(e,t)=>xt(e,t,()=>$?.abrir({via:`apresentacao`}))},{id:`agenda`,nome:()=>`Agenda geral`,pode:I,desenhar:Zt},{id:`meu-dia`,nome:()=>`Meu dia`,pode:e=>!!e.profissionalId,desenhar:Tt},{id:`clientes`,nome:()=>`Clientes`,pode:Z,desenhar:It},{id:`analise`,nome:()=>`Análise`,pode:I,desenhar:Xt},{id:`folgas`,nome:e=>I(e)?`Folgas e bloqueios`:`Minhas folgas`,pode:Z,desenhar:$t},{id:`ajustes`,nome:()=>`Ajustes da barbearia`,pode:L,desenhar:on},{id:`sugestoes`,nome:()=>`Sugestões`,pode:Z,desenhar:ln}],Q=document.getElementById(`app`),$=null;async function dn(){try{let n=await t(e);if(!n){Q.innerHTML=`<main class="login"><div class="login-caixa"><h1>Barbearia não encontrada</h1><p class="suave">Confira o endereço.</p></div></main>`;return}document.title=`Torre de Controle - ${n.empresa.nome}`;let r=await n.repo.sessao(n.empresa.id);r?await pn(n.repo,n.empresa,r):await fn(n.repo,n.empresa)}catch(e){console.error(e),Q.innerHTML=`<main class="login"><div class="login-caixa"><h1>Não deu certo agora</h1><p class="suave">Tente de novo em instantes.</p></div></main>`}}async function fn(e,t){let i=e.usuariosDeTeste?await e.usuariosDeTeste(t.id):[],a=t.tema.logo_url?`<img src="${n(r(t.tema.logo_url))}" alt="${n(t.nome)}">`:``;Q.innerHTML=`
    ${e.modo===`local`?`<div class="faixa faixa-teste" role="note"><span>Modo de teste: dados só neste navegador. Escolha um perfil para entrar, sem senha.</span></div>`:``}
    <main class="login"><div class="login-caixa">
      ${a}
      <p class="olho">Torre de Controle - ${n(t.nome)}</p>
      <h1>Entrar</h1>
      ${i.length?`<div class="perfis-teste">${i.map(e=>`<button class="bt" type="button" data-email="${n(e.email)}">
          <span>${n(e.nome)}</span><span class="suave">${n(rt[e.papel])}</span></button>`).join(``)}</div>
        <p class="suave" style="margin:0;font-size:14px">Ou entre com o e-mail:</p>`:``}
      <form novalidate style="display:flex;flex-direction:column;gap:12px">
        <label class="campo"><span>E-mail</span><input type="email" name="email" autocomplete="username" required></label>
        ${e.modo===`local`?``:`<label class="campo"><span>Senha</span><input type="password" name="senha" autocomplete="current-password" required></label>`}
        <p class="erro-form" role="alert"></p>
        <button class="bt bt-cheio bt-g" type="submit">Entrar</button>
      </form>
    </div></main>`;let o=async(n,r)=>{try{await e.entrar(n,r);let i=await e.sessao(t.id);if(!i)throw await e.sair(),Error(`fora`);location.hash=``,await pn(e,t,i)}catch(e){Q.querySelector(`.erro-form`).textContent=e.message===`fora`?`Esse e-mail não é da equipe desta barbearia.`:R(e)}};Q.querySelectorAll(`[data-email]`).forEach(e=>e.addEventListener(`click`,()=>void o(e.dataset.email,``)));let s=Q.querySelector(`form`);s.addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(s);o(String(t.get(`email`)??``),String(t.get(`senha`)??``))})}async function pn(e,t,i){let a=await e.vitrine(t.id),s=un.filter(e=>e.pode(i)),c=`torre:${t.slug}:${i.userId}:conhece`,l=()=>localStorage.getItem(c)?i.profissionalId&&!I(i)?`meu-dia`:`agenda`:`apresentacao`;Q.innerHTML=`
    <div class="casca">
      <aside class="lateral" aria-label="Menu">
        <div class="marca">${t.tema.logo_url?`<img src="${n(r(t.tema.logo_url))}" alt="${n(t.nome)}">`:`<strong>${n(t.nome)}</strong>`}<span>Torre de Controle - ${n(t.nome)}</span></div>
        <nav class="menu">${s.map(e=>`<a href="#/${e.id}" data-rota="${e.id}"><span>${n(e.nome(i))}</span><span data-contador></span></a>`).join(``)}
          <a class="externo" href="${r(`/`)}?b=${n(t.slug)}" target="_blank" rel="noopener" data-uso="ver o site"><span>Ver o site ↗</span></a></nav>
        <div class="quem"><span class="avatar">${n(o(i.nome))}</span>
          <div style="flex:1;min-width:0"><div class="nome">${n(i.nome)}</div><small>${n(rt[i.papel])}</small></div>
          <button class="bt bt-p" type="button" data-sair>Sair</button></div>
      </aside>
      <div class="conteudo">
        <header class="topo-movel"><button class="bt bt-p" type="button" data-abrir-menu aria-label="Abrir menu">☰ Menu</button>
          <span>Torre de Controle - ${n(t.nome)}</span><span class="avatar" aria-hidden="true">${n(o(i.nome))}</span></header>
        <div data-faixas>${e.modo===`local`?`<div class="faixa faixa-teste" role="note"><span>Modo de teste: os dados ficam só neste navegador.</span></div>`:``}</div>
        <main data-tela></main>
      </div>
    </div>`;let u=Q.querySelector(`.casca`),d=Q.querySelector(`[data-tela]`),f=null,p=[],m={repo:e,empresa:t,sessao:i,vitrine:a,rota:``,ir:e=>{location.hash=`#/${e}`},redesenhar:()=>void h(),atualizarMenu:async()=>{try{p=await e.sugestoes(t.id)}catch{return}let n=L(i)?p.filter(e=>e.status===`nova`).length:p.filter(e=>e.souAutor&&e.resposta&&!e.respostaVista).length,r=Q.querySelector(`[data-rota="sugestoes"] [data-contador]`);r&&(r.className=n?`contador`:``,r.textContent=n?String(n):``,r.setAttribute(`aria-label`,n?L(i)?`${n} sugestões novas`:`${n} respostas novas`:``))},avisar:(e,t)=>{e===`desfez`?$?.desfez():$?.aviso(t)}};$=new mt(()=>m);async function h(){let e=location.hash.replace(/^#\/?/,``).split(`?`)[0]||l(),t=s.find(t=>t.id===e)??s.find(e=>e.id===l());location.hash!==`#/${t.id}`&&history.replaceState(null,``,`#/${t.id}`),t.id===`apresentacao`&&localStorage.setItem(c,`1`);let r=m.rota!==t.id;m.rota=t.id,Q.querySelectorAll(`[data-rota]`).forEach(e=>e.toggleAttribute(`aria-current`,e.dataset.rota===t.id)),Q.querySelectorAll(`[aria-current]`).forEach(e=>e.setAttribute(`aria-current`,`page`)),u.classList.remove(`menu-aberto`),r&&$?.tela(t.id),f?.(),f=null;let i=r?0:scrollY;try{f=await t.desenhar(m,d)||null}catch(e){d.innerHTML=`<section class="tela"><div class="vazio">${n(R(e))}</div></section>`}scrollTo(0,i),g()}function g(){let t=p.find(e=>e.souAutor&&e.resposta&&!e.retorno&&e.tela===m.rota),r=d.querySelector(`.tela`);if(!t||!r)return;let i=document.createElement(`div`);i.className=`retorno-tela`,i.innerHTML=`<div><strong>Sua sugestão foi respondida.</strong> <span class="suave">"${n(t.texto.slice(0,120))}"</span>
      <div style="margin-top:4px">${n(t.resposta)}</div></div>
      <div class="acoes"><button class="bt bt-p bt-cheio" type="button" data-r="ficou_bom" data-uso="retorno ficou bom">Ficou bom</button>
      <button class="bt bt-p" type="button" data-r="ainda_nao" data-uso="retorno ainda não">Ainda não ficou</button></div>`,i.querySelectorAll(`[data-r]`).forEach(n=>n.addEventListener(`click`,async()=>{try{await e.retornoSugestao(t.id,n.dataset.r),i.remove(),z(n.dataset.r===`ficou_bom`?`Que bom! Obrigado.`:`Anotado: vamos olhar de novo.`,{tipo:`ok`}),await m.atualizarMenu()}catch(e){z(R(e),{tipo:`erro`})}})),r.prepend(i)}Q.querySelector(`[data-sair]`).addEventListener(`click`,async()=>{await e.sair(),location.hash=``,location.reload()}),Q.querySelector(`[data-abrir-menu]`).addEventListener(`click`,()=>u.classList.add(`menu-aberto`)),u.addEventListener(`click`,e=>{u.classList.contains(`menu-aberto`)&&!e.target.closest(`.lateral, [data-abrir-menu]`)&&u.classList.remove(`menu-aberto`)}),addEventListener(`hashchange`,()=>void h()),_t(Q.querySelector(`[data-faixas]`)),await m.atualizarMenu(),await h(),yt()}dn();