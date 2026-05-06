// ── 토스트 ──
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

// ── 클립보드 복사 (이메일 복사 버튼 + 이메일 텍스트 클릭) ──
document.querySelectorAll('[data-copy]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    navigator.clipboard.writeText(el.dataset.copy)
      .then(() => showToast(el.dataset.copy + ' 복사됨 ✓'))
      .catch(() => showToast('복사 실패 — 직접 선택해주세요'));
  });
});

// ── 다크모드 전환 ──
const darkToggle = document.getElementById('darkToggle');
darkToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  darkToggle.textContent = isDark ? '라이트모드 전환' : '다크모드 전환';
});

// ── 페이드인 애니메이션 ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

const fadeTargets = document.querySelectorAll('.fade-item');
fadeTargets.forEach((el, i) => {
  el.style.transitionDelay = (i * 0.1) + 's';
  observer.observe(el);
});

window.addEventListener('load', () => {
  fadeTargets.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.classList.add('visible');
    }
  });
});

// ── 슬라이드쇼 ──
const slideshowTrack = document.getElementById('slideshowTrack');
const dots = document.querySelectorAll('.dot');
let currentIndex = 0;
const totalSlides = 3;
const intervalTime = 5000;

function goToSlide(index) {
  currentIndex = index;
  slideshowTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
  dots.forEach(dot => dot.classList.remove('active'));
  dots[currentIndex].classList.add('active');
}

function nextSlide() {
  goToSlide((currentIndex + 1) % totalSlides);
}

let autoPlay = setInterval(nextSlide, intervalTime);

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    clearInterval(autoPlay);
    goToSlide(Number(dot.dataset.index));
    autoPlay = setInterval(nextSlide, intervalTime);
  });
});
