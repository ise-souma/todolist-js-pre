const table = document.querySelector('table');
const todo = document.getElementById('todo');
const priority = document.getElementById('select');
const deadline = document.getElementById('input[type="date"]');
const submit = document.getElementById('submit');

submit.addEventListener('click', ()=>{
    const item = {};

    if(deadline.value != ''){
        item.deadline = todo.deadline;
    }else{
        window.alert('期日を入力してください');
        return;
    }

    
    item.todo = todo.value;
    item.priority = todo.priority;
    item.done = false;

    todo.value = '';
    todo.priority = '普';
    todo.deadline = '';

    const tr = document.createElement('tr');
    for(const prop in item){
        const td = document.createElement('th');
        td.textContent = item[prop];
        tr.appendChild(td)
    }
    table.append(tr);
});