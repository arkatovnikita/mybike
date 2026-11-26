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
