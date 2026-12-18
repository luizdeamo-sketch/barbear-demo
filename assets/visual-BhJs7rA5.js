import{r as e,t}from"./empresa-BL8k56l7.js";import{i as n,n as r,o as i,r as a,t as o}from"./site-RWWOcI1M.js";import{o as s}from"./formato-ClyQNTNB.js";var c=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;function l(e){let n=t(e);return n?`url('${encodeURI(n).replace(/'/g,`%27`).replace(/"/g,`%22`)}')`:`none`}function u(t,n){return`
    <button type="button" class="visual-card" data-tipo="${n}" data-id="${e(t.id)}" aria-pressed="false">
      <div class="visual-foto" style="background-image:${l(t.foto_url)}" role="img" aria-label="${e(t.nome)}"></div>
      <span class="visual-check" aria-hidden="true">✓</span>
      <div class="visual-info">
        <span class="nome">${e(t.nome)}</span>
        ${t.descricao?`<span class="suave">${e(t.descricao)}</span>`:``}
      </div>
    </button>`}a(async({repo:t,empresa:a},l)=>{document.title=`Monte seu visual · ${a.nome}`;let d=a.capa.catalogo,f=d?.cabelos??[],p=d?.barbas??[];if(!f.length&&!p.length){l.innerHTML=`${r()}${o(a)}
      <main class="visual">
        <section class="visual-topo">
          <h1>Monte seu visual</h1>
          <p class="secao-frase">O catálogo ainda não foi montado. Você já pode agendar o seu horário.</p>
          <a class="botao botao-g" href="${n(`/agendar/`)}">Agendar horário ${c}</a>
        </section>
      </main>${i(a)}`;return}let m=(await t.vitrine(a.id)).servicos,h=e=>e?m.find(t=>t.id===e):void 0;l.innerHTML=`
    ${r()}
    ${o(a)}
    <main class="visual">
      <section class="visual-topo">
        <p class="rotulo">Catálogo</p>
        <h1>Monte seu visual</h1>
        <p class="secao-frase">Escolha o corte e, se quiser, a barba. A gente já leva o combo para o agendamento.</p>
      </section>

      <section class="secao visual-secao">
        <h2>Cabelo</h2>
        <div class="visual-grade">${f.map(e=>u(e,`cabelo`)).join(``)}</div>
      </section>

      ${p.length?`
      <section class="secao visual-secao secao-escura">
        <h2>Barba <span class="visual-opcional">(opcional)</span></h2>
        <div class="visual-grade">${p.map(e=>u(e,`barba`)).join(``)}</div>
      </section>`:``}

      <div class="visual-espaco"></div>
    </main>

    <div class="resumo-visual" id="resumo" hidden>
      <div class="resumo-conteudo">
        <div class="resumo-texto" id="resumo-texto"></div>
        <a class="botao botao-g" id="resumo-botao" href="${n(`/agendar/`)}">Agendar esse visual ${c}</a>
      </div>
    </div>

    ${i(a)}`;let g=null,_=null,v=l.querySelector(`#resumo`),y=l.querySelector(`#resumo-texto`),b=l.querySelector(`#resumo-botao`);function x(){let e=f.find(e=>e.id===g),t=p.find(e=>e.id===_);return e&&t?{servicoId:d?.servico_combo_id,nomes:[e.nome,t.nome],tipo:`Cabelo + barba`}:e?{servicoId:d?.servico_cabelo_id,nomes:[e.nome],tipo:`Cabelo`}:t?{servicoId:d?.servico_barba_id,nomes:[t.nome],tipo:`Barba`}:null}function S(){let t=x();if(!t){v.hidden=!0;return}let r=h(t.servicoId),i=`${e(t.tipo)}${r?` · ${s(r.precoCentavos)}`:``}`;y.innerHTML=`
      <span class="resumo-rotulo">Seu visual</span>
      <strong>${t.nomes.map(e).join(` + `)}</strong>
      <span class="suave">${i}</span>`,b.href=n(`/agendar/`,{s:t.servicoId??void 0,cabelo:g??void 0,barba:_??void 0}),v.hidden=!1}l.querySelectorAll(`.visual-card`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.tipo===`barba`?`barba`:`cabelo`,n=e.dataset.id??``;t===`cabelo`?g=g===n?null:n:_=_===n?null:n;let r=t===`cabelo`?g:_;l.querySelectorAll(`.visual-card[data-tipo="${t}"]`).forEach(e=>{let t=e.dataset.id===r;e.classList.toggle(`sel`,t),e.setAttribute(`aria-pressed`,String(t))}),S()})})});