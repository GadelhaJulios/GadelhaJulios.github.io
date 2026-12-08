(()=>{'use strict';
let promptEvent=null; const mq=window.matchMedia('(display-mode: standalone)');
const installed=()=>mq.matches||navigator.standalone===true;
const cards=[...document.querySelectorAll('[data-pwa-install]')];
const status=t=>cards.forEach(c=>c.querySelector('[data-pwa-status]').textContent=t);
function display(){cards.forEach(c=>c.hidden=installed());}
function instructions(){const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);if(ios){status('No Safari, toque em Compartilhar → Adicionar à Tela de Início. Ative Abrir como App se aparecer.');}else{status('Abra este endereço em uma aba normal do Chrome, fora do modo anônimo. No celular: menu ⋮ → Adicionar à tela inicial ou Instalar app. No computador: menu ⋮ → Transmitir, salvar e compartilhar → Instalar página como app (ou ícone de instalação na barra). Se já estiver instalado, abra pelo menu de aplicativos. Não limpe os dados do site.');}}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;status('Pronto para instalar neste dispositivo.');});
window.addEventListener('appinstalled',()=>{promptEvent=null;status('JULIOS instalado. Abra pelo ícone na sua tela inicial.');cards.forEach(c=>c.hidden=true);});
if(mq.addEventListener)mq.addEventListener('change',display);else if(mq.addListener)mq.addListener(display);
for(const c of cards)c.querySelector('[data-pwa-button]').addEventListener('click',async()=>{if(installed()){display();return;}if(!promptEvent){if(typeof navigator.install==='function'){try{await navigator.install();status('Solicitação concluída pelo navegador. Confira os aplicativos instalados.');return;}catch(e){if(e?.name==='AbortError'||e?.name==='NotAllowedError'){status('Instalação não confirmada. Você também pode usar o menu do navegador.');return;}}}instructions();return;}const p=promptEvent;promptEvent=null;try{await p.prompt();const result=await p.userChoice;status(result.outcome==='accepted'?'Instalação solicitada. Procure JULIOS na tela inicial.':'Instalação cancelada. Você pode tentar pelo menu do navegador.');}catch{instructions();}});
if(installed()){const splash=document.getElementById('juliosPwaSplash');if(splash){splash.classList.add('active');setTimeout(()=>{splash.classList.remove('active');},1400);}}
display();
if('serviceWorker' in navigator&&window.isSecureContext){navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{void reg.update().catch(()=>{});window.addEventListener('online',()=>reg.update().catch(()=>{}));}).catch(()=>{status('Não foi possível preparar a instalação. Atualize a página e tente novamente.');});}
})();
