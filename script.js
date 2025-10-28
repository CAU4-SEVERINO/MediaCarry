document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;

    let isDark = localStorage.getItem('darkMode') === 'true' || 
                 (localStorage.getItem('darkMode') === null && window.matchMedia('(prefers-color-scheme: dark)').matches);

    const updateDisplay = () => {
        if (isDark) {
            body.classList.add('dark-mode');
            themeIcon.className = 'fas fa-moon';
        } else {
            body.classList.remove('dark-mode');
            themeIcon.className = 'fas fa-sun';
        }
        localStorage.setItem('darkMode', isDark);
    };
    
    updateDisplay();

    themeToggle.addEventListener('click', () => {
        isDark = !isDark;
        updateDisplay();
    });
});