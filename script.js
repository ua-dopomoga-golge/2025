// ========================================
// ПРЕЛОАДЕР (Анімація завантаження 5 сек)
// ========================================
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    const mainContent = document.getElementById('main-content');
    
    // Через 5 секунд скрываем прелоадер и показываем контент
    setTimeout(function() {
        // Скрываем прелоадер с плавной анимацией
        preloader.classList.add('hidden');
        
        // Показываем основной контент
        setTimeout(function() {
            mainContent.classList.add('visible');
            // Разрешаем прокрутку страницы
            document.body.style.overflow = 'auto';
        }, 300); // Небольшая задержка для плавного перехода
        
    }, 5000); // 5000 мс = 5 секунд
    
    // Блокируем прокрутку во время показа прелоадера
    document.body.style.overflow = 'hidden';
});

// Мобільне меню
const burger = document.getElementById('burger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Закриття меню при кліку на посилання
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Плавна прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Кнопка прокрутки вгору
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }

    // Зміна стилю шапки при прокрутці
    const header = document.querySelector('.header');
    if (window.pageYOffset > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Переключення категорій цін
const priceCategories = document.querySelectorAll('.price-category');
const pricingCards = document.querySelectorAll('.pricing-card');

priceCategories.forEach(category => {
    category.addEventListener('click', () => {
        // Видалення активного класу з усіх категорій
        priceCategories.forEach(cat => cat.classList.remove('active'));
        
        // Додавання активного класу до поточної категорії
        category.classList.add('active');
        
        // Отримання вибраної категорії
        const selectedCategory = category.dataset.category;
        
        // Оновлення цін
        pricingCards.forEach(card => {
            const sedanPrices = card.querySelectorAll('.sedan-price');
            const crossoverPrices = card.querySelectorAll('.crossover-price');
            const minivanPrices = card.querySelectorAll('.minivan-price');
            
            // Приховати всі ціни
            sedanPrices.forEach(price => price.classList.add('hidden'));
            crossoverPrices.forEach(price => price.classList.add('hidden'));
            minivanPrices.forEach(price => price.classList.add('hidden'));
            
            // Показати ціни для вибраної категорії
            if (selectedCategory === 'sedan') {
                sedanPrices.forEach(price => price.classList.remove('hidden'));
            } else if (selectedCategory === 'crossover') {
                crossoverPrices.forEach(price => price.classList.remove('hidden'));
            } else if (selectedCategory === 'minivan') {
                minivanPrices.forEach(price => price.classList.remove('hidden'));
            }
        });
    });
});

// Обробка форми
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Отримання даних форми
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Валідація
    if (!data.name || !data.phone || !data.service) {
        alert('Будь ласка, заповніть всі обов\'язкові поля!');
        return;
    }
    
    if (!data.privacy) {
        alert('Будь ласка, підтвердіть згоду з політикою конфіденційності!');
        return;
    }
    
    // Імітація відправки форми
    const submitBtn = contactForm.querySelector('.btn-submit');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Відправка...';
    submitBtn.disabled = true;
    
    // Тут ви можете додати реальну відправку на сервер
    // Наприклад, через fetch API:
    /*
    fetch('/api/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    })
    .then(response => response.json())
    .then(result => {
        console.log('Success:', result);
    })
    .catch(error => {
        console.error('Error:', error);
    });
    */
    
    // Імітація затримки
    setTimeout(() => {
        alert('Дякуємо за заявку! Ми зв\'яжемося з вами найближчим часом.');
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
});

// Анімація при прокрутці (появі елементів)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Додавання анімації до карток
const animatedElements = document.querySelectorAll('.service-card, .pricing-card, .about-feature');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Валідація телефону
const phoneInput = document.querySelector('input[type="tel"]');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        // Дозволяємо тільки цифри, плюс, дефіс, дужки та пробіли
        e.target.value = e.target.value.replace(/[^\d\+\-\(\) ]/g, '');
    });
}

// Додавання Google Analytics (замініть UA-XXXXX-Y на ваш ID)
/*
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'UA-XXXXX-Y');
*/

// Відстеження кліків на кнопки для аналітики
const ctaButtons = document.querySelectorAll('.btn-primary, .service-btn, .btn-call');
ctaButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Тут можна додати відстеження в Google Analytics або Facebook Pixel
        console.log('CTA clicked:', button.textContent);
        
        // Приклад для Google Analytics:
        /*
        if (typeof gtag !== 'undefined') {
            gtag('event', 'button_click', {
                'event_category': 'engagement',
                'event_label': button.textContent
            });
        }
        */
    });
});

// Додавання Facebook Pixel (замініть YOUR_PIXEL_ID на ваш ID)
/*
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView');
*/

// Закриття мобільного меню при кліку поза ним
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav') && navMenu.classList.contains('active')) {
        burger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Попередження про cookies (для відповідності GDPR/CCPA)
function showCookieConsent() {
    const cookieConsent = localStorage.getItem('cookieConsent');
    
    if (!cookieConsent) {
        const consentBanner = document.createElement('div');
        consentBanner.style.cssText = `
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background: rgba(31, 41, 55, 0.95);
            color: white;
            padding: 1.5rem;
            text-align: center;
            z-index: 10000;
            box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.2);
        `;
        
        consentBanner.innerHTML = `
            <div style="max-width: 1200px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
                <p style="margin: 0; flex: 1; min-width: 250px;">
                    Ми використовуємо cookies для покращення роботи сайту. Продовжуючи користуватися сайтом, ви погоджуєтесь з нашою 
                    <a href="#privacy" style="color: #f59e0b; text-decoration: underline;">політикою конфіденційності</a>.
                </p>
                <button id="accept-cookies" style="
                    background: #f59e0b;
                    color: white;
                    border: none;
                    padding: 0.75rem 2rem;
                    border-radius: 50px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: background 0.3s ease;
                ">
                    Прийняти
                </button>
            </div>
        `;
        
        document.body.appendChild(consentBanner);
        
        const acceptBtn = document.getElementById('accept-cookies');
        acceptBtn.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'true');
            consentBanner.remove();
        });
        
        acceptBtn.addEventListener('mouseenter', () => {
            acceptBtn.style.background = '#d97706';
        });
        
        acceptBtn.addEventListener('mouseleave', () => {
            acceptBtn.style.background = '#f59e0b';
        });
    }
}

// Показати повідомлення про cookies через 1 секунду
setTimeout(showCookieConsent, 1000);

// Додавання Schema.org розмітки для SEO
const schemaData = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "name": "Premium Detailing",
    "image": "",
    "description": "Професійний детейлінг автомобілів у Києві",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "вул. Хрещатик, 25",
        "addressLocality": "Київ",
        "addressCountry": "UA"
    },
    "telephone": "+380441234567",
    "email": "info@premiumdetailing.com.ua",
    "openingHoursSpecification": [
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "09:00",
            "closes": "20:00"
        },
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Saturday", "Sunday"],
            "opens": "10:00",
            "closes": "18:00"
        }
    ],
    "priceRange": "1500-20000 UAH"
};

const script = document.createElement('script');
script.type = 'application/ld+json';
script.text = JSON.stringify(schemaData);
document.head.appendChild(script);

console.log('Premium Detailing Website loaded successfully!');

