document.querySelectorAll('[data-carousel]').forEach((carousel) => {
      const track = carousel.querySelector('.carousel-track');
      const prevBtn = carousel.querySelector('.prev');
      const nextBtn = carousel.querySelector('.next');
      let isAnimating = false;

      function getStep() {
        const first = track.firstElementChild;
        if (!first) return 0;
        const gap = parseFloat(getComputedStyle(track).gap) || 20;
        return first.getBoundingClientRect().width + gap;
      }

      nextBtn.addEventListener('click', () => {
        if (isAnimating) return;
        isAnimating = true;
        const step = getStep();
        track.style.transition = 'transform 0.45s cubic-bezier(0.25, 0.8, 0.25, 1)';
        track.style.transform = `translateX(-${step}px)`;

        track.addEventListener('transitionend', function handler() {
          track.removeEventListener('transitionend', handler);
          track.style.transition = 'none';
          track.appendChild(track.firstElementChild);
          track.style.transform = 'translateX(0)';
          isAnimating = false;
        });
      });

      prevBtn.addEventListener('click', () => {
        if (isAnimating) return;
        isAnimating = true;
        const step = getStep();
        track.style.transition = 'none';
        track.insertBefore(track.lastElementChild, track.firstElementChild);
        track.style.transform = `translateX(-${step}px)`;

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            track.style.transition = 'transform 0.45s cubic-bezier(0.25, 0.8, 0.25, 1)';
            track.style.transform = 'translateX(0)';
          });
        });

        track.addEventListener('transitionend', function handler() {
          track.removeEventListener('transitionend', handler);
          isAnimating = false;
        });
      });
    });

    const orderTrigger = document.getElementById('orderTrigger');
    const orderDropdown = document.getElementById('orderDropdown');

    orderTrigger.addEventListener('click', () => {
      const isOpen = orderDropdown.classList.toggle('open');
      orderTrigger.setAttribute('aria-expanded', String(isOpen));
    });