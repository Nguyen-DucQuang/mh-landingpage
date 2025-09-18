if (document.querySelector('.action-today-section .swiper')) {
  new Swiper('.action-today-section .swiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    speed: 800,
    pagination: {
      el: '.action-today-section .swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.action-today-section .swiper-button-prev',
      prevEl: '.action-today-section .swiper-button-next',
    },
    breakpoints: {
      700: {
        slidesPerView: 2,
      },
      1100: {
        slidesPerView: 3,
      },
    },
    effect: 'slide',
  });
}

// 📜 Hiển thị animation khi cuộn tới (kích hoạt khi kéo lên hoặc xuống)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      } else {
        entry.target.classList.remove('show');
      }
    });
  },
  {
    threshold: 0.1,
  }
);

document.querySelectorAll('.animate').forEach((el) => observer.observe(el));

function moveNavIndicator() {
  const indicator = document.querySelector('.main-nav__indicator');
  const activeLink = document.querySelector('.main-nav .nav-link.active');
  const nav = document.querySelector('.main-nav');
  if (indicator && activeLink && nav) {
    const linkRect = activeLink.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();
    indicator.style.width = linkRect.width + 'px';
    indicator.style.left = linkRect.left - navRect.left + 'px';
  }
}

document.addEventListener('DOMContentLoaded', function () {
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  const logo = document.querySelector('.header-logo');
  const navToggle = document.querySelector('.main-nav__toggle');
  const navUl = document.querySelector('.main-nav ul');
  const form = document.querySelector('.register-form');
  const popup = document.getElementById('success-popup');
  const closeBtn = document.getElementById('close-success-popup');
  let popupTimeout;

  navLinks.forEach((link) => {
    link.addEventListener('click', function (e) {
      // Hiệu ứng cuộn mượt
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          navLinks.forEach((l) => l.classList.remove('active'));
          this.classList.add('active');
          target.scrollIntoView({ behavior: 'smooth' });
          moveNavIndicator();
          // Đóng menu khi chọn trên mobile
          if (window.innerWidth <= 900 && navUl) {
            navUl.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
          }
        }
      }
    });
  });
  // Đảm bảo logo không bao giờ có class active
  if (logo) logo.classList.remove('active');

  // Hamburger menu toggle
  if (navToggle && navUl) {
    navToggle.addEventListener('click', function () {
      const isOpen = navUl.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  if (form && popup && closeBtn) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      popup.style.display = 'flex';
      popup.classList.add('show');
      form.reset();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      clearTimeout(popupTimeout);
      popupTimeout = setTimeout(() => {
        popup.classList.remove('show');
        setTimeout(() => { popup.style.display = 'none'; }, 350);
      }, 2500);
    });
    closeBtn.addEventListener('click', function () {
      popup.classList.remove('show');
      clearTimeout(popupTimeout);
      setTimeout(() => { popup.style.display = 'none'; }, 350);
    });
  }

  // Hàm hiện popup với animation
  window.showSuccessPopup = function() {
    popup.style.display = 'flex';
    const content = popup.querySelector('.popup-content-anim');
    content.style.animation = 'none'; // reset nếu cần
    void content.offsetWidth; // force reflow
    content.style.animation = null; // chạy lại animation
  }

  // Hàm ẩn popup
  function hidePopup() {
    popup.style.display = 'none';
  }

  closeBtn.addEventListener('click', hidePopup);

  // Đặt indicator đúng vị trí khi load trang
  moveNavIndicator();
  window.addEventListener('resize', moveNavIndicator);
});

// Thêm hiệu ứng đổi màu header khi cuộn qua khỏi cả main-title-section và impact-section
window.addEventListener('scroll', function () {
  const header = document.querySelector('.page-header');
  const mainTitleSection = document.querySelector('.main-title-section');
  const impactSection = document.getElementById('impact');
  if (!header || !mainTitleSection || !impactSection) return;
  const mainTitleRect = mainTitleSection.getBoundingClientRect();
  const impactRect = impactSection.getBoundingClientRect();
  // Nếu đã cuộn qua hết cả main-title và impact thì mới scrolled
  if (impactRect.bottom <= 80) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Scrollspy bằng IntersectionObserver
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".main-nav .nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Xóa active cũ
          navLinks.forEach((link) => link.classList.remove("active"));
          // Thêm active cho link đúng section
          const activeLink = document.querySelector(`.main-nav .nav-link[href="#${entry.target.id}"]`);
          if (activeLink) {
            activeLink.classList.add("active");
            moveNavIndicator(); // cập nhật gạch dưới chạy theo
          }
        }
      });
    },
    {
      root: null,           // viewport
      threshold: 0.5        // cần thấy ít nhất 50% section thì mới active
    }
  );

  sections.forEach((sec) => observer.observe(sec));
});

// SỨa rơi 

document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".jellyfish-container");

  function createJellyfish() {
    const jelly = document.createElement("img");
    jelly.src = "./Asset/1x/1x/sua.png"; // ảnh sứa xanh
    jelly.classList.add("jellyfish");

    // Random vị trí ngang và kích thước
    jelly.style.left = Math.random() * 100 + "vw";
    jelly.style.width = 30 + Math.random() * 50 + "px";

    // Random tốc độ và độ trễ
    const duration = 6 + Math.random() * 6; // 6-12 giây rơi
    jelly.style.animationDuration = duration + "s";
    jelly.style.animationDelay = Math.random() * 2 + "s";

    container.appendChild(jelly);

    // Xóa khi rơi xong
    setTimeout(() => jelly.remove(), (duration + 2) * 1000);
  }

  // 🚀 Gọi ngay khi web load
  setInterval(createJellyfish, 400); // mỗi 0.4s tạo 1 con sứa
});


// 🌗 Toggle Dark/Light Mode
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("theme-toggle");
  const body = document.body;

  if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark-mode");
    toggleBtn.textContent = "☀️";
  }

  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");

    if (body.classList.contains("dark-mode")) {
      toggleBtn.textContent = "☀️";
      localStorage.setItem("theme", "dark");
    } else {
      toggleBtn.textContent = "🌙";
      localStorage.setItem("theme", "light");
    }
  });
});
