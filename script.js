// Menu do celular (botão ☰) e destaque da página atual
const cabecalho = document.querySelector('.cabecalho');
const botaoMenu = document.querySelector('.menu-toggle');
if (botaoMenu) {
    botaoMenu.addEventListener('click', () => {
        const aberto = cabecalho.classList.toggle('menu-aberto');
        botaoMenu.setAttribute('aria-expanded', aberto);
    });
}
const paginaAtual = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.cabecalho__menu__link').forEach((link) => {
    if (link.getAttribute('href') === paginaAtual) link.classList.add('ativo');
});

// Pop-up de promoções: aparece uma vez por visita, 4s depois de abrir o site
const promo = document.getElementById('promo');
if (promo) {
    const fechar = () => {
        promo.classList.remove('mostrar');
        sessionStorage.setItem('promoVista', '1');
    };
    promo.querySelector('.promo__fechar').addEventListener('click', fechar);
    promo.addEventListener('click', (e) => { if (e.target === promo) fechar(); });
    if (!sessionStorage.getItem('promoVista')) {
        setTimeout(() => promo.classList.add('mostrar'), 4000);
    }
}
