(function () {
    var nav = document.getElementById('mainNav');
    if (!nav) return;
    function tick() {
        if (window.scrollY > 20) {
            nav.classList.add('nav-scrolled');
        } else {
            nav.classList.remove('nav-scrolled');
        }
    }
    window.addEventListener('scroll', tick, { passive: true });
    tick();
}());
