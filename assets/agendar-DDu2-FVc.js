import{r as e,t}from"./empresa-DG4Mokt3.js";import{a as n,i as r,n as i,r as a}from"./site-CNzJk20B.js";import{a as o,c as s,i as c,o as l,r as u,s as d}from"./formato-ClyQNTNB.js";import{a as f,n as p}from"./tempo-Ct2cOiQp.js";import{a as ee,i as m,n as te,r as ne}from"./aparelho-lt-jac5X.js";import{t as h}from"./repositorio-DYQcpboY.js";function g(e){return new Date(e).toISOString().replace(/[-:]/g,``).replace(/\.\d{3}/,``)}function _(e){return e.replace(/\\/g,`\\\\`).replace(/\n/g,`\\n`).replace(/[,;]/g,e=>`\\${e}`)}function v(e){return[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//Capacity Case//Torre Barbearia//PT-BR`,`CALSCALE:GREGORIAN`,`BEGIN:VEVENT`,`UID:${e.id}@torre-barbearia`,`DTSTAMP:${g(new Date().toISOString())}`,`DTSTART:${g(e.inicio)}`,`DTEND:${g(e.fim)}`,`SUMMARY:${_(e.titulo)}`,e.local?`LOCATION:${_(e.local)}`:``,e.descricao?`DESCRIPTION:${_(e.descricao)}`:``,`BEGIN:VALARM`,`TRIGGER:-PT2H`,`ACTION:DISPLAY`,`DESCRIPTION:${_(e.titulo)}`,`END:VALARM`,`END:VEVENT`,`END:VCALENDAR`].filter(Boolean).join(`\r
`)}function y(e,t){let n=URL.createObjectURL(new Blob([t],{type:`text/calendar;charset=utf-8`})),r=Object.assign(document.createElement(`a`),{href:n,download:e});document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}var b=`v1-2026-12`,re=14,x=``,ie=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,S=`<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;a(async({repo:a,empresa:g},_)=>{document.title=`Agendar · ${g.nome}`;let C=await a.vitrine(g.id),w=p(new Date,g.fuso),T=Array.from({length:Math.min(re,g.antecedenciaMaxDias)},(e,t)=>f(w,t)),E=new URLSearchParams(location.search),D=m(g.slug),O=null,k=ee(g.slug);if(k.length){let e=(await Promise.all(k.map(e=>a.agendamentoPorToken(e)))).filter(e=>!!e).sort((e,t)=>t.inicio.localeCompare(e.inicio))[0];e&&C.servicos.some(t=>t.id===e.servicoId)&&C.profissionais.some(t=>t.id===e.profissionalId)&&(O={servicoId:e.servicoId,profId:e.profissionalId,servico:e.servico,profissional:e.profissional})}let A={passo:1,servicoId:null,profId:null,dia:w,horario:null,horarios:null,proximo:null,erro:``,aviso:``,enviando:!1,criado:null},j=crypto.randomUUID(),M=null,N=null,P=E.get(`s`),F=E.get(`p`);P&&C.servicos.some(e=>e.id===P)&&(A.servicoId=P,A.passo=2),F&&C.profissionais.some(e=>e.id===F)&&(A.profId=F),A.passo===2&&A.profId!==null&&(A.passo=3);let I=(e,t)=>t?e?.find(e=>e.id===t)?.nome??null:null,L=g.capa.catalogo,R=[I(L?.cabelos,E.get(`cabelo`)),I(L?.barbas,E.get(`barba`))].filter(Boolean).join(` + `),z=()=>C.servicos.find(e=>e.id===A.servicoId),B=e=>C.profissionais.find(t=>t.id===e),V=()=>C.profissionais.filter(e=>!A.servicoId||e.servicos.includes(A.servicoId)),H=e=>e>=60?`${Math.floor(e/60)}h${e%60?String(e%60).padStart(2,`0`):``}`:`${e} min`,ae=(e,t)=>new Date(new Date(e).getTime()+t*6e4).toISOString();async function U(){A.horarios=null,A.proximo=null,Z();let e=A.servicoId,t=A.profId||null,n=await a.horariosLivres(g.id,e,A.dia,t);if(e===A.servicoId&&t===(A.profId||null)){if(A.horarios=n,!n.length)for(let n of T.filter(e=>e>A.dia)){let r=await a.horariosLivres(g.id,e,n,t);if(r[0]){A.proximo=r[0];break}}Z()}}async function W(){A.profId=x,A.horario=null,A.horarios=null,A.aviso=``,A.passo=3,Z(),window.scrollTo({top:0});let e=A.servicoId;for(let t of T){let n=await a.horariosLivres(g.id,e,t,null);if(A.servicoId!==e)return;if(n[0]){A.dia=t,A.horarios=n,A.horario=n[0],G(4);return}}A.horarios=[],A.proximo=null,G(3)}function G(e){A.passo===4&&e!==4&&oe(),A.passo=e,A.erro=``,e===3&&A.horarios===null&&U(),e===4&&q(),Z(),window.scrollTo({top:0})}function K(){N!==null&&(clearInterval(N),N=null)}async function q(){K(),M=null;let e=A.horario;if(e)try{let t=await a.segurarHorario(g.id,A.servicoId,e.profissionalId,e.inicio,j);if(A.passo!==4||A.horario?.inicio!==e.inicio)return;M=new Date(t.expiraEm).getTime(),N=window.setInterval(J,1e3),J()}catch(e){if(A.passo!==4)return;let t=e instanceof h?e.message:`Esse horário não está mais livre. Escolha outro.`;A.horario=null,A.horarios=null,M=null,G(3),A.aviso=t,Z()}}async function oe(){K();let e=M!==null;if(M=null,e)try{await a.liberarHorario(g.id,j)}catch{}}function J(){if(A.passo!==4||M===null){K();return}let e=Math.round((M-Date.now())/1e3);if(e<=0){K(),A.horario=null,A.horarios=null,M=null,G(3),A.aviso=`O tempo para segurar este horário acabou. Escolha de novo, por favor.`,Z();return}let t=_.querySelector(`#segurando`);t&&(t.textContent=`⏳ Seguramos este horário para você por mais ${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}.`)}function Y(){return{1:!!A.servicoId,2:A.profId!==null,3:!!A.horario,4:!A.enviando,5:!1}[A.passo]}function se(){return`
      <h1>Qual serviço?</h1>
      <p class="sub">Bora marcar. Escolha um.</p>
      ${O?`
        <button class="opcao opcao-repetir" data-repetir="1">
          <span class="avatar avatar-destaque" aria-hidden="true">↻</span>
          <span class="meio"><span class="nome">Repetir o último</span><span class="det">${e(O.servico)} com ${e(O.profissional)}</span></span>
        </button>
        <p class="ou" aria-hidden="true">ou escolha</p>`:``}
      <div class="opcoes">
        ${C.servicos.map(t=>`
          <button class="opcao opcao-servico" data-servico="${t.id}" aria-pressed="${A.servicoId===t.id}">
            <span class="meio"><span class="nome">${e(t.nome)}</span>${t.descricao?`<span class="det">${e(t.descricao)}</span>`:``}</span>
            <span class="lado"><span class="preco">${l(t.precoCentavos)}</span><span class="dur">${t.duracaoMin} min</span></span>
          </button>`).join(``)}
      </div>`}function ce(){let n=V();return`
      <h1>Com quem?</h1>
      <p class="sub">Escolha o barbeiro ou deixe com quem estiver livre.</p>
      <div class="opcoes opcoes-barbeiro">
        ${g.primeiroLivre?`
          <button class="opcao opcao-sugerida" data-prof="${x}" aria-pressed="${A.profId===x}">
            <span class="avatar avatar-destaque" aria-hidden="true">★</span>
            <span class="meio"><span class="nome">Primeiro livre</span><span class="det">o mais rápido</span></span>
          </button>
          <button class="opcao opcao-sugerida" data-proximo-livre="1">
            <span class="avatar avatar-destaque" aria-hidden="true">⚡</span>
            <span class="meio"><span class="nome">O quanto antes</span><span class="det">já marca o próximo livre</span></span>
          </button>`:``}
        ${n.map(n=>`
          <button class="opcao opcao-barbeiro" data-prof="${n.id}" aria-pressed="${A.profId===n.id}">
            <span class="avatar" aria-hidden="true" ${n.fotoUrl?`style="background-image:url('${e(t(n.fotoUrl))}')"`:``}>${n.fotoUrl?``:e(c(n.apelido))}</span>
            <span class="nome">${e(n.apelido)}</span><span class="det">Barbeiro</span>
          </button>`).join(``)}
      </div>`}function le(){let t;if(A.horarios===null)t=`<p class="suave" aria-live="polite">Procurando horários…</p>`;else if(!A.horarios.length)t=`<div class="vazio" aria-live="polite">
        <p style="margin:0 0 12px">Sem horário livre neste dia${A.profId?` com ${e(B(A.profId)?.apelido)}`:``}.</p>
        ${A.proximo?`<button class="botao" data-proximo="1">Próximo livre: ${e(d(A.proximo.inicio,g.fuso))}</button>`:`<p class="suave" style="margin:0">Nos próximos dias também está cheio. ${A.profId?`Tente com outro barbeiro.`:`Fale com a barbearia.`}</p>`}
      </div>`;else{let e=e=>`<button class="hora" data-inicio="${e.inicio}" aria-pressed="${A.horario?.inicio===e.inicio}">${u(e.inicio,g.fuso)}</button>`,n=[[`Manhã`,[]],[`Tarde`,[]],[`Noite`,[]]];for(let e of A.horarios){let t=Number(u(e.inicio,g.fuso).slice(0,2));n[t<12?0:t<18?1:2][1].push(e)}t=`<div class="periodos">${n.filter(([,e])=>e.length).map(([t,n])=>`
        <div class="periodo"><p class="periodo-tit">${t}<span class="periodo-qtd">${n.length}</span></p>
          <div class="horas">${n.map(e).join(``)}</div></div>`).join(``)}</div>`}return`
      <h1>Quando?</h1>
      <p class="sub">${A.profId?`Horários de ${e(B(A.profId)?.apelido)}.`:`Horários de toda a equipe.`}${z()?` Cada horário reserva ${e(H(z().duracaoMin))}.`:``}</p>
      <div class="dias-env"><div class="dias" role="group" aria-label="Dia">
        ${T.map(e=>{let t=s(e);return`<button class="dia" data-dia="${e}" aria-pressed="${A.dia===e}" aria-label="${t.sem} ${t.num}/${t.mes}">
            <span class="sem">${e===w?`hoje`:t.sem}</span><span class="num">${t.num}</span></button>`}).join(``)}
      </div></div>
      ${A.aviso?`<p class="erro" role="alert" style="margin:0 0 16px">${e(A.aviso)}</p>`:``}
      ${t}`}function X(n,r,i){let a=B(r.profissionalId);return`
      <div class="cartao bilhete">
        <div class="bilhete-cab">
          <span class="avatar" aria-hidden="true" ${a?.fotoUrl?`style="background-image:url('${e(t(a.fotoUrl))}')"`:``}>${a?.fotoUrl?``:e(c(a?.apelido??``))}</span>
          <span class="bilhete-quem"><span class="bilhete-serv">${e(n.nome)}</span>
            <span class="bilhete-prof">com ${e(a?.apelido??``)}${i?` · primeiro livre`:``}</span></span>
          <span class="bilhete-preco">${l(n.precoCentavos)}</span>
        </div>
        <div class="bilhete-quando"><span class="bilhete-rotulo">Seu horário</span>${e(d(r.inicio,g.fuso))}
          <span class="bilhete-dur">Reserva de ${e(H(n.duracaoMin))} · termina ${e(u(ae(r.inicio,n.duracaoMin),g.fuso))}</span></div>
        ${R?`<div class="bilhete-quando"><span class="bilhete-rotulo">Seu visual</span>${e(R)}</div>`:``}
      </div>`}function ue(){let t=z(),n=D,i=!n?.aceite;return`
      <h1>Confere e confirma</h1>
      <p class="sub">Falta só dizer quem é você.</p>
      ${X(t,A.horario,A.profId===x)}
      <p class="segurando" id="segurando" aria-live="polite"></p>
      <form id="cadastro" class="formulario" novalidate>
        <div class="campo"><label for="nome">Seu nome</label>
          <input id="nome" name="nome" autocomplete="name" placeholder="Como te chamamos" value="${e(n?.nome)}" required></div>
        <div class="campo"><label for="cel">Celular (WhatsApp)</label>
          <input id="cel" name="cel" inputmode="tel" autocomplete="tel-national" placeholder="(11) 90000-0000" value="${e(n?.celular)}" required></div>
        <div class="campo"><label for="email">E-mail</label>
          <input id="email" name="email" type="email" autocomplete="email" placeholder="para a confirmação" value="${e(n?.email)}" required></div>
      </form>
      ${i?`<label class="marcar"><input type="checkbox" id="aceite"> <span>Li e aceito os <a href="${r(`/termos/`)}" target="_blank">termos de uso</a> e a <a href="${r(`/termos/`,{secao:`privacidade`})}" target="_blank">política de privacidade</a>.</span></label>`:``}
      <label class="marcar"><input type="checkbox" id="marketing"> <span>Quero receber novidades e promoções da ${e(g.nome)} (opcional).</span></label>
      <label class="marcar"><input type="checkbox" id="lembrar" ${n?`checked`:``}> <span>Lembrar meus dados neste aparelho.</span></label>
      <p class="nota">Pode cancelar ou remarcar até ${g.cancelarAteHoras} horas antes, pelo link do e-mail.</p>
      <p class="erro" id="erro" role="alert">${e(A.erro)}</p>`}function de(){let t=A.criado;return`
      <div class="pronto">
        <span class="check">${S}</span>
        <h1>Horário confirmado</h1>
        ${X(z(),t,!1)}
        <p class="dica">Chegue uns 5 minutos antes. ${a.modo===`local`?`Modo de teste: o e-mail não sai, mas dá para ver como ele chega.`:`Mandamos a confirmação para o seu e-mail, com o link para cancelar.`}</p>
        <div class="acoes">
          <button class="botao botao-contorno" data-acao="ics">Pôr na minha agenda</button>
          ${g.capa.whatsapp?`<a class="botao botao-contorno" href="https://wa.me/${e(g.capa.whatsapp.replace(/\D/g,``))}" rel="noopener">Chamar no WhatsApp</a>`:``}
          ${a.modo===`local`?`<button class="botao botao-contorno" data-acao="email">Ver o e-mail de confirmação</button>`:``}
          <a class="botao botao-texto" href="${r(`/conta/`)}">Ver meus horários</a>
        </div>
      </div>`}function Z(){let t=z(),a=A.passo,s=[t?.nome,A.profId===null?null:A.profId?B(A.profId)?.apelido:`Primeiro livre`,A.horario?d(A.horario.inicio,g.fuso):null].filter(Boolean).join(` · `),c={1:se,2:ce,3:le,4:ue,5:de}[a](),u=a===4?Q():null;_.innerHTML=`
      ${i()}
      <div class="pagina-fluxo">
        <div class="fluxo-topo">
          <button class="icone" data-acao="voltar" aria-label="${a===1||a===5?`Voltar para o início`:`Voltar`}">${ie}</button>
          <a href="${r(`/`)}" style="display:flex">${n(g,20)}</a>
          <span class="passo">${a<5?`Passo ${a} de 4`:`Pronto`}</span>
        </div>
        <div class="progresso" aria-hidden="true"><div style="width:${Math.min(a,4)*25}%"></div></div>
        <main class="fluxo-corpo">${c}</main>
        ${a<5?`
        <div class="barra">
          <div class="info"><span class="escolhas">${e(s||`Nada escolhido ainda`)}</span>
            <span class="total">${t?l(t.precoCentavos):``}</span></div>
          <button class="botao" data-acao="avancar" ${Y()?``:`disabled`}>${a===4?A.enviando?`Confirmando…`:`Confirmar`:`Continuar`}</button>
        </div>`:``}
      </div>`,u&&fe(u);let f=_.querySelector(`#cel`);f?.addEventListener(`input`,()=>{f.value=o(f.value)}),f&&f.value&&(f.value=o(f.value)),a===4&&J()}function Q(){let e=e=>_.querySelector(`#${e}`);return e(`nome`)?{nome:e(`nome`).value,cel:e(`cel`).value,email:e(`email`).value,aceite:e(`aceite`)?.checked??!0,marketing:e(`marketing`).checked,lembrar:e(`lembrar`).checked}:null}function fe(e){let t=e=>_.querySelector(`#${e}`);t(`nome`).value=e.nome,t(`cel`).value=e.cel,t(`email`).value=e.email,t(`aceite`)&&(t(`aceite`).checked=e.aceite),t(`marketing`).checked=e.marketing,t(`lembrar`).checked=e.lembrar}function pe(e){let t={NOME_INVALIDO:`nome`,CELULAR_INVALIDO:`cel`,EMAIL_INVALIDO:`email`}[e];if(!t)return;let n=_.querySelector(`#${t}`);n?.setAttribute(`aria-invalid`,`true`),n?.focus({preventScroll:!0})}async function me(){let e=Q(),t=_.querySelector(`#erro`);if(_.querySelectorAll(`[aria-invalid]`).forEach(e=>e.removeAttribute(`aria-invalid`)),!e.aceite)t.textContent=`Para marcar, aceite os termos de uso e a política de privacidade.`,_.querySelector(`#aceite`)?.focus({preventScroll:!0}),t.scrollIntoView({block:`center`,behavior:`smooth`});else{A.enviando=!0,A.erro=``,Z();try{let t=!D?.aceite;A.criado=await a.criarAgendamento({empresaId:g.id,servicoId:A.servicoId,inicio:A.horario.inicio,profissionalId:A.profId||null,nome:e.nome,celular:e.cel,email:e.email,aceiteVersao:t?b:null,marketing:e.marketing,observacao:R||void 0,sessao:j}),K(),M=null,te(g.slug,A.criado.tokenCancelar),e.lembrar&&ne(g.slug,{nome:e.nome.trim(),celular:e.cel,email:e.email.trim().toLowerCase(),aceite:b}),a.enviarConfirmacao(A.criado.tokenCancelar).then(e=>{$=e}),A.enviando=!1,G(5)}catch(e){A.enviando=!1;let t=e instanceof h?e.codigo:`FALHA`;if(A.erro=e instanceof h?e.message:`Não deu certo agora. Tente de novo em instantes.`,t===`HORARIO_OCUPADO`){A.horario=null,A.horarios=null,G(3),A.aviso=A.erro,Z();return}t===`ACEITE_OBRIGATORIO`&&D&&delete D.aceite,Z(),_.querySelector(`#erro`)?.scrollIntoView({block:`center`}),pe(t)}}}let $=null;function he(){if(!$)return;let t=document.createElement(`dialog`);t.className=`janela`,t.innerHTML=`<div class="janela-topo"><strong style="flex:1">${e($.assunto)}</strong>
      <button class="icone" aria-label="Fechar">✕</button></div><iframe title="E-mail de confirmação" sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe>`,t.querySelector(`iframe`).srcdoc=$.html.replace(`<head>`,`<head><base target="_blank">`),t.querySelector(`button`).addEventListener(`click`,()=>t.close()),t.addEventListener(`close`,()=>t.remove()),document.body.append(t),t.showModal()}_.addEventListener(`click`,e=>{let t=e.target.closest(`button, a`);if(!t||t.tagName===`A`)return;let n=t.dataset;if(n.repetir&&O)A.servicoId=O.servicoId,A.profId=O.profId,A.horario=null,A.horarios=null,G(3);else if(n.proximoLivre!==void 0)W();else if(n.servico!==void 0)A.servicoId!==n.servico&&(A.servicoId=n.servico,A.horario=null,A.horarios=null,A.profId&&!B(A.profId)?.servicos.includes(n.servico)&&(A.profId=null)),G(2);else if(n.prof!==void 0)A.profId!==n.prof&&(A.profId=n.prof,A.horario=null,A.horarios=null),G(3);else if(n.dia)A.dia!==n.dia&&(A.dia=n.dia,A.horario=null,U());else if(n.inicio)A.aviso=``,A.horario=A.horarios?.find(e=>e.inicio===n.inicio)??null,Z(),_.querySelector(`[data-acao="avancar"]`)?.focus();else if(n.proximo&&A.proximo){let e=A.proximo;A.dia=p(new Date(e.inicio),g.fuso),U().then(()=>{A.horario=A.horarios?.find(t=>t.inicio===e.inicio)??null,Z()})}else if(n.acao===`avancar`&&Y())A.passo===4?me():G(A.passo+1);else if(n.acao===`voltar`)A.passo===1||A.passo===5?location.href=r(`/`):G(A.passo-1);else if(n.acao===`ics`&&A.criado){let e=z();y(`horario-${g.slug}.ics`,v({id:A.criado.id,titulo:`${e.nome} · ${g.nome}`,inicio:A.criado.inicio,fim:A.criado.fim,local:g.capa.endereco,descricao:`Com ${B(A.criado.profissionalId)?.apelido??``}. Para cancelar: ${location.origin}${r(`/cancelar/`,{t:A.criado.tokenCancelar})}`}))}else n.acao===`email`&&he()}),window.addEventListener(`pagehide`,()=>{M!==null&&a.liberarHorario(g.id,j)}),A.passo===3&&U(),Z()});