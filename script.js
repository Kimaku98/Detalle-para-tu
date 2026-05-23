const envelope = document.getElementById('envelope');
const confettiBtn = document.getElementById('confetti-btn');

const modal = document.getElementById('image-modal');
const closeModal = document.querySelector('.close-modal');

envelope.addEventListener('click', (e) => {
    if (e.target.id === 'confetti-btn' || e.target.closest('.close-modal')) return;
    
    envelope.classList.toggle('open');
});

confettiBtn.addEventListener('click', (e) => {
    e.stopPropagation();

    if (typeof confetti === 'function') {
        confetti({
            particleCount: 150, 
            spread: 80,         
            origin: { y: 0.6 }  
        });
    }

    setTimeout(() => {
        if (modal) modal.style.display = "flex";
    }, 400); 
});

if (closeModal) {
    closeModal.addEventListener('click', (e) => {
        e.stopPropagation(); 
        modal.style.display = "none";
    });
}

if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target.id !== 'modal-img' && e.target.id !== 'download-btn') {
            modal.style.display = "none";
        }
    });
}