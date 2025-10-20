
    const toggle = document.getElementById('theme-toggle');
    toggle.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      const icon = toggle.querySelector('ion-icon');
      icon.setAttribute('name',
        document.body.classList.contains('light-mode') ? 'moon-outline' : 'sunny-outline'
      );
    });


    const burger = document.getElementById('burger');
    const navbar = document.getElementById('navbar');
    burger.addEventListener('click', () => {
      navbar.classList.toggle('show');
      const icon = burger.querySelector('ion-icon');
      icon.setAttribute('name',
        navbar.classList.contains('show') ? 'close-outline' : 'menu-outline'
      );
    });
    