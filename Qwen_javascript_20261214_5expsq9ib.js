// Динамический год в футере
document.getElementById('currentYear').textContent = new Date().getFullYear();

// Установка минимальной даты (сегодня)
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Обработка формы
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const emailInput = document.getElementById('email').value;
    
    // Валидация email (если заполнен)
    if (emailInput && !emailInput.includes('@')) {
        formMessage.style.color = 'red';
        formMessage.style.display = 'block';
        formMessage.textContent = 'Ошибка: Введите корректный Email (должен содержать @)';
        return;
    }

    // Успешная отправка
    formMessage.style.color = 'green';
    formMessage.style.display = 'block';
    formMessage.textContent = '✓ Спасибо! Ваша заявка принята. Я свяжусь с вами в течение 30 минут!';
    
    form.reset();
    
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
});