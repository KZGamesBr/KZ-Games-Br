// ===========================
// PESQUISA
// ===========================

function pesquisar(){

const pesquisa=document
.getElementById("pesquisa")
.value
.toLowerCase();

const cards=document
.querySelectorAll(".card");

cards.forEach(card=>{

const texto=card
.innerText
.toLowerCase();

if(texto.includes(pesquisa)){

card.style.display="block";

}else{

card.style.display="none";

}

});

}

// ===========================
// FILTROS
// ===========================

function filtrar(tipo){

const cards=document
.querySelectorAll(".card");

cards.forEach(card=>{

if(tipo==="todos"){

card.style.display="block";

return;

}

if(card.classList.contains(tipo)){

card.style.display="block";

}else{

card.style.display="none";

}

});

}
// ===========================
// LOADING
// ===========================

window.addEventListener("load",()=>{

const loading=document.getElementById("loading");

setTimeout(()=>{

loading.style.opacity="0";

loading.style.pointerEvents="none";

setTimeout(()=>{

loading.style.display="none";

},500);

},1000);

});

// ===========================
// BOTÃO TOPO
// ===========================

const topo=document.getElementById("topo");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topo.style.display="flex";

}else{

topo.style.display="none";

}

});

topo.style.display="none";

// ===========================
// PWA
// ===========================

let deferredPrompt;

const installBtn=document.getElementById("installBtn");
const heroInstall=document.getElementById("heroInstall");

window.addEventListener("beforeinstallprompt",(e)=>{

e.preventDefault();

deferredPrompt=e;

if(installBtn) installBtn.style.display="inline-flex";

if(heroInstall) heroInstall.style.display="inline-flex";

});

async function instalarApp(){

if(!deferredPrompt) return;

deferredPrompt.prompt();

await deferredPrompt.userChoice;

deferredPrompt=null;

if(installBtn) installBtn.style.display="none";

if(heroInstall) heroInstall.style.display="none";

}

if(installBtn){

installBtn.addEventListener("click",instalarApp);

}

if(heroInstall){

heroInstall.addEventListener("click",instalarApp);

}
// ===========================
// ANIMAÇÃO DOS CARDS
// ===========================

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{
threshold:0.15
});

document.querySelectorAll(".card").forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(40px)";

card.style.transition="all .6s ease";

observer.observe(card);

});

// ===========================
// ANO AUTOMÁTICO
// ===========================

const copyright=document.querySelector(".copyright p");

if(copyright){

copyright.innerHTML=`© ${new Date().getFullYear()} KZ Games Br • Todos os direitos reservados.`;

}

// ===========================
// MENSAGEM PWA INSTALADO
// ===========================

window.addEventListener("appinstalled",()=>{

console.log("KZ Games Br instalada com sucesso!");

});

// ===========================
// SERVICE WORKER
// ===========================

if("serviceWorker" in navigator){

window.addEventListener("load",()=>{

navigator.serviceWorker.register("./service-worker.js")
.then(()=>{

console.log("Service Worker registrado.");

})
.catch((erro)=>{

console.error("Erro ao registrar:",erro);

});

});

}