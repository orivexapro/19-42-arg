/** The desktop is laid out behind the film so the final frame can dissolve directly into it. */
export function openIntroPlayer({ overlay, desktop, lang, muted, replay, onFinish }) {
    const video = overlay.querySelector("video");
    const start = overlay.querySelector("#start-intro");
    const skip = overlay.querySelector("#skip-intro");
    const full = overlay.querySelector("#fullscreen-intro");
    const status = overlay.querySelector("#intro-status");
    const fr = lang === "fr";
    const events = new AbortController();
    const listen = (element, type, listener) =>
        element.addEventListener(type, listener, { signal: events.signal });
    let finished = false;
    let hideControls;
    let releaseTimer;

    overlay.inert = false;
    overlay.classList.remove("hidden", "cinematic-fade", "quiet-controls");
    desktop.classList.remove("hidden");
    desktop.inert = true;
    overlay.dataset.phase = "ready";
    start.textContent = fr ? "Commencer" : "Begin";
    skip.textContent = fr ? "Passer" : "Skip";
    full.textContent = fr ? "Plein écran" : "Full screen";
    full.hidden = !(document.fullscreenEnabled || video.webkitEnterFullscreen);
    status.textContent = "";
    video.muted = muted;

    function wakeControls() {
        overlay.classList.remove("quiet-controls");
        clearTimeout(hideControls);
        if (overlay.dataset.phase === "playing") {
            hideControls = setTimeout(() => overlay.classList.add("quiet-controls"), 1700);
        }
    }
    function dispose() {
        clearTimeout(releaseTimer);
        clearTimeout(hideControls);
        events.abort();
        video.pause();
        overlay.classList.add("hidden");
        overlay.inert = true;
        desktop.inert = false;
        video.removeAttribute("src");
        video.load();
    }
    function finish(fade) {
        if (finished) return;
        finished = true;
        video.pause();
        desktop.inert = false;
        overlay.inert = true;
        if (fade) {
            overlay.classList.add("cinematic-fade");
            releaseTimer = setTimeout(dispose, 260);
        } else {
            dispose();
        }
        onFinish();
    }
    function unavailable() {
        if (finished) return;
        overlay.dataset.phase = "retry";
        start.textContent = fr ? "Réessayer" : "Retry";
        status.textContent = fr ? "Lecture interrompue. Vous pouvez réessayer ou passer." :
            "Playback interrupted. You can retry or skip.";
        wakeControls();
    }
    function play() {
        if (finished) return;
        if (video.error) video.load();
        overlay.dataset.phase = "loading";
        status.textContent = fr ? "Chargement…" : "Loading…";
        video.play().catch(unavailable);
    }

    listen(start, "click", play);
    listen(skip, "click", () => finish(false));
    listen(full, "click", async () => {
        try {
            if (document.fullscreenElement) await document.exitFullscreen();
            else if (document.fullscreenEnabled) await document.documentElement.requestFullscreen();
            else video.webkitEnterFullscreen?.();
        } catch { wakeControls(); }
    });
    listen(overlay, "pointermove", wakeControls);
    listen(overlay, "pointerdown", wakeControls);
    listen(video, "playing", () => {
        overlay.dataset.phase = "playing";
        status.textContent = "";
        wakeControls();
    });
    listen(video, "waiting", () => {
        if (!video.paused && !finished) {
            overlay.dataset.phase = "buffering";
            status.textContent = fr ? "Chargement…" : "Buffering…";
            wakeControls();
        }
    });
    listen(video, "ended", () => finish(true));
    listen(video, "error", unavailable);
    video.src = video.dataset.src;
    video.load();
    if (replay) play();
    else start.focus({ preventScroll: true });
    return dispose;
}
