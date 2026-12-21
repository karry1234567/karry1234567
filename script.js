// 导航栏滚动后增加背景
const nav = document.getElementById('nav');

function handleNavScroll() {
  if (window.scrollY > 24) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

// 滚动进入视口时淡入
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -48px 0px'
});

revealElements.forEach(function (el) {
  revealObserver.observe(el);
});

// 数据统计数字滚动动画
const statNumbers = document.querySelectorAll('.stat-number');

function animateNumber(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const suffix = el.getAttribute('data-suffix') || '';
  const duration = 1600;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(target * eased);
    el.textContent = current + suffix;

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target + suffix;
    }
  }

  requestAnimationFrame(tick);
}

const statObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      animateNumber(entry.target);
      statObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.5
});

statNumbers.forEach(function (el) {
  statObserver.observe(el);
});

// 导航高亮当前区块
const navLinks = document.querySelectorAll('.nav-links a');
const sections = Array.from(navLinks)
  .map(function (link) {
    return document.querySelector(link.getAttribute('href'));
  })
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    }
  });
}, {
  rootMargin: '-45% 0px -50% 0px'
});

sections.forEach(function (section) {
  sectionObserver.observe(section);
});
