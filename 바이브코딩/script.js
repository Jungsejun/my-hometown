// DOM 요소들
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.getElementById('theme-toggle');
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

// 햄버거 메뉴 토글
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// 네비게이션 링크 클릭 시 메뉴 닫기
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 다크모드 토글
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);
    
    // 아이콘 변경
    const icon = themeToggle.querySelector('i');
    if (targetTheme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
});

// 저장된 테마 적용
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

// 테마에 따른 아이콘 설정
if (savedTheme === 'dark') {
    themeToggle.querySelector('i').className = 'fas fa-sun';
}

// 스무스 스크롤
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70; // 네비게이션 높이만큼 조정
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// 스크롤 시 네비게이션 활성화
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY + 100;
    
    navLinks.forEach(link => {
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const sectionTop = targetSection.offsetTop;
            const sectionBottom = sectionTop + targetSection.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navLinks.forEach(navLink => navLink.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });
    
    // 네비게이션 배경 변경
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        if (document.documentElement.getAttribute('data-theme') === 'dark') {
            navbar.style.background = 'rgba(26, 26, 26, 0.98)';
        }
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        if (document.documentElement.getAttribute('data-theme') === 'dark') {
            navbar.style.background = 'rgba(26, 26, 26, 0.95)';
        }
    }
});

// 페이지 로드 시 애니메이션
window.addEventListener('load', () => {
    // 히어로 섹션 애니메이션
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-buttons');
    heroElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // 특별한 애니메이션 효과
            if (entry.target.classList.contains('timeline-item')) {
                entry.target.style.animationDelay = '0.2s';
                entry.target.style.animationFillMode = 'both';
                entry.target.style.animationName = 'slideInFromSide';
                entry.target.style.animationDuration = '0.6s';
            }
            
            if (entry.target.classList.contains('project-card')) {
                const cards = document.querySelectorAll('.project-card');
                const index = Array.from(cards).indexOf(entry.target);
                entry.target.style.animationDelay = `${index * 0.1}s`;
                entry.target.style.animationFillMode = 'both';
                entry.target.style.animationName = 'fadeInUp';
                entry.target.style.animationDuration = '0.6s';
            }
        }
    });
}, observerOptions);

// 애니메이션할 요소들 관찰
const animateElements = document.querySelectorAll('.timeline-item, .project-card, .highlight-item, .contact-item');
animateElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    observer.observe(element);
});

// 타이핑 효과 (히어로 제목용)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 페이지 로드 후 타이핑 효과 시작
setTimeout(() => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 80);
    }
}, 1000);

