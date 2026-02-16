/**
 * Scale 1: Every word in a span with random font size 12–60px.
 * Smoothly transition to a new random size every 3 seconds.
 */
(function () {
    var MIN_SIZE = 12;
    var MAX_SIZE = 60;
    var INTERVAL_MS = 3000;

    function randomSize() {
        return Math.floor(Math.random() * (MAX_SIZE - MIN_SIZE + 1)) + MIN_SIZE;
    }

    function wrapWordsInSpans() {
        var lines = document.querySelectorAll('.scale-1-line');
        for (var i = 0; i < lines.length; i++) {
            var line = lines[i];
            var text = line.textContent;
            var words = text.split(/\s+/);
            line.textContent = '';
            for (var j = 0; j < words.length; j++) {
                var span = document.createElement('span');
                span.className = 'scale-1-word';
                span.textContent = words[j];
                span.style.fontSize = randomSize() + 'px';
                line.appendChild(span);
                if (j < words.length - 1) {
                    line.appendChild(document.createTextNode(' '));
                }
            }
        }
    }

    function assignNewSizes() {
        var words = document.querySelectorAll('.scale-1-word');
        for (var i = 0; i < words.length; i++) {
            words[i].style.fontSize = randomSize() + 'px';
        }
    }

    function run() {
        wrapWordsInSpans();
        setInterval(assignNewSizes, INTERVAL_MS);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();
