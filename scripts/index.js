function moveSlide(trackId, direction) {
      const track = document.getElementById(trackId);
      const cards = track.querySelectorAll('.photo-card');
      const total = cards.length;
      let visible = 3;
      if (window.innerWidth <= 640) visible = 1;
      else if (window.innerWidth <= 960) visible = 2;

      const maxIndex = Math.max(0, total - visible);
      let current = parseInt(track.getAttribute('data-index') || '0', 10);
      current += direction;

      if (current < 0) current = maxIndex;
      if (current > maxIndex) current = 0;

      track.setAttribute('data-index', current);
      const cardWidth = cards[0].offsetWidth + 20;
      track.style.transform = `translateX(-${current * cardWidth}px)`;
    }

    function openModal() {
      document.getElementById('orderModal').classList.add('active');
    }

    function closeModal() {
      document.getElementById('orderModal').classList.remove('active');
    }

    function closeModalOutside(e) {
      if (e.target.id === 'orderModal') closeModal();
    }

    function submitOrder(e) {
      e.preventDefault();
      alert('Спасибо! Ваша заявка для ателье «Мама Рози» отправлена.');
      closeModal();
      e.target.reset();
    }