// 명함 호버 효과
const businessCard = document.querySelector('.card');
if (businessCard) {
    businessCard.addEventListener('mouseenter', () => {
        businessCard.style.transform = 'rotateY(5deg) rotateX(5deg)';
        businessCard.style.transition = 'transform 0.3s ease';
    });
    
    businessCard.addEventListener('mouseleave', () => {
        businessCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
}

// 이스터 에그: 프로필 이미지 클릭
const profileImage = document.querySelector('.profile-image img');
if (profileImage) {
    let clickCount = 0;
    profileImage.addEventListener('click', () => {
        clickCount++;
        profileImage.style.transform = 'scale(1.1) rotate(360deg)';
        
        setTimeout(() => {
            profileImage.style.transform = 'scale(1) rotate(0deg)';
        }, 500);
        
        if (clickCount === 5) {
            showEasterEgg();
            clickCount = 0;
        }
    });
}

function showEasterEgg() {
    const easterEgg = document.createElement('div');
    easterEgg.innerHTML = '🎉 창업가 정세준의 숨겨진 메시지: "꿈을 현실로 만드는 중!" 🚀';
    easterEgg.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #FF6B6B, #FFA500);
        color: white;
        padding: 20px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 9999;
        font-weight: 600;
        text-align: center;
        animation: bounceIn 0.5s ease-out;
    `;
    
    document.body.appendChild(easterEgg);
    
    setTimeout(() => {
        easterEgg.style.animation = 'fadeOut 0.5s ease-out forwards';
        setTimeout(() => {
            document.body.removeChild(easterEgg);
        }, 500);
    }, 3000);
}

// CSS 애니메이션 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInFromSide {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes bounceIn {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.3);
        }
        50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.05);
        }
        70% {
            transform: translate(-50%, -50%) scale(0.9);
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
    
    .nav-menu a.active {
        color: var(--primary-color) !important;
        font-weight: 600;
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
`;

document.head.appendChild(style);

// 스크롤 진행률 표시
const scrollProgress = document.createElement('div');
scrollProgress.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, #FF6B6B, #FFA500);
    z-index: 9999;
    transition: width 0.1s ease;
`;
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.offsetHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = scrollPercent + '%';
});

// 연락처 이메일 클릭 시 클립보드 복사
const emailLink = document.querySelector('a[href^="mailto:"]');
if (emailLink) {
    emailLink.addEventListener('click', (e) => {
        e.preventDefault();
        const email = emailLink.textContent;
        
        navigator.clipboard.writeText(email).then(() => {
            showNotification('이메일 주소가 클립보드에 복사되었습니다! 📧');
        }).catch(() => {
            // 클립보드 API가 지원되지 않는 경우 기본 동작 실행
            window.location.href = emailLink.href;
        });
    });
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideInFromRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutToRight 0.3s ease-out forwards';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 추가 애니메이션 스타일
const additionalStyle = document.createElement('style');
additionalStyle.textContent = `
    @keyframes slideInFromRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutToRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;

document.head.appendChild(additionalStyle);

// Brand Color Extraction and Theme Application
function extractBrandColors(img) {
    const canvas = document.getElementById('color-extractor');
    const ctx = canvas.getContext('2d');
    
    canvas.width = img.width;
    canvas.height = img.height;
    
    try {
        ctx.drawImage(img, 0, 0, img.width, img.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const colors = extractDominantColors(imageData);
        
        applyBrandTheme(colors);
    } catch (error) {
        console.log('로고 색상 추출 중 오류:', error);
        // 기본 브랜드 색상 사용
        applyBrandTheme([
            { r: 0, g: 56, b: 118 },
            { r: 74, g: 144, b: 226 },
            { r: 0, g: 80, b: 158 }
        ]);
    }
}

function extractDominantColors(imageData) {
    const colors = [];
    const colorCounts = {};
    const data = imageData.data;
    
    // 픽셀 샘플링 (성능을 위해 일부만 검사)
    for (let i = 0; i < data.length; i += 16) { // 4픽셀마다 샘플링
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const alpha = data[i + 3];
        
        // 투명하거나 너무 밝거나 어두운 색상 제외
        if (alpha < 128 || (r > 240 && g > 240 && b > 240) || (r < 15 && g < 15 && b < 15)) {
            continue;
        }
        
        // 색상을 그룹화 (유사한 색상 합치기)
        const colorKey = `${Math.floor(r/20)}-${Math.floor(g/20)}-${Math.floor(b/20)}`;
        
        if (!colorCounts[colorKey]) {
            colorCounts[colorKey] = { r, g, b, count: 0 };
        }
        colorCounts[colorKey].count++;
    }
    
    // 가장 많이 사용된 색상들 정렬
    const sortedColors = Object.values(colorCounts)
        .sort((a, b) => b.count - a.count)
        .slice(0, 3);
    
    return sortedColors.length > 0 ? sortedColors : [
        { r: 0, g: 56, b: 118 },
        { r: 74, g: 144, b: 226 },
        { r: 0, g: 80, b: 158 }
    ];
}

function applyBrandTheme(colors) {
    const primary = colors[0];
    const secondary = colors[1] || colors[0];
    const accent = colors[2] || colors[1] || colors[0];
    
    // 색상을 더 세련되게 조정
    const adjustedPrimary = adjustColorForBranding(primary);
    const adjustedSecondary = adjustColorForBranding(secondary);
    const adjustedAccent = adjustColorForBranding(accent);
    
    const brandStyle = `
        :root {
            --brand-primary: rgb(${adjustedPrimary.r}, ${adjustedPrimary.g}, ${adjustedPrimary.b});
            --brand-secondary: rgb(${adjustedSecondary.r}, ${adjustedSecondary.g}, ${adjustedSecondary.b});
            --brand-accent: rgb(${adjustedAccent.r}, ${adjustedAccent.g}, ${adjustedAccent.b});
            --brand-gradient: linear-gradient(135deg, var(--brand-primary), var(--brand-secondary));
        }
        
        /* 브랜드 색상을 기존 테마와 자연스럽게 블렌딩 */
        .hero {
            background: linear-gradient(135deg, 
                var(--brand-primary), 
                var(--brand-secondary)), 
                var(--gradient);
            background-blend-mode: overlay;
        }
        
        .highlight {
            background: linear-gradient(45deg, var(--brand-accent), var(--brand-primary));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .btn-primary:hover {
            background: var(--brand-primary);
            border-color: var(--brand-primary);
        }
        
        .section-title::after {
            background: var(--brand-gradient);
        }
        
        .highlight-item:hover {
            border-color: var(--brand-primary);
            box-shadow: 0 15px 35px rgba(${adjustedPrimary.r}, ${adjustedPrimary.g}, ${adjustedPrimary.b}, 0.15);
        }
        
        .personality-card:hover {
            box-shadow: 0 20px 40px rgba(${adjustedPrimary.r}, ${adjustedPrimary.g}, ${adjustedPrimary.b}, 0.1);
        }
        
        .project-card::before {
            background: var(--brand-gradient);
        }
        
        .timeline-dot {
            background: var(--brand-primary);
        }
        
        .tag {
            background: var(--brand-gradient);
        }
        
        /* 미묘한 브랜드 강조 */
        .nav-menu a:hover,
        .nav-menu a.active {
            color: var(--brand-primary) !important;
        }
        
        .contact-item a:hover {
            color: var(--brand-primary);
        }
        
        .theme-btn {
            border-color: var(--brand-primary);
            color: var(--brand-primary);
        }
        
        .theme-btn:hover {
            background: var(--brand-primary);
        }
    `;
    
    const styleElement = document.getElementById('brand-colors');
    styleElement.textContent = brandStyle;
    
    console.log('브랜드 테마가 적용되었습니다:', { primary: adjustedPrimary, secondary: adjustedSecondary, accent: adjustedAccent });
}

function adjustColorForBranding(color) {
    // 색상을 웹사이트에 더 적합하게 조정
    let { r, g, b } = color;
    
    // 너무 밝거나 어두운 색상 조정
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    
    if (luminance > 0.8) {
        // 너무 밝으면 어둡게
        r = Math.max(r - 60, 50);
        g = Math.max(g - 60, 50);
        b = Math.max(b - 60, 50);
    } else if (luminance < 0.2) {
        // 너무 어두우면 밝게
        r = Math.min(r + 40, 200);
        g = Math.min(g + 40, 200);
        b = Math.min(b + 40, 200);
    }
    
    return { r: Math.round(r), g: Math.round(g), b: Math.round(b) };
}

// 로고 로드 실패 시 기본 테마 적용
window.addEventListener('load', () => {
    setTimeout(() => {
        const logo = document.getElementById('brand-logo');
        if (!logo.complete || logo.naturalHeight === 0) {
            console.log('로고 로드 실패, 기본 브랜드 테마 적용');
            applyBrandTheme([
                { r: 0, g: 56, b: 118 },
                { r: 74, g: 144, b: 226 },
                { r: 0, g: 80, b: 158 }
            ]);
        }
    }, 2000);
});

// Daisy Animation Effects
document.addEventListener('DOMContentLoaded', function() {
    // 데이지 요소들을 순차적으로 나타나게 하기
    const daisies = document.querySelectorAll('.daisy-decoration');
    daisies.forEach((daisy, index) => {
        daisy.style.opacity = '0';
        daisy.style.transform = 'scale(0)';
        
        setTimeout(() => {
            daisy.style.transition = 'all 0.8s ease-out';
            daisy.style.opacity = daisy.classList.contains('daisy-small') ? '0.08' : 
                                daisy.classList.contains('daisy-medium') ? '0.1' : '0.12';
            daisy.style.transform = 'scale(1)';
        }, 1000 + (index * 200));
    });
});

// 스크롤 시 데이지들이 약간 반응하는 효과
let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    const daisies = document.querySelectorAll('.daisy-decoration');
    
    daisies.forEach((daisy, index) => {
        const scrollDiff = currentScrollY - lastScrollY;
        const currentTransform = daisy.style.transform || '';
        const baseRotation = (index * 15) % 360;
        const scrollRotation = (scrollDiff * 0.1) % 360;
        
        if (Math.abs(scrollDiff) > 5) {
            daisy.style.transform = `${currentTransform} rotate(${baseRotation + scrollRotation}deg)`;
        }
    });
    
    lastScrollY = currentScrollY;
});

// 마우스 움직임에 따라 데이지들이 미묘하게 반응
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    const floatingDaisies = document.querySelectorAll('.hero .daisy-decoration');
    floatingDaisies.forEach((daisy, index) => {
        const speed = (index + 1) * 0.5;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        
        daisy.style.transform += ` translate(${x}px, ${y}px)`;
    });
});

