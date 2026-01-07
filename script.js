'use strict';
const storage = localStorage;

const table = document.querySelector('table');     // 表
const todo = document.getElementById('todo');      // TODO
const priority = document.querySelector('select'); // 優先度
const deadline = document.querySelector('input[type="date"]');  // 締切
const submit = document.getElementById('submit');  // 登録ボタン

let list = [];

document.addEventListener('DOMContentLoaded', ()=>{
    const json = storage.todoList;
    if(json == undefined){
        return;
    }

    list = JSON.parse(json);

    for(const item of list){
        addItem(item);
    }
})
// TODO登録ボタン
submit.addEventListener('click', () => {
  // ここに処理を書いていく
    const item = {};

    item.todo = todo.value;
    item.priority = priority.value;
    //item.deadline = deadline.value;
    if(deadline.value){
        item.deadline = deadline.value;
    } else {
        const date = new Date();
        item.deadline = date.toLocaleDateString();
    }
    item.done = false;

    todo.value = '';
    priority.value = '普';
    deadline.value = '';

    addItem(item);

    list.push(item);
    storage.todoList = JSON.stringify(list);
});

const addItem = (item) =>{
    const tr = document.createElement('tr'); 
    for (const prop in item) {
        const td = document.createElement('td');
        
        if(prop == 'done'){
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = item[prop];
            td.appendChild(checkbox);
        } else {
            td.textContent = item[prop];
        }
        tr.appendChild(td);
    }
    table.append(tr);
}

const filterButton = document.createElement('button');
filterButton.textContent = '優先度（高）で絞り込み';
filterButton.id = 'priority';
const main = document.querySelector('main');
main.appendChild(filterButton);

filterButton.addEventListener('click', ()=>{
    for(const item of list){
        if(item.priority == '高'){
            addItem(item);
        }
    }
});