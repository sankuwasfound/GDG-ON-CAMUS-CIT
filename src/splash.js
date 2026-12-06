const splash = document.getElementById('intro-splash');

if (splash) {
  document.body.classList.add('splash-active');

  const releaseFirstPaintCurtain = () => {
    document.documentElement.classList.remove('splash-pending');
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loaderHold = reduceMotion ? 120 : 2300;
  const shutterDuration = reduceMotion ? 20 : 700;
  let pageReady = document.readyState !== 'loading';
  let minimumTimePassed = false;
  let exiting = false;
  let dismissed = false;
  let exitTimer;
  let fallbackTimer;

  const dismissImmediately = () => {
    if (dismissed) return;
    dismissed = true;
    window.clearTimeout(exitTimer);
    window.clearTimeout(fallbackTimer);
    releaseFirstPaintCurtain();
    splash.style.display = 'none';
    splash.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('splash-active');
  };

  const beginExit = () => {
    if (exiting || dismissed || !pageReady || !minimumTimePassed) return;
    exiting = true;
    // Reveal the page underneath just as the two black shutters part at centre.
    releaseFirstPaintCurtain();
    splash.classList.add('is-leaving');
    exitTimer = window.setTimeout(dismissImmediately, shutterDuration);
  };

  document.addEventListener('DOMContentLoaded', () => {
    pageReady = true;
    beginExit();
  }, { once: true });

  window.setTimeout(() => {
    minimumTimePassed = true;
    beginExit();
  }, loaderHold);

  // Safety net for stalled scripts or an unusually slow page initialisation.
  fallbackTimer = window.setTimeout(dismissImmediately, 4000);
}
