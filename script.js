/**
 * TAJI ART STUDIO - Script Core
 * Includes: Online Search, Music Controller (RGB), and Lightbox
 */

// ۱. انتخاب عناصر DOM
const gallery = document.getElementById('gallery');
const searchInput = document.getElementById('searchInput');
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
const playIcon = document.getElementById('playIcon');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const closeLightbox = document.getElementById('close-lightbox');

// ۲. تابع جستجوی آنلاین (از Unsplash/LoremFlickr)
function searchOnlineImages(query) {
    // نمایش حالت لودینگ
    gallery.innerHTML = `
        <div class="loading-container">
            <div class="spinner"></div>
            <p>در حال جستجو برای "${query}"...</p>
        </div>
    `;

    // ایجاد تاخیر برای نمایش بهتر انیمیشن لودینگ
    setTimeout(() => {
        gallery.innerHTML = '';
        const searchTerm = query.trim() === '' ? 'art' : query.trim();

        // تولید ۱۲ کارت عکس بر اساس جستجوی کاربر
        for (let i = 1; i <= 12; i++) {
            const card = document.createElement('div');
            card.className = 'card';
            
            // استفاده از lock برای جلوگیری از تکراری بودن عکس‌ها در هر بار جستجو
            const imageUrl = `https://loremflickr.com/600/600/${searchTerm}?lock=${i}`;
            
            card.innerHTML = `
                <div class="card-img-container">
                    <img src="${imageUrl}" alt="${searchTerm}" loading="lazy">
                </div>
                <div class="card-info">
                    <h3>${searchTerm} ${i}</h3>
                </div>
            `;
            
            // باز کردن لایت‌باکس هنگام کلیک
            card.onclick = () => openLightbox(imageUrl, searchTerm);
            gallery.appendChild(card);
        }
    }, 1000);
}

// ۳. مدیریت رویداد جستجو (با اینتر)
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchOnlineImages(e.target.value);
    }
});

// ۴. کنترل موسیقی و افکت RGB
musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
        // شروع پخش
        bgMusic.play().catch(err => {
            console.error("خطا در پخش موسیقی: ", err);
            alert("برای پخش موسیقی ابتدا باید یک بار در صفحه کلیک کنید.");
        });
        playIcon.textContent = '⏸';
        // اضافه کردن کلاس RGB که در CSS تعریف کردیم
        musicBtn.classList.add('music-playing-rgb');
    } else {
        // توقف پخش
        bgMusic.pause();
        playIcon.textContent = '▶';
        // حذف کلاس RGB
        musicBtn.classList.remove('music-playing-rgb');
    }
});

// ۵. سیستم Lightbox (نمایش بزرگ عکس)
function openLightbox(url, title) {
    lightboxImg.src = url;
    lightboxTitle.textContent = title;
    lightbox.classList.add('active');
}

// بستن لایت‌باکس
closeLightbox.onclick = () => lightbox.classList.remove('active');
lightbox.onclick = (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
    }
};

// ۶. اجرای اولیه سایت (نمایش عکس‌های پیش‌فرض)
window.onload = () => {
    searchOnlineImages('art');
};
