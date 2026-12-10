(() => {
    function reactionPosition(anchor, picker, viewport, padding = 10, gap = 7) {
        const clamp = (value, start, end) => Math.min(Math.max(value, start), Math.max(start, end));
        const startX = viewport.x + padding, endX = viewport.x + viewport.width - padding - picker.width;
        const startY = viewport.y + padding, endY = viewport.y + viewport.height - padding - picker.height;
        const below = anchor.bottom + gap, above = anchor.top - gap - picker.height;
        return { left: clamp(anchor.left, startX, endX), top: clamp(below > endY && above >= startY ? above : below, startY, endY) };
    }
    if (typeof module !== "undefined" && module.exports) { module.exports = { reactionPosition }; return; }
    const selector = ".reaction-popup:popover-open";
    let frame = 0;
    function placeOpenPicker() {
        frame = 0;
        const picker = document.querySelector(selector);
        if (!picker) return;
        const trigger = picker.previousElementSibling;
        if (!trigger?.classList.contains("reaction-trigger")) return;
        const anchor = trigger.getBoundingClientRect(), box = picker.getBoundingClientRect();
        const visual = window.visualViewport;
        const viewport = { x: visual?.offsetLeft || 0, y: visual?.offsetTop || 0, width: visual?.width || innerWidth, height: visual?.height || innerHeight };
        const area = trigger.closest(".messages-area")?.getBoundingClientRect();
        if (area && (anchor.bottom < area.top || anchor.top > area.bottom)) { picker.hidePopover(); return; }
        const { top, left } = reactionPosition(anchor, box, viewport);
        picker.style.top = `${top}px`; picker.style.left = `${left}px`;
    }
    function schedulePlacement() { if (!frame) frame = requestAnimationFrame(placeOpenPicker); }
    document.addEventListener("toggle", event => {
        if (event.newState === "open" && event.target.classList?.contains("reaction-popup")) placeOpenPicker();
    }, true);
    document.addEventListener("scroll", schedulePlacement, true);
    window.addEventListener("resize", schedulePlacement);
    window.visualViewport?.addEventListener("resize", schedulePlacement);
    window.visualViewport?.addEventListener("scroll", schedulePlacement);
})();
