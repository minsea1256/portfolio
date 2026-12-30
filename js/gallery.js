(function () {
    function $(id) { return document.getElementById(id); }
    function make(tag, text) {
        var el = document.createElement(tag);
        if (text) el.textContent = text;
        return el;
    }
    function two(n) { return (n < 10 ? '0' : '') + n; }

    var dialog = $('detail');
    var filter = 'All';
    var opened = 0;

    // 카드와 목록 만들기
    WORKS.forEach(function (w, i) {
        var card = make('button');
        card.type = 'button';
        card.className = 'card';
        card.dataset.kind = w.kind;
        var pic = make('span');
        pic.className = 'pic';
        var img = make('img');
        img.src = w.image;
        img.alt = '';
        img.width = 1400;
        img.height = 1094;
        pic.append(img);
        var plate = make('span');
        plate.className = 'plate';
        plate.append(make('b', w.title), make('span', two(i + 1)), make('i', w.type));
        card.append(pic, plate);
        card.addEventListener('click', function () { open(i); });
        $('web').append(card);

        var row = make('li');
        row.dataset.kind = w.kind;
        var button = make('button');
        button.type = 'button';
        button.append(make('span', two(i + 1)), make('b', w.title), make('i', w.type), make('span', w.date.slice(0, 4)));
        button.querySelector('i').style.fontStyle = 'normal';
        button.addEventListener('click', function () { open(i); });
        row.append(button);
        $('index').append(row);
    });

    // 필터
    ['All'].concat(WORKS.map(function (w) { return w.kind; })).filter(function (k, i, all) {
        return all.indexOf(k) === i;
    }).forEach(function (kind) {
        var count = kind === 'All' ? WORKS.length : WORKS.filter(function (w) { return w.kind === kind; }).length;
        var li = make('li');
        var button = make('button');
        button.type = 'button';
        button.dataset.filter = kind;
        button.append(make('span', kind), make('span', String(count)));
        button.addEventListener('click', function () {
            apply(kind);
            var top = document.querySelector('.page').getBoundingClientRect().top;
            if (top < 0) window.scrollBy({ top: top, behavior: 'auto' });
        });
        li.append(button);
        $('filter').append(li);
    });

    function apply(kind) {
        filter = kind;
        document.querySelectorAll('[data-filter]').forEach(function (b) {
            b.setAttribute('aria-pressed', b.dataset.filter === kind);
        });
        document.querySelectorAll('[data-kind]').forEach(function (el) {
            el.hidden = kind !== 'All' && el.dataset.kind !== kind;
        });
        $('web').classList.toggle('is-few', kind !== 'All');
    }

    // 상세 창
    function visible() {
        return WORKS.map(function (w, i) { return i; }).filter(function (i) {
            return filter === 'All' || WORKS[i].kind === filter;
        });
    }
    function open(i) {
        var w = WORKS[i];
        opened = i;
        $('detail_no').textContent = two(i + 1) + ' / ' + two(WORKS.length);
        $('detail_title').textContent = w.title;
        $('detail_type').textContent = w.type;
        $('detail_desc').textContent = w.text;
        $('detail_img').src = w.image;
        $('detail_img').style.objectFit = w.back ? 'contain' : '';
        $('detail_img').style.objectPosition = w.back ? 'center' : '';
        $('detail_img').parentNode.style.background = w.back || '';
        $('detail_img').alt = w.title + ' 홈페이지 메인 화면';
        $('detail_info').replaceChildren.apply($('detail_info'), [
            ['주요 화면', w.pages], ['작업 기간', w.date], ['작업 인원', w.people], ['참여', w.role], ['사용 툴', w.tool]
        ].filter(function (r) { return r[1]; }).map(function (r) {
            var div = make('div');
            div.append(make('dt', r[0]), make('dd', r[1]));
            return div;
        }));
        $('detail_links').replaceChildren.apply($('detail_links'), w.links.map(function (l) {
            var a = make('a', l[0]);
            a.href = l[1];
            a.target = '_blank';
            a.rel = 'noopener';
            return a;
        }));
        if (!dialog.open) dialog.showModal();
        dialog.scrollTop = 0;
    }
    function turn(step) {
        var list = visible();
        open(list[(list.indexOf(opened) + step + list.length) % list.length]);
    }
    $('detail_prev').addEventListener('click', function () { turn(-1); });
    $('detail_next').addEventListener('click', function () { turn(1); });
    $('detail_close').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') turn(-1);
        if (e.key === 'ArrowRight') turn(1);
    });

    // 예전 주소 #sub01_s3 은 리디자인 작업을 보여줌
    function route() {
        if (location.hash !== '#sub01_s3') return;
        apply('Redesign');
        $('sub01_s2').scrollIntoView();
    }
    window.addEventListener('hashchange', route);
    apply('All');
    route();
})();
