// 1. PRIMEIRO: Definir os elementos do cursor (para evitar erros de inicialização)
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

// 2. Lógica de movimento dos cursores
window.addEventListener("mousemove", function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    if (cursorDot && cursorOutline) {
        cursorDot.style.opacity = "1";
        cursorOutline.style.opacity = "1";

        // Atualiza a bolinha central instantaneamente
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Atualiza o círculo externo com animação suave
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    }
});

// 3. Efeito de scroll suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// 4. Efeito de Revelação (Scroll Reveal)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .hero-content').forEach(el => {
    el.classList.add('fade-in'); 
    observer.observe(el);
});

// 5. Mudança de cor da Navbar e Sticky
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (nav) {
        if (window.scrollY > 50) {
            nav.classList.add("sticky");
            nav.style.padding = '10px 8%';
            nav.style.background = 'rgba(0, 0, 0, 0.95)';
        } else {
            nav.classList.remove("sticky");
            nav.style.padding = '20px 8%';
            nav.style.background = 'rgba(0, 0, 0, 0.8)';
        }
    }
});

// 6. Efeito de inclinação suave nos botões (Magnetic Button)
const btns = document.querySelectorAll('.btn-primary, .btn-secondary');
btns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const position = btn.getBoundingClientRect();
        const x = e.pageX - position.left - position.width / 2;
        const y = e.pageY - position.top - position.height / 2;
        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.5}px)`;
    });

    btn.addEventListener('mouseout', () => {
        btn.style.transform = `translate(0px, 0px)`;
    });
});

// 7. Som do Motor
function playEngineSound() {
    const audio = document.getElementById('engine-audio');
    if (audio) {
        audio.load(); 
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.then(_ => {
                console.log("Som tocando com sucesso!");
            }).catch(error => {
                console.log("Erro ao tocar: " + error);
            });
        }
    }
}

// 8. Preloader
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('preloader-hidden');
            // IMPORTANTE: Remove do caminho do mouse após sumir
            setTimeout(() => preloader.style.display = 'none', 500);
        }, 1000);
    }
});

// 9. Efeito do cursor crescer nos links
const links = document.querySelectorAll("a, button, select, input");
links.forEach(link => {
    link.addEventListener("mouseenter", () => {
        if (cursorOutline) cursorOutline.classList.add("cursor-grow");
    });
    link.addEventListener("mouseleave", () => {
        if (cursorOutline) cursorOutline.classList.remove("cursor-grow");
    });
});

// 10. Botão Voltar ao Topo
const btnScrollTop = document.querySelector('.back-to-top');
if (btnScrollTop) {
    btnScrollTop.addEventListener('click', function(e) {
        e.preventDefault(); 
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        });
    });
}


  // Lógica do Configurador de Cores
const colorDots = document.querySelectorAll('.color-dot');
const carImage = document.getElementById('car-image');

if (colorDots && carImage) {
    colorDots.forEach(dot => {
        dot.addEventListener('click', function() {
            // Remove classe ativa de todos
            colorDots.forEach(d => d.classList.remove('active'));
            // Adiciona na cor clicada
            this.classList.add('active');
            
            // Troca a imagem baseada no data-color
            const color = this.getAttribute('data-color');
            
            // Efeito de transição suave
            carImage.style.opacity = '0';
            
            setTimeout(() => {
                // Aqui você usaria os nomes dos seus arquivos de imagem
                // Ex: car-silver.png, car-blue.png...
                carImage.src = `car-${color}.png`; 
                carImage.style.opacity = '1';
            }, 300);
        });
    });
}

const btnFinalizar = document.getElementById('btn-finalizar');
const modal = document.getElementById('modal-resumo');
const closeModal = document.querySelector('.close-modal');
const resumoCor = document.getElementById('resumo-cor');

if (btnFinalizar) {
    btnFinalizar.addEventListener('click', () => {
        // Pega a cor que está com a classe 'active' no momento
        const corAtiva = document.querySelector('.color-dot.active').getAttribute('data-color');
        
        // Atualiza o texto do resumo (deixando a primeira letra maiúscula)
        resumoCor.innerText = corAtiva.charAt(0).toUpperCase() + corAtiva.slice(1);
        
        // Abre o modal
        modal.style.display = "block";
    });
}

// Fechar o modal
if (closeModal) {
    closeModal.onclick = () => modal.style.display = "none";
}

// Fechar se clicar fora do modal
window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

const menuHamburguer = document.getElementById('menu-hamburguer');
const menuLateral = document.getElementById('menu-lateral');
const fecharMenu = document.getElementById('fechar-menu');

// Abre o menu
if (menuHamburguer) {
    menuHamburguer.addEventListener('click', () => {
        menuLateral.classList.add('aberto');
    });
}

// Fecha o menu
if (fecharMenu) {
    fecharMenu.addEventListener('click', () => {
        menuLateral.classList.remove('aberto');
    });
}

const linkInovacao = document.querySelector('a[href="#tecnologia"]');

if (linkInovacao) {
    linkInovacao.addEventListener('click', function(e) {
        // Se estiver no Menu Lateral, fecha ele primeiro
        const menu = document.getElementById('menu-lateral');
        if (menu) menu.classList.remove('aberto');

        // Scroll Suave
        const alvo = document.querySelector('#tecnologia');
        if (alvo) {
            e.preventDefault();
            window.scrollTo({
                top: alvo.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
}