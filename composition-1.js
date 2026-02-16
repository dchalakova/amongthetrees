/**
 * Composition 1: Fill the tree shape (circle canopy + trunk) with poem words.
 * Words placed left to right, top to bottom; only inside circle or trunk.
 */
(function () {
    var POEM = "When I am among the trees, especially the willows and the honey locust, equally the beech, the oaks and the pines, they give off such hints of gladness, I would almost say that they save me, and daily. I am so distant from the hope of myself, in which I have goodness, and discernment, and never hurry through the world but walk slowly, and bow often. Around me the trees stir in their leaves and call out, Stay awhile. The light flows from their branches. And they call again, It's simple, they say, and you too have come into the world to do this, to go easy, to be filled with light, and to shine.";
    var WORD_GAP = 4;
    var FONT_SIZE = 12;
    var LINE_HEIGHT = 14;
    var FILL = "#260B00";
    var FILL_BLACK_START = 35;   // "me," in poem words array
    var FILL_BLACK_END = 66;    // "Around" inclusive
    var FILL_BLACK_OCCURRENCE = 7;  // only the 7th time this phrase appears is black
    var FONT = "Georgia, serif";

    var CIRCLE_CX = 500;
    var CIRCLE_CY = 450;
    var CIRCLE_R = 300;
    var TRUNK_LEFT = 470;
    var TRUNK_RIGHT = 530;
    var TRUNK_TOP = 750;
    var TRUNK_BOTTOM = 900;
    var BOUNDS_LEFT = 200;
    var BOUNDS_RIGHT = 800;
    var BOUNDS_TOP = 150;
    var BOUNDS_BOTTOM = 900;

    function inCircle(x, y) {
        var dx = x - CIRCLE_CX;
        var dy = y - CIRCLE_CY;
        return dx * dx + dy * dy <= CIRCLE_R * CIRCLE_R;
    }

    function inTrunk(x, y) {
        return x >= TRUNK_LEFT && x <= TRUNK_RIGHT && y >= TRUNK_TOP && y <= TRUNK_BOTTOM;
    }

    function inShape(x, y) {
        return inCircle(x, y) || inTrunk(x, y);
    }

    function measureWord(svg, word) {
        var text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("font-size", FONT_SIZE);
        text.setAttribute("font-family", FONT);
        text.textContent = word;
        svg.appendChild(text);
        var w = text.getComputedTextLength();
        svg.removeChild(text);
        return w;
    }

    function run() {
        var svg = document.querySelector(".tree-outline");
        var container = document.getElementById("tree-words");
        if (!svg || !container) return;

        var words = POEM.split(/\s+/).filter(function (w) { return w.length > 0; });
        if (words.length === 0) return;

        container.innerHTML = "";
        var wordIndex = 0;
        var x = BOUNDS_LEFT;
        var y = BOUNDS_TOP;
        var maxX = BOUNDS_RIGHT;
        var maxY = BOUNDS_BOTTOM;

        while (y <= maxY) {
            while (x <= maxX) {
                var word = words[wordIndex % words.length];
                var w = measureWord(svg, word);
                var centerX = x + w / 2;
                var centerY = y + FONT_SIZE / 2;
                if (inShape(centerX, centerY)) {
                    var idx = wordIndex % words.length;
                    var occurrence = Math.floor(wordIndex / words.length) + 1;
                    var inPhrase = idx >= FILL_BLACK_START && idx <= FILL_BLACK_END;
                    var fill = (inPhrase && occurrence === FILL_BLACK_OCCURRENCE) ? "#000" : FILL;
                    var t = document.createElementNS("http://www.w3.org/2000/svg", "text");
                    t.setAttribute("x", x);
                    t.setAttribute("y", y + FONT_SIZE);
                    t.setAttribute("font-size", FONT_SIZE);
                    t.setAttribute("font-family", FONT);
                    t.setAttribute("fill", fill);
                    t.setAttribute("dominant-baseline", "alphabetic");
                    t.textContent = word;
                    container.appendChild(t);
                    x += w + WORD_GAP;
                    wordIndex++;
                } else {
                    x += 6;
                }
            }
            x = BOUNDS_LEFT;
            y += LINE_HEIGHT;
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", run);
    } else {
        run();
    }
})();
