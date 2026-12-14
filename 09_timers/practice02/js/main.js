const countdownDisplay = document.getElementById('countdown-display');
const countdownStatus = document.getElementById('countdown-status');
const countdownBtn = document.getElementById('countdown-btn');
let remainTime = 5;
countdownId = null

countdownBtn.addEventListener('click', () => {
    if (countdownId !== null) {
        return;
    }
    setInterval(() => {
        remainTime--;
        countdownDisplay.textContent = remainTime;
    }, 1000)

    if (remainTime === 0) {
        clearInterval(countdownId);
        countdownId = null;
    }
})
