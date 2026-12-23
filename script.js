/* MOC RESTAURANT - AM THANH NEN VA TUONG TAC */
(function () {
    "use strict";

    const music = document.getElementById("background-music");
    const toggle = document.getElementById("audio-toggle");
    const label = toggle ? toggle.querySelector(".audio-label") : null;

    // Am thanh tuong tac duoc tao bang Web Audio, khong can tai them tep.
    let audioContext;
    function playUiSound(type) {
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!audioContext) audioContext = new AudioContextClass();
            if (audioContext.state === "suspended") audioContext.resume();

            const now = audioContext.currentTime;
            const notes = type === "success" ? [659.25, 783.99, 987.77] : [587.33];
            notes.forEach((frequency, index) => {
                const oscillator = audioContext.createOscillator();
                const gain = audioContext.createGain();
                oscillator.type = "sine";
                oscillator.frequency.setValueAtTime(frequency, now + index * 0.105);
                gain.gain.setValueAtTime(0.0001, now + index * 0.105);
                gain.gain.exponentialRampToValueAtTime(type === "success" ? 0.075 : 0.045, now + index * 0.105 + 0.018);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.105 + 0.42);
                oscillator.connect(gain);
                gain.connect(audioContext.destination);
                oscillator.start(now + index * 0.105);
                oscillator.stop(now + index * 0.105 + 0.44);
            });
        } catch (error) {
            // Am thanh la tinh nang phu; website van hoat dong neu trinh duyet chan am thanh.
        }
    }

    // Nhac nen chi phat khi khach chu dong bam nut, tranh tu phat gay bat tien.
    if (music && toggle) {
        music.volume = 0.22;
        toggle.addEventListener("click", async function () {
            if (music.paused) {
                try {
                    await music.play();
                    toggle.setAttribute("aria-pressed", "true");
                    toggle.setAttribute("aria-label", "Tắt nhạc nền");
                    if (label) label.textContent = "Tắt nhạc";
                    playUiSound("click");
                } catch (error) {
                    if (label) label.textContent = "Không phát được";
                }
            } else {
                music.pause();
                toggle.setAttribute("aria-pressed", "false");
                toggle.setAttribute("aria-label", "Bật nhạc nền");
                if (label) label.textContent = "Bật nhạc";
            }
        });
    }

    // Am thanh nhe khi bam nut, lien ket hoac dieu khien giao dien.
    document.addEventListener("click", function (event) {
        const control = event.target.closest("button, .button, .main-nav a, .text-link, .header-booking");
        if (!control || control.id === "audio-toggle") return;
        if (control.id === "booking-submit") return; // xu ly rieng khi gui form thanh cong
        playUiSound("click");
    });

    // Them am thanh thanh cong vao form dat ban neu trang co bieu mau.
    const bookingForm = document.getElementById("booking-form");
    if (bookingForm) {
        bookingForm.addEventListener("submit", function () {
            // Su kien submit hop le se duoc xu ly boi script hien co cua trang.
            playUiSound("success");
        });
    }
})();
