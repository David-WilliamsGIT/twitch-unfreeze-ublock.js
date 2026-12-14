twitch-unfreeze.js application/javascript
(function () {
  'use strict';
  console.log('[Unfreeze] loaded');
  const STUCK_MS = 4000;     // how long frozen before acting
  const COOLDOWN_MS = 10000; // minimum gap between attempts
  let lastVideo = null, lastTime = -1, movedAt = Date.now(), actedAt = 0;
  // Resume if the player pauses by itself (no recent click or key press)
  let inputAt = 0, resumedAt = 0;
  const noteInput = () => { inputAt = Date.now(); };
  document.addEventListener('pointerdown', noteInput, true);
  document.addEventListener('keydown', noteInput, true);
  document.addEventListener('pause', (e) => {
    const video = e.target;
    if (video.tagName !== 'VIDEO' || Date.now() - inputAt < 2000) return;
    setTimeout(() => {
      const now = Date.now();
      if (!video.paused || video.ended || now - inputAt < 3000 || now - resumedAt < COOLDOWN_MS) return;
      resumedAt = now;
      console.log('[Unfreeze] player paused itself, resuming');
      video.play().catch(() => {});
    }, 1000);
  }, true);
  setInterval(() => {
    const video = document.querySelector('video');
    const now = Date.now();
    // Leave it alone if there is no video, or it is paused or finished
    if (!video || video.paused || video.ended) {
      movedAt = now;
      return;
    }
    if (video !== lastVideo || video.currentTime !== lastTime) {
      lastVideo = video;
      lastTime = video.currentTime;
      movedAt = now;
      return;
    }
    if (now - movedAt >= STUCK_MS && now - actedAt >= COOLDOWN_MS) {
      actedAt = now;
      console.log('[Unfreeze] video stuck, pausing and playing');
      video.pause();
      setTimeout(() => video.play().catch(() => {}), 300);
    }
  }, 1000);
})();
