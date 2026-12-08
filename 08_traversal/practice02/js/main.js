const fontSwitcher = document.getElementById('font-switcher');
fontSwitcher.addEventListener('click', (e) => {
    console.log(e.target);
    // クリックイベントが登録されている要素を取得
    console.log(e.currentTarget);
})
