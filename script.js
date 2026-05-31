(function () {
    const burger = document.getElementById('burgerIcon');
    const mobileMenu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('menuOverlay');
    const closeBtn = document.getElementById('closeMenu');
    const mobileButton = document.getElementById('mobileButton');

    function openMenu() {
        mobileMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.classList.add('menu-open');
        burger.classList.add('active');
    }

    function closeMenu() {
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.classList.remove('menu-open');
        burger.classList.remove('active');
    }

    burger.addEventListener('click', (e) => {
        e.stopPropagation();
        if (mobileMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    overlay.addEventListener('click', closeMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);

    const allMobileLinks = document.querySelectorAll('.mobile-nav-list a');
    allMobileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            closeMenu();
        });
    });

    if (mobileButton) {
        mobileButton.addEventListener('click', () => {
            alert('Функционал подбора психолога (мобильная версия)');
            closeMenu();
        });
    }

    const desktopBtn = document.querySelector('.header-btn');
    if (desktopBtn) {
        desktopBtn.addEventListener('click', () => {
            alert('Подобрать психолога (десктопная версия)');
        });
    }

    window.addEventListener('resize', function () {
        if (window.innerWidth > 1030 && mobileMenu.classList.contains('active')) {
            closeMenu();
        }
    });
})();