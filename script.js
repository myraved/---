document.addEventListener('DOMContentLoaded', function() {
    // 1. Обработка клика по кнопке «Связаться с организаторами»
    const contactBtn = document.getElementById('contactBtn');
    contactBtn.addEventListener('click', function() {
        alert(
            'Контактная информация:\n' +
            'Email: atpk-itc@yandex.ru\n' +
            'Телефон: +7 (960) 183-04-10\n' +
            'Соцсети: VK'
        );
    });

    // 2. Валидация формы обратной связи
    const feedbackForm = document.getElementById('feedbackForm');
    feedbackForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Отменяем стандартную отправку формы

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();

        // Простая проверка: имя и email не должны быть пустыми
        if (!name) {
            alert('Пожалуйста, введите ваше имя.');
            return;
        }
        if (!email) {
            alert('Пожалуйста, введите ваш email.');
            return;
        }

        // Дополнительная проверка формата email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Пожалуйста, введите корректный email-адрес.');
            return;
        }

        // Если валидация пройдена, показываем сообщение об успехе
        alert('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.');
        feedbackForm.reset(); // Очищаем форму
    });

    // 3. Плавная прокрутка к форме обратной связи
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 4. Анимация появления элементов при прокрутке
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Наблюдаем за блоками с классом .feature-card и .feedback
    document.querySelectorAll('.feature-card, .feedback').forEach(el => {
        observer.observe(el);
    });
});
