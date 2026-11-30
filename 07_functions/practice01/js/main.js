// 関数宣言
// 定義する前に実行してもエラーにならない
showWelcome();
// 定義
function showWelcome() {
    console.log('いらっしゃいませ');
}
// 実行
showWelcome();

// 関数式
const greet = function () {
    console.log('こんにちは')
}
greet();

// アロー関数（関数式）
// アロー関数だと定義する前に実行したらエラーになる
// showGreet();
const showGreet = () => {
    console.log('また、こんにちは')
}

showGreet();


const printLog = () => {
    console.log('-- システムチェック開始 ---');
    console.log('異常はありませんでした。');
}

printLog();
printLog();


const cartDisplay = document.getElementById('cart-display');
const addCartBtn = document.getElementById('add-cart-btn');
const clearCartBtn = document.getElementById('clear-cart-btn');
let itemCount = 1;

const clear = () => {
    itemCount = 1;
    cartDisplay.textContent = 'カートに商品はありません（0点）';
    cartDisplay.classList.remove('has-item');
}
const add = () => {
    cartDisplay.textContent = `現在カートに ${itemCount}点 の商品が入っています`;
    cartDisplay.classList.add('has-item');
}

clear();

addCartBtn.addEventListener('click', () => {
    add();
    itemCount++;
})

clearCartBtn.addEventListener('click', () => {
    clear();
})

// この記述方法でもいいが、柔軟性がないのでおすすめしない
// clearCartBtn.addEventListener('click', clear);

// 仮引数
const greetUser = (userName = 'ゲスト', count = 0) => {
    console.log(`こんにちは、${userName}さん、${count}回目の訪問です。`);
}

// 実引数
greetUser('高柳');
greetUser();

// デフォルト値から変わる可能性が高い引数ほど、前に設定する
const orderDrink = (drink = 'アイスコーヒー', size = 'M') => {
    console.log(`注文${drink}(${size})`);
}

orderDrink('アイスコーヒー', 'L');
orderDrink('オレンジジュース');


const alertBanner = document.getElementById('alert-banner');
const successBtn = document.getElementById('success-btn');
const warningBtn = document.getElementById('warning-btn');
const errorBtn = document.getElementById('error-btn');

const updateBanner = (message, typeClass) => {
    alertBanner.classList.remove('is-success', 'is-warning', 'is-error');
    alertBanner.textContent = message;
    alertBanner.classList.add(typeClass);
};

successBtn.addEventListener('click', () => {
    updateBanner('データの保存が完了しました。', 'is-success');
})
warningBtn.addEventListener('click', () => {
    updateBanner('ストレージの残り容量が少なくなっています。', 'is-warning');
})
errorBtn.addEventListener('click', () => {
    updateBanner('通信エラーが発生しました。再試行してください。', 'is-error');
})


const addNumbers = (a, b) => {
    const sum = a + b;
    return sum;
};

console.log(addNumbers(10, 20));

const buyTicket = (age) => {
    if (age < 19) {
        console.log('未成年お断り');
        // 早期リターン
        return;
    }
    for (let i = 0; i < 10; i++) {
        let num = 100;
    }

    console.log('先に進んでください');
    // 関数内で設定した変数は関数の外で使用しようとするとエラーが発生する
    let num = 100;
}

buyTicket(15);

const calcTaxPrice = (price) => {
    const taxed = Math.floor(price * 1.1);
    return taxed;
}

calcTaxPrice(500);

const calcBMI = (height, weight) => {
    const heightM = height / 100;
    return weight / (heightM * heightM);
}

console.log(calcBMI(163, 46));

const priceResult = document.getElementById('price-result');
const coffeeBtn = document.getElementById('coffee-btn');
const lunchBtn = document.getElementById('lunch-btn');

coffeeBtn.addEventListener('click', () => {
    const price = calcTaxPrice(500);
    priceResult.textContent = `ランチセット：税込 ${price}円`;
})

lunchBtn.addEventListener('click', () => {
    const price = calcTaxPrice(1200);
    priceResult.textContent = `ランチセット：税込 ${price}円`;

})
