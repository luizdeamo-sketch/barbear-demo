import{r as e,t}from"./empresa-Cgt98nuO.js";import{i as n,n as r,o as i,r as a,t as o}from"./site-CR9cCvDR.js";import{i as s,o as c}from"./formato-ClyQNTNB.js";var l=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;function u(e){let n=t(e);return n?`url('${encodeURI(n).replace(/'/g,`%27`).replace(/"/g,`%22`)}')`:`none`}function d(e){return!!e&&(/^https:\/\/www\.google\.com\/maps\/embed\?/.test(e)||/^https:\/\/www\.google\.com\/maps\?[^"']*output=embed/.test(e))}a(async({repo:a,empresa:f},p)=>{let m=await a.vitrine(f.id),h=f.capa;document.title=h.titulo?`${f.nome} · ${h.titulo}`:f.nome;let g=f.tema.fotos??{},_=h.instagram?.replace(/^@/,``);p.innerHTML=`
  ${r()}
  ${o(f,{menu:!0})}
  <main>
    <section class="heroi" style="background-image:linear-gradient(90deg, color-mix(in srgb, var(--fundo-0) 92%, transparent) 0%, color-mix(in srgb, var(--fundo-0) 72%, transparent) 45%, color-mix(in srgb, var(--fundo-0) 25%, transparent) 100%), ${u(g.capa)}">
      <div class="heroi-conteudo"><div class="heroi-texto">
        ${h.rotulo?`<p class="rotulo">${e(h.rotulo)}</p>`:``}
        <h1>${e(h.titulo??f.nome)}</h1>
        ${h.hashtag?`<p class="hashtag">${e(h.hashtag)}</p>`:``}
        ${h.chamada?`<p class="chamada">${e(h.chamada)}</p>`:``}
        <div class="heroi-botoes">
          <a class="botao botao-g" href="${n(`/agendar/`)}">Agendar horário ${l}</a>
          <a class="botao botao-g botao-contorno" href="${n(`/conta/`)}">Já marquei um horário</a>
        </div>
      </div></div>
    </section>

    <div class="vantagens">
      <span>Agende em 1 minuto, pelo celular</span>
      <span>Sem baixar nada, só pelo site</span>
      <span>Escolha o seu barbeiro</span>
      <span>Cancele sozinho até ${f.cancelarAteHoras} h antes</span>
    </div>

    <section id="servicos" class="secao">
      <p class="rotulo">Serviços</p>
      <h2>${e(h.servicos_titulo??`Serviços e preços`)}</h2>
      ${f.tema.ornamento_url?`<img class="ornamento" src="${e(t(f.tema.ornamento_url))}" alt="">`:``}
      <div class="grade">
        ${m.servicos.map(t=>`
          <a class="cartao servico" href="${n(`/agendar/`,{s:t.id})}">
            <span class="nome">${e(t.nome)}</span>
            <span class="suave">${e(t.descricao)} ${t.duracaoMin} min.</span>
            <span class="preco">${c(t.precoCentavos)}</span>
          </a>`).join(``)}
      </div>
    </section>

    ${h.cortes?.length?`
    <section id="cortes" class="secao">
      <p class="rotulo">${e(h.cortes_titulo??`Tipos de corte`)}</p>
      <h2>Escolha o visual</h2>
      ${h.cortes_frase?`<p class="secao-frase">${e(h.cortes_frase)}</p>`:``}
      <div class="cortes">
        ${h.cortes.map(t=>`
          <a class="corte" href="${n(`/agendar/`,t.servico_id?{s:t.servico_id}:void 0)}">
            <div class="corte-foto" style="background-image:${u(t.foto_url)}" role="img" aria-label="${e(t.nome)}"></div>
            <div class="corte-info">
              <span class="nome">${e(t.nome)}</span>
              ${t.descricao?`<span class="suave">${e(t.descricao)}</span>`:``}
              <span class="corte-cta">Agendar ${l}</span>
            </div>
          </a>`).join(``)}
      </div>
      ${h.catalogo?.cabelos?.length?`<div style="margin-top:var(--espaco-8)"><a class="botao botao-g" href="${n(`/visual/`)}">Montar meu visual ${l}</a></div>`:``}
    </section>`:``}

    <section id="equipe" class="secao secao-escura pontos">
      <p class="rotulo">Equipe</p>
      <h2>Escolha o seu barbeiro</h2>
      <div class="grade">
        ${m.profissionais.map(t=>`
          <div class="cartao barbeiro">
            <div class="foto" ${t.fotoUrl?`style="background-image:${u(t.fotoUrl)}" role="img" aria-label="${e(t.apelido)}"`:`aria-hidden="true"`}>${t.fotoUrl?``:e(s(t.apelido))}</div>
            <div class="info">
              <span class="nome">${e(t.apelido)}</span>
              <span class="suave">Barbeiro</span>
              <a href="${n(`/agendar/`,{p:t.id})}">Agendar com ${e(t.apelido)} →</a>
            </div>
          </div>`).join(``)}
      </div>
    </section>

    ${h.sobre_titulo||h.sobre_texto?`
    <section id="sobre" class="secao sobre">
      ${g.sobre?`<div class="sobre-foto" style="background-image:${u(g.sobre)}" role="img" aria-label="Ambiente da barbearia"></div>`:``}
      <div class="sobre-texto">
        <p class="rotulo">Sobre</p>
        <h2 style="margin-bottom:var(--espaco-2)">${e(h.sobre_titulo??f.nome)}</h2>
        ${h.sobre_frase?`<p class="sobre-frase">${e(h.sobre_frase)}</p>`:``}
        ${h.sobre_texto?`<p class="suave" style="font-size:17px;line-height:27px">${e(h.sobre_texto)}</p>`:``}
        ${h.mimos?.length?`<div class="mimos">${h.mimos.map(t=>`<span>${e(t)}</span>`).join(``)}</div>`:``}
      </div>
    </section>`:``}

    <section id="local" class="secao secao-escura">
      <div class="local">
        <div>
          <p class="rotulo">Como chegar</p>
          <h2>Te esperamos</h2>
          <dl>
            ${h.endereco?`<dt>Endereço</dt><dd>${e(h.endereco)}</dd>`:``}
            ${h.horario_texto?`<dt>Horário</dt><dd>${e(h.horario_texto)}</dd>`:``}
            ${h.telefone?`<dt>Telefone</dt><dd><a href="tel:${e(h.telefone_link??h.telefone)}">${e(h.telefone)}</a></dd>`:``}
            ${h.whatsapp?`<dt>WhatsApp</dt><dd><a href="https://wa.me/${e(h.whatsapp.replace(/\D/g,``))}">Chamar no WhatsApp</a></dd>`:``}
            ${_?`<dt>Instagram</dt><dd><a href="https://www.instagram.com/${e(_)}/" rel="noopener">@${e(_)}</a></dd>`:``}
          </dl>
          <a class="botao botao-g" href="${n(`/agendar/`)}">Agendar horário</a>
        </div>
        ${d(h.mapa_url)?`<iframe class="mapa" src="${e(h.mapa_url)}" title="Mapa" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`:``}
      </div>
    </section>
  </main>
  ${i(f)}`});