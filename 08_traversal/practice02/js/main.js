const fontSwitcher = document.getElementById('font-switcher');
fontSwitcher.addEventListener('click', (e) => {
    // console.log(e);
    // console.log(e.target);
    // クリックイベントが登録されている要素を取得
    // console.log(e.currentTarget);
    // font-btnというクラス名がついている要素を取得
    const targetBtn = e.target.closest('.font-btn');
    if (!targetBtn) {
        // 早期リターン
        return;
    }
    console.log('クリックされたボタン：', targetBtn);
})

const taskList = document.getElementById('task-list');
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');

addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value;
    if (taskText === '') {
        return;
    }

    taskList.innerHTML += `                <li class="task-item">
                    <span class="task-title">${taskText}</span>
                    <button type="button" class="done-btn">完了</button>
                </li>`;
    taskInput.value = '';
    console.log(taskList.innerHTML);
    console.log(taskText);
});

taskList.addEventListener('click', (e) => {
    const doneBtn = e.target.closest('.done-btn');
    if (!doneBtn) {
        return;
    }
    console.log('クリックされたボタン：', doneBtn);
    const taskItem = doneBtn.closest('.task-item');
    taskItem.classList.toggle('is-done');


    if (taskItem.classList.contains('is-done')) {
        doneBtn.textContent = '戻す';
    } else {
        doneBtn.textContent = '完了';
    }
})
