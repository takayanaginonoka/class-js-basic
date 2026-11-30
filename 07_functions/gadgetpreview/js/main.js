const gadgetBtns = document.querySelectorAll('.gadget-btn');
const gadgetTitle = document.getElementById('gadget-title');
const gadgetPrice = document.getElementById('gadget-price');
const openDetailBtn = document.getElementById('open-detail-btn');
const modalContainer = document.getElementById('detail-modal');
const modalGadgetTitle = document.getElementById('modal-gadget-title');
const modalGadgetDesc = document.getElementById('modal-gadget-desc');
const modalOverlay = document.getElementById('modal-overlay');
const closeIconBtn = document.getElementById('close-icon-btn');
const closeModalBtn = document.getElementById('close-modal-btn');

// ガジェットデータの配列と状態変数
const gadgetTitles = ['ワイヤレスイヤホン', 'スマートウォッチ', 'モバイルバッテリー'];
const gadgetPrices = ['12,800円', '24,500円', '4,980円'];
const gadgetDescs = [
    'ノイズキャンセリング機能を搭載し、最大24時間再生可能なコンパクトモデルです。',
    '毎日の歩数や睡眠を自動で記録し、通知も手元で確認できる軽量モデルです。',
    'スマートフォンを約3回フル充電できる大容量と急速充電に対応しています。'
];

let currentIndex = 0;

const showGadget = (index) => {
    gadgetTitle.textContent = gadgetTitles[index];
    gadgetPrice.textContent = gadgetPrices[index];

    for (let i = 0; i < gadgetBtns.length; i++) {
        gadgetBtns[i].classList.remove('is-active');
    }
    gadgetBtns[index].classList.add('is-active');

    currentIndex = index;
}

showGadget(0);

for (let i = 0; i < gadgetBtns.length; i++) {
    gadgetBtns[i].addEventListener('click', () => {
        showGadget(i);
    })
}

const openModal = () => {
    modalGadgetTitle.textContent = gadgetTitles[currentIndex];
    modalGadgetDesc.textContent = gadgetDescs[currentIndex];
    modalContainer.classList.add('is-open');
}

const closeModal = () => {
    modalContainer.classList.remove('is-open');
}

openDetailBtn.addEventListener('click', openModal);

closeModalBtn.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', closeModal);

closeIconBtn.addEventListener('click', closeModal);
