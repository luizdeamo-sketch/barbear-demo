import{n as e,r as t,t as n}from"./empresa-BL8k56l7.js";function r(e,t={}){let r=new URLSearchParams(location.search).get(`b`),i=new URLSearchParams;r&&i.set(`b`,r);for(let[e,n]of Object.entries(t))n&&i.set(e,n);let a=i.toString();return`${n(e)}${a?`?${a}`:``}`}function i(e,r=28){return e.tema.logo_url?`<img src="${t(n(e.tema.logo_url))}" alt="${t(e.nome)}" style="height:${r}px;width:auto">`:`<span class="marca-texto">${t(e.nome)}</span>`}function a(e,t={}){return`
  <header class="topo">
    <a class="topo-logo" href="${r(`/`)}" aria-label="Início">${i(e)}</a>
    ${t.menu?`<nav class="topo-menu" aria-label="Seções">
      <a href="#servicos">Serviços</a>${e.capa.catalogo?.cabelos?.length?`<a href="${r(`/visual/`)}">Monte seu visual</a>`:e.capa.cortes?.length?`<a href="#cortes">Cortes</a>`:``}<a href="#equipe">Equipe</a><a href="#sobre">Sobre</a><a href="#local">Como chegar</a>
    </nav>`:`<span class="topo-espaco"></span>`}
    <div class="topo-acoes">
      <a class="botao botao-contorno botao-p" href="${r(`/conta/`)}">Meus horários</a>
      <a class="botao botao-p" href="${r(`/agendar/`)}">Agendar horário</a>
    </div>
  </header>`}function o(e){return`
  <footer class="rodape">
    ${i(e,22)}
    <span>© ${new Date().getFullYear()} ${t(e.nome)}${e.capa.endereco?` · ${t(e.capa.endereco)}`:``}</span>
    <span class="rodape-links">
      <a href="${r(`/termos/`)}">Termos de uso</a>
      <a href="${r(`/termos/`,{secao:`privacidade`})}">Privacidade</a>
      <a href="${r(`/torre/`)}">Entrar (equipe)</a>
    </span>
    <span class="rodape-plataforma">Agenda online por Capacity Case</span>
  </footer>`}async function s(t){let n=document.getElementById(`app`);try{let r=await e();if(!r){n.innerHTML=`<main class="aviso-pagina"><h1>Barbearia não encontrada</h1><p>Confira o endereço.</p></main>`;return}r.repo.modo===`local`&&(document.body.dataset.modoTeste=`sim`),await t(r,n)}catch(e){console.error(e),n.innerHTML=`<main class="aviso-pagina"><h1>Não deu certo agora</h1><p>Tente de novo em instantes.</p></main>`}}function c(){return document.body.dataset.modoTeste?`<div class="faixa-teste" role="note">Modo de teste: os horários ficam só neste navegador e nenhum e-mail sai.</div>`:``}export{i as a,r as i,c as n,o,s as r,a as t};