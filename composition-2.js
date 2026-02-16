/**
 * Composition 2: Four stanzas drift like clouds, each with its own direction
 * and speed, bouncing gently off the edges. They drift away from the mouse
 * when the cursor gets near.
 */
(function () {
    var container = document.getElementById("drift-container");
    var stanzaIds = ["stanza1", "stanza2", "stanza3", "stanza4"];
    var stanzas = [];
    var running = true;
    var mouseX = null;
    var mouseY = null;
    var REPEL_RADIUS = 160;
    var REPEL_STRENGTH = 0.6;
    var MAX_VELOCITY = 1.8;

    function randBetween(min, max) {
        return min + Math.random() * (max - min);
    }

    function init() {
        if (!container) return;
        stanzas = [];
        var cw = container.clientWidth;
        var ch = container.clientHeight;
        stanzaIds.forEach(function (id) {
            var el = document.getElementById(id);
            if (!el) return;
            var w = el.offsetWidth;
            var h = el.offsetHeight;
            var x = Math.max(0, randBetween(0, cw - w));
            var y = Math.max(0, randBetween(0, ch - h));
            var vx = randBetween(-0.35, 0.35);
            var vy = randBetween(-0.35, 0.35);
            if (Math.abs(vx) < 0.08) vx = vx >= 0 ? 0.12 : -0.12;
            if (Math.abs(vy) < 0.08) vy = vy >= 0 ? 0.12 : -0.12;
            el.style.transform = "translate(" + x + "px," + y + "px)";
            stanzas.push({ el: el, x: x, y: y, vx: vx, vy: vy });
        });
    }

    function tick() {
        if (!running || !container) return;
        var cw = container.clientWidth;
        var ch = container.clientHeight;
        stanzas.forEach(function (s) {
            var el = s.el;
            var w = el.offsetWidth;
            var h = el.offsetHeight;
            var cx = s.x + w / 2;
            var cy = s.y + h / 2;
            if (mouseX != null && mouseY != null) {
                var dx = cx - mouseX;
                var dy = cy - mouseY;
                var dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < REPEL_RADIUS && dist > 0) {
                    var t = 1 - dist / REPEL_RADIUS;
                    var strength = REPEL_STRENGTH * t * t;
                    s.vx += (dx / dist) * strength;
                    s.vy += (dy / dist) * strength;
                }
            }
            var speed = Math.sqrt(s.vx * s.vx + s.vy * s.vy);
            if (speed > MAX_VELOCITY) {
                s.vx = (s.vx / speed) * MAX_VELOCITY;
                s.vy = (s.vy / speed) * MAX_VELOCITY;
            }
            s.x += s.vx;
            s.y += s.vy;
            if (s.x <= 0) {
                s.x = 0;
                s.vx = -s.vx;
            }
            if (s.x + w >= cw) {
                s.x = cw - w;
                s.vx = -s.vx;
            }
            if (s.y <= 0) {
                s.y = 0;
                s.vy = -s.vy;
            }
            if (s.y + h >= ch) {
                s.y = ch - h;
                s.vy = -s.vy;
            }
            el.style.transform = "translate(" + s.x + "px," + s.y + "px)";
        });
        requestAnimationFrame(tick);
    }

    if (container) {
        container.addEventListener("mousemove", function (e) {
            var rect = container.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;
        });
        container.addEventListener("mouseleave", function () {
            mouseX = null;
            mouseY = null;
        });
    }

    window.addEventListener("resize", function () {
        if (!container) return;
        var cw = container.clientWidth;
        var ch = container.clientHeight;
        stanzas.forEach(function (s) {
            var w = s.el.offsetWidth;
            var h = s.el.offsetHeight;
            s.x = Math.max(0, Math.min(s.x, cw - w));
            s.y = Math.max(0, Math.min(s.y, ch - h));
        });
    });

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () {
            init();
            requestAnimationFrame(tick);
        });
    } else {
        init();
        requestAnimationFrame(tick);
    }
})();
