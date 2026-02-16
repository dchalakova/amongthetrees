/**
 * Align the nav-about (?) trigger so its bottom matches the bottom of the last nav item (5.4. Follow).
 */
(function () {
    function align() {
        var sidebar = document.querySelector(".sidebar");
        var items = sidebar ? sidebar.querySelectorAll(".nav-item") : [];
        var lastItem = items.length ? items[items.length - 1] : null;
        var about = document.querySelector(".nav-about");
        if (!lastItem || !about) return;
        var r = lastItem.getBoundingClientRect();
        about.style.bottom = (window.innerHeight - r.bottom - 1) + "px";
    }
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", align);
    } else {
        align();
    }
    window.addEventListener("resize", align);
    var sidebar = document.querySelector(".sidebar-inner");
    if (sidebar) sidebar.addEventListener("scroll", align);
})();
