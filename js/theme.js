// مدیریت حالت تاریک و روشن

document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // بررسی حالت ذخیره شده در localStorage
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // اعمال حالت ذخیره شده
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        updateThemeIcon('dark');
    } else {
        body.classList.remove('dark-mode');
        updateThemeIcon('light');
    }
    
    // تغییر حالت با کلیک روی دکمه
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            body.classList.toggle('dark-mode');
            
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                updateThemeIcon('dark');
                showNotification('حالت تاریک فعال شد', 'success');
            } else {
                localStorage.setItem('theme', 'light');
                updateThemeIcon('light');
                showNotification('حالت روشن فعال شد', 'success');
            }
        });
    }
    
    // تابع به‌روزرسانی آیکون
    function updateThemeIcon(theme) {
        if (!themeToggle) return;
        
        if (theme === 'dark') {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            themeToggle.setAttribute('title', 'تغییر به حالت روشن');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            themeToggle.setAttribute('title', 'تغییر به حالت تاریک');
        }
    }
    
    // تشخیص حالت سیستم
    function detectSystemTheme() {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    }
    
    // گوش دادن به تغییرات حالت سیستم
    if (window.matchMedia) {
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
        
        systemTheme.addEventListener('change', function(e) {
            // فقط اگر کاربر حالت را به صورت دستی تغییر نداده باشد
            if (!localStorage.getItem('theme')) {
                if (e.matches) {
                    body.classList.add('dark-mode');
                    updateThemeIcon('dark');
                } else {
                    body.classList.remove('dark-mode');
                    updateThemeIcon('light');
                }
            }
        });
    }
    
    
    if (typeof showNotification !== 'function') {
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
    }
});