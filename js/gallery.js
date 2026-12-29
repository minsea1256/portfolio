(function () {
    var stage = document.querySelector('.works');
    var track = stage.querySelector('.track');
    var rail = stage.querySelector('.rail');
    var drag = stage.querySelector('.drag');
    var tiles = Array.from(stage.querySelectorAll('.tile'));
    var heads = Array.from(stage.querySelectorAll('.head'));
    var foots = Array.from(stage.querySelectorAll('.foot'));
    var navs = Array.from(stage.querySelectorAll('.bar li a'));
    var prev = document.getElementById('prev');
    var next = document.getElementById('next');
    var colors = ['hanjan', 'pixel', 'cgv', 'sanhaedeul', 'ibc', 'visual'];
    var REDESIGN = 2; // Redesign 메뉴가 여는 작업 (CGV)
    var last = tiles.length - 1;
    var current = 0;
    var target = -1; // 버튼으로 이동 중인 작업. 직접 스크롤할 때는 -1
    var timer;
    var calm = matchMedia('(prefers-reduced-motion: reduce)');

    function maxScroll() { return track.scrollWidth - track.clientWidth; }

    function show(i) {
        current = i;
        [tiles, heads, foots].forEach(function (list) {
            list.forEach(function (el, n) { el.classList.toggle('is-on', n === i); });
        });
        tiles.forEach(function (el, n) { el.setAttribute('aria-pressed', n === i); });
        stage.classList.remove.apply(stage.classList, colors);
        stage.classList.add(colors[i]);
        prev.disabled = i === 0;
        next.disabled = i === last;
        navs.forEach(function (a) {
            var on = a.hash === (i < REDESIGN ? '#sub01_s2' : '#sub01_s3');
            if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
    }

    function release() {
        clearTimeout(timer);
        timer = setTimeout(function () { target = -1; }, 160);
    }

    function go(i) {
        i = Math.max(0, Math.min(last, i));
        show(i);
        target = i;
        track.scrollTo({ left: maxScroll() * i / last, behavior: calm.matches ? 'auto' : 'smooth' });
        release();
    }

    // 직접 밀면 스크롤 위치에 맞는 작업이 선택됨
    track.addEventListener('scroll', function () {
        if (target > -1) { release(); return; }
        var i = Math.round(track.scrollLeft / (maxScroll() || 1) * last);
        i = Math.max(0, Math.min(last, i));
        if (i !== current) show(i);
    }, { passive: true });

    // 마우스로 끌기 (터치는 브라우저 기본 스크롤 사용)
    var startX = 0, startLeft = 0, down = false, moved = false;

    track.addEventListener('pointerdown', function (e) {
        moved = false;
        if (e.pointerType !== 'mouse') { target = -1; return; }
        if (e.button !== 0) return;
        down = true;
        startX = e.clientX;
        startLeft = track.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
        if (!down) return;
        var dx = e.clientX - startX;
        if (!moved && Math.abs(dx) < 6) return;
        moved = true;
        target = -1;
        track.classList.add('is-dragging');
        track.scrollLeft = startLeft - dx;
    });
    function end() { down = false; track.classList.remove('is-dragging'); }
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);

    tiles.forEach(function (tile, i) {
        tile.addEventListener('click', function () { if (!moved) go(i); });
    });
    prev.addEventListener('click', function () { go(current - 1); });
    next.addEventListener('click', function () { go(current + 1); });
    track.addEventListener('keydown', function (e) {
        var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        go(current + step);
        tiles[current].focus({ preventScroll: true });
    });

    // DRAG 표시가 마우스를 따라다님
    rail.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var r = rail.getBoundingClientRect();
        drag.style.left = e.clientX - r.left + 'px';
        drag.style.top = e.clientY - r.top + 'px';
    });
    rail.addEventListener('pointerleave', function () { drag.style.left = drag.style.top = ''; });

    // 기존 주소(#sub01_s2, #sub01_s3)도 그대로 동작
    function route(hash) {
        if (hash === '#sub01_s2') go(0);
        if (hash === '#sub01_s3') go(REDESIGN);
    }
    document.addEventListener('click', function (e) {
        var a = e.target.closest('a[href^="#"]');
        if (a) route(a.hash);
    });
    window.addEventListener('hashchange', function () { route(location.hash); });
    window.addEventListener('resize', function () {
        target = current;
        track.scrollTo({ left: maxScroll() * current / last, behavior: 'auto' });
        release();
    });

    show(0);
    route(location.hash);
})();
