if (window.location.hash) {
  window.history.replaceState(
    null,
    '',
    window.location.pathname + window.location.search,
  );
  window.scrollTo(0, 0);
}

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('page--js');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px' },
  );

  revealItems.forEach((item) => observer.observe(item));
}

const form = document.querySelector('.form');
const successMessage = document.querySelector('.form__success');
let hideTimer;

if (form && successMessage) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.reset();

    successMessage.textContent = "Thank you! We'll get back to you soon.";
    successMessage.classList.add('form__success--visible');

    clearTimeout(hideTimer);

    hideTimer = setTimeout(() => {
      successMessage.classList.remove('form__success--visible');
    }, 5000);
  });
}

const phone = document.querySelector('.top-bar__phone');
const touchScreen = window.matchMedia('(hover: none)');

if (phone) {
  phone.addEventListener('click', (event) => {
    if (
      touchScreen.matches &&
      !phone.classList.contains('top-bar__phone--open')
    ) {
      event.preventDefault();
      phone.classList.add('top-bar__phone--open');
    }
  });

  document.addEventListener('click', (event) => {
    if (!phone.contains(event.target)) {
      phone.classList.remove('top-bar__phone--open');
    }
  });
}
