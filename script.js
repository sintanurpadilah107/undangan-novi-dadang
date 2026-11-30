document.addEventListener("DOMContentLoaded", function () {
  var params = new URLSearchParams(window.location.search);
  var rawGuest = params.get("to");
  var guestName = rawGuest && rawGuest.trim() !== "" ? rawGuest.trim() : "Tamu Undangan";

  var guestNameEl = document.getElementById("guest-name");
  var senderInputEl = document.getElementById("sender-name");
  if (guestNameEl) {
    guestNameEl.textContent = guestName;
  }
  if (senderInputEl && rawGuest) {
    senderInputEl.value = guestName;
  }

  var targetDate = new Date("2026-12-26T09:00:00+07:00").getTime();
  var daysEl = document.getElementById("cd-days");
  var hoursEl = document.getElementById("cd-hours");
  var minutesEl = document.getElementById("cd-minutes");
  var secondsEl = document.getElementById("cd-seconds");

  function updateCountdown() {
    var diff = targetDate - Date.now();
    if (diff <= 0) {
      if (daysEl) daysEl.textContent = "0";
      if (hoursEl) hoursEl.textContent = "0";
      if (minutesEl) minutesEl.textContent = "0";
      if (secondsEl) secondsEl.textContent = "0";
      return;
    }

    if (daysEl) daysEl.textContent = String(Math.floor(diff / (1000 * 60 * 60 * 24)));
    if (hoursEl) hoursEl.textContent = String(Math.floor((diff / (1000 * 60 * 60)) % 24));
    if (minutesEl) minutesEl.textContent = String(Math.floor((diff / (1000 * 60)) % 60));
    if (secondsEl) secondsEl.textContent = String(Math.floor((diff / 1000) % 60));
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  var openBtn = document.getElementById("open-btn");
  var detailsEl = document.getElementById("invitation-content");
  var bottomNav = document.getElementById("bottom-nav");
  var bgMusic = document.getElementById("bg-music");
  var musicBtn = document.getElementById("music-btn");
  var isPlaying = false;

  function syncMusicState() {
    if (!musicBtn) return;
    if (isPlaying) {
      musicBtn.classList.remove("paused");
    } else {
      musicBtn.classList.add("paused");
    }
  }

  function bukaUndangan() {
    if (detailsEl) {
      detailsEl.classList.remove("hidden");
      detailsEl.style.display = "flex";
    }
    if (bottomNav) {
      bottomNav.classList.remove("hidden");
      bottomNav.style.display = "flex";
    }
    if (musicBtn) {
      musicBtn.classList.remove("hidden");
      musicBtn.style.display = "flex";
    }
    if (detailsEl) {
      detailsEl.scrollIntoView({ behavior: "smooth" });
    }

    if (bgMusic && typeof bgMusic.play === "function") {
      try {
        var playPromise = bgMusic.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise.then(function () {
            isPlaying = true;
            syncMusicState();
          }).catch(function () {
            isPlaying = false;
            syncMusicState();
          });
        }
      } catch (e) {
        isPlaying = false;
        syncMusicState();
      }
    }
  }

  if (openBtn) {
    openBtn.onclick = bukaUndangan;
  }

  if (musicBtn && bgMusic) {
    musicBtn.onclick = function () {
      if (isPlaying) {
        bgMusic.pause();
        isPlaying = false;
      } else {
        bgMusic.play().catch(function () {});
        isPlaying = true;
      }
      syncMusicState();
    };
  }

  var copyButtons = document.querySelectorAll(".btn-copy");
  for (var i = 0; i < copyButtons.length; i++) {
    copyButtons[i].onclick = function () {
      var textToCopy = this.getAttribute("data-copy");
      var btnRef = this;
      if (!textToCopy) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(function () {
          var original = btnRef.textContent;
          btnRef.textContent = "Tersalin!";
          setTimeout(function () {
            btnRef.textContent = original;
          }, 1800);
        });
      }
    };
  }

  var rsvpForm = document.getElementById("rsvp-form");
  var feedbackEl = document.getElementById("rsvp-feedback");

  if (rsvpForm && feedbackEl) {
    rsvpForm.onsubmit = function (event) {
      event.preventDefault();
      var nama = senderInputEl && senderInputEl.value.trim() ? senderInputEl.value.trim() : "Tamu";
      var attendanceEl = document.getElementById("attendance");
      var status = attendanceEl ? attendanceEl.value : "Hadir";
      feedbackEl.textContent = "Terima kasih, " + nama + ". Konfirmasi (" + status + ") dan ucapan Anda telah tercatat di tampilan ini.";
      rsvpForm.reset();
      if (senderInputEl && rawGuest) {
        senderInputEl.value = guestName;
      }
    };
  }
});