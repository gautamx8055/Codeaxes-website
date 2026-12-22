type Connection = { saveData?: boolean; effectiveType?: string };
export function initHeroVideos(root: ParentNode = document) {
  root
    .querySelectorAll<HTMLElement>("[data-hero-backdrop]")
    .forEach((backdrop) => {
      if (backdrop.dataset.initialized) return;
      backdrop.dataset.initialized = "true";
      const video =
        backdrop.querySelector<HTMLVideoElement>("[data-hero-video]");
      const toggle = backdrop.querySelector<HTMLButtonElement>(
        "[data-hero-video-toggle]",
      );
      if (!video || !toggle) return;
      const motion = matchMedia("(prefers-reduced-motion: reduce)");
      const connection = (navigator as Navigator & { connection?: Connection })
        .connection;
      let manuallyPaused = false,
        visible = true,
        ready = false;
      const update = () => {
        toggle.textContent = video.paused
          ? "Play background video"
          : "Pause background video";
      };
      const play = async () => {
        if (!video.src) video.src = video.dataset.src ?? "";
        video.muted = true;
        try {
          await video.play();
          video.classList.add("is-playing");
        } catch {
          /* The still image remains if autoplay is blocked. */
        }
        update();
      };
      toggle.hidden = false;
      toggle.addEventListener("click", () => {
        if (video.paused) {
          manuallyPaused = false;
          void play();
        } else {
          manuallyPaused = true;
          video.pause();
          update();
        }
      });
      const canAutoPlay = () =>
        !motion.matches &&
        !connection?.saveData &&
        !["slow-2g", "2g"].includes(connection?.effectiveType ?? "");
      const resume = () => {
        if (!ready) return;
        if (!visible || document.hidden) {
          video.pause();
          update();
        } else if (!manuallyPaused && canAutoPlay()) void play();
      };
      // Paint the static header first. The video is an optional enhancement and
      // never downloads on reduced-motion or data-saving settings without a click.
      const start = () => {
        const begin = () => {
          ready = true;
          resume();
        };
        if (typeof window.requestIdleCallback === "function")
          window.requestIdleCallback(begin, { timeout: 1500 });
        else window.setTimeout(begin, 250);
      };
      if (document.readyState === "complete") start();
      else window.addEventListener("load", start, { once: true });
      document.addEventListener("visibilitychange", resume);
      motion.addEventListener("change", () => {
        if (motion.matches) {
          video.pause();
          update();
        } else resume();
      });
      const observer = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          resume();
        },
        { threshold: 0.05 },
      );
      observer.observe(backdrop);
    });
}
