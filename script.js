// 照片設定 - 總共40張
const photoPath = "images/";
const totalPhotos = 40;

// 建立照片陣列
const photos = [];
for (let i = 1; i <= totalPhotos; i++) {
    photos.push(`${photoPath}LINE_ALBUM_20251004～1008日本大阪🇯🇵_260423_${i}.jpg`);
}

let currentSlide = 0;

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    createFallingHearts();
    initCarousel();
    initPhotoWall();
    startTimer();
    setInterval(autoSlide, 5000);
});

// 飄落愛心效果
function createFallingHearts() {
    const container = document.getElementById('hearts-container');
    const heartEmojis = ['💕', '💖', '💗', '💓', '💘', '❤️', '💝'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
        heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 13000);
    }, 300);
}

// 初始化輪播
function initCarousel() {
    const track = document.getElementById('carouselTrack');
    const dotsContainer = document.getElementById('dotsContainer');
    
    photos.forEach((photo, index) => {
        // 建立投影片
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        slide.innerHTML = `<img src="${photo}" alt="照片 ${index + 1}">`;
        track.appendChild(slide);
        
        // 建立點點
        const dot = document.createElement('div');
        dot.className = 'dot' + (index === 0 ? ' active' : '');
        dot.onclick = () => goToSlide(index);
        dotsContainer.appendChild(dot);
    });
    
    updateCarousel();
}

function updateCarousel() {
    const track = document.getElementById('carouselTrack');
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % photos.length;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + photos.length) % photos.length;
    updateCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

function autoSlide() {
    nextSlide();
}

// 初始化照片牆
function initPhotoWall() {
    const wall = document.getElementById('photoWall');
    
    photos.forEach((photo, index) => {
        const item = document.createElement('div');
        item.className = 'photo-item';
        item.innerHTML = `<img src="${photo}" alt="照片 ${index + 1}">`;
        wall.appendChild(item);
    });
}

// 戀愛計時器
function startTimer() {
    // 在一起的日期 - 2022年3月6日
    const startDate = new Date('2022-03-06');
    
    function updateTimer() {
        const now = new Date();
        const diff = now - startDate;
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);
}