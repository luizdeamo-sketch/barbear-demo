import{r as e}from"./empresa-DG4Mokt3.js";import{a as t,i as n,n as r,r as i}from"./site-CNzJk20B.js";import{o as a,s as o}from"./formato-ClyQNTNB.js";import{a as s,i as c,t as l}from"./aparelho-lt-jac5X.js";import{t as u}from"./repositorio-DYQcpboY.js";var d={agendado:`Marcado`,concluido:`Atendido`,falta:`Não compareceu`,cancelado_cliente:`Cancelado por você`,cancelado_casa:`Cancelado pela barbearia`};function f(e,t){let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}function p(e,t){let n=e.cliente,r={barbearia:e.empresa,gerado_em:new Date().toISOString(),cadastro:{nome:n.nome,celular:n.celular,email:n.email,aceita_novidades:n.marketingOk,aceite_dos_termos_em:n.aceiteEm,versao_dos_termos:n.aceiteVersao,cliente_desde:n.desde},horarios:e.horarios.map(e=>({quando:o(e.inicio,t),servico:e.servico,barbeiro:e.profissional,situacao:d[e.status],preco:a(e.precoCentavos)}))};return JSON.stringify(r,null,2)}i(async({repo:i,empresa:a},m)=>{document.title=`Meus horários · ${a.nome}`;let h=``;async function g(){let l=c(a.slug),u=s(a.slug),f=(await Promise.all(u.map(async e=>({t:e,a:await i.agendamentoPorToken(e)})))).filter(e=>!!e.a),p=Date.now(),g=f.filter(e=>e.a.status===`agendado`&&new Date(e.a.fim).getTime()>p).sort((e,t)=>e.a.inicio.localeCompare(t.a.inicio)),_=f.filter(e=>!g.includes(e)).sort((e,t)=>t.a.inicio.localeCompare(e.a.inicio)),v=f[0]?.t??``,y=({t,a:r},i)=>`
      <a class="cartao horario-item" href="${n(`/cancelar/`,{t})}" style="color:inherit;text-decoration:none">
        <span class="quando">${e(o(r.inicio,a.fuso))}</span>
        <span>${e(r.servico)} com ${e(r.profissional)}</span>
        <span class="etiqueta ${i?`etiqueta-ok`:``}">${i?`Marcado · ver, remarcar ou cancelar`:d[r.status]}</span>
      </a>`;m.innerHTML=`
      ${r()}
      <div class="pagina-fluxo">
        <div class="fluxo-topo"><a href="${n(`/`)}" style="display:flex">${t(a,20)}</a>
          <span class="passo"><a class="botao botao-p" href="${n(`/agendar/`)}">Agendar horário</a></span></div>
        <main class="fluxo-corpo">
          <h1>Meus horários</h1>
          <p class="sub">${l?`Olá, ${e(l.nome.split(` `)[0])}. `:``}Horários marcados neste aparelho. Os outros estão nos links dos e-mails de confirmação.</p>
          ${h?`<p class="aviso" role="alert" style="margin:0 0 16px">${e(h)}</p>`:``}
          <h2 class="titulo-horas" style="margin-top:24px">PRÓXIMOS</h2>
          ${g.length?`<div class="lista-horarios">${g.map(e=>y(e,!0)).join(``)}</div>`:`<div class="vazio"><p style="margin:0 0 12px">Nenhum horário marcado.</p><a class="botao" href="${n(`/agendar/`)}">Marcar agora</a></div>`}
          ${_.length?`<h2 class="titulo-horas" style="margin-top:32px">ANTERIORES</h2>
            <div class="lista-horarios">${_.map(e=>y(e,!1)).join(``)}</div>`:``}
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
          ${l||f.length?`<p style="margin-top:24px"><button class="botao botao-texto" data-acao="esquecer">Esquecer meus dados neste aparelho</button></p>`:``}
        </main>
      </div>`,m.dataset.token=v}m.addEventListener(`click`,async e=>{let t=e.target,n=m.dataset.token??``;if(t.closest(`[data-acao="baixar"]`)&&n)try{let e=await i.meusDadosPorToken(n);f(`meus-dados-${a.slug}.json`,p(e,a.fuso))}catch{h=`Não deu para baixar agora. Tente de novo em instantes.`,await g()}else if(t.closest(`[data-acao="excluir"]`)&&n){if(!confirm(`Apagar seus dados desta barbearia? Seu nome e contato saem do cadastro e os horários futuros são cancelados. Não dá para desfazer.`))return;try{await i.excluirMeusDadosPorToken(n),l(a.slug),h=`✓ Pronto. Seus dados foram apagados e os horários futuros, cancelados.`}catch(e){h=e instanceof u?e.message:`Não deu certo agora. Tente de novo em instantes.`}await g()}else if(t.closest(`[data-acao="esquecer"]`)){if(!confirm(`Tirar seus dados e a lista de horários deste aparelho? Seus horários continuam marcados na barbearia.`))return;l(a.slug),await g()}}),await g()});