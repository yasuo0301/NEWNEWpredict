document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');
  const navBtns = document.querySelectorAll('.nav-btn');
  const tabs = document.querySelectorAll('.tab');
  const dots = document.querySelectorAll('.dot');
  const slides = document.querySelectorAll('.slide');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      console.log(`Button clicked: ${btn.title}`);
    });
  });

  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      dots.forEach(d => d.classList.remove('active'));
      slides.forEach(s => s.classList.remove('active'));
      dot.classList.add('active');
      slides[index].classList.add('active');
    });
  });

  const gameCards = document.querySelectorAll('.game-card');
  gameCards.forEach(card => {
    card.addEventListener('click', () => {
      const title = card.querySelector('.card-title').textContent;
      console.log(`Game clicked: ${title}`);
    });
  });

  const actionItems = document.querySelectorAll('.action-item');
  actionItems.forEach(item => {
    item.addEventListener('click', () => {
      const label = item.querySelector('.action-label').textContent;
      console.log(`Action clicked: ${label}`);
    });
  });

  const noticeBtns = document.querySelectorAll('.notice-btn');
  noticeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.parentElement;
      const title = parent.querySelector('.notice-title').textContent;
      console.log(`Notice action: ${title}`);
    });
  });

  const miniGameItems = document.querySelectorAll('.mini-game-item');
  miniGameItems.forEach(item => {
    item.addEventListener('click', () => {
      const name = item.querySelector('.mini-game-name').textContent;
      console.log(`Mini game clicked: ${name}`);
    });
  });

  const viewAllBtn = document.querySelector('.view-all');
  if (viewAllBtn) {
    viewAllBtn.addEventListener('click', () => {
      console.log('View all news clicked');
    });
  }

  const searchInput = document.querySelector('.search-box input');
  if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        console.log(`Searching: ${searchInput.value}`);
      }
    });
  }

  const userAvatar = document.querySelector('.avatar-circle');
  if (userAvatar) {
    userAvatar.addEventListener('click', () => {
      console.log('User avatar clicked');
    });
  }
});