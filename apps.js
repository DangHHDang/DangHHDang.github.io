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
 * newUntil (YYYY-MM-DD) shows a "Mới" badge until that day. On an app's page the cards end with a link back to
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
            url: ROOT + 'encore-music/',
            icon: ROOT + 'icons/encore-music.png'
        },
        {
            id: 'encore-flash',
            name: 'Encore Flash',
            desc: 'Nháy đèn flash khi có cuộc gọi và tin nhắn, kể cả khi màn hình tắt.',
            url: ROOT + 'encore-flash/',
            icon: ROOT + 'icons/encore-flash.png',
            newUntil: '2027-01-12'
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
        '.ef-all a{color:#ffc21a;text-decoration:none}';

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function isNew(app) {
        if (!app.newUntil) return false;
        var p = app.newUntil.split('-');
        return new Date() < new Date(+p[0], +p[1] - 1, +p[2]);
    }

    function card(app) {
        return '<a class="ef-app" href="' + esc(app.url) + '">' +
            '<img src="' + esc(app.icon) + '" alt="">' +
            '<b>' + esc(app.name) + '</b>' + (isNew(app) ? '<span class="ef-new">Mới</span>' : '') +
            '<span class="ef-desc">' + esc(app.desc) + '</span></a>';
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
        var html = '';
        for (var i = 0; i < APPS.length; i++) {
            if (APPS[i].id !== current) html += card(APPS[i]);
        }
        if (!html) return; // nothing else to show: keep the page's own fallback
        if (current) html += '<p class="ef-all"><a href="' + ROOT + '">Xem tất cả app cùng họ Encore &rsaquo;</a></p>';
        addStyle();
        box.innerHTML = html;
    }

    window.EncoreApps = APPS;
    render();
})();
