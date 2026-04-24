(function () {
  const currentAudio = { audio: null, toastTimer: null };

  function showAudioStatus(message) {
    let toast = document.querySelector('[data-audio-status]');
    if (!toast) {
      toast = document.createElement('p');
      toast.className = 'audio-status';
      toast.setAttribute('data-audio-status', '');
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    window.clearTimeout(currentAudio.toastTimer);
    currentAudio.toastTimer = window.setTimeout(() => {
      toast.remove();
    }, 4200);
  }

  function setButtonLoading(button, isLoading) {
    if (!button) return;
    button.setAttribute('aria-busy', isLoading ? 'true' : 'false');
    button.classList.toggle('is-loading', Boolean(isLoading));
  }

  function playAudio(src, button) {
    if (!src) {
      showAudioStatus('Audio file is not connected yet.');
      return;
    }

    try {
      if (currentAudio.audio) {
        currentAudio.audio.pause();
        currentAudio.audio.currentTime = 0;
      }

      const audio = new Audio(src);
      currentAudio.audio = audio;
      setButtonLoading(button, true);

      audio.addEventListener('playing', () => {
        setButtonLoading(button, false);
      }, { once: true });

      audio.addEventListener('ended', () => {
        setButtonLoading(button, false);
      }, { once: true });

      audio.addEventListener('error', () => {
        setButtonLoading(button, false);
        showAudioStatus('Audio is not uploaded yet. Add the MP3 file, then try again.');
      }, { once: true });

      audio.play().catch(() => {
        setButtonLoading(button, false);
        showAudioStatus('Tap again after adding the MP3 audio file.');
      });
    } catch (_) {
      setButtonLoading(button, false);
      showAudioStatus('Audio could not start on this device.');
    }
  }

  document.addEventListener('click', (event) => {
    const audioBtn = event.target.closest('[data-audio]');
    if (audioBtn) {
      event.preventDefault();
      playAudio(audioBtn.getAttribute('data-audio'), audioBtn);
      return;
    }

    const helpBtn = event.target.closest('[data-help-target]');
    if (helpBtn) {
      const id = helpBtn.getAttribute('data-help-target');
      const answer = document.getElementById(id);
      if (answer) {
        const isOpen = answer.classList.toggle('show');
        helpBtn.setAttribute('aria-expanded', String(isOpen));
      }
    }
  });

  document.addEventListener('keydown', (event) => {
    const card = event.target.closest('.learn-card[data-audio]');
    if (!card) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      playAudio(card.getAttribute('data-audio'), card);
    }
  });

  const animatedItems = document.querySelectorAll('[data-animate], .book-cover, .unit-book-cover');
  if ('IntersectionObserver' in window && animatedItems.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    animatedItems.forEach((item) => observer.observe(item));
  } else {
    animatedItems.forEach((item) => item.classList.add('in-view'));
  }
})();
