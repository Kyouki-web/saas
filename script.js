<script>
    // Получаем ссылки на формы и навигационную панель
    const loginForm = document.querySelector('#login-form');
    const registerForm = document.querySelector('#register-form');
    const menuLinks = document.querySelectorAll('nav a');

    // Функция для активации нужной формы
    function showForm(formId) {
        // Скрываем обе формы
        loginForm.classList.remove('active');
        registerForm.classList.remove('active');

        // Отмечаем нужную форму активной
        if (formId === '#login-form') {
            loginForm.classList.add('active');
        } else if (formId === '#register-form') {
            registerForm.classList.add('active');
        }

        // Меняем активный класс на ссылке
        menuLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`a[data-target="${formId}"]`);
        activeLink.classList.add('active');
    }

    // Устанавливаем обработчики кликов на ссылки
    menuLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); // Предотвращаем стандартное поведение ссылки
            showForm(this.getAttribute('data-target')); // Переключаемся на требуемую форму
        });
  });

    // Изначально показываем форму входа
    showForm('#login-form');
</script>