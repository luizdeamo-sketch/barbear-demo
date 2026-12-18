import{r as e}from"./empresa-BQpfYOEe.js";import{n as t,o as n,r,t as i}from"./site-BMB9Z9AK.js";r(({empresa:r},a)=>{let o=e(r.nome),s=r.cancelarAteHoras;document.title=`Termos e privacidade · ${r.nome}`,a.innerHTML=`
    ${t()}
    ${i(r)}
    <main class="secao texto-legal">
      <p class="rotulo">Versão v1-2026-12 · provisória</p>
      <h1 style="font:700 clamp(30px,3vw,44px)/1.15 var(--font-titulo)">Termos de uso e privacidade</h1>
      <p class="suave">Valem para o agendamento online da ${o}. A agenda é feita na plataforma da Capacity Case, que cuida da tecnologia; quem decide sobre os seus dados é a ${o}.</p>

      <h2 id="termos">Termos de uso</h2>
      <h3>Marcar</h3>
      <p>Você escolhe serviço, barbeiro e horário e informa nome, celular e e-mail. O horário fica seu assim que aparece "Horário confirmado". Cada pessoa pode ter até ${r.maxAgendamentosFuturos} horários marcados ao mesmo tempo.</p>
      <h3>Cancelar e remarcar</h3>
      <p>Pelo link do e-mail de confirmação, até ${s} horas antes. Depois disso, fale direto com a barbearia. Para remarcar, cancele e marque outro horário.</p>
      <h3>Valores</h3>
      <p>Os preços mostrados são os da barbearia no momento da marcação. O pagamento é feito na barbearia.</p>
      <h3>Atrasos e faltas</h3>
      <p>A barbearia registra quando alguém não comparece. Se não puder ir, cancele pelo link: o horário fica livre para outra pessoa.</p>

      <h2 id="privacidade">Política de privacidade</h2>
      <h3>O que guardamos</h3>
      <p>Nome, celular, e-mail, os horários que você marcou e a data em que aceitou estes termos. Nada além do necessário para a agenda.</p>
      <h3>Para quê</h3>
      <p>Para marcar o horário, mandar a confirmação (e o lembrete, quando a barbearia ligar) e para a barbearia saber quem está chegando. Promoções e novidades só se você marcar a opção, que vem desmarcada, e você pode desistir a qualquer momento.</p>
      <h3>Quem vê</h3>
      <p>A equipe da ${o}: o barbeiro vê os próprios clientes; a recepção e o dono veem a agenda da casa. Outras barbearias que usam a mesma plataforma não veem os seus dados. A Capacity Case só acessa para manter o sistema funcionando.</p>
      <h3>Seus direitos (LGPD)</h3>
      <p>Você pode pedir uma cópia dos seus dados, corrigir ou excluir. Ao excluir, o histórico fica anônimo, só para os números da barbearia. Cadastros sem uso por 24 meses ficam anônimos sozinhos.${r.capa.telefone?` Para pedir: ${e(r.capa.telefone)}.`:``}</p>
      <h3>Neste aparelho</h3>
      <p>Se você marcar "Lembrar meus dados neste aparelho", nome, celular, e-mail e os links dos seus horários ficam guardados só neste navegador. Dá para apagar em "Meus horários".</p>
    </main>
    ${n(r)}`,new URLSearchParams(location.search).get(`secao`)===`privacidade`&&document.getElementById(`privacidade`)?.scrollIntoView()});