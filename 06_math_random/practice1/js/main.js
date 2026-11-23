const num = 4.6;

// 小数点切り捨て（これが一番よく使う）
console.log(Math.floor(num));
// 小数点切り上げ
console.log(Math.ceil(num));
// 四捨五入
console.log(Math.round(num));

// 0 1 2 3 4　のランダム
console.log(Math.random() * 5);
// ランダムの整数(floorで切り捨て)を取得
const randomNum = Math.floor(Math.random() * 5)
console.log(randomNum);

// サイコロ
const diceBtn = document.getElementById('roll-dice-btn');
const diceResult = document.getElementById('dice-result');

diceBtn.addEventListener('click', () => {
    const diceNum = Math.floor(Math.random() * 7)
    // 0 1 2 3 4 5 6　のランダムにしたい時は7ではなく下記のように記述する
    // const diceNum = Math.floor(Math.random() * 6) + 1
    diceResult.textContent = `${diceNum}`;
})

// おみくじ
const omikujiBtn = document.getElementById('omikuji-btn');
const omikujiResult = document.getElementById('omikuji-result');
const omikujiMessage = document.getElementById('omikuji-message');
// 各運勢に対応するメッセージの配列
const omikujiList = ['大吉', '中吉', '小吉', '吉', '凶'];
const messages = [
    '最高の1日になります。新しいことに挑戦してみましょう。',
    '思いがけない嬉しい出来事があるかもしれません。',
    '焦らずマイペースに進むと良い結果につながります。',
    '普段通りの日常に小さな幸せが見つかりそうです。',
    '無理は禁物です。今日はゆっくり休んで体調を整えましょう。'
];

omikujiBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * omikujiList.length);
    omikujiResult.textContent = `${omikujiList[randomIndex]}`;
    omikujiMessage.textContent = `${messages[randomIndex]}`;
})

// プレゼント抽選カード
// const cards = document.querySelectorAll('card');
// const cardBtn = document.getElementById('draw-card-btn');

// cardBtn.addEventListener('click', () => {
//     for (let i = 0; i < cards.length; i++) {
//         cards[i].classList.remove('is-active');
//     }
//     const randomCard = Math.floor(Math.random() * cards.length);
//     cards[randomCard].classList.add('is-active');
// })

const cards = document.querySelectorAll('.card');
const drawCardBtn = document.getElementById('draw-card-btn');

drawCardBtn.addEventListener('click', () => {
    // 1. すべてのカードから is-active を削除（リセット）
    for (let i = 0; i < cards.length; i++) {
        cards[i].classList.remove('is-active');
    }

    // 2. 0 〜 cards.length - 1 のランダムなインデックスを生成
    const randomIndex = Math.floor(Math.random() * cards.length);

    // 3. ランダムに選ばれたカードだけに is-active を付与
    cards[randomIndex].classList.add('is-active');
});
