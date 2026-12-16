// The moving pictures of the faces are 1 to 2 MB each: a still picture stands in for each one, and the moving
// one is shown only while it is on the screen. ES5 only, for the BB10 browser.
(function () {
    var all = document.getElementsByTagName('img'), pics = [], i, waiting = 0;
    for (i = 0; i < all.length; i++)
        if (all[i].getAttribute('data-gif'))
            pics.push({ img: all[i], still: all[i].src, gif: all[i].getAttribute('data-gif'), moving: false });

    function show() {
        var high = window.innerHeight || document.documentElement.clientHeight, p, r, seen, i;
        waiting = 0;
        for (i = 0; i < pics.length; i++) {
            p = pics[i];
            r = p.img.getBoundingClientRect();
            seen = r.bottom > 0 && r.top < high;
            if (seen === p.moving) continue;
            p.moving = seen;
            p.img.src = seen ? p.gif : p.still;
        }
    }
    function later() { if (!waiting) waiting = setTimeout(show, 150); }
    window.addEventListener('scroll', later, false);
    window.addEventListener('resize', later, false);
    window.addEventListener('load', later, false);
    show();
})();
