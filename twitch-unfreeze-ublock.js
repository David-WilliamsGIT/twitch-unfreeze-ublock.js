twitch-unfreeze.js application/javascript
(function () {
  'use strict';
  const STUCK_MS = 4000;     // how long frozen before acting
  const COOLDOWN_MS = 10000; // minimum gap between attempts
  let lastVideo = null, lastTime = -1, movedAt = Date.now(), actedAt = 0;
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
