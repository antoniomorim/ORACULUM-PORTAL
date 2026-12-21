'use strict';
const $=s=>document.querySelector(s);
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DIMENSIONS=[['Economia','Mercados, atividade econômica e finanças.'],['Geopolítica','Relações internacionais e transformações institucionais.'],['Tecnologia','Inovação, IA e sistemas emergentes.'],['Ciência','Descobertas, publicações e pesquisa.'],['Comportamento','Mudanças sociais e decisões humanas.'],['Demografia','População, migração e gerações.'],['Meio ambiente','Clima, recursos e sustentabilidade.'],['Cultura e consumo','Valores, hábitos e tendências culturais.']];
function renderDimensions(){ $('#dimensions').innerHTML=DIMENSIONS.map((d,i)=>`<article class="card"><div class="num">0${i+1}</div><h3>${d[0]}</h3><p>${d[1]}</p></article>`).join(''); }
const names=['Credibilidade','Novidade','Velocidade','Impacto','Convergência','Evidência causal','Incerteza'],defaults=[85,75,65,90,80,60,45];
const clamp=x=>Math.max(0,Math.min(1,x)),low=x=>clamp((50-x)/25),med=x=>clamp(1-Math.abs(x-50)/35),high=x=>clamp((x-50)/25);
function fuzzyDemo(){
 const values=names.map((_,j)=>{const v=+$('#s'+j).value;$('#v'+j).textContent=v;return v});
 const [c,n,s,i,g,e,u]=values;
 const lo=Math.max(high(u),low(c),low(i),low(e));
 const mi=Math.max(Math.min(med(e),high(i)),med(g),med(i),Math.min(high(c),high(i)),0.05);
 const hi=Math.max(Math.min(high(c),high(i),high(g),high(e)),Math.min(high(n),high(s),high(i),Math.max(med(c),high(c))));
 let sum=0,weight=0;
 for(let x=0;x<=100;x++){const y=Math.max(Math.min(lo,low(x)),Math.min(mi,med(x)),Math.min(hi,high(x)));sum+=x*y;weight+=y}
 $('#score').textContent=(sum/weight).toFixed(1);
}
function renderFuzzy(){ $('#sliders').innerHTML=names.map((n,i)=>`<label>${n}: <b id="v${i}">${defaults[i]}</b><input aria-label="${n}" id="s${i}" type="range" min="0" max="100" value="${defaults[i]}"></label>`).join('');$('#sliders').addEventListener('input',fuzzyDemo);fuzzyDemo(); }
function renderCausal(){ const update=()=>{let r=+$('#rate').value,c=80-2*r;$('#rateLabel').textContent=r;$('#cons').textContent=c.toFixed(1);$('#activity').textContent=(.8*c).toFixed(1)};$('#rate').addEventListener('input',update);update(); }
function linkHTML(url,title){try{const u=new URL(url);if(u.protocol!=='https:'&&u.protocol!=='http:')return '';return `<a href="${escapeHTML(u.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(title)}</a>`;}catch{return '';}}
async function loadLatest(){const status=$('#update-status');try{const res=await fetch('data/latest.json?ver='+Date.now(),{cache:'no-store'});if(!res.ok)throw new Error('HTTP '+res.status);const d=await res.json();if(!/^\d{4}-\d{2}-\d{2}$/.test(d.date))throw new Error('data inválida');const date=d.date.split('-').reverse().join('/');$('#last-date').textContent=date;const when=new Date(d.updated_at_utc);status.textContent=`Memória consultada em ${date} às ${when.toLocaleTimeString('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit'})} (Brasília).`;
const article = `<article class="card feature"><div class="eyebrow">Sinais pesquisados — ${date}</div><h3>${escapeHTML(d.signals.length)} observações registradas</h3><p>Pesquisa atualizada. ${escapeHTML(d.status)}.</p><p class="note">A data informa o registro na memória, não uma publicação automática no site.</p></article>`;
const signalCards=d.signals.map(s=>`<article class="card signal"><div class="num">${escapeHTML(s.id)} · ${escapeHTML(s.dimension)}</div><h3>${escapeHTML(s.description)}</h3><p class="note">Evento: ${escapeHTML(s.event_date)} · ${escapeHTML(s.verification)}</p><p><strong>Limite da evidência:</strong> ${escapeHTML(s.counter_evidence)}</p>${linkHTML(s.source_url,'Consultar fonte')}</article>`).join('');
$('#signals').innerHTML=article+`<div class="grid">${signalCards}</div>`;
const hy=(d.hypotheses||[]).map(h=>`<article class="card"><div class="num">${escapeHTML(h.id)} — HIPÓTESE, NÃO FATO</div><h3>${escapeHTML(h.claim)}</h3><p><strong>Mecanismo proposto:</strong> ${escapeHTML(h.mechanism)}</p><p class="note">${escapeHTML(h.caveat)}</p></article>`).join('');$('#hypotheses').innerHTML=hy;
// O status do Pergaminho é gerenciado exclusivamente por loadPergaminho().
$('#fuzzy-real-status').textContent=d.fuzzy?.status||'Sem resultado real publicado.';
$('#forecast-list').innerHTML=(d.forecasts||[]).map(p=>`<p><strong>${escapeHTML(p.id)}</strong> · ${escapeHTML(p.event)} Prazo: ${escapeHTML(p.target_date)}. Situação: ${escapeHTML(p.state)}. Probabilidade: não calculada.</p>`).join('');
}catch(err){status.textContent='Não foi possível carregar a publicação mais recente. Conexão ou arquivo indisponível.';$('#signals').innerHTML='<article class="card"><h3>Sem dados recentes carregados</h3><p>Não exibiremos uma data falsa. Verifique o arquivo data/latest.json e o fluxo de publicação.</p></article>';console.error('ORACULUM:',err)}}
renderDimensions();renderFuzzy();renderCausal();loadLatest();
$('#refresh-btn').addEventListener('click',()=>{loadLatest();loadPergaminho();});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js',{updateViaCache:'none'}).then(r=>r.update()).catch(err=>console.warn('SW:',err)));}


