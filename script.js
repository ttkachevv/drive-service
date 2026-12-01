
// Мобильное меню
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Закрываем меню после перехода по ссылке
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

// Автоматически выбираем услугу при нажатии на кнопку
document.querySelectorAll('[data-service]').forEach(link => {
    link.addEventListener('click', () => {
        const service = link.dataset.service;
        document.getElementById('service').value = service;
    });
});

// Форма записи
const bookingForm = document.getElementById('bookingForm');
const formMessage = document.getElementById('formMessage');

bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);

    const name = formData.get('name').trim();
    const phone = formData.get('phone').trim();
    const car = formData.get('car').trim();
    const service = formData.get('service');

    if (!name || !phone || !car || !service) {
        formMessage.style.color = '#ff7777';
        formMessage.textContent = 'Пожалуйста, заполните все обязательные поля.';
        return;
    }

    formMessage.style.color = '#70d89a';
    formMessage.textContent =
        `Спасибо, ${name}! Ваша демонстрационная заявка принята. Мы свяжемся с вами.`;

    bookingForm.reset();
});

// Плавная прокрутка к разделам
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');

        if (targetId === '#') return;

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
