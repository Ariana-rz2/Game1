// اسکریپت صفحه ویژگی‌ها
document.addEventListener('DOMContentLoaded', function() {
    // تب‌های ویژگی‌ها
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // حذف کلاس active از تمام تب‌ها
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // اضافه کردن کلاس active به تب و پنل انتخاب شده
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
            
            // انیمیشن ورود
            const activePane = document.getElementById(tabId);
            activePane.style.opacity = '0';
            activePane.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                activePane.style.opacity = '1';
                activePane.style.transform = 'translateY(0)';
                activePane.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            }, 10);
        });
    });
    
    // انیمیشن شمارنده آمار
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    
    function animateCounter(element, target, duration) {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target + (element.getAttribute('data-count') > 99.9 ? '%' : '+');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + (element.getAttribute('data-count') > 99.9 ? '%' : '+');
            }
        }, 16);
    }
    
    function checkStatsVisibility() {
        statNumbers.forEach(stat => {
            const statPosition = stat.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (statPosition < screenPosition && !stat.classList.contains('animated')) {
                stat.classList.add('animated');
                const target = parseFloat(stat.getAttribute('data-count'));
                animateCounter(stat, target, 2000);
            }
        });
    }
    
    window.addEventListener('scroll', checkStatsVisibility);
    window.addEventListener('load', checkStatsVisibility);
    
    // انیمیشن کارت‌های گواهینامه
    const certCards = document.querySelectorAll('.cert-card');
    
    function checkCertsVisibility() {
        certCards.forEach(card => {
            const cardPosition = card.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (cardPosition < screenPosition) {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }
        });
    }
    
    window.addEventListener('scroll', checkCertsVisibility);
    window.addEventListener('load', checkCertsVisibility);
    
    // انیمیشن جدول مقایسه
    const tableRows = document.querySelectorAll('.table-row');
    
    function checkTableVisibility() {
        tableRows.forEach((row, index) => {
            const rowPosition = row.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (rowPosition < screenPosition) {
                setTimeout(() => {
                    row.style.opacity = '1';
                    row.style.transform = 'translateX(0)';
                }, index * 100);
            }
        });
    }
    
    // تنظیم استایل اولیه برای انیمیشن
    tableRows.forEach(row => {
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';
        row.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    window.addEventListener('scroll', checkTableVisibility);
    window.addEventListener('load', checkTableVisibility);
    
    // دکمه‌های CTA
    const ctaButtons = document.querySelectorAll('.cta-buttons .btn');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const buttonText = this.textContent.trim();
            
            if (buttonText.includes('عضویت')) {
                showNotification('در حال انتقال به صفحه عضویت...', 'info');
                
                // شبیه‌سازی بارگذاری
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال بارگذاری...';
                this.disabled = true;
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                    showNotification('صفحه عضویت بارگذاری شد!', 'success');
                }, 1500);
            } else if (buttonText.includes('بازی‌ها')) {
                // هدایت به صفحه بازی‌ها
                window.location.href = 'games.html';
            }
        });
    });
    
    // انیمیشن‌های تب‌ها
    const featureListItems = document.querySelectorAll('.feature-list li');
    
    featureListItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        // مشاهده تب فعال
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateX(0)';
                        item.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
                    }, 300);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(item.closest('.tab-pane'));
    });
    
    // تابع نمایش اطلاعیه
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
        
        // استایل اطلاعیه
        if (!document.querySelector('#notification-style')) {
            const style = document.createElement('style');
            style.id = 'notification-style';
            style.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    left: 20px;
                    right: 20px;
                    max-width: 400px;
                    background: var(--card-bg);
                    color: var(--text-color);
                    border-radius: 12px;
                    padding: 15px 20px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    z-index: 9999;
                    animation: fadeInDown 0.5s ease forwards;
                    border-right: 4px solid var(--primary-color);
                }
                
                .dark-mode .notification {
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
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
                    transition: all 0.3s ease;
                }
                
                .notification-close:hover {
                    color: var(--text-color);
                }
                
                @keyframes fadeInDown {
                    from {
                        opacity: 0;
                        transform: translateY(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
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
            document.head.appendChild(style);
        }
        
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
    
    // بارگذاری اولیه
    setTimeout(() => {
        checkStatsVisibility();
        checkCertsVisibility();
        checkTableVisibility();
    }, 100);
});