// اسکریپت صفحه بازی‌ها
document.addEventListener('DOMContentLoaded', function() {
    // اسلایدر بازی‌های ویژه
    const sliderContainer = document.getElementById('gamesSlider');
    const sliderItems = document.querySelectorAll('.slider-item');
    const sliderPrev = document.getElementById('sliderPrev');
    const sliderNext = document.getElementById('sliderNext');
    
    let currentSlide = 0;
    const totalSlides = sliderItems.length;
    
    // تنظیم عرض اسلایدر
    function updateSlider() {
        if (sliderContainer) {
            sliderContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
    }
    
    // رفتن به اسلاید بعدی
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }
    
    // رفتن به اسلاید قبلی
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
    }
    
    // رویدادهای دکمه‌های اسلایدر
    if (sliderNext) sliderNext.addEventListener('click', nextSlide);
    if (sliderPrev) sliderPrev.addEventListener('click', prevSlide);
    
    // اسلایدر خودکار
    let slideInterval = setInterval(nextSlide, 5000);
    
    // توقف اسلایدر هنگام hover
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        sliderContainer.addEventListener('mouseleave', () => {
            slideInterval = setInterval(nextSlide, 5000);
        });
    }
    
    // جستجوی بازی‌ها
    const gameSearch = document.getElementById('gameSearch');
    const allGameCards = document.querySelectorAll('.all-game-card');
    
    if (gameSearch) {
        gameSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            allGameCards.forEach(card => {
                const gameTitle = card.querySelector('.game-title').textContent.toLowerCase();
                const gameDesc = card.querySelector('.game-description').textContent.toLowerCase();
                
                if (gameTitle.includes(searchTerm) || gameDesc.includes(searchTerm)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    }
    
    // فیلتر بازی‌ها بر اساس پلتفرم
    const gamesFilter = document.getElementById('gamesFilter');
    
    if (gamesFilter) {
        gamesFilter.addEventListener('change', function() {
            const filterValue = this.value;
            
            allGameCards.forEach(card => {
                if (filterValue === 'all') {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    // در نسخه کامل، هر کارت داده پلتفرم را دارد
                    // اینجا فقط یک شبیه‌سازی انجام می‌دهیم
                    const randomShow = Math.random() > 0.3;
                    
                    if (randomShow) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                }
            });
        });
    }
    
    // دکمه‌های بازی‌های ویژه
    const featuredGameButtons = document.querySelectorAll('.featured-game-overlay .btn');
    
    featuredGameButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const gameCard = this.closest('.featured-game-card');
            const gameTitle = gameCard.querySelector('.game-title').textContent;
            
            if (this.classList.contains('btn-primary')) {
                // دکمه "بازی کنید"
                showNotification(`در حال بارگذاری ${gameTitle}...`, 'info');
                
                // شبیه‌سازی بارگذاری
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال بارگذاری...';
                this.disabled = true;
                
                setTimeout(() => {
                    this.innerHTML = 'بازی کنید';
                    this.disabled = false;
                    showNotification(`${gameTitle} آماده بازی است!`, 'success');
                }, 2000);
            } else {
                // دکمه "مشاهده تریلر"
                showNotification(`در حال بارگذاری تریلر ${gameTitle}...`, 'info');
                
                // شبیه‌سازی باز شدن تریلر
                setTimeout(() => {
                    alert(`این یک دمو است! در نسخه کامل، تریلر ${gameTitle} نمایش داده می‌شود.`);
                }, 1000);
            }
        });
    });
    
    // دکمه‌های خرید/نصب بازی‌ها
    const gameActionButtons = document.querySelectorAll('.all-game-card .btn-primary');
    
    gameActionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const gameCard = this.closest('.all-game-card');
            const gameTitle = gameCard.querySelector('.game-title').textContent;
            const gamePrice = gameCard.querySelector('.game-price').textContent;
            
            if (gamePrice === 'رایگان') {
                // بازی رایگان - نصب
                showNotification(`در حال نصب ${gameTitle}...`, 'info');
                
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال نصب...';
                this.disabled = true;
                
                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-check"></i> نصب شده';
                    this.classList.remove('btn-primary');
                    this.classList.add('btn-outline');
                    showNotification(`${gameTitle} با موفقیت نصب شد!`, 'success');
                }, 3000);
            } else {
                // بازی پولی - خرید
                showNotification(`در حال اضافه کردن ${gameTitle} به سبد خرید...`, 'info');
                
                // شبیه‌سازی افزودن به سبد خرید
                setTimeout(() => {
                    showNotification(`${gameTitle} به سبد خرید اضافه شد!`, 'success');
                }, 1000);
            }
        });
    });
    
    // دکمه پخش ویدیو
    const videoPlayBtn = document.querySelector('.video-play-btn');
    
    if (videoPlayBtn) {
        videoPlayBtn.addEventListener('click', function() {
            showNotification('در حال بارگذاری ویدیو...', 'info');
            
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-play"></i>';
                alert('این یک دمو است! در نسخه کامل، ویدیوی پیش‌نمایش بازی‌های VR نمایش داده می‌شود.');
            }, 1500);
        });
    }
    
    // دکمه "بازی‌های بیشتر"
    const moreGamesBtn = document.querySelector('.games-pagination .btn');
    
    if (moreGamesBtn) {
        moreGamesBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            showNotification('در حال بارگذاری بازی‌های بیشتر...', 'info');
            
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال بارگذاری...';
            this.disabled = true;
            
            // شبیه‌سازی بارگذاری بازی‌های بیشتر
            setTimeout(() => {
                this.innerHTML = 'بازی‌های بیشتر';
                this.disabled = false;
                
                // ایجاد بازی‌های جدید (شبیه‌سازی)
                const newGames = [
                    {
                        title: 'Space Odyssey',
                        description: 'ماجراجویی در کهکشان‌های ناشناخته',
                        size: '38 GB',
                        players: '۱-۸ نفر',
                        price: '۱,۶۵۰,۰۰۰ تومان'
                    },
                    {
                        title: 'Cyber Ninja',
                        description: 'مبارزه در دنیای سایبرپانک',
                        size: '۴۵ GB',
                        players: '۱ نفر',
                        price: '۱,۹۹۰,۰۰۰ تومان'
                    }
                ];
                
                newGames.forEach((game, index) => {
                    const gameCard = document.createElement('div');
                    gameCard.className = 'all-game-card animate-slide-up';
                    gameCard.style.animationDelay = `${0.6 + (index * 0.1)}s`;
                    gameCard.innerHTML = `
                        <div class="all-game-image">
                            <img src="https://images.unsplash.com/photo-${index === 0 ? '1538481199705' : '1550745165-9bc0b252726f'}?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" alt="${game.title}">
                            <div class="game-badge">${index === 0 ? 'جدید' : 'اکشن'}</div>
                        </div>
                        <div class="all-game-content">
                            <h3 class="game-title">${game.title}</h3>
                            <p class="game-description">${game.description}</p>
                            <div class="game-details">
                                <span class="game-size"><i class="fas fa-download"></i> ${game.size}</span>
                                <span class="game-players"><i class="fas fa-users"></i> ${game.players}</span>
                            </div>
                            <div class="game-actions">
                                <span class="game-price">${game.price}</span>
                                <button class="btn btn-primary btn-small">خرید</button>
                            </div>
                        </div>
                    `;
                    
                    document.querySelector('.all-games-grid').appendChild(gameCard);
                    
                    // اضافه کردن رویداد به دکمه خرید جدید
                    gameCard.querySelector('.btn-primary').addEventListener('click', function() {
                        showNotification(`در حال اضافه کردن ${game.title} به سبد خرید...`, 'info');
                        
                        setTimeout(() => {
                            showNotification(`${game.title} به سبد خرید اضافه شد!`, 'success');
                        }, 1000);
                    });
                });
                
                showNotification('۲ بازی جدید بارگذاری شد!', 'success');
            }, 2000);
        });
    }
    
    // تگ‌های جستجو
    const searchTags = document.querySelectorAll('.search-tags .tag');
    
    searchTags.forEach(tag => {
        tag.addEventListener('click', function(e) {
            e.preventDefault();
            const tagText = this.textContent;
            
            if (gameSearch) {
                gameSearch.value = tagText;
                gameSearch.dispatchEvent(new Event('input'));
            }
        });
    });
    
    // انیمیشن‌های ورود
    const animatedElements = document.querySelectorAll('.animate-slide-up, .animate-scale, .animate-fade-up');
    
    function checkScroll() {
        animatedElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0) scale(1)';
            }
        });
    }
    
    window.addEventListener('scroll', checkScroll);
    window.addEventListener('load', checkScroll);
    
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
        checkScroll();
    }, 100);
});