// 데이지 클릭 시 특별한 효과
document.querySelectorAll('.daisy-decoration').forEach(daisy => {
    daisy.addEventListener('click', function() {
        this.style.animation = 'daisyPulse 0.6s ease-out';
        
        // 작은 데이지들이 퍼지는 효과
        for (let i = 0; i < 5; i++) {
            createFloatingDaisy(this);
        }
        
        setTimeout(() => {
            this.style.animation = '';
        }, 600);
    });
});

function createFloatingDaisy(sourceElement) {
    const newDaisy = document.createElement('div');
    newDaisy.className = 'daisy-decoration daisy-small';
    newDaisy.style.position = 'fixed';
    newDaisy.style.pointerEvents = 'none';
    newDaisy.style.zIndex = '9999';
    
    const rect = sourceElement.getBoundingClientRect();
    newDaisy.style.left = rect.left + 'px';
    newDaisy.style.top = rect.top + 'px';
    
    document.body.appendChild(newDaisy);
    
    const randomX = (Math.random() - 0.5) * 200;
    const randomY = (Math.random() - 0.5) * 200;
    
    newDaisy.style.transition = 'all 2s ease-out';
    newDaisy.style.transform = `translate(${randomX}px, ${randomY}px) scale(0)`;
    newDaisy.style.opacity = '0';
    
    setTimeout(() => {
        document.body.removeChild(newDaisy);
    }, 2000);
}