async function loadPergaminho(){
 const state=$('#pergaminho-state'),target=$('#pergaminho-reader');
 try{
  const response=await fetch('data/pergaminhos/latest.json?ver='+Date.now(),{cache:'no-store'});
  if(!response.ok)throw new Error('HTTP '+response.status);
  const p=await response.json();
  if(!p||!/^\d{4}-\d{2}-\d{2}$/.test(p.date)||!p.title||!Array.isArray(p.radar))throw new Error('edição inválida');
  const date=p.date.split('-').reverse().join('/');
  const metrics=(p.metrics||[]).map(m=>`<article class="mini-metric"><span>${escapeHTML(m.label)}</span><strong>${escapeHTML(m.value)}</strong><small>${escapeHTML(m.detail)}</small></article>`).join('');
  const radar=p.radar.map(r=>`<article class="card radar-card"><div class="eyebrow">${escapeHTML(r.dimension)}</div><h3>${escapeHTML(r.title)}</h3><p>${escapeHTML(r.text)}</p><p class="note">${escapeHTML(r.source)} · ${linkHTML(r.url,'Ver fonte')}</p></article>`).join('');
  const scenario=(p.scenarios||[]).map(s=>`<article class="card"><h3>${escapeHTML(s.name)}</h3><p>${escapeHTML(s.text)}</p></article>`).join('');
  const fuzzy=p.fuzzy||{},assessments=fuzzy.assessments||[];
  const table=assessments.length?`<div class="table-wrap"><table class="editorial-table"><thead><tr><th>Sinal</th>${(fuzzy.criteria||[]).map(c=>`<th>${escapeHTML(c)}</th>`).join('')}</tr></thead><tbody>${assessments.map(s=>`<tr><th scope="row">${escapeHTML(s.label)}</th>${(s.values||[]).map(v=>`<td>${escapeHTML(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
  const c=p.causal||{},forecast=p.prediction||{};
  const hypothesis=`<article class="card feature"><div class="num">${escapeHTML(c.id)} · HIPÓTESE, NÃO FATO</div><h3>${escapeHTML(c.claim)}</h3><p><b>Mecanismo:</b> ${escapeHTML(c.mechanism)}</p><p><b>Como testar:</b> ${escapeHTML(c.test)}</p><p><b>Evidência contrária:</b> ${escapeHTML(c.counter)}</p><p class="note">Horizonte: ${escapeHTML(c.horizon)} · ${escapeHTML(c.state)}</p></article>`;
  state.textContent=p.number?`Pergaminho Digital nº ${p.number} · ${date}`:`Boletim técnico diário · ${date}`;
  target.innerHTML=`<article class="card pergaminho-cover"><div class="eyebrow">${p.number?`PERGAMINHO DIGITAL Nº ${escapeHTML(p.number)}`:'BOLETIM TÉCNICO AUTOMÁTICO'}</div><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.subtitle)}</p><p class="note">${escapeHTML(date)} · ${escapeHTML(p.byline)}</p></article>
   <div class="metrics">${metrics}</div>
   <h3 class="editorial-heading">O sinal do dia</h3><article class="card feature"><h3>${escapeHTML(p.lead_title)}</h3><p>${escapeHTML(p.lead)}</p></article>
   <h3 class="editorial-heading">Radar das oito dimensões</h3><div class="grid">${radar}</div>
   <h3 class="editorial-heading">Avaliação fuzzy preliminar</h3><article class="card"><p>${escapeHTML(fuzzy.status||'Avaliação não disponível.')}</p>${table}</article>
   <h3 class="editorial-heading">Inferência causal</h3>${hypothesis}
   <h3 class="editorial-heading">Cenários a acompanhar</h3><div class="grid">${scenario}</div>
   <h3 class="editorial-heading">Previsão verificável</h3><article class="card"><div class="num">${escapeHTML(forecast.id)}</div><h3>${escapeHTML(forecast.event)}</h3><p>Prazo: ${escapeHTML(forecast.due)} · ${escapeHTML(forecast.status)}</p></article>`;
  $('#pergaminho-footnote').textContent=p.note||'';
 }catch(error){state.textContent='Não foi possível verificar o Pergaminho mais recente.';target.innerHTML='<article class="card"><p>Verifique a conexão ou a publicação do arquivo editorial na hospedagem. Não será exibida uma edição fictícia.</p></article>';console.warn('Pergaminho:',error);}
}
loadPergaminho();
