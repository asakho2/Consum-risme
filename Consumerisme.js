//plays keyframe fadeIn and slideUp on button onload
window.onload = function() {
    var button = document.getElementById("learn-more");
    button.style.animation = "fadeIn 2s forwards";
    button.style.animation += ", slideUp 1s forwards";
}

   let isDesktop = false;

    function toggleDesktopMode() {
      const viewport = document.getElementById('viewport-meta');
      const btn = document.getElementById('desktop-btn');

      if (!isDesktop) {
        // Force a desktop width (e.g., 1024px or 1280px)
        viewport.setAttribute('content', 'width=1024');
        btn.textContent = 'Switch to Mobile View';
        isDesktop = true;
      } else {
        // Revert back to responsive mobile view
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0');
        btn.textContent = 'Switch to Desktop View';
        isDesktop = false;
      }
    }
