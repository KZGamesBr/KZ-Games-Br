// Pesquisa de projetos
function pesquisar() {

    const texto = document
        .getElementById("pesquisa")
        .value
        .toLowerCase();

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const titulo = card
            .querySelector("h2")
            .textContent
            .toLowerCase();

        if (titulo.includes(texto)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}

// Filtros
function filtrar(tipo){

    const cards = document.querySelectorAll(".card");

    cards.forEach(card=>{

        if(tipo=="todos"){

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

// Botão voltar ao topo

const topo = document.getElementById("topo");

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        topo.style.display="block";

    }else{

        topo.style.display="none";

    }

});

// Animação dos cards

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";

        }

    });

});

document.querySelectorAll(".card").forEach(card=>{

    card.style.opacity="0";
    card.style.transform="translateY(40px)";
    card.style.transition=".6s";

    observer.observe(card);

});
window.addEventListener("load",()=>{

    setTimeout(()=>{

        const loading=document.getElementById("loading");

        loading.style.opacity="0";

        setTimeout(()=>{

            loading.style.display="none";

        },800);

    },2000);

});