/**
 * Interaction 4: Poem follows the mouse, constrained to the main content area.
 */
(function () {
    var el = document.getElementById('poem-follow');
    if (!el) return;

    var offsetX = 24;
    var offsetY = 24;
    var minLeft = 268; /* sidebar 220px + main left padding 48px */

    function place(x, y) {
        var w = el.offsetWidth;
        var h = el.offsetHeight;
        var vw = document.documentElement.clientWidth;
        var vh = document.documentElement.clientHeight;
        var x2 = Math.max(minLeft, Math.min(x - w / 2 + offsetX, vw - w));
        var y2 = Math.max(0, Math.min(y - h / 2 + offsetY, vh - h));
        el.style.transform = 'translate(' + x2 + 'px, ' + y2 + 'px)';
    }

    document.addEventListener('mousemove', function (e) {
        place(e.clientX, e.clientY);
    });
    place(window.innerWidth / 2, window.innerHeight / 2);
})();
