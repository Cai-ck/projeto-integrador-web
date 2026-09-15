const toLogin = document.getElementById('to-login');
const toRegister = document.getElementById('to-register');
const container = document.getElementById('container');

toLogin.addEventListener('click', () => {
    container.classList.add("active");
});

toRegister.addEventListener('click', () => {
    container.classList.remove("active");
});

const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeIcon.textContent = 'light_mode'; // Mostra o sol se estiver no escuro
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.textContent = 'light_mode'; // Ícone de sol para voltar pro claro
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.textContent = 'dark_mode'; // Ícone de lua para ir pro escuro
        localStorage.setItem('theme', 'light');
    }
});