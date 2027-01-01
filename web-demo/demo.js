  (function () {
    var frame = document.querySelector('.phone');
    var phone = document.getElementById('btn-phone');
    var tablet = document.getElementById('btn-tablet');
    function set(mode) {
      var isTablet = mode === 'tablet';
      frame.classList.toggle('tablet', isTablet);
      phone.classList.toggle('on', !isTablet); phone.setAttribute('aria-pressed', String(!isTablet));
      tablet.classList.toggle('on', isTablet); tablet.setAttribute('aria-pressed', String(isTablet));
    }
    phone.addEventListener('click', function () { set('phone'); });
    tablet.addEventListener('click', function () { set('tablet'); });
  })();
  (function () {
    var clock = document.getElementById('clock');
    function tick() {
      var d = new Date();
      clock.textContent = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    }
    tick(); setInterval(tick, 30000);
  })();
  (function () {
    // The mockup shrinks with the window. Keep the app at a real device width and scale it down,
    // so text wraps like it does on a device instead of being squeezed.
    var DEVICE_WIDTH = { phone: 393, tablet: 744 };
    var phone = document.querySelector('.phone');
    var screen = document.querySelector('.screen');
    function fit() {
      var device = phone.classList.contains('tablet') ? DEVICE_WIDTH.tablet : DEVICE_WIDTH.phone;
      phone.style.setProperty('--s', String(Math.min(1, screen.clientWidth / device)));
    }
    fit();
    new ResizeObserver(fit).observe(screen);
    new MutationObserver(fit).observe(phone, { attributes: true, attributeFilter: ['class'] });
  })();