// ========== ULTIMATE INTERACTIVE EFFECTS ==========

// 1. Confetti Effect on Button Click
function triggerConfetti() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57']
    });
}

// 2. Random Button Colors
const colorClasses = ['color-1', 'color-2', 'color-3', 'color-4', 'color-5', 'color-6'];

function randomizeButtonColor(button) {
    colorClasses.forEach(cls => button.classList.remove(cls));
    const randomColor = colorClasses[Math.floor(Math.random() * colorClasses.length)];
    button.classList.add(randomColor);
}

// 3. Heart Animation System
let heartCount = 0;
let lastHeartClick = 0;

function handleHeartClick() {
    const heartIcon = document.querySelector('.heart-icon');
    const heartCountDisplay = document.querySelector('.heart-count');
    const currentTime = Date.now();
    
    heartCount++;
    heartCountDisplay.textContent = heartCount;
    
    if (currentTime - lastHeartClick < 300) {
        heartIcon.classList.add('explode');
        createHeartParticles();
        setTimeout(() => heartIcon.classList.remove('explode'), 800);
    } else {
        heartIcon.classList.add('pulse');
        setTimeout(() => heartIcon.classList.remove('pulse'), 600);
    }
    
    lastHeartClick = currentTime;
}

function createHeartParticles() {
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = '💖';
        particle.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            font-size: 20px;
            pointer-events: none;
            z-index: 9999;
            animation: heartParticle 2s ease-out forwards;
            transform: translate(-50%, -50%) rotate(${Math.random() * 360}deg);
        `;
        
        document.body.appendChild(particle);
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 2000);
    }
}

// 4. Counter Animation
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const increment = target / 50;
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 50);
}

// 5. Typing Animation
function typeWriter(element, text, speed = 100) {
    element.classList.add('typing');
    let i = 0;
    element.textContent = '';
    
    const timer = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
            element.classList.remove('typing');
        }
    }, speed);
}

// 6. Stars Background Animation
function createStarsBackground() {
    const canvas = document.getElementById('stars-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const stars = [];
    const numStars = 100;
    
    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2,
            speed: Math.random() * 0.5 + 0.1,
            opacity: Math.random() * 0.5 + 0.3
        });
    }
    
    function animateStars() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        stars.forEach(star => {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
            ctx.fill();
            
            star.y += star.speed;
            if (star.y > canvas.height) {
                star.y = 0;
                star.x = Math.random() * canvas.width;
            }
        });
        
        requestAnimationFrame(animateStars);
    }
    
    animateStars();
}

// 7. Mouse Drawing Feature
let isDrawing = false;
let drawingMode = false;

function initDrawingCanvas() {
    const canvas = document.getElementById('drawing-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    ctx.strokeStyle = '#ff6b6b';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    document.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === 'd') {
            toggleDrawingMode();
        }
        if (e.key.toLowerCase() === 'c') {
            clearCanvas();
        }
    });
    
    function startDrawing(e) {
        if (!drawingMode) return;
        isDrawing = true;
        ctx.beginPath();
        ctx.moveTo(e.clientX, e.clientY);
    }
    
    function draw(e) {
        if (!isDrawing || !drawingMode) return;
        ctx.lineTo(e.clientX, e.clientY);
        ctx.stroke();
    }
    
    function stopDrawing() {
        isDrawing = false;
    }
    
    function toggleDrawingMode() {
        drawingMode = !drawingMode;
        canvas.classList.toggle('drawing-mode', drawingMode);
        
        showNotification(drawingMode ? '🎨 Drawing Mode ON (Press C to clear)' : '🎨 Drawing Mode OFF');
    }
    
    function clearCanvas() {
        if (drawingMode) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
}

// 8. Scroll Effects
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');
    const fadeElements = document.querySelectorAll('.fade-in');
    const counters = document.querySelectorAll('.counter');
    let countersAnimated = false;
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        fadeElements.forEach(element => {
            const elementTop = element.offsetTop;
            const windowHeight = window.innerHeight;
            
            if (scrollY > elementTop - windowHeight + 100) {
                element.classList.add('visible');
            }
        });
        
        if (!countersAnimated && scrollY > 300) {
            counters.forEach(counter => animateCounter(counter));
            countersAnimated = true;
        }
    });
}

// 9. Enhanced Button Click Effects
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            button.classList.add('clicked');
            triggerConfetti();
            randomizeButtonColor(button);
            
            setTimeout(() => {
                button.classList.remove('clicked');
            }, 300);
            
            setTimeout(() => {
                const href = button.getAttribute('href');
                if (href && href.startsWith('#')) {
                    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                } else if (href) {
                    window.open(href, '_blank');
                }
            }, 500);
        });
    });
}

// 10. Enhanced Card Effects
function initCardEffects() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('clicked');
            
            if (card.classList.contains('clicked')) {
                confetti({
                    particleCount: 50,
                    spread: 60,
                    origin: { x: 0.5, y: 0.7 },
                    colors: ['#FFD700', '#FFA500', '#FF6347']
                });
            }
        });
    });
}

// Peace Minus One Logo Animation Control
function initPeaceMinusOneAnimation() {
    const logo = document.getElementById('peaceminusone-logo');
    const mainContent = document.querySelector('.hero');
    
    // Hide main content initially
    if (mainContent) {
        mainContent.style.opacity = '0';
        mainContent.style.pointerEvents = 'none';
    }
    
    // After animation completes, show main content
    setTimeout(() => {
        logo.classList.add('completed');
        
        setTimeout(() => {
            logo.style.display = 'none';
            if (mainContent) {
                mainContent.style.transition = 'opacity 1s ease-out';
                mainContent.style.opacity = '1';
                mainContent.style.pointerEvents = 'all';
            }
        }, 2000);
    }, 7000); // Total animation time
}

// Initialize all effects
document.addEventListener('DOMContentLoaded', () => {
    // Start Peace Minus One animation first
    initPeaceMinusOneAnimation();
    // Delay other animations until Peace Minus One animation is done
    setTimeout(() => {
        const typingElement = document.querySelector('.typing-text');
        if (typingElement) {
            const text = typingElement.getAttribute('data-text');
            setTimeout(() => typeWriter(typingElement, text, 150), 2000);
        }
        
        const heartIcon = document.querySelector('.heart-icon');
        if (heartIcon) {
            heartIcon.addEventListener('click', handleHeartClick);
        }
        
        createStarsBackground();
        initDrawingCanvas();
        initScrollEffects();
        initButtonEffects();
        initCardEffects();
        
        // Show instructions after Peace Minus One animation
        setTimeout(() => {
            const instructions = document.createElement('div');
            instructions.innerHTML = `
                <div style="position: fixed; bottom: 20px; left: 20px; background: rgba(0,0,0,0.8); color: white; padding: 15px; border-radius: 10px; z-index: 9999; max-width: 300px; font-size: 14px;">
                    <strong>🎮 Interactive Controls:</strong><br>
                    • Press <kbd>D</kbd> to toggle drawing mode<br>
                    • Press <kbd>C</kbd> to clear drawings<br>
                    • Click buttons for confetti! 🎉<br>
                    • Double-click ❤️ for explosion!<br>
                    • Hover & click everything! ✨
                </div>
            `;
            document.body.appendChild(instructions);
            
            setTimeout(() => {
                if (instructions.parentNode) {
                    instructions.parentNode.removeChild(instructions);
                }
            }, 8000);
        }, 2000);
    }, 8000); // Wait for Peace Minus One animation to complete
    
    // Initialize challenge system after main animations
    setTimeout(() => {
        initChallengeSystem();
    }, 9000);
});

// Challenge Management System
class ChallengeManager {
    constructor() {
        this.challenges = this.loadChallenges();
        this.nextId = this.getNextId();
        this.initEventListeners();
        this.renderChallenges();
        this.updateStats();
    }
    
    loadChallenges() {
        const saved = localStorage.getItem('sejun-challenges');
        if (saved) {
            return JSON.parse(saved);
        }
        // Default challenges
        return [
            {
                id: 1,
                text: '홍철이형과 함께 여행 떠나기',
                completed: false,
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                text: '재원이형과 같이 일하기',
                completed: false,
                createdAt: new Date().toISOString()
            },
            {
                id: 3,
                text: '스스로 성장하는 한 해가 되기',
                completed: false,
                createdAt: new Date().toISOString()
            }
        ];
    }
    
    saveChallenges() {
        localStorage.setItem('sejun-challenges', JSON.stringify(this.challenges));
    }
    
    getNextId() {
        if (this.challenges.length === 0) return 1;
        return Math.max(...this.challenges.map(c => c.id)) + 1;
    }
    
    initEventListeners() {
        const addBtn = document.getElementById('add-challenge-btn');
        const input = document.getElementById('challenge-input');
        
        addBtn.addEventListener('click', () => this.addChallenge());
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addChallenge();
        });
    }
    
    addChallenge() {
        const input = document.getElementById('challenge-input');
        const text = input.value.trim();
        
        if (!text) {
            this.showMessage('챌린지 내용을 입력해주세요!', 'warning');
            return;
        }
        
        if (text.length > 100) {
            this.showMessage('챌린지는 100자 이내로 입력해주세요!', 'warning');
            return;
        }
        
        const challenge = {
            id: this.nextId++,
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.challenges.push(challenge);
        this.saveChallenges();
        this.renderChallenges();
        this.updateStats();
        
        input.value = '';
        this.showMessage('새로운 챌린지가 추가되었습니다! 🎯', 'success');
        
        // Trigger confetti
        if (typeof confetti !== 'undefined') {
            confetti({
                particleCount: 50,
                spread: 70,
                origin: { y: 0.6 }
            });
        }
    }
    
    toggleChallenge(id) {
        const challenge = this.challenges.find(c => c.id === id);
        if (challenge) {
            challenge.completed = !challenge.completed;
            this.saveChallenges();
            this.renderChallenges();
            this.updateStats();
            
            if (challenge.completed) {
                this.showMessage('챌린지 완료! 잘했어요! 🎉', 'success');
                // Trigger confetti for completion
                if (typeof confetti !== 'undefined') {
                    confetti({
                        particleCount: 100,
                        spread: 70,
                        origin: { y: 0.6 }
                    });
                }
            }
        }
    }
    
    editChallenge(id) {
        const challenge = this.challenges.find(c => c.id === id);
        if (!challenge) return;
        
        const newText = prompt('챌린지를 수정하세요:', challenge.text);
        if (newText !== null && newText.trim() !== '') {
            if (newText.trim().length > 100) {
                this.showMessage('챌린지는 100자 이내로 입력해주세요!', 'warning');
                return;
            }
            
            challenge.text = newText.trim();
            this.saveChallenges();
            this.renderChallenges();
            this.showMessage('챌린지가 수정되었습니다! ✏️', 'success');
        }
    }
    
    deleteChallenge(id) {
        const challenge = this.challenges.find(c => c.id === id);
        if (!challenge) return;
        
        if (confirm(`"${challenge.text}" 챌린지를 삭제하시겠습니까?`)) {
            this.challenges = this.challenges.filter(c => c.id !== id);
            this.saveChallenges();
            this.renderChallenges();
            this.updateStats();
            this.showMessage('챌린지가 삭제되었습니다.', 'info');
        }
    }
    
    renderChallenges() {
        const list = document.getElementById('challenge-list');
        
        if (this.challenges.length === 0) {
            list.innerHTML = `
                <div class="challenge-empty">
                    <i class="fas fa-clipboard-list"></i>
                    <p>아직 챌린지가 없습니다.<br>새로운 목표를 추가해보세요!</p>
                </div>
            `;
            return;
        }
        
        list.innerHTML = this.challenges.map(challenge => `
            <li class="challenge-item ${challenge.completed ? 'completed' : ''}" data-id="${challenge.id}">
                <input type="checkbox" 
                       class="challenge-checkbox" 
                       ${challenge.completed ? 'checked' : ''}
                       onchange="challengeManager.toggleChallenge(${challenge.id})">
                <span class="challenge-text">${this.escapeHtml(challenge.text)}</span>
                <span class="challenge-date">${this.formatDate(challenge.createdAt)}</span>
                <div class="challenge-actions">
                    <button class="edit-challenge" onclick="challengeManager.editChallenge(${challenge.id})" title="수정">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="delete-challenge" onclick="challengeManager.deleteChallenge(${challenge.id})" title="삭제">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </li>
        `).join('');
    }
    
    updateStats() {
        const total = this.challenges.length;
        const completed = this.challenges.filter(c => c.completed).length;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
        
        document.getElementById('total-challenges').textContent = total;
        document.getElementById('completed-challenges').textContent = completed;
        document.getElementById('progress-percentage').textContent = `${percentage}%`;
    }
    
    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) return '오늘';
        if (diffDays === 2) return '어제';
        if (diffDays <= 7) return `${diffDays-1}일 전`;
        
        return date.toLocaleDateString('ko-KR', { 
            month: 'short', 
            day: 'numeric' 
        });
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    showMessage(message, type = 'info') {
        const messageEl = document.createElement('div');
        messageEl.className = `challenge-message challenge-message-${type}`;
        messageEl.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 
                           type === 'warning' ? 'fa-exclamation-triangle' : 
                           'fa-info-circle'}"></i>
            ${message}
        `;
        
        document.body.appendChild(messageEl);
        
        setTimeout(() => {
            messageEl.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            messageEl.classList.remove('show');
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.parentNode.removeChild(messageEl);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize challenge system
let challengeManager;

function initChallengeSystem() {
    challengeManager = new ChallengeManager();
}

window.addEventListener('resize', () => {
    const starsCanvas = document.getElementById('stars-canvas');
    const drawingCanvas = document.getElementById('drawing-canvas');
    
    starsCanvas.width = window.innerWidth;
    starsCanvas.height = window.innerHeight;
    drawingCanvas.width = window.innerWidth;
    drawingCanvas.height = window.innerHeight;
});

const heartParticleStyle = document.createElement('style');
heartParticleStyle.textContent = `
    @keyframes heartParticle {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translate(calc(-50% + ${Math.random() * 200 - 100}px), calc(-50% - 150px)) scale(0.3) rotate(720deg);
        }
    }
`;
document.head.appendChild(heartParticleStyle);