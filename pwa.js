(()=>{'use strict';
const mq=window.matchMedia('(display-mode: standalone)');
const installed=()=>mq.matches||navigator.standalone===true;
const cards=[...document.querySelectorAll('[data-pwa-install]')];
const status=t=>cards.forEach(c=>{const e=c.querySelector('[data-pwa-status]');if(e)e.textContent=t;});
const buttons=cards.map(c=>c.querySelector('[data-pwa-button]')).filter(Boolean);
let busy=false, completed=false;
function display(){cards.forEach(c=>c.hidden=installed()||completed);}
function instructions(){const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);if(ios)status('No Safari, use Compartilhar → Adicionar à Tela de Início.');else status('O navegador ainda não disponibilizou a instalação pelo botão. Use o menu ⋮ do Chrome → Instalar aplicativo ou Criar atalho. Se a instalação ficar travada, tente outro navegador. Não apague os dados do site.');}
window.addEventListener('julios-install-ready',()=>status('Pronto para solicitar instalação.'));
window.addEventListener('appinstalled',()=>{completed=true;status('JULIOS instalado. Procure o ícone na tela inicial.');display();});
if(mq.addEventListener)mq.addEventListener('change',display);else if(mq.addListener)mq.addListener(display);
for(const b of buttons)b.addEventListener('click',async()=>{if(installed()||completed){display();return;}if(busy){status('O navegador já recebeu uma solicitação de instalação. Confira a janela ou notificação do Chrome.');return;}const p=window.juliosInstallPrompt;if(!p){instructions();return;}window.juliosInstallPrompt=null;busy=true;status('Abrindo a confirmação de instalação do navegador…');try{await p.prompt();const result=await p.userChoice;if(!completed)status(result.outcome==='accepted'?'Pedido aceito. O Chrome precisa concluir a instalação; confira o ícone na tela inicial.':'Instalação cancelada. Use o menu do navegador para tentar de novo.');}catch{instructions();}finally{busy=false;}});
if(installed()){const splash=document.getElementById('juliosPwaSplash');if(splash){splash.classList.add('active');setTimeout(()=>splash.classList.remove('active'),1400);}}
display();
if(window.juliosInstallPrompt)status('Pronto para solicitar instalação.');
if('serviceWorker' in navigator&&window.isSecureContext){navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{void reg.update().catch(()=>{});window.addEventListener('online',()=>reg.update().catch(()=>{}));}).catch(()=>{status('Não foi possível preparar a instalação offline. Você ainda pode usar o JULIOS pelo navegador.');});}else if(!window.isSecureContext)status('A instalação exige acesso por HTTPS.');
})();
