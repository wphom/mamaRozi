const filterButtons = document.querySelectorAll('.filter-pill');
const fabricCards = document.querySelectorAll('.fabric-card');

filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    fabricCards.forEach((card) => {
        if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        } else {
        card.classList.add('hidden');
        }
    });
    });
});

const backdrop = document.getElementById('cutModalBackdrop');
const modalTitle = document.getElementById('modalFabricTitle');
const closeBtn = document.getElementById('closeCutModal');

document.querySelectorAll('.select-cut-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
    modalTitle.textContent = btn.dataset.name;
    backdrop.classList.add('open');
    });
});

document.querySelectorAll('.cut-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
    document.querySelectorAll('.cut-chip').forEach((c) => c.classList.remove('selected'));
    chip.classList.add('selected');
    });
});

closeBtn.addEventListener('click', () => backdrop.classList.remove('open'));
backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.remove('open');
});