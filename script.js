// این فهرست فعلاً نمونه است.
// برای نمایش عکس پینترست باید آدرس مستقیم فایل عکس را در image بگذاری.
// آدرس صفحه‌ی پین به‌تنهایی معمولاً آدرس عکس نیست.
const pinterestPins = [
    {
        id: 1,
        title: "طرح هنری اول",
        image: "https://picsum.photos/id/101/400/600",
        pinUrl: ""
    },
    {
        id: 2,
        title: "طرح هنری دوم",
        image: "https://picsum.photos/id/102/400/600",
        pinUrl: ""
    }
];

let currentUser = localStorage.getItem("loggedInUser");
let favorites = JSON.parse(localStorage.getItem("userFavorites") || "[]");

function updateUI() {
    const authButtons = document.getElementById("authButtons");
    const userProfile = document.getElementById("userProfile");
    const userNameDisplay = document.getElementById("userNameDisplay");

    if (currentUser) {
        authButtons.style.display = "none";
        userProfile.style.display = "flex";
        userNameDisplay.textContent = `سلام، ${currentUser}`;
    } else {
        authButtons.style.display = "flex";
        userProfile.style.display = "none";
    }

    renderGallery();
}

function renderGallery(filter = "") {
    const gallery = document.getElementById("gallery");
    gallery.replaceChildren();

    const query = filter.trim().toLowerCase();

    const shownPins = pinterestPins.filter(pin =>
        pin.title.toLowerCase().includes(query)
    );

    if (shownPins.length === 0) {
        gallery.textContent = "تصویری پیدا نشد.";
        return;
    }

    shownPins.forEach(pin => {
        const item = document.createElement("div");
        item.className = "gallery-item";
        item.setAttribute("data-aos", "fade-up");

        const favButton = document.createElement("button");
        favButton.className = `fav-btn ${favorites.includes(pin.id) ? "active" : ""}`;
        favButton.type = "button";
        favButton.title = "علاقه‌مندی‌ها";
        favButton.innerHTML = '<i class="fas fa-heart"></i>';
        favButton.addEventListener("click", () => toggleFavorite(pin.id));

        const link = document.createElement("a");
        link.href = pin.image;
        link.dataset.lightbox = "my-gallery";
        link.dataset.title = pin.title;

        const image = document.createElement("img");
        image.src = pin.image;
        image.alt = pin.title;
        image.loading = "lazy";

        link.appendChild(image);
        item.append(favButton, link);
        gallery.appendChild(item);
    });

    if (window.AOS) AOS.refresh();
}

function searchGallery() {
    renderGallery(document.getElementById("searchInput").value);
}

function toggleFavorite(id) {
    if (!currentUser) {
        alert("لطفاً ابتدا وارد شوید!");
        return;
    }

    const index = favorites.indexOf(id);
    if (index >= 0) {
        favorites.splice(index, 1);
    } else {
        favorites.push(id);
    }

    localStorage.setItem("userFavorites", JSON.stringify(favorites));
    renderGallery(document.getElementById("searchInput").value);
}

function showFavorites() {
    const titles = pinterestPins
        .filter(pin => favorites.includes(pin.id))
        .map(pin => pin.title);

    alert(titles.length
        ? "علاقه‌مندی‌های شما:\n" + titles.join("\n")
        : "هنوز عکسی را به علاقه‌مندی‌ها اضافه نکرده‌ای!");
}

function handleSignup() {
    const user = document.getElementById("regUser").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const pass = document.getElementById("regPass").value;

    if (!user || !email || !pass) {
        alert("لطفاً همه‌ی فیلدها را پر کنید.");
        return;
    }

    if (localStorage.getItem(user)) {
        alert("این نام کاربری قبلاً ثبت شده است.");
        return;
    }

    localStorage.setItem(user, JSON.stringify({ email, pass }));
    alert("ثبت‌نام انجام شد. حالا وارد شوید.");
    closeModal();
}

function handleLogin() {
    const user = document.getElementById("loginUser").value.trim();
    const pass = document.getElementById("loginPass").value;
    const savedData = localStorage.getItem(user);

    if (!savedData) {
        alert("نام کاربری یا رمز عبور اشتباه است!");
        return;
    }

    try {
        if (JSON.parse(savedData).pass !== pass) {
            alert("نام کاربری یا رمز عبور اشتباه است!");
            return;
        }
    } catch {
        alert("اطلاعات حساب قابل خواندن نیست.");
        return;
    }

    currentUser = user;
    localStorage.setItem("loggedInUser", user);
    updateUI();
    closeModal();
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem("loggedInUser");
    updateUI();
}

function openLogin() {
    document.getElementById("loginModal").style.display = "flex";
}

function openSignup() {
    document.getElementById("signupModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("loginModal").style.display = "none";
    document.getElementById("signupModal").style.display = "none";
}

window.addEventListener("click", event => {
    if (event.target.classList.contains("modal")) closeModal();
});

document.addEventListener("DOMContentLoaded", () => {
    if (window.AOS) AOS.init({ duration: 1000 });
    updateUI();
});
