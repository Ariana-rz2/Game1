// اسکریپت اصلی سایت Reality Gaming

document.addEventListener('DOMContentLoaded', function() {
    // فعال‌سازی منوی موبایل
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
        
        // بستن منو با کلیک روی لینک
        const navLinkItems = navLinks.querySelectorAll('.nav-link');
        navLinkItems.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                
                // آپدیت وضعیت فعال لینک
                navLinkItems.forEach(item => item.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
    
    // اسکرول نرم برای لینک‌های هدر
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // فقط برای لینک‌های داخلی
            if (href.startsWith('#') && href.length > 1) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // انیمیشن‌های هنگام اسکرول
    const revealElements = document.querySelectorAll('.reveal');
    
    function revealOnScroll() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        revealElements.forEach(element => {
            const revealTop = element.getBoundingClientRect().top;
            
            if (revealTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }
    
    // اجرا هنگام بارگذاری و اسکرول
    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', revealOnScroll);
    
    // شبیه‌سازی بارگذاری محتوا
    setTimeout(() => {
        revealOnScroll();
    }, 300);
    
    // افکت پارالاکس برای هیرو
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero) {
            const rate = scrolled * 0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
    
    // شمارنده آمار
    function animateCounter(element, target, duration) {
        let start = 0;
        const increment = target / (duration / 16); // 60fps
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + '+';
            }
        }, 16);
    }
    
    // فعال‌سازی شمارنده‌ها هنگام اسکرول به آنها
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function checkStatsVisibility() {
        const statsSection = document.querySelector('.hero-stats');
        
        if (statsSection) {
            const statsTop = statsSection.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (statsTop < windowHeight - 100) {
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.textContent);
                    if (!stat.classList.contains('animated')) {
                        stat.classList.add('animated');
                        animateCounter(stat, target, 1500);
                    }
                });
            }
        }
    }
    
    window.addEventListener('scroll', checkStatsVisibility);
    
    // کارت‌های بازی - افکت hover پیشرفته
    const gameCards = document.querySelectorAll('.game-card');
    
    gameCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
    
    // شبیه‌سازی سیستم ریتینگ
    const ratingContainers = document.querySelectorAll('.game-rating');
    
    ratingContainers.forEach(container => {
        const stars = container.querySelectorAll('i');
        const ratingValue = parseFloat(container.querySelector('span').textContent);
        
        stars.forEach((star, index) => {
            const starValue = index + 1;
            
            if (ratingValue >= starValue) {
                star.classList.remove('far', 'fa-star-half-alt');
                star.classList.add('fas', 'fa-star');
            } else if (ratingValue > starValue - 1 && ratingValue < starValue) {
                star.classList.remove('far', 'fa-star');
                star.classList.add('fas', 'fa-star-half-alt');
            } else {
                star.classList.remove('fas', 'fa-star-half-alt');
                star.classList.add('far', 'fa-star');
            }
        });
    });
    
    // نمایش پیام هنگام کلیک روی دکمه‌های "بازی کنید"
    const playButtons = document.querySelectorAll('a.btn-primary:contains("بازی کنید"), button:contains("بازی کنید")');
    
    playButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (!this.getAttribute('href') || this.getAttribute('href') === '#') {
                e.preventDefault();
                alert('این یک دمو است! در نسخه کامل، این دکمه شما را به صفحه بازی هدایت می‌کند.');
            }
        });
    });
    
    // دکمه‌های "دمو زنده"
    const demoButtons = document.querySelectorAll('.btn-outline:contains("دمو زنده")');
    
    demoButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال بارگذاری...';
            this.disabled = true;
            
            // شبیه‌سازی بارگذاری دمو
            setTimeout(() => {
                alert('دمو در حال بارگذاری است! در نسخه کامل، این دکمه دموی بازی را نمایش می‌دهد.');
                this.innerHTML = 'دمو زنده';
                this.disabled = false;
            }, 1500);
        });
    });
    
    // افزودن افکت به دکمه‌ها هنگام hover
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // سیستم اطلاع‌رسانی
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close"><i class="fas fa-times"></i></button>
        `;
        
        document.body.appendChild(notification);
        
        // بستن اطلاعیه
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', function() {
            notification.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => {
                notification.remove();
            }, 300);
        });
        
        // حذف خودکار بعد از 5 ثانیه
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.style.animation = 'fadeOut 0.3s ease forwards';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }
        }, 5000);
    }
    
    // استایل اطلاعیه‌ها
    const notificationStyle = document.createElement('style');
    notificationStyle.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            left: 20px;
            right: 20px;
            max-width: 400px;
            background: var(--card-bg);
            color: var(--text-color);
            border-radius: var(--border-radius);
            padding: 15px 20px;
            box-shadow: var(--shadow);
            display: flex;
            align-items: center;
            justify-content: space-between;
            z-index: 9999;
            animation: fadeInDown 0.5s ease forwards;
            border-right: 4px solid var(--primary-color);
        }
        
        .notification-success {
            border-right-color: #28a745;
        }
        
        .notification-error {
            border-right-color: #dc3545;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .notification-close {
            background: transparent;
            border: none;
            color: var(--text-light);
            cursor: pointer;
            font-size: 1.1rem;
            transition: var(--transition);
        }
        
        .notification-close:hover {
            color: var(--text-color);
        }
        
        @keyframes fadeOut {
            from {
                opacity: 1;
                transform: translateY(0);
            }
            to {
                opacity: 0;
                transform: translateY(-20px);
            }
        }
    `;
    document.head.appendChild(notificationStyle);
    
    // نمایش اطلاعیه خوش‌آمدگویی
    setTimeout(() => {
        showNotification('به وبسایت Reality Gaming خوش آمدید! بهترین تجربه بازی را با ما تجربه کنید.', 'success');
    }, 1000);
});