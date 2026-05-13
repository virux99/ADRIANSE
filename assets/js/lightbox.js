(function () {

    /* ── Justified gallery ─────────────────────────────────── */
    function initJustified() {
        document.querySelectorAll('.gallery-justified').forEach(function (grid) {
            var thumbs = Array.from(grid.querySelectorAll('.gallery-thumb'));
            if (!thumbs.length) return;

            function setFlexBasis() {
                var rowH = thumbs[0].offsetHeight || 220;
                thumbs.forEach(function (thumb) {
                    var img = thumb.querySelector('img');
                    if (img && img.naturalWidth && img.naturalHeight) {
                        var ratio = img.naturalWidth / img.naturalHeight;
                        thumb.style.flexBasis = Math.round(ratio * rowH) + 'px';
                    }
                });
            }

            var loaded = 0;
            thumbs.forEach(function (thumb) {
                var img = thumb.querySelector('img');
                if (!img) return;
                function onLoad() {
                    loaded++;
                    if (loaded === thumbs.length) setFlexBasis();
                    else {
                        var rowH = thumbs[0].offsetHeight || 220;
                        var ratio = img.naturalWidth / img.naturalHeight;
                        if (ratio) thumb.style.flexBasis = Math.round(ratio * rowH) + 'px';
                    }
                }
                if (img.complete && img.naturalWidth) { onLoad(); }
                else { img.addEventListener('load', onLoad); }
            });

            /* Recalculate on resize (row height may change via CSS) */
            var resizeTimer;
            window.addEventListener('resize', function () {
                clearTimeout(resizeTimer);
                resizeTimer = setTimeout(setFlexBasis, 120);
            }, { passive: true });
        });
    }

    /* ── Lightbox ──────────────────────────────────────────── */
    function initLightbox() {
        document.querySelectorAll('.project-gallery').forEach(function (gallery) {
            var thumbs = gallery.querySelectorAll('.gallery-thumb');
            var lightbox = gallery.querySelector('.lightbox');
            if (!lightbox || !thumbs.length) return;

            var imgs = Array.from(thumbs).map(function (t) { return t.querySelector('img').src; });
            var lbImg = lightbox.querySelector('.lightbox-img');
            var counter = lightbox.querySelector('.lightbox-counter');
            var current = 0;

            function show(i) {
                current = i;
                lbImg.src = '';
                lbImg.src = imgs[i];
                if (counter) counter.textContent = (i + 1) + ' / ' + imgs.length;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }

            function close() {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }

            function prev() { show((current - 1 + imgs.length) % imgs.length); }
            function next() { show((current + 1) % imgs.length); }

            thumbs.forEach(function (thumb, i) {
                thumb.addEventListener('click', function () { show(i); });
            });

            lightbox.querySelector('.lightbox-close').addEventListener('click', close);
            lightbox.querySelector('.lightbox-prev').addEventListener('click', function (e) { e.stopPropagation(); prev(); });
            lightbox.querySelector('.lightbox-next').addEventListener('click', function (e) { e.stopPropagation(); next(); });
            lightbox.addEventListener('click', function (e) {
                if (e.target === lightbox) close();
            });

            document.addEventListener('keydown', function (e) {
                if (!lightbox.classList.contains('active')) return;
                if (e.key === 'Escape') close();
                if (e.key === 'ArrowLeft') prev();
                if (e.key === 'ArrowRight') next();
            });

            var touchStartX = 0;
            lightbox.addEventListener('touchstart', function (e) { touchStartX = e.touches[0].clientX; }, { passive: true });
            lightbox.addEventListener('touchend', function (e) {
                var diff = touchStartX - e.changedTouches[0].clientX;
                if (Math.abs(diff) > 50) { diff > 0 ? next() : prev(); }
            });
        });
    }

    function init() {
        initJustified();
        initLightbox();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
}());
