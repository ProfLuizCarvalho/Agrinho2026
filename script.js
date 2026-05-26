document.addEventListener('DOMContentLoaded', () => {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    const ctaButton = document.querySelector('.cta-button');
    const header = document.querySelector('header'); // Seleciona o cabeçalho
    const scrollDownButton = document.querySelector('.scroll-down-button a'); // Novo elemento

    // Função para alternar o modo escuro
    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            darkModeToggle.textContent = 'Modo Claro';
        } else {
            localStorage.setItem('theme', 'light');
            darkModeToggle.textContent = 'Modo Escuro';
        }
    });

    // Verifica a preferência de tema do usuário ao carregar a página
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        darkModeToggle.textContent = 'Modo Claro';
    } else {
        darkModeToggle.textContent = 'Modo Escuro';
    }

    // Adiciona o efeito sticky ao cabeçalho
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) { // Adiciona a classe 'scrolled' após rolar 50px
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Função para manipular o envio do formulário
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const mensagem = document.getElementById('mensagem').value;

        console.log('Dados do formulário:', { nome, email, mensagem });

        formMessage.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. Entraremos em contato em breve.`;
        formMessage.classList.remove('hidden');

        contactForm.reset();

        setTimeout(() => {
            formMessage.classList.add('hidden');
        }, 5000);
    });

    // Função para rolagem suave ao clicar no botão CTA
    ctaButton.addEventListener('click', (e) => {
        e.preventDefault(); // Previne o comportamento padrão do link
        document.getElementById('sobre').scrollIntoView({
            behavior: 'smooth'
        });
    });

    // Função para rolagem suave para links de navegação
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Função para rolagem suave do botão "scroll down"
    if (scrollDownButton) {
        scrollDownButton.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    }
});