import{r as e}from"./empresa-BL8k56l7.js";import{a as t,i as n,n as r,r as i}from"./site-l2vmxaNE.js";import{t as a}from"./repositorio-DYQcpboY.js";import{o,s}from"./formato-ClyQNTNB.js";import{a as c,i as l,t as u}from"./aparelho-lt-jac5X.js";import{n as d,t as f}from"./nivel-CornwDjW.js";var p={agendado:`Marcado`,concluido:`Atendido`,falta:`Não compareceu`,cancelado_cliente:`Cancelado por você`,cancelado_casa:`Cancelado pela barbearia`};function m(e,t){let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}function h(e,t){let n=e.cliente,r={barbearia:e.empresa,gerado_em:new Date().toISOString(),cadastro:{nome:n.nome,celular:n.celular,email:n.email,aceita_novidades:n.marketingOk,aceite_dos_termos_em:n.aceiteEm,versao_dos_termos:n.aceiteVersao,cliente_desde:n.desde},horarios:e.horarios.map(e=>({quando:s(e.inicio,t),servico:e.servico,barbeiro:e.profissional,situacao:p[e.status],preco:o(e.precoCentavos)}))};return JSON.stringify(r,null,2)}i(async({repo:i,empresa:o},g)=>{document.title=`Meus horários · ${o.nome}`;let _=``,v;async function y(e){if(!e)return null;if(v&&v.token===e)return v.nivel;let t=null;try{let n=await i.meusDadosPorToken(e);t=d(f(n.horarios))}catch{t=null}return v={token:e,nivel:t},t}async function b(){let a=l(o.slug),u=c(o.slug),d=(await Promise.all(u.map(async e=>({t:e,a:await i.agendamentoPorToken(e)})))).filter(e=>!!e.a),f=Date.now(),m=d.filter(e=>e.a.status===`agendado`&&new Date(e.a.fim).getTime()>f).sort((e,t)=>e.a.inicio.localeCompare(t.a.inicio)),h=d.filter(e=>!m.includes(e)).sort((e,t)=>t.a.inicio.localeCompare(e.a.inicio)),v=d[0]?.t??``,b=await y(v),x=({t,a:r},i)=>`
      <a class="cartao horario-item" href="${n(`/cancelar/`,{t})}" style="color:inherit;text-decoration:none">
        <span class="quando">${e(s(r.inicio,o.fuso))}</span>
        <span>${e(r.servico)} com ${e(r.profissional)}</span>
        <span class="etiqueta ${i?`etiqueta-ok`:``}">${i?`Marcado · ver, remarcar ou cancelar`:p[r.status]}</span>
      </a>`;g.innerHTML=`
      ${r()}
      <div class="pagina-fluxo">
        <div class="fluxo-topo"><a href="${n(`/`)}" style="display:flex">${t(o,20)}</a>
          <span class="passo"><a class="botao botao-p" href="${n(`/agendar/`)}">Agendar horário</a></span></div>
        <main class="fluxo-corpo">
          <h1>Meus horários</h1>
          <p class="sub">${a?`Olá, ${e(a.nome.split(` `)[0])}. `:``}Horários marcados neste aparelho. Os outros estão nos links dos e-mails de confirmação.</p>
          ${b?`<div class="meu-nivel nivel-${b.n}">
            <span class="nivel-estrelas" aria-hidden="true">${b.estrelas}</span>
            <span class="meu-nivel-txt"><strong>${e(b.nome)}</strong><span class="suave"> · ${e(b.dica)}</span></span>
          </div>`:``}
          ${_?`<p class="aviso" role="alert" style="margin:0 0 16px">${e(_)}</p>`:``}
          <h2 class="titulo-horas" style="margin-top:24px">PRÓXIMOS</h2>
          ${m.length?`<div class="lista-horarios">${m.map(e=>x(e,!0)).join(``)}</div>`:`<div class="vazio"><p style="margin:0 0 12px">Nenhum horário marcado.</p><a class="botao" href="${n(`/agendar/`)}">Marcar agora</a></div>`}
          ${h.length?`<h2 class="titulo-horas" style="margin-top:32px">ANTERIORES</h2>
            <div class="lista-horarios">${h.map(e=>x(e,!1)).join(``)}</div>`:``}
          ${v?`
            <section class="cartao" style="margin-top:40px">
              <h2 style="margin:0 0 6px">Meus dados</h2>
              <p class="suave" style="margin:0 0 16px">Seus dados são seus. Baixe uma cópia ou peça para apagar quando quiser.</p>
              <div style="display:flex;flex-wrap:wrap;gap:10px">
                <button class="botao botao-contorno" data-acao="baixar">Baixar meus dados</button>
                <button class="botao botao-texto" data-acao="excluir" style="color:var(--perigo,#c0392b)">Excluir meus dados</button>
              </div>
              <p class="nota">Excluir apaga seu nome e contato e cancela os horários futuros. O histórico fica sem nome, só para a conta da barbearia.</p>
            </section>`:``}
          ${a||d.length?`<p style="margin-top:24px"><button class="botao botao-texto" data-acao="esquecer">Esquecer meus dados neste aparelho</button></p>`:``}
        </main>
      </div>`,g.dataset.token=v}g.addEventListener(`click`,async e=>{let t=e.target,n=g.dataset.token??``;if(t.closest(`[data-acao="baixar"]`)&&n)try{let e=await i.meusDadosPorToken(n);m(`meus-dados-${o.slug}.json`,h(e,o.fuso))}catch{_=`Não deu para baixar agora. Tente de novo em instantes.`,await b()}else if(t.closest(`[data-acao="excluir"]`)&&n){if(!confirm(`Apagar seus dados desta barbearia? Seu nome e contato saem do cadastro e os horários futuros são cancelados. Não dá para desfazer.`))return;try{await i.excluirMeusDadosPorToken(n),u(o.slug),_=`✓ Pronto. Seus dados foram apagados e os horários futuros, cancelados.`}catch(e){_=e instanceof a?e.message:`Não deu certo agora. Tente de novo em instantes.`}await b()}else if(t.closest(`[data-acao="esquecer"]`)){if(!confirm(`Tirar seus dados e a lista de horários deste aparelho? Seus horários continuam marcados na barbearia.`))return;u(o.slug),await b()}}),await b()});