document.addEventListener('DOMContentLoaded', () => {
    // Variáveis para elementos do DOM
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    const ctaButton = document.querySelector('.cta-button');

    // Função para alternar o modo escuro
    // Altera a classe 'dark-mode' no body e salva a preferência no localStorage
    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        // Salva a preferência do usuário
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            darkModeToggle.textContent = 'Modo Claro';
        } else {
            localStorage.setItem('theme', 'light');
            darkModeToggle.textContent = 'Modo Escuro';
        }
    });

    // Verifica a preferência de tema do usuário ao carregar a página
    // Aplica o tema salvo ou o padrão
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        darkModeToggle.textContent = 'Modo Claro';
    } else {
        darkModeToggle.textContent = 'Modo Escuro';
    }

    // Função para manipular o envio do formulário
    // Exibe uma mensagem de sucesso e limpa o formulário
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Previne o comportamento padrão de recarregar a página

        // Variáveis para armazenar os dados do formulário
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const mensagem = document.getElementById('mensagem').value;

        // Simula o envio dos dados (em um projeto real, você enviaria para um servidor)
        console.log('Dados do formulário:', { nome, email, mensagem });

        // Exibe uma mensagem de sucesso na tela
        formMessage.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. Entraremos em contato em breve.`;
        formMessage.classList.remove('hidden'); // Mostra a mensagem

        // Limpa o formulário
        contactForm.reset();

        // Esconde a mensagem após alguns segundos
        setTimeout(() => {
            formMessage.classList.add('hidden');
        }, 5000); // 5 segundos
    });

    // Função para rolagem suave ao clicar no botão CTA
    // Leva o usuário para a seção "Sobre"
    ctaButton.addEventListener('click', () => {
        document.getElementById('sobre').scrollIntoView({
            behavior: 'smooth'
        });
    });

    // Função para rolagem suave para links de navegação
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // Previne o salto instantâneo

            const targetId = this.getAttribute('href').substring(1); // Pega o ID da seção
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth' // Rolagem suave
                });
            }
        });
    });
});