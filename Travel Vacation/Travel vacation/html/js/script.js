const navLinks = document.getElementById('navLinks');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    hamburgerBtn.addEventListener('click', () => {
      navLinks.classList.toggle('show');
      hamburgerBtn.classList.toggle('active');
    });

    // Hide menu when link clicked
    navLinks.querySelectorAll('a').forEach(el => {
      el.addEventListener('click', () => {
        if (window.innerWidth <= 700) {
          navLinks.classList.remove('show');
          hamburgerBtn.classList.remove('active');
        }
      });
    });

    // Close menu when resizing to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 700) {
        navLinks.classList.remove('show');
        hamburgerBtn.classList.remove('active');
      }
    });

    // AUTH MODAL
    const modalOverlay = document.getElementById('modalOverlay');
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const registerBtn = document.getElementById('registerBtn');
    const showSignup = document.getElementById('showSignup');
    const showLogin = document.getElementById('showLogin');
    const overlaySms = document.getElementById('overlaySms');

    function showModal(which) {
      modalOverlay.classList.add('active');
      loginModal.style.display = which === 'login' ? 'flex' : 'none';
      signupModal.style.display = which === 'signup' ? 'flex' : 'none';
    }

    function closeModal() {
      modalOverlay.classList.remove('active');
      loginModal.style.display = 'none';
      signupModal.style.display = 'none';
    }

    registerBtn.onclick = () => showModal('login');
    showSignup.onclick = (e)=>{ e.preventDefault(); showModal('signup'); };
    showLogin.onclick = (e)=>{ e.preventDefault(); showModal('login'); };

    modalOverlay.addEventListener('click', e => {
      if (e.target === modalOverlay) closeModal();
    });

    document.querySelectorAll('.auth-modal .close-btn').forEach(btn => {
      btn.onclick = closeModal;
    });

    function showSms(msg) {
      overlaySms.textContent = msg;
      overlaySms.classList.add('show');
      setTimeout(()=> overlaySms.classList.remove('show'), 1800);
    }

    loginModal.addEventListener('submit', e => {
      e.preventDefault();
      closeModal();
      showSms('Login Successfully!');
    });

    signupModal.addEventListener('submit', e => {
      e.preventDefault();
      closeModal();
      showSms('Signup Successfully!');
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
    });