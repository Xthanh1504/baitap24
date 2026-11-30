const lantern = document.getElementById("lantern");
const faces = document.querySelectorAll(".lantern-face");
const statusText = document.getElementById("status-text");
const statusDot = document.getElementById("status-dot");
const toggleBtn = document.getElementById("toggle-spin-btn");
const speedBtns = document.querySelectorAll("[data-speed]");

let manuallyPaused = false;
let hoveredFace = null;

function updateLanternState() {
    const shouldPause = manuallyPaused || hoveredFace !== null;
    lantern.style.animationPlayState = shouldPause ? "paused" : "running";

    if (hoveredFace !== null) {
        statusText.textContent = `Đèn đang dừng (đang xem Ảnh ${hoveredFace} / 6)`;
        statusDot.style.background = "#ff5252";
        statusDot.style.boxShadow = "0 0 10px #ff5252";
    } else if (manuallyPaused) {
        statusText.textContent = "Đèn đang tạm dừng";
        statusDot.style.background = "#ff9800";
        statusDot.style.boxShadow = "0 0 10px #ff9800";
    } else {
        statusText.textContent = "Đèn đang quay";
        statusDot.style.background = "#37db82";
        statusDot.style.boxShadow = "0 0 10px #37db82";
    }

    if (toggleBtn) {
        toggleBtn.textContent = manuallyPaused ? "▶ Tiếp tục quay" : "⏸ Tạm dừng";
        toggleBtn.classList.toggle("active", manuallyPaused);
    }
}

// Đưa chuột vào từng hình -> dừng đèn; rê chuột ra -> quay tiếp
faces.forEach((face) => {
    face.addEventListener("mouseenter", () => {
        hoveredFace = face.dataset.face || "?";
        face.classList.add("is-hovered");
        updateLanternState();
    });

    face.addEventListener("mouseleave", () => {
        face.classList.remove("is-hovered");
        if (hoveredFace === face.dataset.face) {
            hoveredFace = null;
        }
        updateLanternState();
    });

    // Hỗ trợ chạm trên điện thoại để dừng/quay
    face.addEventListener("click", () => {
        if (window.matchMedia("(hover: none)").matches) {
            manuallyPaused = !manuallyPaused;
            updateLanternState();
        }
    });
});

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        manuallyPaused = !manuallyPaused;
        updateLanternState();
    });
}

speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        lantern.style.animationDuration = btn.dataset.speed;
        speedBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
    });
});

updateLanternState();
