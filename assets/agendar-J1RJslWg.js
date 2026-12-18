import{r as e,t}from"./empresa-BL8k56l7.js";import{a as n,i as r,n as i,r as a}from"./site-RWWOcI1M.js";import{t as o}from"./repositorio-DYQcpboY.js";import{a as s,c,i as l,o as u,r as d,s as f}from"./formato-ClyQNTNB.js";import{a as ee,n as p}from"./tempo-Ct2cOiQp.js";import{a as te,i as m,n as h,r as ne}from"./aparelho-lt-jac5X.js";function g(e){return new Date(e).toISOString().replace(/[-:]/g,``).replace(/\.\d{3}/,``)}function _(e){return e.replace(/\\/g,`\\\\`).replace(/\n/g,`\\n`).replace(/[,;]/g,e=>`\\${e}`)}function re(e){return[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//Capacity Case//Torre Barbearia//PT-BR`,`CALSCALE:GREGORIAN`,`BEGIN:VEVENT`,`UID:${e.id}@torre-barbearia`,`DTSTAMP:${g(new Date().toISOString())}`,`DTSTART:${g(e.inicio)}`,`DTEND:${g(e.fim)}`,`SUMMARY:${_(e.titulo)}`,e.local?`LOCATION:${_(e.local)}`:``,e.descricao?`DESCRIPTION:${_(e.descricao)}`:``,`BEGIN:VALARM`,`TRIGGER:-PT2H`,`ACTION:DISPLAY`,`DESCRIPTION:${_(e.titulo)}`,`END:VALARM`,`END:VEVENT`,`END:VCALENDAR`].filter(Boolean).join(`\r
`)}function v(e,t){let n=URL.createObjectURL(new Blob([t],{type:`text/calendar;charset=utf-8`})),r=Object.assign(document.createElement(`a`),{href:n,download:e});document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}var y=`v1-2026-12`,b=14,x=``,ie=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>`,ae=`<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;a(async({repo:a,empresa:g},_)=>{document.title=`Agendar · ${g.nome}`;let S=await a.vitrine(g.id),C=p(new Date,g.fuso),w=Array.from({length:Math.min(b,g.antecedenciaMaxDias)},(e,t)=>ee(C,t)),T=new URLSearchParams(location.search),E=m(g.slug),D=null,O=te(g.slug);if(O.length){let e=(await Promise.all(O.map(e=>a.agendamentoPorToken(e)))).filter(e=>!!e).sort((e,t)=>t.inicio.localeCompare(e.inicio))[0];e&&S.servicos.some(t=>t.id===e.servicoId)&&S.profissionais.some(t=>t.id===e.profissionalId)&&(D={servicoId:e.servicoId,profId:e.profissionalId,servico:e.servico,profissional:e.profissional})}let k={passo:1,servicoId:null,profId:null,dia:C,horario:null,horarios:null,proximo:null,erro:``,aviso:``,enviando:!1,criado:null},A=crypto.randomUUID(),j=null,M=null,N=T.get(`s`),P=T.get(`p`);N&&S.servicos.some(e=>e.id===N)&&(k.servicoId=N,k.passo=2),P&&S.profissionais.some(e=>e.id===P)&&(k.profId=P),k.passo===2&&k.profId!==null&&(k.passo=3);let F=(e,t)=>t?e?.find(e=>e.id===t)?.nome??null:null,I=g.capa.catalogo,L=[F(I?.cabelos,T.get(`cabelo`)),F(I?.barbas,T.get(`barba`))].filter(Boolean).join(` + `),R=()=>S.servicos.find(e=>e.id===k.servicoId),z=e=>S.profissionais.find(t=>t.id===e),oe=()=>S.profissionais.filter(e=>!k.servicoId||e.servicos.includes(k.servicoId)),B=e=>e>=60?`${Math.floor(e/60)}h${e%60?String(e%60).padStart(2,`0`):``}`:`${e} min`,V=(e,t)=>new Date(new Date(e).getTime()+t*6e4).toISOString();async function H(){k.horarios=null,k.proximo=null,Z();let e=k.servicoId,t=k.profId||null,n=await a.horariosLivres(g.id,e,k.dia,t);if(e===k.servicoId&&t===(k.profId||null)){if(k.horarios=n,!n.length)for(let n of w.filter(e=>e>k.dia)){let r=await a.horariosLivres(g.id,e,n,t);if(r[0]){k.proximo=r[0];break}}Z()}}async function U(){k.profId=x,k.horario=null,k.horarios=null,k.aviso=``,k.passo=3,Z(),window.scrollTo({top:0});let e=k.servicoId;for(let t of w){let n=await a.horariosLivres(g.id,e,t,null);if(k.servicoId!==e)return;if(n[0]){k.dia=t,k.horarios=n,k.horario=n[0],W(4);return}}k.horarios=[],k.proximo=null,W(3)}function W(e){k.passo===4&&e!==4&&se(),k.passo=e,k.erro=``,e===3&&k.horarios===null&&H(),e===4&&K(),Z(),window.scrollTo({top:0})}function G(){M!==null&&(clearInterval(M),M=null)}async function K(){G(),j=null;let e=k.horario;if(e)try{let t=await a.segurarHorario(g.id,k.servicoId,e.profissionalId,e.inicio,A);if(k.passo!==4||k.horario?.inicio!==e.inicio)return;j=new Date(t.expiraEm).getTime(),M=window.setInterval(q,1e3),q()}catch(e){if(k.passo!==4)return;let t=e instanceof o?e.message:`Esse horário não está mais livre. Escolha outro.`;k.horario=null,k.horarios=null,j=null,W(3),k.aviso=t,Z()}}async function se(){G();let e=j!==null;if(j=null,e)try{await a.liberarHorario(g.id,A)}catch{}}function q(){if(k.passo!==4||j===null){G();return}let e=Math.round((j-Date.now())/1e3);if(e<=0){G(),k.horario=null,k.horarios=null,j=null,W(3),k.aviso=`O tempo para segurar este horário acabou. Escolha de novo, por favor.`,Z();return}let t=_.querySelector(`#segurando`);t&&(t.textContent=`⏳ Seguramos este horário para você por mais ${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}.`)}function J(){return{1:!!k.servicoId,2:k.profId!==null,3:!!k.horario,4:!k.enviando,5:!1}[k.passo]}function ce(){return`
      <h1>Qual serviço?</h1>
      <p class="sub">Bora marcar. Escolha um.</p>
      ${D?`
        <button class="opcao opcao-repetir" data-repetir="1">
          <span class="avatar avatar-destaque" aria-hidden="true">↻</span>
          <span class="meio"><span class="nome">Repetir o último</span><span class="det">${e(D.servico)} com ${e(D.profissional)}</span></span>
        </button>
        <p class="ou" aria-hidden="true">ou escolha</p>`:``}
      <div class="opcoes">
        ${S.servicos.map(t=>`
          <button class="opcao opcao-servico" data-servico="${t.id}" aria-pressed="${k.servicoId===t.id}">
            <span class="meio"><span class="nome">${e(t.nome)}</span>${t.descricao?`<span class="det">${e(t.descricao)}</span>`:``}</span>
            <span class="lado"><span class="preco">${u(t.precoCentavos)}</span><span class="dur">${t.duracaoMin} min</span></span>
          </button>`).join(``)}
      </div>`}function le(){let n=oe();return`
      <h1>Com quem?</h1>
      <p class="sub">Escolha o barbeiro ou deixe com quem estiver livre.</p>
      <div class="opcoes opcoes-barbeiro">
        ${g.primeiroLivre?`
          <button class="opcao opcao-sugerida" data-prof="${x}" aria-pressed="${k.profId===x}">
            <span class="avatar avatar-destaque" aria-hidden="true">★</span>
            <span class="meio"><span class="nome">Primeiro livre</span><span class="det">o mais rápido</span></span>
          </button>
          <button class="opcao opcao-sugerida" data-proximo-livre="1">
            <span class="avatar avatar-destaque" aria-hidden="true">⚡</span>
            <span class="meio"><span class="nome">O quanto antes</span><span class="det">já marca o próximo livre</span></span>
          </button>`:``}
        ${n.map(n=>`
          <button class="opcao opcao-barbeiro" data-prof="${n.id}" aria-pressed="${k.profId===n.id}">
            <span class="avatar" aria-hidden="true" ${n.fotoUrl?`style="background-image:url('${e(t(n.fotoUrl))}')"`:``}>${n.fotoUrl?``:e(l(n.apelido))}</span>
            <span class="nome">${e(n.apelido)}</span><span class="det">Barbeiro</span>
          </button>`).join(``)}
      </div>`}function ue(){let t;if(k.horarios===null)t=`<p class="suave" aria-live="polite">Procurando horários…</p>`;else if(!k.horarios.length)t=`<div class="vazio" aria-live="polite">
        <p style="margin:0 0 12px">Sem horário livre neste dia${k.profId?` com ${e(z(k.profId)?.apelido)}`:``}.</p>
        ${k.proximo?`<button class="botao" data-proximo="1">Próximo livre: ${e(f(k.proximo.inicio,g.fuso))}</button>`:`<p class="suave" style="margin:0">Nos próximos dias também está cheio. ${k.profId?`Tente com outro barbeiro.`:`Fale com a barbearia.`}</p>`}
      </div>`;else{let e=e=>`<button class="hora" data-inicio="${e.inicio}" aria-pressed="${k.horario?.inicio===e.inicio}">${d(e.inicio,g.fuso)}</button>`,n=[[`Manhã`,[]],[`Tarde`,[]],[`Noite`,[]]];for(let e of k.horarios){let t=Number(d(e.inicio,g.fuso).slice(0,2));n[t<12?0:t<18?1:2][1].push(e)}t=`<div class="periodos">${n.filter(([,e])=>e.length).map(([t,n])=>`
        <div class="periodo"><p class="periodo-tit">${t}<span class="periodo-qtd">${n.length}</span></p>
          <div class="horas">${n.map(e).join(``)}</div></div>`).join(``)}</div>`}return`
      <h1>Quando?</h1>
      <p class="sub">${k.profId?`Horários de ${e(z(k.profId)?.apelido)}.`:`Horários de toda a equipe.`}${R()?` Cada horário reserva ${e(B(R().duracaoMin))}.`:``}</p>
      <div class="dias-env"><div class="dias" role="group" aria-label="Dia">
        ${w.map(e=>{let t=c(e);return`<button class="dia" data-dia="${e}" aria-pressed="${k.dia===e}" aria-label="${t.sem} ${t.num}/${t.mes}">
            <span class="sem">${e===C?`hoje`:t.sem}</span><span class="num">${t.num}</span></button>`}).join(``)}
      </div></div>
      ${k.aviso?`<p class="erro" role="alert" style="margin:0 0 16px">${e(k.aviso)}</p>`:``}
      ${t}`}function Y(n,r,i){let a=z(r.profissionalId);return`
      <div class="cartao bilhete">
        <div class="bilhete-cab">
          <span class="avatar" aria-hidden="true" ${a?.fotoUrl?`style="background-image:url('${e(t(a.fotoUrl))}')"`:``}>${a?.fotoUrl?``:e(l(a?.apelido??``))}</span>
          <span class="bilhete-quem"><span class="bilhete-serv">${e(n.nome)}</span>
            <span class="bilhete-prof">com ${e(a?.apelido??``)}${i?` · primeiro livre`:``}</span></span>
          <span class="bilhete-preco">${u(n.precoCentavos)}</span>
        </div>
        <div class="bilhete-quando"><span class="bilhete-rotulo">Seu horário</span>${e(f(r.inicio,g.fuso))}
          <span class="bilhete-dur">Reserva de ${e(B(n.duracaoMin))} · termina ${e(d(V(r.inicio,n.duracaoMin),g.fuso))}</span></div>
        ${L?`<div class="bilhete-quando"><span class="bilhete-rotulo">Seu visual</span>${e(L)}</div>`:``}
      </div>`}function de(){let t=R(),n=E,i=!n?.aceite;return`
      <h1>Confere e confirma</h1>
      <p class="sub">Falta só dizer quem é você.</p>
      ${Y(t,k.horario,k.profId===x)}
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
      <p class="erro" id="erro" role="alert">${e(k.erro)}</p>`}function X(){let t=k.criado;return`
      <div class="pronto">
        <span class="check">${ae}</span>
        <h1>Horário confirmado</h1>
        ${Y(R(),t,!1)}
        <p class="dica">Chegue uns 5 minutos antes. ${a.modo===`local`?`Modo de teste: o e-mail não sai, mas dá para ver como ele chega.`:`Mandamos a confirmação para o seu e-mail, com o link para cancelar.`}</p>
        <div class="acoes">
          <button class="botao botao-contorno" data-acao="ics">Pôr na minha agenda</button>
          ${g.capa.whatsapp?`<a class="botao botao-contorno" href="https://wa.me/${e(g.capa.whatsapp.replace(/\D/g,``))}" rel="noopener">Chamar no WhatsApp</a>`:``}
          ${a.modo===`local`?`<button class="botao botao-contorno" data-acao="email">Ver o e-mail de confirmação</button>`:``}
          <a class="botao botao-texto" href="${r(`/conta/`)}">Ver meus horários</a>
        </div>
      </div>`}function Z(){let t=R(),a=k.passo,o=[t?.nome,k.profId===null?null:k.profId?z(k.profId)?.apelido:`Primeiro livre`,k.horario?f(k.horario.inicio,g.fuso):null].filter(Boolean).join(` · `),c={1:ce,2:le,3:ue,4:de,5:X}[a](),l=a===4?Q():null;_.innerHTML=`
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
          <div class="info"><span class="escolhas">${e(o||`Nada escolhido ainda`)}</span>
            <span class="total">${t?u(t.precoCentavos):``}</span></div>
          <button class="botao" data-acao="avancar" ${J()?``:`disabled`}>${a===4?k.enviando?`Confirmando…`:`Confirmar`:`Continuar`}</button>
        </div>`:``}
      </div>`,l&&fe(l);let d=_.querySelector(`#cel`);d?.addEventListener(`input`,()=>{d.value=s(d.value)}),d&&d.value&&(d.value=s(d.value)),a===4&&q()}function Q(){let e=e=>_.querySelector(`#${e}`);return e(`nome`)?{nome:e(`nome`).value,cel:e(`cel`).value,email:e(`email`).value,aceite:e(`aceite`)?.checked??!0,marketing:e(`marketing`).checked,lembrar:e(`lembrar`).checked}:null}function fe(e){let t=e=>_.querySelector(`#${e}`);t(`nome`).value=e.nome,t(`cel`).value=e.cel,t(`email`).value=e.email,t(`aceite`)&&(t(`aceite`).checked=e.aceite),t(`marketing`).checked=e.marketing,t(`lembrar`).checked=e.lembrar}function pe(e){let t={NOME_INVALIDO:`nome`,CELULAR_INVALIDO:`cel`,EMAIL_INVALIDO:`email`}[e];if(!t)return;let n=_.querySelector(`#${t}`);n?.setAttribute(`aria-invalid`,`true`),n?.focus({preventScroll:!0})}async function me(){let e=Q(),t=_.querySelector(`#erro`);if(_.querySelectorAll(`[aria-invalid]`).forEach(e=>e.removeAttribute(`aria-invalid`)),!e.aceite)t.textContent=`Para marcar, aceite os termos de uso e a política de privacidade.`,_.querySelector(`#aceite`)?.focus({preventScroll:!0}),t.scrollIntoView({block:`center`,behavior:`smooth`});else{k.enviando=!0,k.erro=``,Z();try{let t=!E?.aceite;k.criado=await a.criarAgendamento({empresaId:g.id,servicoId:k.servicoId,inicio:k.horario.inicio,profissionalId:k.profId||null,nome:e.nome,celular:e.cel,email:e.email,aceiteVersao:t?y:null,marketing:e.marketing,observacao:L||void 0,sessao:A}),G(),j=null,h(g.slug,k.criado.tokenCancelar),e.lembrar&&ne(g.slug,{nome:e.nome.trim(),celular:e.cel,email:e.email.trim().toLowerCase(),aceite:y}),a.enviarConfirmacao(k.criado.tokenCancelar).then(e=>{$=e}),k.enviando=!1,W(5)}catch(e){k.enviando=!1;let t=e instanceof o?e.codigo:`FALHA`;if(k.erro=e instanceof o?e.message:`Não deu certo agora. Tente de novo em instantes.`,t===`HORARIO_OCUPADO`){k.horario=null,k.horarios=null,W(3),k.aviso=k.erro,Z();return}t===`ACEITE_OBRIGATORIO`&&E&&delete E.aceite,Z(),_.querySelector(`#erro`)?.scrollIntoView({block:`center`}),pe(t)}}}let $=null;function he(){if(!$)return;let t=document.createElement(`dialog`);t.className=`janela`,t.innerHTML=`<div class="janela-topo"><strong style="flex:1">${e($.assunto)}</strong>
      <button class="icone" aria-label="Fechar">✕</button></div><iframe title="E-mail de confirmação" sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe>`,t.querySelector(`iframe`).srcdoc=$.html.replace(`<head>`,`<head><base target="_blank">`),t.querySelector(`button`).addEventListener(`click`,()=>t.close()),t.addEventListener(`close`,()=>t.remove()),document.body.append(t),t.showModal()}_.addEventListener(`click`,e=>{let t=e.target.closest(`button, a`);if(!t||t.tagName===`A`)return;let n=t.dataset;if(n.repetir&&D)k.servicoId=D.servicoId,k.profId=D.profId,k.horario=null,k.horarios=null,W(3);else if(n.proximoLivre!==void 0)U();else if(n.servico!==void 0)k.servicoId!==n.servico&&(k.servicoId=n.servico,k.horario=null,k.horarios=null,k.profId&&!z(k.profId)?.servicos.includes(n.servico)&&(k.profId=null)),W(2);else if(n.prof!==void 0)k.profId!==n.prof&&(k.profId=n.prof,k.horario=null,k.horarios=null),W(3);else if(n.dia)k.dia!==n.dia&&(k.dia=n.dia,k.horario=null,H());else if(n.inicio)k.aviso=``,k.horario=k.horarios?.find(e=>e.inicio===n.inicio)??null,Z(),_.querySelector(`[data-acao="avancar"]`)?.focus();else if(n.proximo&&k.proximo){let e=k.proximo;k.dia=p(new Date(e.inicio),g.fuso),H().then(()=>{k.horario=k.horarios?.find(t=>t.inicio===e.inicio)??null,Z()})}else if(n.acao===`avancar`&&J())k.passo===4?me():W(k.passo+1);else if(n.acao===`voltar`)k.passo===1||k.passo===5?location.href=r(`/`):W(k.passo-1);else if(n.acao===`ics`&&k.criado){let e=R();v(`horario-${g.slug}.ics`,re({id:k.criado.id,titulo:`${e.nome} · ${g.nome}`,inicio:k.criado.inicio,fim:k.criado.fim,local:g.capa.endereco,descricao:`Com ${z(k.criado.profissionalId)?.apelido??``}. Para cancelar: ${location.origin}${r(`/cancelar/`,{t:k.criado.tokenCancelar})}`}))}else n.acao===`email`&&he()}),window.addEventListener(`pagehide`,()=>{j!==null&&a.liberarHorario(g.id,A)}),k.passo===3&&H(),Z()});