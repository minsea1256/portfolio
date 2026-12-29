// 원본은 PHP와 MySQL로 만든 할 일 목록입니다.
// 깃허브 페이지에는 서버가 없어서 할 일, 이름, 캐릭터를 이 브라우저(localStorage)에 저장합니다.
(function () {
    var KEY = 'pixel-forest';
    var q = new URLSearchParams(location.search);
    var two = function (n) { return String(n).padStart(2, '0'); };
    var ymd = function (d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); };
    var move = function (s, n) { var d = new Date(s + 'T00:00'); d.setDate(d.getDate() + n); return ymd(d); };
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var today = ymd(new Date());

    var db;
    try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) { db = null; }
    if (!db) {
        db = { name: '픽셀', avatar: 1, next: 5, items: [
            { no: 1, date: today, title: '숲길 산책하기', content: '점심 먹고 30분 걷기', done: true },
            { no: 2, date: today, title: '픽셀 캐릭터 그리기', content: '모자와 가방 색 정하기', done: false },
            { no: 3, date: move(today, 1), title: '회의 자료 정리하기', content: '노션에 회의 내용 옮기기', done: false },
            { no: 4, date: move(today, -1), title: '달력 화면 확인하기', content: '이전 달과 다음 달로 넘겨 보기', done: true }
        ] };
    }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* 저장이 막힌 브라우저에서는 넘어갑니다 */ } }

    var date = /^\d{4}-\d{2}-\d{2}$/.test(q.get('date') || '') ? q.get('date') : today;
    var item = db.items.find(function (i) { return i.no === Number(q.get('no')); });
    var link = function (page, no) { return './' + page + '.html?date=' + date + (no ? '&no=' + no : ''); };
    var avatar = './image/avatar0' + db.avatar + '.webp';

    function frame(back, left, right) {
        return '<a href="./main01.html"><div class="header">PIXEL FOREST</div></a><div class="main"><div class="main_top">' +
            '<div class="top_date">NOW DATE :' + today + '</div><div class="minus">-</div><div class="square">ㅁ</div><div class="back">' + back + '</div></div>' +
            '<div class="main_mid"><div class="main_left">' + left + '</div><div class="main_right">' + right + '</div></div></div>';
    }
    var close = function (href) { return '<a href="' + href + '">x</a>'; };
    var side = '<img src="' + avatar + '" alt="" class="img_p"><div class="nick_date_item">' + date + '</div>';

    // 기간 안의 할 일 중 끝낸 비율
    function rate(from, to) {
        var all = db.items.filter(function (i) { return i.date >= from && i.date <= to; });
        return all.length ? Math.floor(all.filter(function (i) { return i.done; }).length / all.length * 100) : 0;
    }
    function gauge(name, cls, value) {
        return '<div class="gauge_item"><div class="gauge_name">' + name + '</div><div class="gauge_bar" style="background:#f2ede7;margin:5px 10px 0 0;height:30px">' +
            '<div class="' + cls + '" style="width:' + value + '%;height:100%;background:#BDAA8A"></div></div></div>';
    }
    function calendar() {
        var now = new Date(), y = Number(q.get('year')) || now.getFullYear(), m = Number(q.get('month')) || now.getMonth() + 1;
        var first = new Date(y, m - 1, 1), start = first.getDay(), total = new Date(y, m, 0).getDate();
        var go = function (n, text) { var d = new Date(y, m - 1 + n, 1); return '<a class="month" href="?year=' + d.getFullYear() + '&month=' + (d.getMonth() + 1) + '">' + text + '</a>'; };
        var rows = '';
        for (var day = 1 - start; day <= total;) {
            rows += '<tr>';
            for (var j = 0; j < 7; j++, day++) {
                var cell = y + '-' + two(m) + '-' + two(day);
                rows += day < 1 || day > total ? '<td></td>' : '<td><a href="list.html?date=' + cell + '"' + (cell === today ? ' class="today_a"' : '') + '>' + day + '</a></td>';
            }
            rows += '</tr>';
        }
        return '<div class="cal_item"><table><caption>' + go(-1, '&lt; ') + '<div class="month_block">' + y + ' ' + first.toLocaleString('en-US', { month: 'long' }) + '</div>' + go(1, ' &gt;') + '</caption><thead><tr>' +
            '<th class="sun"><p class="sun">S</p></th><th><p>M</p></th><th><p>T</p></th><th><p>W</p></th><th><p>T</p></th><th><p>F</p></th><th class="sat"><p class="sat">S</p></th>' +
            '</tr></thead><tbody>' + rows + '</tbody></table></div>';
    }

    // 상세와 삭제 화면이 같이 쓰는 본문
    function read() {
        return frame(close(link('list')),
            '<form><div class="main_left_button"><div class="main_left_button01"><a href="' + link('update', item.no) + '">Update</a></div>' +
            '<div class="main_left_button02"><a href="' + link('list') + '">Cancel</a></div><div class="main_left_button03"><a href="' + link('delete', item.no) + '">Delete</a></div></div>' +
            '<div class="main_left_item"><input type="text" id="title" aria-label="제목" readonly value="' + esc(item.title) + '"><textarea id="content" aria-label="내용" cols="40" rows="13" readonly>' + esc(item.content) + '</textarea></div></form>', side);
    }
    function write(back, value) {
        return frame(close(back),
            '<form id="write"><div class="main_left_button"><button type="submit">Done</button><div class="main_left_button01"><a href="' + link('list') + '">Cancel</a></div></div>' +
            '<div class="main_left_item"><input type="text" name="title" id="title" aria-label="제목" spellcheck="false" maxlength="30" placeholder="제목을 입력 해 주세요" required value="' + esc(value.title) + '">' +
            '<textarea name="content" id="content" aria-label="내용" cols="40" rows="13" spellcheck="false" placeholder="내용을 입력 해 주세요">' + esc(value.content) + '</textarea></div></form>', side);
    }

    var pages = {
        login: function () {
            return '<div class="header">PIXEL FOREST</div><div class="login_grid"><a href="./main01.html" class="login">로그인</a><div class="login_title"><p>바라는게 너무많조</p><p class="login_title_right">팀장 : 노경호<br>팀원 : 이나라, 권민서</p></div></div>';
        },
        main01: function () {
            var d = new Date(today + 'T00:00'), week = move(today, -d.getDay()), ym = today.slice(0, 8);
            var chars = [1, 2, 3, 4].map(function (n) {
                return '<input type="radio" name="avatar" id="image' + n + '" value="' + n + '"' + (n === db.avatar ? ' checked' : '') + '><label for="image' + n + '" class="radio_label sum0' + n + '" aria-label="캐릭터 ' + n + '"></label>';
            }).join('');
            return frame('<label for="toggle"><img src="./image/Gear.webp" alt="설정" class="Gear"></label><input type="checkbox" id="toggle"><div class="dropdown"><form id="character"><div><label for="music" class="drop_titles">MUSIC</label></div><input type="range" id="music"><div class="drop_titles">Character</div><div class="character_main">' + chars + '</div><button type="submit" class="name_button">YES</button></form></div>',
                gauge('Day', 'today_gauge_bar_ing', rate(today, today)) + gauge('Week', 'week_gauge_bar_ing', rate(week, move(week, 6))) + gauge('Month', 'month_gauge_bar_ing', rate(ym + '01', ym + '31')) + calendar(),
                '<form id="nickname"><div class="nick_name_item"><label for="nick" class="name">NAME</label><input type="text" id="nick" value="' + esc(db.name) + '"><button type="submit" class="name_button">YES</button></div></form><div class="img_p"><img src="' + avatar + '" alt=""></div>');
        },
        list: function () {
            var rows = db.items.filter(function (i) { return i.date === date; }).map(function (i) {
                return '<form data-no="' + i.no + '"><div class="daily_list"><label class="chk_label' + (i.done ? ' chk-label-checked' : '') + '" for="chk_label' + i.no + '">' + (i.done ? '✔' : '') + '</label>' +
                    '<button type="submit" id="chk_label' + i.no + '" aria-label="완료 표시"></button><div class="item-button-a"><a href="' + link('detail', i.no) + '"' + (i.done ? ' class="color"' : '') + '>' + esc(i.title) + '</a></div></div></form>';
            }).join('');
            return frame(close('./main01.html'),
                '<form action="./insert.html"><input type="hidden" name="date" value="' + date + '"><div class="main_list_button"><div class="add_button_box"><button type="submit">Add</button></div></div></form>' +
                '<div class="list_container"><div class="list_items">' + (rows || '<div class="itme_list">게시글이 없습니다.</div>') + '</div></div>',
                '<img src="' + avatar + '" alt="" class="img_p"><form><div class="nick_name_item"><div class="date_controll"><a href="list.html?date=' + move(date, -1) + '">&lt;</a></div><div>' + date + '</div><div class="date_controll"><a href="list.html?date=' + move(date, 1) + '">&gt;</a></div></div></form>');
        },
        detail: read,
        insert: function () { return write(link('list'), { title: '', content: '' }); },
        update: function () { return write(link('detail', item.no), item); },
        delete: function () {
            var no = link('detail', item.no);
            return read() + '<div class="pop_up"><div class="pop_up_main"><div class="pop_up_top"><div class="pop_top_date">' + date + '</div><div class="pop_minus">-</div><div class="pop_square">ㅁ</div><div class="pop_back"><a href="' + no + '">x</a></div></div>' +
                '<div class="pop_up_mid"><p>삭제 도와드리겠습니다<br>아니면<br>다시 생각해 보시겠습니까?</p><form id="remove"><div class="pop_up_button"><button type="submit">YES</button><a href="' + no + '">NO</a></div></form></div></div></div>';
        }
    };

    var page = document.body.dataset.page;
    if (/detail|update|delete/.test(page) && !item) { location.replace(link('list')); return; }
    document.body.innerHTML = pages[page]();

    document.addEventListener('submit', function (e) {
        var f = e.target;
        if (f.getAttribute('action')) return;
        e.preventDefault();
        if (f.id === 'character') db.avatar = Number(new FormData(f).get('avatar')) || db.avatar;
        else if (f.id === 'nickname') db.name = f.querySelector('#nick').value;
        else if (f.dataset.no) { var t = db.items.find(function (i) { return i.no === Number(f.dataset.no); }); t.done = !t.done; }
        else if (f.id === 'write') {
            var v = { title: f.elements.title.value, content: f.elements.content.value };
            if (page === 'update') Object.assign(item, v);
            else db.items.push(Object.assign({ no: db.next++, date: date, done: false }, v));
        } else if (f.id === 'remove') db.items = db.items.filter(function (i) { return i !== item; });
        else return;
        save();
        if (f.id === 'write') location.href = page === 'update' ? link('detail', item.no) : link('list');
        else if (f.id === 'remove') location.href = link('list');
        else location.reload();
    });
})();
