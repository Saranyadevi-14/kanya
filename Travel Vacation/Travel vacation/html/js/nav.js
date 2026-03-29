document.getElementById('hamburger').addEventListener('click', function (e) {
      e.stopPropagation();
      document.getElementById('mobileMenu').classList.toggle('show-menu');
    });

    // Profile dropdown toggle (desktop & mobile)
    function setupProfileDropdown(triggerId) {
      const trigger = document.getElementById(triggerId);
      const dropdown = document.getElementById('profileDropdown');
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('show-dropdown');
      });
    }
    setupProfileDropdown('profilePic');
    setupProfileDropdown('profilePicMobile');

    // Hide menus when clicking outside
    document.addEventListener('click', () => {
      document.getElementById('mobileMenu').classList.remove('show-menu');
      document.getElementById('profileDropdown').classList.remove('show-dropdown');
    });

    // Pink Dot, only one active
    function setDot(iconIdList, currentTargetId) {
      // Remove previous dots
      iconIdList.forEach(function(id){
        const el = document.getElementById(id);
        if (el && el.parentElement.querySelector('.pink-dot')) {
          el.parentElement.querySelector('.pink-dot').remove();
        }
      });
      // Add dot to selected
      const el = document.getElementById(currentTargetId);
      if(el){
        const dot = document.createElement('span');
        dot.classList.add('pink-dot');
        el.parentElement.appendChild(dot);
      }
    }

    // Desktop icon events
    document.getElementById('likeIcon').addEventListener('click', function(e) {
      setDot(['likeIcon','cartIcon','bellIcon','likeIconMobile','cartIconMobile','bellIconMobile'],'likeIcon');
      window.location.href = 'whislist.html';
    });
    document.getElementById('cartIcon').addEventListener('click', function(e) {
      setDot(['likeIcon','cartIcon','bellIcon','likeIconMobile','cartIconMobile','bellIconMobile'],'cartIcon');
      window.location.href = 'cart.html';
    });
    document.getElementById('bellIcon').addEventListener('click', function(e) {
      setDot(['likeIcon','cartIcon','bellIcon','likeIconMobile','cartIconMobile','bellIconMobile'],'bellIcon');
      document.getElementById('notifOverlay').style.display = 'flex';
    });

    // Mobile icon events
    document.getElementById('likeIconMobile').addEventListener('click', function(e) {
      setDot(['likeIcon','cartIcon','bellIcon','likeIconMobile','cartIconMobile','bellIconMobile'],'likeIconMobile');
      window.location.href = 'whislist.html';
    });
    document.getElementById('cartIconMobile').addEventListener('click', function(e) {
      setDot(['likeIcon','cartIcon','bellIcon','likeIconMobile','cartIconMobile','bellIconMobile'],'cartIconMobile');
      window.location.href = 'cart.html';
    });
    document.getElementById('bellIconMobile').addEventListener('click', function(e) {
      setDot(['likeIcon','cartIcon','bellIcon','likeIconMobile','cartIconMobile','bellIconMobile'],'bellIconMobile');
      document.getElementById('notifOverlay').style.display = 'flex';
    });

    // Close notification - hide overlay only (no redirect)
    document.getElementById('closeNotif').addEventListener('click', function(e) {
      document.getElementById('notifOverlay').style.display = 'none';
    });
    document.getElementById('notifOverlay').addEventListener('click', function(e) {
      if (e.target === document.getElementById('notifOverlay')) {
        document.getElementById('notifOverlay').style.display = 'none';
      }
    });