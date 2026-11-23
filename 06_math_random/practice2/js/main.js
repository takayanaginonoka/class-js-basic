let count = 0;

// count が 3 未満である間は繰り返す
while (count < 3) {
    console.log(count);
    count++; // 値を増やさないと無限ループになる
}

console.log('ループ終了');

let dice = 0;
while (dice !== 6) {
    dice = Math.floor(Math.random() * 6) + 1;
    console.log(`出た目 : ${dice}`);
}
console.log('6が出たので終了しました');

// おみくじ
// drawUntilBtn.addEventListener('click', () => {
//     let count = 0;
//     let result = 1;
//     drawLog.textContent = '';

//     while (result !== 0) {
//         count++;
//         result = Math.floor(Math.random() * omikujiItems.length);
//         logHtml += `${count}回目 : ${omikujiItems[result]}<br>`;
//     }
//     logHtml += `${count}回目で大吉がでたので終了しました`;
//     drawLog.innerHTML = logHtml;
// })

const drawUntilBtn = document.getElementById('draw-until-btn');
const drawLog = document.getElementById('draw-log');

const omikujiItems = ['大吉', '中吉', '小吉', '吉', '凶'];

drawUntilBtn.addEventListener('click', () => {
    let count = 0;
    let resultIndex = -1; // 最初はどの運勢でもない状態にしておく
    let logHtml = '';

    // 出た運勢が 0（大吉）ではない間、ずっと繰り返す
    while (resultIndex !== 0) {
        count++;
        // 0〜4 のランダムな番号を引く
        resultIndex = Math.floor(Math.random() * omikujiItems.length);

        logHtml += `${count}回目：${omikujiItems[resultIndex]}<br>`;
    }

    logHtml += `${count}回目で大吉が出ました`;
    drawLog.innerHTML = logHtml;
});

const quoteText = document.getElementById('quote-text');
const quoteAuthor = document.getElementById('quote-author');
const quoteBtn = document.getElementById('quote-btn');

// 名言リスト
const quotes = [
    'シンプルであることは、複雑であることよりもむずかしい。',
    '失敗したことがない人間というのは、新しいことに挑戦したことがない人間だ。',
    '今日できることを明日に延ばすな。',
    '情熱を持て。さもなければ、どんな簡単な仕事もやり遂げられない。'
];

// 発言者リスト
const authors = [
    'スティーブ・ジョブズ',
    'アルベルト・アインシュタイン',
    'ベンジャミン・フランクリン',
    'ラルフ・ウォルド・エマーソン'
];

// 直前に表示したインデックスを保持する変数（初期値は -1）
let lastIndex = -1;

quoteBtn.addEventListener('click', () => {
    // 1. 新しい番号をランダムに抽選
    let newIndex = Math.floor(Math.random() * quotes.length);

    // 2. 直前と同じ番号である間は、違う番号が出るまで引き直す
    while (newIndex === lastIndex) {
        newIndex = Math.floor(Math.random() * quotes.length);
    }

    // 3. 画面の表示を更新
    quoteText.textContent = `“${quotes[newIndex]}”`;
    quoteAuthor.textContent = `- ${authors[newIndex]}`;

    // 4. 今回の番号を直前の番号として記録
    lastIndex = newIndex;
});

const fruits = ['りんご', 'ばなな', 'みかん'];
// splice(何番目の値から,何個取り出す)
const removed = fruits.splice(1, 1);
console.log(fruits);
console.log(removed);


const presenterBtn = document.getElementById('presenter-btn');
const presenterResult = document.getElementById('presenter-result');
const remainingCount = document.getElementById('remaining-count');

const members = ['佐藤さん', '鈴木さん', '高橋さん', '田中さん'];
let presenterCount = members.length;

presenterBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * members.length);
    // 配列の値だけを取得したい場合は[0]を記述する必要がある
    const picked = members.splice(randomIndex, 1)[0];
    console.log(picked);
    presenterCount--;
    presenterResult.textContent = picked;
    remainingCount.textContent = `残りの候補：${presenterCount}人`;

    if (presenterCount === 0) {
        remainingCount.textContent = '発表者順が決まりました';
        presenterBtn.setAttribute('disabled', 'true');
    }
})
