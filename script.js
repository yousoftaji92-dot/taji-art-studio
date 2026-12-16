// --- تنظیمات المان‌ها ---
const searchInput = document.getElementById('searchInput');
const gallery = document.getElementById('gallery');
const musicBtn = document.getElementById('musicBtn');
const playIcon = document.getElementById('playIcon');
const audio = document.getElementById('myAudio');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const closeLightbox = document.getElementById('close-lightbox');

// --- ۱. بخش موزیک و افکت RGB ---
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        audio.pause();
        playIcon.textContent = '▶';
        musicBtn.classList.remove('music-playing-rgb'); // حذف افکت نئون
    } else {
        audio.play().catch(err => console.log("خطا در پخش موزیک: مطمئن شو فایل music.mp3 وجود دارد."));
        playIcon.textContent = '⏸';
        musicBtn.classList.add('music-playing-rgb'); // فعال کردن افکت نئون
    }
    isPlaying = !isPlaying;
});

// اگر موزیک خودش تموم شد
audio.addEventListener('ended', () => {
    isPlaying = false;
    playIcon.textContent = '▶';
    musicBtn.classList.remove('music-playing-rgb');
});


// --- ۲. بخش جستجوی آنلاین عکس ---
async function searchImages(query) {
    gallery.innerHTML = '<div class="loading-container"><div class="spinner"></div>در حال جستجو...</div>';
    
    try {
        gallery.innerHTML = ''; // پاک کردن لودینگ
        for (let i = 1; i <= 12; i++) {
            const card = document.createElement('div');
            card.className = 'card';
            
            // استفاده از loremflickr برای دریافت عکس‌های تصادفی بر اساس کلمه جستجو شده
            // اضافه کردن lock برای اینکه هر بار عکس متفاوت بیاید
            const imageUrl = `https://loremflickr.com/${400}/300/${query}?lock=${i}`;
            
            card.innerHTML = `
                <div class="card-img-container">
                    <img src="${imageUrl}" alt="${query}" loading="lazy">
                </div>
                <div class="card-info">
                    <h3>${query} #${i}</h3>
                </div>
            `;

            // قابلیت کلیک روی عکس برای لایت‌باکس
            card.addEventListener('click', () => openLightbox(imageUrl, `${query} #${i}`));
            
            gallery.appendChild(card);
        }
    } catch (error) {
        gallery.innerHTML = '<p>خطا در بارگذاری تصاویر.</p>';
        console.error(error);
    }
}

// جستجو با زدن دکمه Enter
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) searchImages(query);
    }
});

// --- ۳. بخش لایت‌باکس ---
function openLightbox(url, title) {
    lightboxImg.src = url;
    lightboxTitle.textContent = title;
    lightbox.classList.add('active');
}

closeLightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
    lightboxImg.src = '';
});

// بستن لایت‌باکس با کلیک روی فضای خالی
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
});

// بارگذاری اولیه (مثلاً عکس‌های پیش‌فرض)
searchImages('abstract');
