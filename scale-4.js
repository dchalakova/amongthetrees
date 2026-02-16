/**
 * Scale 4: Font size inversely proportional to line length so every line
 * takes up roughly the same width; scale entire poem to fit in view (no clipping).
 */
(function () {
    var containerSelector = '.scale-4-container .poem-lines';
    var lineSelector = '.scale-line';
    var targetWidth = 0;
    var minFontSize = 10;
    var maxFontSize = 200;

    function run() {
        var container = document.querySelector(containerSelector);
        if (!container) return;

        targetWidth = container.offsetWidth;
        if (targetWidth <= 0) targetWidth = container.parentElement ? container.parentElement.offsetWidth : 400;
        if (targetWidth <= 0) return;

        var lines = container.querySelectorAll(lineSelector);
        if (!lines.length) return;

        var measureEl = document.createElement('div');
        measureEl.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:inherit;font-family:inherit;';
        measureEl.setAttribute('aria-hidden', 'true');
        container.appendChild(measureEl);

        var containerFont = window.getComputedStyle(container).font;
        if (containerFont) measureEl.style.font = containerFont;

        var fontSizes = [];

        for (var i = 0; i < lines.length; i++) {
            var line = lines[i];
            var text = line.textContent;
            measureEl.textContent = text;
            measureEl.style.fontSize = '100px';
            var w = measureEl.offsetWidth;
            if (w <= 0) {
                fontSizes.push(16);
                continue;
            }
            var fontSize = (targetWidth / w) * 100;
            fontSize = Math.max(minFontSize, Math.min(maxFontSize, fontSize));
            fontSizes.push(fontSize);
            line.style.fontSize = fontSize + 'px';
        }

        container.removeChild(measureEl);

        var totalHeight = container.offsetHeight;
        var main = document.querySelector('.page-main');
        var availableHeight = main ? main.clientHeight - 48 : window.innerHeight - 120;
        if (totalHeight > availableHeight && availableHeight > 0) {
            var scale = availableHeight / totalHeight;
            for (var j = 0; j < lines.length; j++) {
                var fs = fontSizes[j] * scale;
                lines[j].style.fontSize = Math.max(8, fs) + 'px';
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }

    window.addEventListener('resize', function () {
        run();
    });
})();
