// setTimeout(() => {
//     console.log('3秒')
// }, 3000);
const copyBtn = document.getElementById('copy-btn');
const copyTimerId = null;

copyBtn.addEventListener('click', () => {
    if (copyTimerId !== null) {
        // ボタンを押して何回も実行したいんだったらreturnではなくて、下記のような書き方
        clearTimeout(copyTimerId);
    }
    copyTimerId = setTimeout(() => {
        copyBtn.textContent = 'URLをコピー';
        copyBtn.classList.remove('is-copied');
        copyTimerId = null;
    }, 2000);

    copyBtn.textContent = 'コピーしました';
    copyBtn.classList.add('is-copied');

});

const counterDisplay = document.getElementById('counter-display');
const counterStartBtn = document.getElementById('counter-start-btn');
let count = 0;
let counterTimerId = null;

counterStartBtn.addEventListener('click', () => {
    if (counterTimerId !== null) {
        // ボタンを押して最初の一回しか実行しなくてもいい場合はreturn
        return;
    }
    counterTimerId = setInterval(() => {
        count++;
        counterDisplay.textContent = `現在のカウント：${count}`;
    }, 1000);
});

// const timerId = setInterval(() => {
//     console.log('実行');
// }, 1000);

// console.log(timerId);
clearInterval();

const saveBtn = document.getElementById('save-btn');
const toast = document.getElementById('toast');
let toastTimerId = null;

saveBtn.addEventListener('click', () => {
    if (toastTimerId !== null) {
        clearTimeout(toastTimerId);
    }
    toastTimerId = setTimeout(() => {
        toast.classList.remove('is-visible');
        toastTimerId = null;
    }, 3000);

    toast.classList.add('is-visible');
})

const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');

let seconds = 0;
let stopwatchId = null;

// ストップする時の動作を関数でまとめる
// cosnt stoptimer = () => {
// 早期リターン
//     if (stopwatchId === null) {
//         return;
//     }
//     clearInterval(stopwatchId);
//     stopwatchId = null;
// }

startBtn.addEventListener('click', () => {
    stopwatchId = setInterval(() => {
        seconds++;
        timerDisplay.textContent = seconds;
    }, 1000);
});

stopBtn.addEventListener('click', () => {
    if (stopwatchId !== null) {
        clearInterval(stopwatchId);
        stopwatchId = null;
    }
});
resetBtn.addEventListener('click', () => {
    if (stopwatchId !== null) {
        clearInterval(stopwatchId);
        seconds = 0;
        timerDisplay.textContent = seconds;
    }
});
