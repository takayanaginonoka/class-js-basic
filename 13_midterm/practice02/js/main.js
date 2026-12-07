// 13_中間総合演習（後半）
console.log('practice02 ready');

// ==================================================
// 【課題6】今日のランチ抽選（単元6：Mathオブジェクト）
// ==================================================
const lunchResult = document.getElementById('lunch-result');
const lunchBtn = document.getElementById('lunch-btn');

const lunchMenus = ['カレーライス', '醤油ラーメン', 'ハンバーグ定食', 'サーモン丼', 'パスタ'];

lunchBtn.addEventListener('click', () => {
    const randomLunch = Math.floor(Math.random() * lunchMenus.length);
    lunchResult.textContent = lunchMenus[randomLunch];
})

// ==================================================
// 【課題7】連続重複なしのテーマカラー切替（単元6：while文）
// ==================================================
const themeBox = document.getElementById('theme-box');
const themeName = document.getElementById('theme-name');
const themeBtn = document.getElementById('theme-btn');

const themeClasses = ['theme-blue', 'theme-green', 'theme-pink', 'theme-dark'];
const themeLabels = ['オーシャンブルー', 'フォレストグリーン', 'サクラピンク', 'ナイトダーク'];

let lastThemeIndex = -1;

themeBox.addEventListener('click', () => {
    let newIndex = Math.floor(Math.random() * themeClasses.length);
    while (lastThemeIndex === newIndex) {
        newIndex = Math.floor(Math.random() * themeClasses.length);
    }
    themeBox.classList.remove(...themeClasses);
    themeBox.classList.add(themeClasses[newIndex]);
    themeName.textContent = `現在のテーマ：${themeLabels[newIndex]}`;
    lastThemeIndex = newIndex;
})

// ==================================================
// 【課題8】二度と当たらない景品ガチャ（単元6：splice）
// ==================================================
const gachaResult = document.getElementById('gacha-result');
const gachaRemaining = document.getElementById('gacha-remaining');
const gachaBtn = document.getElementById('gacha-btn');

const prizes = [
    '特賞：ワイヤレスヘッドホン',
    '1等：ギフト券 3,000円分',
    '2等：オリジナルマグカップ',
    '3等：ロゴステッカー'
];

gachaBtn.addEventListener('click', () => {
    let rest = prizes.length;

    if (rest > 0) {
        let randomIndex = Math.floor(Math.random() * prizes.length);
        const picked = prizes.splice(randomIndex, 1)[0];
        gachaResult.textContent = picked;
    }
    if (rest > 0) {
        gachaRemaining.textContent = `残りの景品：${rest}個`;
    } else if (rest === 0) {
        gachaRemaining.textContent = 'すべての景品が終了しました';
        gachaBtn.setAttribute('type', 'disabled');
    }
})

// ==================================================
// 【課題9】セール割引シミュレーター（単元7：引数とreturn）
// ==================================================
const discountResult = document.getElementById('discount-result');
const itemaBtn = document.getElementById('item-a-btn');
const itembBtn = document.getElementById('item-b-btn');

const calcDiscountPrice = (price, rate) => {
    const result = Math.floor(price * (100 - rate) / 100);
    return result;
}

itemaBtn.addEventListener('click', () => {
    const result = calcDiscountPrice(10000, 20);
    discountResult.textContent = `割引後価格：${result}円`;
});
itembBtn.addEventListener('click', () => {
    const result = calcDiscountPrice(15000, 30);
    discountResult.textContent = `割引後価格：${result}円`;
});

// ==================================================
// 【課題10】映画チケット料金シミュレーター（単元7：総合）
// ==================================================
const ticketTypeBtn = document.getElementById('ticket-type-btn');
const lateShowBtn = document.getElementById('ate-show-btn');
const ticketMinus = document.getElementById('ticket-minus');
const ticketPlus = document.getElementById('ticket-plus');
const ticketCount = document.getElementById('ticket-count');
const ticketTotal = document.getElementById('ticket-total');

const prices = [1800, 1500, 1000];
let ticketIndex = 0;
ticketCount = 1;
const isLateShow = false;

const calcTicketPrice = () => {
    const price = unitPrice * count;
    if (isLateShow === true) {
        Math.floor(price * 0.8);
        return;
    }
}

const updateTicketView = () => {

}
