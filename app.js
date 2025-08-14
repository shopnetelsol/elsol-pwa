// Configurações
const PHONE_WHATSAPP = '5519996527854'; // ajuste se necessário
const CURRENCY = (v)=> v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

// Catálogo
const CATEGORIES = [
  { id:'engenharia', name:'Engenharia Elétrica' },
  { id:'solar', name:'Energia Solar' },
  { id:'instalacao', name:'Instalação & Manutenção' },
  { id:'cftv', name:'Câmeras de Segurança' },
  { id:'ar', name:'Ar Condicionado' },
  { id:'projetos', name:'Projetos Elétricos' },
];

const SERVICES = [
  { id:'proj-eletrico', cat:'engenharia', title:'Projeto Elétrico Residencial', price: 450.00, sla:'Entrega em 3-5 dias', desc:'Projeto completo com ART opcional, memorial descritivo e diagrama unifilar.' },
  { id:'laudo-spda', cat:'engenharia', title:'Inspeção e Laudo SPDA', price: 890.00, sla:'Agendamento rápido', desc:'Avaliação de para-raios e aterramento conforme normas vigentes.' },
  { id:'limpeza-placas', cat:'solar', title:'Limpeza de Placas Solares', price: 249.90, sla:'Visita em até 72h', desc:'Lavagem técnica que melhora a eficiência do sistema fotovoltaico.' },
  { id:'manutencao-solar', cat:'solar', title:'Manutenção do Sistema Solar', price: 490.00, sla:'Diagnóstico na visita', desc:'Verificação de strings, inversor, conectores e estrutura.' },
  { id:'tomada', cat:'instalacao', title:'Instalação de Tomada 127/220V', price: 120.00, sla:'Até 48h', desc:'Instalação com teste e acabamento. Materiais sob consulta.' },
  { id:'disjuntor', cat:'instalacao', title:'Troca de Disjuntor/DPS/DR', price: 140.00, sla:'Até 48h', desc:'Diagnóstico e substituição com segurança e conformidade.' },
  { id:'cameras-kit4', cat:'cftv', title:'Instalação Kit CFTV 4 câmeras', price: 1490.00, sla:'Prazo sob análise', desc:'Instalação, configuração remota e treinamento básico.' },
  { id:'cameras-manut', cat:'cftv', title:'Manutenção em Câmeras', price: 180.00, sla:'Até 48h', desc:'Ajustes, limpeza, troca de conectores e reconfiguração.' },
  { id:'split-limpeza', cat:'ar', title:'Limpeza de Ar Condicionado Split', price: 220.00, sla:'Até 72h', desc:'Higienização completa com desmontagem parcial e teste de vazão.' },
  { id:'split-instal', cat:'ar', title:'Instalação de Ar Condicionado Split', price: 1190.00, sla:'Agendamento', desc:'Instalação padrão até 3m de linha frigorígena (material à parte).' },
  { id:'projeto-comercial', cat:'projetos', title:'Projeto Elétrico Comercial', price: 1290.00, sla:'Sob consulta', desc:'Levantamento, dimensionamento de cargas e quadro de distribuição.' }
];

// Render
const grid = document.getElementById('grid');
const catSelect = document.getElementById('cat');
const qInput = document.getElementById('q');
const clearBtn = document.getElementById('clear');

function renderCategories(){
  CATEGORIES.forEach(c=>{
    const opt = document.createElement('option');
    opt.value = c.id; opt.textContent = c.name;
    catSelect.appendChild(opt);
  });
}

function renderList(){
  grid.innerHTML = '';
  const q = qInput.value.trim().toLowerCase();
  const cat = catSelect.value;
  const items = SERVICES.filter(s=>{
    const okQ = !q || (s.title.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q));
    const okC = !cat || s.cat===cat;
    return okQ && okC;
  });
  items.forEach(s=>{
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="chip">${CATEGORIES.find(c=>c.id===s.cat).name}</div>
      <h3 style="margin:6px 0">${s.title}</h3>
      <p style="margin:0;opacity:.85">${s.desc}</p>
      <div class="price">${CURRENCY(s.price)} <small style="opacity:.7">• ${s.sla}</small></div>
      <div class="actions">
        <button class="btn more" data-id="${s.id}">Detalhes</button>
        <button class="btn whats" data-wa="${s.id}">WhatsApp</button>
      </div>
    `;
    grid.appendChild(card);
  });
  if(items.length===0){
    const empty = document.createElement('div');
    empty.className='card';
    empty.innerHTML='<p>Nenhum serviço encontrado.</p>';
    grid.appendChild(empty);
  }
}

catSelect.addEventListener('change', renderList);
qInput.addEventListener('input', renderList);
clearBtn.addEventListener('click', ()=>{ qInput.value=''; catSelect.value=''; renderList(); });

// Sheet (detalhes + formulário)
const sheet = document.getElementById('sheet');
const sTitle = document.getElementById('sTitle');
const sCat = document.getElementById('sCat');
const sDesc = document.getElementById('sDesc');
const sSLA  = document.getElementById('sSLA');
const sPrice= document.getElementById('sPrice');

const btnFechar = document.getElementById('btnFechar');
const btnWhats  = document.getElementById('btnWhats');

function openSheet(service){
  sTitle.textContent = service.title;
  sCat.textContent = CATEGORIES.find(c=>c.id===service.cat).name;
  sDesc.textContent = service.desc;
  sSLA.textContent  = service.sla;
  sPrice.textContent = CURRENCY(service.price);
  btnWhats.onclick = ()=> sendWhats(service);
  sheet.showModal();
}

btnFechar.addEventListener('click', ()=> sheet.close());

grid.addEventListener('click', e=>{
  const id = e.target.dataset.id;
  const wa = e.target.dataset.wa;
  if(id){
    const svc = SERVICES.find(s=>s.id===id);
    openSheet(svc);
  }
  if(wa){
    const svc = SERVICES.find(s=>s.id===wa);
    sendQuickWhats(svc);
  }
});

function buildWhatsText(service, quick=false){
  const nome = document.getElementById('cliNome')?.value || '';
  const tel = document.getElementById('cliWhats')?.value || '';
  const end = document.getElementById('cliEndereco')?.value || '';
  const data= document.getElementById('cliData')?.value || '';
  const obs = document.getElementById('cliObs')?.value || '';
  const header = `Olá, tenho interesse em: *${service.title}*`;
  const details = quick ? '' : `\nNome: ${nome}\nWhatsApp: ${tel}\nEndereço: ${end}\nData: ${data}\nObservações: ${obs}`;
  const price = `\nValor de referência: ${CURRENCY(service.price)}`;
  return encodeURIComponent(`${header}${price}${details}`);
}

function sendWhats(service){
  const msg = buildWhatsText(service);
  const url = `https://wa.me/${PHONE_WHATSAPP}?text=${msg}`;
  window.open(url, '_blank');
}

function sendQuickWhats(service){
  const msg = buildWhatsText(service, true);
  const url = `https://wa.me/${PHONE_WHATSAPP}?text=${msg}`;
  window.open(url, '_blank');
}

// PWA install prompt
let deferredPrompt;
const installBtn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', (e)=>{
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});
installBtn.addEventListener('click', async ()=>{
  if(!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
});

// Service Worker
if('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{
    navigator.serviceWorker.register('./service-worker.js');
  });
}

// Init
renderCategories();
renderList();
