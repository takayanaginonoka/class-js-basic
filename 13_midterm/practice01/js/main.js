// 13_中間総合演習（前半）
console.log('practice01 ready');

// ==================================================
// 【課題1】いいねボタンとカウント表示（単元1・2・3）
// ==================================================
const likeStatus = document.getElementById('like-status');
const likeBtn = document.getElementById('like-btn');

likeBtn.addEventListener('click', () => {
    const isLiked = likeBtn.classList.toggle('is-liked');
    if (isLiked) {
        likeStatus.textContent = '現在のいいね数：1件';
        likeBtn.textContent = '♥ いいね済み';
    } else {
        likeStatus.textContent = '現在のいいね数：0件';
        likeBtn.textContent = '♡ いいね';
    }
})

// ==================================================
// 【課題2】ポイントに応じた会員ランク判定（単元4：if文）
// ==================================================
const addPointBtn = document.getElementById('add-point-btn');
const resetPointBtn = document.getElementById('reset-point-btn');
const rankBadge = document.getElementById('rank-badge');
const pointDisplay = document.getElementById('point-display');

let points = 0;

addPointBtn.addEventListener('click', () => {
    points += 15;

    pointDisplay.textContent = `現在のポイント：${points}pt`;

    if (points >= 60) {
        rankBadge.textContent = 'ゴールド会員';
        rankBadge.classList.add('is-gold');
    } else if (points >= 30) {
        rankBadge.textContent = 'シルバー会員';
        rankBadge.classList.add('is-silver');
    } else {
        rankBadge.textContent = 'ブロンズ会員';
    }
})

resetPointBtn.addEventListener('click', () => {
    points = 0;
    pointDisplay.textContent = '現在のポイント：0pt';
    rankBadge.textContent = 'ブロンズ会員';
    rankBadge.classList.remove('is-gold');
    rankBadge.classList.remove('is-silver');
})

// ==================================================
// 【課題3】パスワードの表示・非表示切替（単元4：属性操作）
// ==================================================
const togglePwBtn = document.getElementById('toggle-pw-btn');
const passwordInput = document.getElementById('password-input');

togglePwBtn.addEventListener('click', () => {
    currentType = passwordInput.getAttribute('type')
    if (currentType === 'password') {
        passwordInput.setAttribute('type', 'text');
        togglePwBtn.textContent = '隠す';
    } else {
        passwordInput.setAttribute('type', 'password');
        togglePwBtn.textContent = '表示';
    }
})

// ==================================================
// 【課題4】持ち物リストの追加・表示（単元5：配列とfor文）
// ==================================================
const itemInput = document.getElementById('item-input');
const addItemBtn = document.getElementById('add-item-btn');
const itemList = document.getElementById('item-list');

let items = [];

addItemBtn.addEventListener('click', () => {
    let listHTML = '';
    const itemText = itemInput.value;
    if (itemText !== '') {
        items.push(itemText);
        itemText.textContent = '';
    }
    listHTML += `<li>${itemText}</li>`;
    itemList.innerHTML = listHTML;

})

// ==================================================
// 【課題5】サイズ選択の排他制御（単元5：querySelectorAll）
// ==================================================
const sizeBtns = document.querySelectorAll('.size-btn');
const sizeResult = document.getElementById('size-result');

for (let i = 0; i < sizeBtns.length; i++) {
    sizeBtns[i].addEventListener('click', () => {
        for (let j = 0; j < sizeBtns.length; j++) {
            sizeBtns[j].classList.remove('is-active');
        }
        const size = sizeBtns[i].textContent;
        sizeResult.textContent = `選択中のサイズ:${size}`;
        sizeBtns[i].classList.add('is-active');
    })
}
