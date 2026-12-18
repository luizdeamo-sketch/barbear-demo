import{r as e}from"./empresa-BQpfYOEe.js";import{a as t,i as n,n as r,r as i}from"./site-BMB9Z9AK.js";import{t as a}from"./repositorio-DYQcpboY.js";import{o,s}from"./formato-ClyQNTNB.js";import{a as c,i as l,t as u}from"./aparelho-lt-jac5X.js";import{n as d,r as f,t as p}from"./selos-QEVW40yK.js";var m={agendado:`Marcado`,concluido:`Atendido`,falta:`Não compareceu`,cancelado_cliente:`Cancelado por você`,cancelado_casa:`Cancelado pela barbearia`};function h(e,t){let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=e,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}function g(e,t){let n=e.cliente,r={barbearia:e.empresa,gerado_em:new Date().toISOString(),cadastro:{nome:n.nome,celular:n.celular,email:n.email,aceita_novidades:n.marketingOk,aceite_dos_termos_em:n.aceiteEm,versao_dos_termos:n.aceiteVersao,cliente_desde:n.desde},horarios:e.horarios.map(e=>({quando:s(e.inicio,t),servico:e.servico,barbeiro:e.profissional,situacao:m[e.status],preco:o(e.precoCentavos)}))};return JSON.stringify(r,null,2)}i(async({repo:i,empresa:o},_)=>{document.title=`Meus horários · ${o.nome}`;let v=``,y;async function b(e){if(!e)return{nivel:null,selos:[]};if(y&&y.token===e)return y.fid;let t={nivel:null,selos:[]};try{let n=await i.meusDadosPorToken(e),r=n.horarios.filter(e=>e.status===`concluido`).length;t={nivel:f(d(n.horarios)),selos:n.selos.map(e=>({nome:e.nome,pr:p(r,e.params)}))}}catch{t={nivel:null,selos:[]}}return y={token:e,fid:t},t}let x=t=>{let{pr:n}=t,r=n.n<=15?`<span class="meu-selo-dots" aria-hidden="true">${`●`.repeat(n.stamps)}${`○`.repeat(Math.max(0,n.n-n.stamps))}</span>`:``,i=n.completo?`<strong class="meu-selo-pronto">🎉 Seu prêmio saiu: ${e(n.premio)}</strong>`:`Faltam <strong>${n.faltam}</strong> ${n.faltam===1?`corte`:`cortes`} para ${e(n.premio)}.`;return`<div class="meu-selo${n.completo?` pronto`:``}">
      <div class="meu-selo-topo"><span aria-hidden="true">🎟️</span> <strong>${e(t.nome)}</strong> <span class="suave">${n.stamps} de ${n.n}</span></div>
      ${r}
      <div class="meu-selo-linha">${i}</div>
    </div>`};async function S(){let a=l(o.slug),u=c(o.slug),d=(await Promise.all(u.map(async e=>({t:e,a:await i.agendamentoPorToken(e)})))).filter(e=>!!e.a),f=Date.now(),p=d.filter(e=>e.a.status===`agendado`&&new Date(e.a.fim).getTime()>f).sort((e,t)=>e.a.inicio.localeCompare(t.a.inicio)),h=d.filter(e=>!p.includes(e)).sort((e,t)=>t.a.inicio.localeCompare(e.a.inicio)),g=d[0]?.t??``,{nivel:y,selos:S}=await b(g),C=({t,a:r},i)=>`
      <a class="cartao horario-item" href="${n(`/cancelar/`,{t})}" style="color:inherit;text-decoration:none">
        <span class="quando">${e(s(r.inicio,o.fuso))}</span>
        <span>${e(r.servico)} com ${e(r.profissional)}</span>
        <span class="etiqueta ${i?`etiqueta-ok`:``}">${i?`Marcado · ver, remarcar ou cancelar`:m[r.status]}</span>
      </a>`;_.innerHTML=`
      ${r()}
      <div class="pagina-fluxo">
        <div class="fluxo-topo"><a href="${n(`/`)}" style="display:flex">${t(o,20)}</a>
          <span class="passo"><a class="botao botao-p" href="${n(`/agendar/`)}">Agendar horário</a></span></div>
        <main class="fluxo-corpo">
          <h1>Meus horários</h1>
          <p class="sub">${a?`Olá, ${e(a.nome.split(` `)[0])}. `:``}Horários marcados neste aparelho. Os outros estão nos links dos e-mails de confirmação.</p>
          ${y?`<div class="meu-nivel nivel-${y.n}">
            <span class="nivel-estrelas" aria-hidden="true">${y.estrelas}</span>
            <span class="meu-nivel-txt"><strong>${e(y.nome)}</strong><span class="suave"> · ${e(y.dica)}</span></span>
          </div>`:``}
          ${S.length?`<div class="meus-selos">${S.map(x).join(``)}</div>`:``}
          ${v?`<p class="aviso" role="alert" style="margin:0 0 16px">${e(v)}</p>`:``}
          <h2 class="titulo-horas" style="margin-top:24px">PRÓXIMOS</h2>
          ${p.length?`<div class="lista-horarios">${p.map(e=>C(e,!0)).join(``)}</div>`:`<div class="vazio"><p style="margin:0 0 12px">Nenhum horário marcado.</p><a class="botao" href="${n(`/agendar/`)}">Marcar agora</a></div>`}
          ${h.length?`<h2 class="titulo-horas" style="margin-top:32px">ANTERIORES</h2>
            <div class="lista-horarios">${h.map(e=>C(e,!1)).join(``)}</div>`:``}
          ${g?`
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
      </div>`,_.dataset.token=g}_.addEventListener(`click`,async e=>{let t=e.target,n=_.dataset.token??``;if(t.closest(`[data-acao="baixar"]`)&&n)try{let e=await i.meusDadosPorToken(n);h(`meus-dados-${o.slug}.json`,g(e,o.fuso))}catch{v=`Não deu para baixar agora. Tente de novo em instantes.`,await S()}else if(t.closest(`[data-acao="excluir"]`)&&n){if(!confirm(`Apagar seus dados desta barbearia? Seu nome e contato saem do cadastro e os horários futuros são cancelados. Não dá para desfazer.`))return;try{await i.excluirMeusDadosPorToken(n),u(o.slug),v=`✓ Pronto. Seus dados foram apagados e os horários futuros, cancelados.`}catch(e){v=e instanceof a?e.message:`Não deu certo agora. Tente de novo em instantes.`}await S()}else if(t.closest(`[data-acao="esquecer"]`)){if(!confirm(`Tirar seus dados e a lista de horários deste aparelho? Seus horários continuam marcados na barbearia.`))return;u(o.slug),await S()}}),await S()});