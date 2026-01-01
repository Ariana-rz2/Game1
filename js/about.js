// اسکریپت صفحه درباره ما
document.addEventListener('DOMContentLoaded', function() {
    // انیمیشن مأموریت و چشم‌انداز
    const missionElements = document.querySelectorAll('.mission-text, .mission-image, .vision-text, .vision-image');
    
    function checkMissionVisibility() {
        missionElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateX(0)';
            }
        });
    }
    
    // تنظیم استایل اولیه برای انیمیشن
    missionElements.forEach(element => {
        const isRight = element.classList.contains('animate-fade-right');
        element.style.opacity = '0';
        element.style.transform = `translateX(${isRight ? '50px' : '-50px'})`;
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
    
    window.addEventListener('scroll', checkMissionVisibility);
    window.addEventListener('load', checkMissionVisibility);
    
    // انیمیشن ارزش‌ها
    const valueCards = document.querySelectorAll('.value-card');
    
    function checkValuesVisibility() {
        valueCards.forEach((card, index) => {
            const cardPosition = card.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (cardPosition < screenPosition) {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0) scale(1)';
                }, index * 200);
            }
        });
    }
    
    // تنظیم استایل اولیه
    valueCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.9)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    window.addEventListener('scroll', checkValuesVisibility);
    window.addEventListener('load', checkValuesVisibility);
    
    // انیمیشن تایم‌لاین
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    function checkTimelineVisibility() {
        timelineItems.forEach((item, index) => {
            const itemPosition = item.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (itemPosition < screenPosition) {
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, index * 300);
            }
        });
    }
    
    // تنظیم استایل اولیه
    timelineItems.forEach(item => {
        const isOdd = item.classList.contains('animate-fade-right');
        item.style.opacity = '0';
        item.style.transform = `translateX(${isOdd ? '100px' : '-100px'})`;
        item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
    
    window.addEventListener('scroll', checkTimelineVisibility);
    window.addEventListener('load', checkTimelineVisibility);
    
    // انیمیشن اعضای تیم
    const teamMembers = document.querySelectorAll('.team-member');
    
    function checkTeamVisibility() {
        teamMembers.forEach((member, index) => {
            const memberPosition = member.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (memberPosition < screenPosition) {
                setTimeout(() => {
                    member.style.opacity = '1';
                    member.style.transform = 'translateY(0) scale(1)';
                }, index * 200);
            }
        });
    }
    
    // تنظیم استایل اولیه
    teamMembers.forEach(member => {
        member.style.opacity = '0';
        member.style.transform = 'translateY(30px) scale(0.9)';
        member.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    window.addEventListener('scroll', checkTeamVisibility);
    window.addEventListener('load', checkTeamVisibility);
    
    // انیمیشن لوگوهای شرکا
    const partnerLogos = document.querySelectorAll('.partner-logo');
    
    function checkPartnersVisibility() {
        partnerLogos.forEach((logo, index) => {
            const logoPosition = logo.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (logoPosition < screenPosition) {
                setTimeout(() => {
                    logo.style.opacity = '1';
                    logo.style.filter = 'grayscale(0%)';
                    logo.style.transform = 'translateY(0)';
                }, index * 150);
            }
        });
    }
    
    // تنظیم استایل اولیه
    partnerLogos.forEach(logo => {
        logo.style.opacity = '0';
        logo.style.filter = 'grayscale(100%)';
        logo.style.transform = 'translateY(20px)';
        logo.style.transition = 'opacity 0.5s ease, filter 0.5s ease, transform 0.5s ease';
    });
    
    window.addEventListener('scroll', checkPartnersVisibility);
    window.addEventListener('load', checkPartnersVisibility);
    
    // دکمه‌های CTA
    const ctaButtons = document.querySelectorAll('.cta-buttons .btn');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const buttonText = this.textContent.trim();
            
            if (buttonText.includes('شروع')) {
                showNotification('در حال انتقال به صفحه عضویت...', 'info');
                
                // شبیه‌سازی بارگذاری
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال بارگذاری...';
                this.disabled = true;
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                    showNotification('به صفحه عضویت خوش آمدید!', 'success');
                }, 1500);
            } else if (buttonText.includes('تماس')) {
                showNotification('در حال انتقال به صفحه تماس...', 'info');
                
                // در نسخه کامل به صفحه تماس هدایت می‌شود
                setTimeout(() => {
                    alert('این یک دمو است! در نسخه کامل به صفحه تماس با ما هدایت می‌شوید.');
                }, 1000);
            }
        });
    });
    
    // رویدادهای شبکه‌های اجتماعی اعضای تیم
    const socialLinks = document.querySelectorAll('.member-social a');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const platform = this.querySelector('i').className;
            const memberName = this.closest('.team-member').querySelector('.member-name').textContent;
            
            let platformName = '';
            if (platform.includes('twitter')) platformName = 'توییتر';
            else if (platform.includes('linkedin')) platformName = 'لینکدین';
            else if (platform.includes('github')) platformName = 'گیت‌هاب';
            else if (platform.includes('dribbble')) platformName = 'دریبل';
            else if (platform.includes('facebook')) platformName = 'فیس‌بوک';
            else if (platform.includes('instagram')) platformName = 'اینستاگرام';
            
            showNotification(`در حال انتقال به ${platformName} ${memberName}...`, 'info');
        });
    });
    
    // انیمیشن لیست اهداف چشم‌انداز
    const visionGoals = document.querySelectorAll('.vision-goals li');
    
    visionGoals.forEach((goal, index) => {
        goal.style.opacity = '0';
        goal.style.transform = 'translateX(-30px)';
        
        // مشاهده عنصر
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        goal.style.opacity = '1';
                        goal.style.transform = 'translateX(0)';
                        goal.style.transition = `opacity 0.5s ease ${index * 0.2}s, transform 0.5s ease ${index * 0.2}s`;
                    }, 300);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(goal);
    });
    
    // افکت hover پیشرفته برای کارت‌های ارزش
    valueCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.05)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'var(--shadow)';
        });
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
        checkMissionVisibility();
        checkValuesVisibility();
        checkTimelineVisibility();
        checkTeamVisibility();
        checkPartnersVisibility();
    }, 100);
});