import{r as e}from"./empresa-DG4Mokt3.js";import{a as t,i as n,n as r,r as i}from"./site-CNzJk20B.js";import{r as a,s as o}from"./formato-ClyQNTNB.js";import{n as s}from"./tempo-Ct2cOiQp.js";import{t as c}from"./repositorio-DYQcpboY.js";var l=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,u={agendado:`Marcado`,concluido:`Atendido`,falta:`Não compareceu`,cancelado_cliente:`Cancelado por você`,cancelado_casa:`Cancelado pela barbearia`};i(async({repo:i,empresa:d},f)=>{document.title=`Seu horário · ${d.nome}`;let p=new URLSearchParams(location.search).get(`t`)??``,m={remarcar:!1,dia:``,msg:``},h=null;async function g(){let c=l.test(p)?await i.agendamentoPorToken(p):null;h=c;let g;if(!c)g=`<h1>Não achamos esse horário</h1>
        <p class="sub">Confira se o link do e-mail veio inteiro. Se precisar, fale com a barbearia${d.capa.telefone?`: <a href="tel:${e(d.capa.telefone_link??d.capa.telefone)}">${e(d.capa.telefone)}</a>`:``}.</p>`;else{let t=s(new Date,d.fuso);m.dia||=s(new Date(c.inicio),d.fuso);let r=``;if(m.remarcar&&c.podeCancelar){let n=await i.horariosLivres(c.empresaId,c.servicoId,m.dia,c.profissionalId);r=`
          <div class="cartao" style="margin:4px 0 0">
            <p style="margin:0 0 10px;font-weight:700">Escolha o novo horário com ${e(c.profissional)}</p>
            <label class="campo" style="display:block;margin-bottom:12px"><span class="suave">Dia</span>
              <input type="date" data-dia value="${e(m.dia)}" min="${e(t)}" style="display:block;margin-top:4px"></label>
            ${n.length?`<div class="grade-horas">${n.map(t=>`<button class="hora" data-remarcar="${e(t.inicio)}">${e(a(t.inicio,d.fuso))}</button>`).join(``)}</div>`:`<p class="suave" style="margin:0">Sem horários livres nesse dia. Tente outro.</p>`}
            <p class="nota" style="margin-top:12px"><button class="botao botao-texto" data-acao="voltar">Deixar como está</button></p>
          </div>`}g=`
        <h1>${c.status===`agendado`?`Seu horário`:`Este horário`}</h1>
        <p class="sub">${e(c.empresa)}</p>
        <dl class="cartao resumo">
          <dt>Serviço</dt><dd>${e(c.servico)}</dd>
          <dt>Barbeiro</dt><dd>${e(c.profissional)}</dd>
          <dt>Quando</dt><dd>${e(o(c.inicio,d.fuso))}</dd>
          <dt>Situação</dt><dd><span class="etiqueta ${c.status===`agendado`?`etiqueta-ok`:``}">${u[c.status]}</span></dd>
        </dl>
        ${m.msg?`<p class="${m.msg.startsWith(`✓`)?`aviso`:`erro`}" role="alert" style="margin:0 0 16px">${e(m.msg)}</p>`:``}
        ${c.podeCancelar&&!m.remarcar?`
          <div style="display:flex;flex-wrap:wrap;gap:10px">
            <button class="botao" data-acao="remarcar">Remarcar</button>
            <button class="botao botao-contorno" data-acao="cancelar">Cancelar este horário</button>
          </div>
          <p class="nota">Dá para remarcar ou cancelar pelo site até ${c.cancelarAteHoras} horas antes.</p>`:``}
        ${r}
        ${!c.podeCancelar&&c.status===`agendado`?`
          <p class="nota">Já passou do prazo para mexer pelo site (${c.cancelarAteHoras} horas antes).
          ${d.capa.telefone?`Fale com a barbearia: <a href="tel:${e(d.capa.telefone_link??d.capa.telefone)}">${e(d.capa.telefone)}</a>.`:`Fale com a barbearia.`}</p>`:``}
        ${c.status===`agendado`?``:`<a class="botao" href="${n(`/agendar/`)}">Marcar um horário</a>`}`}f.innerHTML=`
      ${r()}
      <div class="pagina-fluxo">
        <div class="fluxo-topo"><a href="${n(`/`)}" style="display:flex">${t(d,20)}</a></div>
        <main class="fluxo-corpo">${g}</main>
      </div>`}f.addEventListener(`change`,async e=>{let t=e.target.closest(`[data-dia]`);t&&(m.dia=t.value,await g())}),f.addEventListener(`click`,async e=>{let t=e.target;if(t.closest(`[data-acao="remarcar"]`)){m.remarcar=!0,m.msg=``,await g();return}if(t.closest(`[data-acao="voltar"]`)){m.remarcar=!1,await g();return}let n=t.closest(`[data-remarcar]`);if(n&&h){let e=n.dataset.remarcar;if(!confirm(`Remarcar para ${o(e,d.fuso)}?`))return;n.disabled=!0;try{await i.remarcarPorToken(p,e,h.profissionalId),m.remarcar=!1,m.msg=`✓ Horário remarcado. Enviamos a confirmação por e-mail.`}catch(e){m.msg=e instanceof c?e.message:`Não deu certo agora. Tente de novo em instantes.`}await g();return}let r=t.closest(`[data-acao="cancelar"]`);if(r&&confirm(`Cancelar este horário? Ele fica livre para outra pessoa.`)){r.disabled=!0;try{await i.cancelarPorToken(p),m.msg=`✓ Horário cancelado.`}catch(e){m.msg=e instanceof c?e.message:`Não deu certo agora. Tente de novo em instantes.`}await g()}}),await g()});