/*
 * The Encore family: the one list of apps, shared by every page under danghhdang.github.io.
 *
 * A page shows the other apps by adding, where the cards should go:
 *
 *   <div id="encore-family" data-current="encore-music">
 *     <a href="https://danghhdang.github.io/">Xem các app cùng họ Encore</a>
 *   </div>
 *   <script src="https://danghhdang.github.io/apps.js"></script>
 *
 * data-current hides the page's own app; leave it empty to list every app. The link inside stays as it is
 * when scripts are off or this file cannot load. To add an app, add one entry below: every page picks it up.
 * A page whose <html lang> is not Vietnamese gets the English texts (descEn) and, where an app has an English page,
 * the link to it (urlEn).
 * newUntil (YYYY-MM-DD) shows a "Mới" badge until that day. color is the app's own accent; data-style="large"
 * (the family page) draws bigger cards in it. On an app's page the cards end with a link back to
 * the family page, so every app page leads home without editing it.
 *
 * Plain ES5 and string building only: the BlackBerry 10 browser is old.
 */
(function () {
    var ROOT = 'https://danghhdang.github.io/';
    var APPS = [
        {
            id: 'encore-music',
            name: 'Encore Music',
            desc: 'Trình phát nhạc cho BlackBerry 10. Bộ chỉnh âm 10 dải, lời bài hát, playlist.',
            descEn: 'Music player for BlackBerry 10. 10-band equalizer, lyrics, playlists.',
            url: ROOT + 'encore-music/',
            icon: ROOT + 'icons/encore-music.png',
            color: '#2bd9a0'
        },
        {
            id: 'encore-flash',
            name: 'Encore Flash',
            desc: 'Nháy đèn flash khi có cuộc gọi và tin nhắn, kể cả khi màn hình tắt.',
            descEn: 'Blinks the camera flash on calls and messages, even with the screen off.',
            url: ROOT + 'encore-flash/',
            icon: ROOT + 'icons/encore-flash.png',
            color: '#ffc21a',
            newUntil: '2027-01-12'
        },
        {
            id: 'lich-viet',
            name: 'Lịch Việt',
            desc: 'Lịch âm dương Việt Nam. Ngày lễ có hình theo dịp, giỗ và rằm lặp theo âm lịch, nhắc qua Hub.',
            descEn: 'Vietnamese lunar and solar calendar. Holiday pictures, memorial days and full moons repeated by the lunar calendar, reminders in the Hub.',
            url: ROOT + 'lich-viet/',
            icon: ROOT + 'icons/lich-viet.png',
            color: '#e5483b',
            newUntil: '2027-01-12'
        },
        {
            id: 'b-clock',
            name: 'BClock',
            desc: 'Đổi font, màu và mặt cho app Đồng hồ của BB10; tự tạo mặt từ một ảnh. Cần máy đã root.',
            descEn: 'Fonts, colours and faces for the BB10 Clock app; make your own face from a picture. Needs a rooted phone.',
            url: ROOT + 'b-clock/',
            urlEn: ROOT + 'b-clock/en.html',
            icon: ROOT + 'icons/b-clock.png',
            color: '#7fd86a',
            newUntil: '2027-01-14'
        },
        {
            id: 'bthemes',
            name: 'BThemes',
            desc: 'Mười sáu theme cho icon màn hình chính và bên trong Phone, Hub, SMS, Danh bạ, Cài đặt. Cần máy đã root.',
            descEn: 'Sixteen themes for the home screen icons and inside Phone, Hub, SMS, Contacts and Settings. Needs a rooted phone.',
            url: ROOT + 'bthemes/',
            urlEn: ROOT + 'bthemes/en.html',
            icon: ROOT + 'icons/bthemes.png',
            color: '#e6b95c',
            newUntil: '2027-01-20'
        },
        {
            id: 'mybb',
            name: 'myBB',
            desc: 'Đèn bàn phím nháy khi có cuộc gọi và tin nhắn SMS. Cần máy đã root.',
            descEn: 'Blinks the keyboard light on calls and SMS messages. Needs a rooted phone.',
            url: ROOT + 'mybb/',
            urlEn: ROOT + 'mybb/en.html',
            icon: ROOT + 'icons/mybb.png',
            color: '#ee7a68',
            newUntil: '2027-01-29'
        },
        {
            id: 'b-assistive',
            name: 'BHalo',
            desc: 'Nút Trợ năng nổi trên mọi màn hình như iPhone, viền sáng chạy khi có cuộc gọi. Cần máy đã root.',
            descEn: 'A floating button on every screen like on an iPhone, and a light round the screen on calls. Needs a rooted phone.',
            url: ROOT + 'b-assistive/',
            urlEn: ROOT + 'b-assistive/en.html',
            icon: ROOT + 'icons/b-assistive.png',
            color: '#55b7ff',
            newUntil: '2027-02-01'
        }
    ];

    var CSS =
        '.ef-app{display:block;margin:10px 0;padding:12px;background:#171a20;border-radius:16px;color:#f2f3f5;' +
        'text-decoration:none;overflow:hidden;font-family:sans-serif;line-height:1.5}' +
        '.ef-app img{float:left;width:56px;height:56px;margin-right:12px;border:0}' +
        '.ef-app b{font-size:16px}' +
        '.ef-desc{display:block;margin-top:2px;color:#98a0ac;font-size:14px}' +
        '.ef-new{display:inline-block;margin-left:6px;padding:1px 8px;background:#ffc21a;color:#1a1400;' +
        'border-radius:10px;font-size:11px;font-weight:bold;vertical-align:middle}' +
        '.ef-all{margin:6px 0 0;font-family:sans-serif;font-size:14px}' +
        '.ef-large{margin:14px 0;padding:18px 16px 16px;border-radius:20px;border-top:3px solid #2e333d;' +
        'background:#161920}' +
        '.ef-large img{width:72px;height:72px;margin-right:14px;border-radius:16px}' +
        '.ef-large b{font-size:19px;line-height:1.3}' +
        '.ef-large .ef-desc{font-size:14px;margin-top:4px}' +
        '.ef-go{display:block;clear:both;margin-top:14px;padding:11px 0 0;border-top:1px solid #262a33;' +
        'font-size:14px;font-weight:bold}' +
        '.ef-all a{color:#ffc21a;text-decoration:none}';

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    var lang = document.documentElement.getAttribute('lang') || 'vi';
    var english = lang.slice(0, 2).toLowerCase() !== 'vi';
    function t(vi, en) { return english && en ? en : vi; }

    function isNew(app) {
        if (!app.newUntil) return false;
        var p = app.newUntil.split('-');
        return new Date() < new Date(+p[0], +p[1] - 1, +p[2]);
    }

    function card(app, large) {
        var color = app.color || '#ffc21a';
        return '<a class="ef-app' + (large ? ' ef-large' : '') + '" href="' + esc(t(app.url, app.urlEn)) + '"' +
            (large ? ' style="border-top-color:' + esc(color) + '"' : '') + '>' +
            '<img src="' + esc(app.icon) + '" alt="">' +
            '<b>' + esc(app.name) + '</b>' + (isNew(app) ? '<span class="ef-new">' + t('Mới', 'New') + '</span>' : '') +
            '<span class="ef-desc">' + esc(t(app.desc, app.descEn)) + '</span>' +
            (large ? '<span class="ef-go" style="color:' + esc(color) + '">' + t('Xem chi tiết và tải về', 'Details and download') + ' &rsaquo;</span>' : '') +
            '</a>';
    }

    function addStyle() {
        if (document.getElementById('ef-style')) return;
        var s = document.createElement('style');
        s.id = 'ef-style';
        s.type = 'text/css';
        if (s.styleSheet) s.styleSheet.cssText = CSS;
        else s.appendChild(document.createTextNode(CSS));
        (document.head || document.getElementsByTagName('head')[0]).appendChild(s);
    }

    function render() {
        var box = document.getElementById('encore-family');
        if (!box) return;
        var current = box.getAttribute('data-current') || '';
        var large = box.getAttribute('data-style') === 'large';
        var html = '';
        for (var i = 0; i < APPS.length; i++) {
            if (APPS[i].id !== current) html += card(APPS[i], large);
        }
        if (!html) return; // nothing else to show: keep the page's own fallback
        if (current) html += '<p class="ef-all"><a href="' + ROOT + t('', 'en.html') + '">' + t('Xem tất cả app cùng họ Encore', 'See all Encore apps') + ' &rsaquo;</a></p>';
        addStyle();
        box.innerHTML = html;
    }

    window.EncoreApps = APPS;
    render();
})();
