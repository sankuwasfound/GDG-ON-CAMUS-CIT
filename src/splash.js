const introFrame = document.getElementById('gdg-intro-frame');
let fallbackTimer;
let released = false;

function releaseIntro() {
  if (released) return;
  released = true;
  if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
  window.removeEventListener('message', handleIntroMessage);
  introFrame?.remove();
  document.documentElement.classList.remove('splash-pending');
  document.body.classList.remove('splash-active');
}

function handleIntroMessage(event) {
  if (!introFrame || event.source !== introFrame.contentWindow) return;
  if (event.origin !== window.location.origin) return;
  if (event.data?.type !== 'gdg-cit-intro-complete') return;
  releaseIntro();
}

if (introFrame) {
  document.body.classList.add('splash-active');
  window.addEventListener('message', handleIntroMessage);
  introFrame.addEventListener('error', releaseIntro, { once: true });
  fallbackTimer = window.setTimeout(releaseIntro, 12000);
} else {
  document.documentElement.classList.remove('splash-pending');
}
